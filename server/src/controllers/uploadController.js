const fs = require('fs');
const path = require('path');

// 获取上传目录路径
const getUploadDir = () => path.join(__dirname, '../../uploads');

// 单文件上传处理
const uploadSingle = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        error: '没有文件被上传' 
      });
    }

    const fileInfo = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: `/uploads/${req.file.filename}`,
      uploadTime: new Date().toISOString()
    };

    res.json({
      success: true,
      message: '文件上传成功',
      file: fileInfo
    });
  } catch (error) {
    console.error('Single file upload error:', error);
    res.status(500).json({ 
      success: false,
      error: '文件上传失败', 
      details: error.message 
    });
  }
};

// 多文件上传处理
const uploadMultiple = (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ 
        success: false,
        error: '没有文件被上传' 
      });
    }

    const filesInfo = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      path: `/uploads/${file.filename}`,
      uploadTime: new Date().toISOString()
    }));

    res.json({
      success: true,
      message: `成功上传 ${filesInfo.length} 个文件`,
      files: filesInfo
    });
  } catch (error) {
    console.error('Multiple files upload error:', error);
    res.status(500).json({ 
      success: false,
      error: '文件上传失败', 
      details: error.message 
    });
  }
};

// 获取文件列表
const getFileList = (req, res) => {
  try {
    const uploadsDir = getUploadDir();
    
    if (!fs.existsSync(uploadsDir)) {
      return res.json({ 
        success: true,
        files: [] 
      });
    }

    const files = fs.readdirSync(uploadsDir);
    const fileList = files.map(filename => {
      const filePath = path.join(uploadsDir, filename);
      const stats = fs.statSync(filePath);
      
      return {
        filename,
        size: stats.size,
        sizeFormatted: formatFileSize(stats.size),
        uploadTime: stats.mtime,
        path: `/uploads/${filename}`,
        extension: path.extname(filename).toLowerCase()
      };
    });

    // 按上传时间降序排序
    fileList.sort((a, b) => b.uploadTime - a.uploadTime);

    res.json({ 
      success: true,
      files: fileList,
      total: fileList.length
    });
  } catch (error) {
    console.error('Get file list error:', error);
    res.status(500).json({ 
      success: false,
      error: '获取文件列表失败', 
      details: error.message 
    });
  }
};

// 删除文件
const deleteFile = (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(getUploadDir(), filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ 
        success: false,
        error: '文件不存在' 
      });
    }

    fs.unlinkSync(filePath);
    
    res.json({ 
      success: true,
      message: '文件删除成功',
      deletedFile: filename
    });
  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({ 
      success: false,
      error: '文件删除失败', 
      details: error.message 
    });
  }
};

// 工具函数：格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

module.exports = {
  uploadSingle,
  uploadMultiple,
  getFileList,
  deleteFile
};
