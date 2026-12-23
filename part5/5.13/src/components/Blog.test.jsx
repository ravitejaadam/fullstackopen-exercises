import { render, screen } from '@testing-library/react'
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
