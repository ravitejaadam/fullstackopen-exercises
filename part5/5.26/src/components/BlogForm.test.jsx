import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import BlogForm from './BlogForm'

test('<BlogForm /> calls createBlog with right details when a new blog is created', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} />)

  const titleInput = screen.getByPlaceholderText('write blog title')
  const authorInput = screen.getByPlaceholderText('write blog author')
  const urlInput = screen.getByPlaceholderText('write blog url')
  const sendButton = screen.getByText('create')

  await user.type(titleInput, 'Testing BlogForm')
  await user.type(authorInput, 'Jane Doe')
  await user.type(urlInput, 'https://example.com/blogform')
  await user.click(sendButton)

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: 'Testing BlogForm',
    author: 'Jane Doe',
    url: 'https://example.com/blogform',
  })
})
