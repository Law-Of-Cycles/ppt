# FileUpload Component

A comprehensive file upload component with drag-and-drop functionality, text input support, multi-image upload capabilities, progress tracking, and file validation.

## Features

- **Drag and Drop**: Intuitive drag-and-drop interface for file uploads
- **Multiple File Support**: Upload multiple files simultaneously
- **Image Preview**: Automatic preview generation for image files
- **Text Input**: Direct text input via textarea or text file upload
- **Progress Tracking**: Real-time upload progress display for each file
- **File Validation**: Type and size validation with error messaging
- **Responsive Design**: Clean, modern UI that works on all devices

## Usage

```tsx
import FileUpload from './components/FileUpload/FileUpload';

function MyComponent() {
  const handleUploadComplete = (response) => {
    console.log('Upload completed:', response);
  };

  return (
    <FileUpload 
      maxFileSize={10 * 1024 * 1024} // 10MB
      acceptedFileTypes={{
        images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        documents: ['text/plain', 'application/pdf']
      }}
      onUploadComplete={handleUploadComplete}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `maxFileSize` | number | 10485760 (10MB) | Maximum file size in bytes |
| `acceptedFileTypes` | object | See below | Accepted file types configuration |
| `onUploadComplete` | function | undefined | Callback function called after successful upload |

### Default Accepted File Types

```javascript
{
  images: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  documents: ['text/plain', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
}
```

## Component Structure

- `FileUpload.tsx`: Main component file
- `FileUpload.css`: Component styles
- `types.ts`: TypeScript type definitions
- `utils.ts`: Utility functions for file validation

## API Endpoint

The component uploads files to `/api/upload` endpoint using multipart/form-data format. The request includes:
- `files`: Array of uploaded files
- `textContent`: Text content from the textarea (if provided)

## Error Handling

- File size validation with customizable limits
- File type validation based on MIME types
- Visual error indicators for invalid files
- Error message display for failed uploads

## Browser Support

- Modern browsers with ES6+ support
- File API and FormData support required
- Drag and drop requires HTML5 support
