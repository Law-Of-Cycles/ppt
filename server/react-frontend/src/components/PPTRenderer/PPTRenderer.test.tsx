import { render, screen } from '@testing-library/react'
import PPTRenderer from './PPTRenderer'

test('renders PPTRenderer component', () => {
  render(<PPTRenderer />)
  const pptElement = screen.getByText(/slide/i)
  expect(pptElement).toBeInTheDocument()
})
