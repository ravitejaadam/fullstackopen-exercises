import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import Blog from './Blog'

const sampleBlog = {
  title: 'Component testing is done with react-testing-library',
  author: 'Test Author',
  url: 'https://example.com/testing',
  likes: 5,
  user: { username: 'tester', name: 'Tester' },
}

test('renders title and author, but not url or likes by default', () => {
  render(<Blog blog={sampleBlog} />)

  const titleAuthor = screen.getByText(
    'Component testing is done with react-testing-library Test Author',
  )
  expect(titleAuthor).toBeDefined()
  expect(screen.queryByText('https://example.com/testing')).toBeNull()
  expect(screen.queryByText('likes 5')).toBeNull()
})

test('renders url and likes when view button is clicked', async () => {
  render(<Blog blog={sampleBlog} />)
  const user = userEvent.setup()
  const button = screen.getByText('view')
  await user.click(button)

  expect(screen.getByText('https://example.com/testing')).toBeDefined()
  expect(screen.getByText('likes 5')).toBeDefined()
})

test('clicking like button twice calls event handler twice', async () => {
  const mockHandler = vi.fn()
  render(<Blog blog={sampleBlog} handleLike={mockHandler} />)
  const user = userEvent.setup()

  await user.click(screen.getByText('view'))
  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})
