# PPT Project

A full-stack application with React frontend and Node.js backend.

## Project Structure

```
ppt/
├── client/          # Frontend React application
├── server/          # Backend Node.js application
├── package.json     # Root package.json with workspaces
├── .gitignore       # Git ignore file
├── .editorconfig    # Editor configuration
├── .eslintrc.json   # ESLint configuration
├── .prettierrc.json # Prettier configuration
└── README.md        # Project documentation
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
