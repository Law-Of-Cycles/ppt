# PPT Project

A comprehensive presentation management system with React frontend and Node.js backend, featuring file upload, PPT rendering, template management, and export capabilities.

## 🚀 Features

- **File Upload**: Drag-and-drop file upload with progress tracking
- **PPT Rendering**: Real-time presentation rendering with multiple layout options
- **Template System**: Pre-built templates (Business, Academic, Creative)
- **Export Options**: Export presentations as PDF or images
- **Responsive Design**: Works seamlessly across desktop and mobile devices
- **Modern UI**: Clean, intuitive interface built with React and TypeScript

## 📁 Project Structure

```
ppt/
├── client/                    # Frontend React application (workspace)
├── server/                    # Backend Node.js application (workspace)
│   ├── src/                   # Server source code
│   │   ├── controllers/       # Request handlers
│   │   ├── routes/            # API routes
│   │   └── index.js           # Server entry point
│   └── react-frontend/        # React frontend application
│       ├── src/
│       │   ├── components/    # Reusable UI components
│       │   ├── pages/         # Page components
│       │   ├── services/      # API services
│       │   ├── templates/     # PPT templates
│       │   └── utils/         # Utility functions
│       └── vite.config.ts     # Vite configuration
├── docker-compose.yml         # Docker orchestration
├── package.json               # Root package.json with workspaces
├── .gitignore                 # Git ignore file
├── .editorconfig              # Editor configuration
├── .eslintrc.json             # ESLint configuration
├── .prettierrc.json           # Prettier configuration
└── README.md                  # Project documentation
```

## Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

## Installation

Install all dependencies for both client and server:

```bash
npm install
```

## Development

Run both client and server in development mode:

```bash
npm run dev
```

Or run them separately:

```bash
# Run client only
npm run dev:client

# Run server only
npm run dev:server
```

## Build

Build the project for production:

```bash
npm run build
```

## Testing

Run tests for both client and server:

```bash
npm run test
```

## Scripts

- `npm run dev` - Start both client and server in development mode
- `npm run build` - Build both client and server
- `npm run start` - Start the server in production mode
- `npm run test` - Run all tests
- `npm run lint` - Run linting (configure per workspace)
- `npm run format` - Format code with Prettier (configure per workspace)

## 🐳 Docker Deployment

### Using Docker Compose

1. Build and start all services:
   ```bash
   docker-compose up --build
   ```

2. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Production Deployment

For production deployment, update the environment variables in `docker-compose.yml` and use:

```bash
docker-compose -f docker-compose.yml up -d
```

## 🔌 API Documentation

### Endpoints

#### Upload Files
- **POST** `/api/upload`
- **Body**: `multipart/form-data`
  - `files`: Array of files
  - `textContent`: Optional text content
- **Response**: 
  ```json
  {
    "success": true,
    "files": ["file1.jpg", "file2.pdf"],
    "message": "Files uploaded successfully"
  }
  ```

## 🔧 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

### Backend (.env)
```
PORT=5000
NODE_ENV=development
UPLOAD_DIR=./uploads
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run frontend tests
npm run test:client

# Run backend tests
npm run test:server

# Run tests in watch mode
npm test -- --watch
```

### Test Coverage

```bash
npm test -- --coverage
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🔒 Security

- All file uploads are validated for type and size
- CORS is configured for production environments
- Input sanitization is implemented throughout the application

## 📄 License

This project is licensed under the ISC License
