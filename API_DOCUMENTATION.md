# API Documentation

## Base URL
- Development: `http://localhost:5000`
- Production: `https://your-domain.com/api`

## Authentication
Currently, the API does not require authentication. This may change in future versions.

## Endpoints

### 1. Upload Files
Upload files and/or text content for presentation generation.

**Endpoint:** `POST /api/upload`

**Headers:**
```
Content-Type: multipart/form-data
```

**Request Body:**
- `files` (array): Array of files to upload (optional)
- `textContent` (string): Text content for the presentation (optional)

**Example Request:**
```javascript
const formData = new FormData();
formData.append('files', fileInput.files[0]);
formData.append('textContent', 'My presentation content');

fetch('http://localhost:5000/api/upload', {
  method: 'POST',
  body: formData
})
```

**Success Response:**
```json
{
  "success": true,
  "files": ["image1.jpg", "document.pdf"],
  "textContent": "My presentation content",
  "message": "Files uploaded successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

### 2. Health Check
Check if the API server is running.

**Endpoint:** `GET /api/health`

**Success Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-08T12:00:00.000Z"
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input data |
| 413 | Payload Too Large - File size exceeds limit |
| 415 | Unsupported Media Type - File type not allowed |
| 500 | Internal Server Error |

## File Upload Limits

- **Maximum file size:** 10MB per file
- **Allowed file types:**
  - Images: JPEG, PNG, GIF, WebP
  - Documents: PDF, TXT
  - Microsoft Office: DOC, DOCX, PPT, PPTX

## Rate Limiting

Currently, there is no rate limiting implemented. For production use, it's recommended to implement rate limiting to prevent abuse.

## CORS

CORS is enabled for the following origins in development:
- `http://localhost:3000`
- `http://localhost:5173`

For production, update the CORS configuration to match your domain.

## Future Endpoints (Planned)

### Get Presentation
`GET /api/presentations/:id`

### Update Presentation
`PUT /api/presentations/:id`

### Delete Presentation
`DELETE /api/presentations/:id`

### Export Presentation
`POST /api/presentations/:id/export`

## WebSocket Support (Planned)

Real-time collaboration features will be implemented using WebSocket connections:
- Endpoint: `ws://localhost:5000/collaborate`
- Events: `join`, `leave`, `update`, `sync`
