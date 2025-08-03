import React from 'react';
import FileUpload from '../../components/FileUpload/FileUpload';
import './Upload.css';

const Upload: React.FC = () => {
  const handleUploadComplete = (response: any) => {
    console.log('Upload completed with response:', response);
    // Handle the response from the server
    // For example, navigate to another page or show a success message
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <h1>上传文件</h1>
        <p>您可以上传图片和文档，或者直接输入文字内容</p>
      </div>
      
      <FileUpload 
        maxFileSize={10 * 1024 * 1024} // 10MB
        acceptedFileTypes={{
          images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
          documents: ['text/plain', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
        }}
        onUploadComplete={handleUploadComplete}
      />
    </div>
  );
};

export default Upload;
