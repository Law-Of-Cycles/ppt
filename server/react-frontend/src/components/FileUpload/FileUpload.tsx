import React, { useCallback, useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { api } from '../../services/api';
import './FileUpload.css';

interface UploadedFile extends File {
  preview?: string;
  uploadProgress?: number;
  error?: string | null;
}

interface FileUploadProps {
  maxFileSize?: number; // in bytes
  acceptedFileTypes?: {
    images?: string[];
    documents?: string[];
  };
  onUploadComplete?: (files: any[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({
  maxFileSize = 10 * 1024 * 1024, // 10MB default
  acceptedFileTypes = {
    images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    documents: ['text/plain', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  },
  onUploadComplete
}) => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [textContent, setTextContent] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

  // Cleanup previews on unmount
  useEffect(() => {
    return () => {
      files.forEach(file => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [files]);

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxFileSize) {
      return `文件大小超过限制 (最大: ${(maxFileSize / 1024 / 1024).toFixed(2)}MB)`;
    }

    // Check file type
    const allAcceptedTypes = [
      ...(acceptedFileTypes.images || []),
      ...(acceptedFileTypes.documents || [])
    ];
    
    if (!allAcceptedTypes.includes(file.type)) {
      return '不支持的文件类型';
    }

    return null;
  };

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    // Process accepted files
    const newFiles = acceptedFiles.map(file => {
      const error = validateFile(file);
      const fileWithPreview = Object.assign(file, {
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
        error
      }) as UploadedFile;
      return fileWithPreview;
    });

    // Handle rejected files
    rejectedFiles.forEach(rejection => {
      const { file, errors } = rejection;
      const errorMessage = errors.map((e: any) => e.message).join(', ');
      setUploadErrors(prev => ({ ...prev, [file.name]: errorMessage }));
    });

    setFiles(prev => [...prev, ...newFiles]);
  }, [maxFileSize, acceptedFileTypes]);

  const removeFile = (fileName: string) => {
    setFiles(prev => {
      const newFiles = prev.filter(file => file.name !== fileName);
      // Cleanup preview URL
      const removedFile = prev.find(file => file.name === fileName);
      if (removedFile?.preview) {
        URL.revokeObjectURL(removedFile.preview);
      }
      return newFiles;
    });
    // Clear errors and progress for removed file
    setUploadErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[fileName];
      return newErrors;
    });
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[fileName];
      return newProgress;
    });
  };

  const handleUpload = async () => {
    if (files.length === 0 && !textContent.trim()) {
      alert('请选择文件或输入文本内容');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();

    // Add files to FormData
    files.forEach(file => {
      if (!file.error) {
        formData.append('files', file);
      }
    });

    // Add text content if present
    if (textContent.trim()) {
      formData.append('textContent', textContent);
    }

    try {
      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentage = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            // Update progress for all files (since we're uploading as a batch)
            const newProgress: Record<string, number> = {};
            files.forEach(file => {
              if (!file.error) {
                newProgress[file.name] = percentage;
              }
            });
            setUploadProgress(newProgress);
          }
        },
      });

      // Handle successful upload
      if (onUploadComplete) {
        onUploadComplete(response.data);
      }

      // Clear files and text after successful upload
      setFiles([]);
      setTextContent('');
      setUploadProgress({});
      setUploadErrors({});
      
      alert('上传成功！');
    } catch (error: any) {
      console.error('Upload error:', error);
      alert('上传失败: ' + (error.response?.data?.message || error.message));
    } finally {
      setIsUploading(false);
    }
  };

  const handleTextFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setTextContent(content);
      };
      reader.readAsText(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': acceptedFileTypes.images || [],
      'text/*': acceptedFileTypes.documents || []
    },
    maxSize: maxFileSize,
    multiple: true
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="file-upload-container">
      {/* Drag and Drop Zone */}
      <div {...getRootProps({ className: `dropzone ${isDragActive ? 'active' : ''}` })}>
        <input {...getInputProps()} />
        <div className="dropzone-content">
          <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          {isDragActive ? (
            <p>释放文件以上传...</p>
          ) : (
            <>
              <p className="main-text">拖拽文件到此处或点击选择文件</p>
              <p className="sub-text">支持图片和文档，最大 {(maxFileSize / 1024 / 1024).toFixed(0)}MB</p>
            </>
          )}
        </div>
      </div>

      {/* Text Input Section */}
      <div className="text-input-section">
        <div className="section-header">
          <h3>文字内容</h3>
          <label className="text-file-upload">
            <input
              type="file"
              accept=".txt"
              onChange={handleTextFileUpload}
              style={{ display: 'none' }}
            />
            <span className="upload-text-btn">上传文本文件</span>
          </label>
        </div>
        <textarea
          className="text-input"
          placeholder="在此输入文字内容，或点击上方按钮上传文本文件..."
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
          rows={6}
        />
      </div>

      {/* Errors Display */}
      {Object.keys(uploadErrors).length > 0 && (
        <div className="upload-errors">
          {Object.entries(uploadErrors).map(([fileName, error]) => (
            <div key={fileName} className="error-message">
              {fileName}: {error}
            </div>
          ))}
        </div>
      )}

      {/* Files Preview Section */}
      {files.length > 0 && (
        <div className="files-preview-section">
          <h3>已选择的文件</h3>
          <div className="files-grid">
            {files.map((file) => (
              <div key={file.name} className={`file-item ${file.error ? 'error' : ''}`}>
                {file.type.startsWith('image/') && file.preview ? (
                  <div className="file-preview">
                    <img src={file.preview} alt={file.name} />
                  </div>
                ) : (
                  <div className="file-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                )}
                <div className="file-info">
                  <p className="file-name" title={file.name}>{file.name}</p>
                  <p className="file-size">{formatFileSize(file.size)}</p>
                  {file.error && <p className="file-error">{file.error}</p>}
                  {uploadProgress[file.name] !== undefined && (
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${uploadProgress[file.name]}%` }}
                      />
                      <span className="progress-text">{uploadProgress[file.name]}%</span>
                    </div>
                  )}
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFile(file.name)}
                  disabled={isUploading}
                  title="删除文件"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Button */}
      <div className="upload-actions">
        <button 
          className="upload-btn" 
          onClick={handleUpload}
          disabled={isUploading || (files.length === 0 && !textContent.trim())}
        >
          {isUploading ? (
            <>
              <span className="spinner"></span>
              上传中...
            </>
          ) : (
            '开始上传'
          )}
        </button>
        {(files.length > 0 || textContent) && !isUploading && (
          <button 
            className="clear-btn"
            onClick={() => {
              setFiles([]);
              setTextContent('');
              setUploadErrors({});
              setUploadProgress({});
            }}
          >
            清空所有
          </button>
        )}
      </div>
    </div>
  );
};

export default FileUpload;

