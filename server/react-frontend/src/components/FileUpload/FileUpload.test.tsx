import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import FileUpload from './FileUpload'

describe('FileUpload Component', () => {
  it('renders upload area correctly', () => {
    render(<FileUpload />)
    
    // Check for drag and drop text
    expect(screen.getByText(/drag & drop/i)).toBeInTheDocument()
    expect(screen.getByText(/click to select files/i)).toBeInTheDocument()
  })

  it('handles file selection', async () => {
    const user = userEvent.setup()
    render(<FileUpload />)
    
    const file = new File(['test content'], 'test.txt', { type: 'text/plain' })
    const input = screen.getByLabelText(/drag & drop/i)
    
    await user.upload(input, file)
    
    // Check if file is displayed
    await waitFor(() => {
      expect(screen.getByText('test.txt')).toBeInTheDocument()
    })
  })

  it('validates file size', async () => {
    const user = userEvent.setup()
    render(<FileUpload maxFileSize={1024} />)
    
    // Create a file larger than 1KB
    const largeFile = new File(['x'.repeat(2048)], 'large.txt', { type: 'text/plain' })
    const input = screen.getByLabelText(/drag & drop/i)
    
    await user.upload(input, largeFile)
    
    // Check for error message
    await waitFor(() => {
      expect(screen.getByText(/file size exceeds/i)).toBeInTheDocument()
    })
  })

  it('handles text input', async () => {
    const user = userEvent.setup()
    render(<FileUpload />)
    
    const textarea = screen.getByPlaceholderText(/enter your text/i)
    await user.type(textarea, 'Test content')
    
    expect(textarea).toHaveValue('Test content')
  })

  it('shows upload progress', async () => {
    const mockOnUploadComplete = vi.fn()
    render(<FileUpload onUploadComplete={mockOnUploadComplete} />)
    
    const uploadButton = screen.getByText(/upload files/i)
    fireEvent.click(uploadButton)
    
    // Check if progress indicator appears
    await waitFor(() => {
      expect(screen.getByText(/uploading/i)).toBeInTheDocument()
    })
  })
})
