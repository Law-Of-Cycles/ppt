const { handleUpload } = require('./uploadController')

describe('Upload Controller', () => {
  let req, res

  beforeEach(() => {
    req = {
      files: [],
      body: {}
    }
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    }
  })

  test('should handle file upload successfully', () => {
    req.files = [
      { filename: 'test1.jpg', size: 1024 },
      { filename: 'test2.pdf', size: 2048 }
    ]
    req.body.textContent = 'Test content'

    handleUpload(req, res)

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      files: ['test1.jpg', 'test2.pdf'],
      textContent: 'Test content',
      message: 'Files uploaded successfully'
    })
  })

  test('should handle upload with no files', () => {
    req.files = []
    req.body.textContent = 'Just text'

    handleUpload(req, res)

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      files: [],
      textContent: 'Just text',
      message: 'Files uploaded successfully'
    })
  })

  test('should handle upload error', () => {
    // Mock an error scenario
    req.files = null

    handleUpload(req, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'No files uploaded'
    })
  })
})
