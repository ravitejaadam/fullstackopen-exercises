import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import Blog from './Blog'

const sampleBlog = {
  title: 'Component testing is done with react-testing-library',
  author: 'Test Author',
  url: 'https://example.com/testing',
  likes: 5,
  user: { username: 'tester', name: 'Tester' },
}

test('displays blog info and likes to unauthenticated user without buttons', () => {
  render(<Blog blog={sampleBlog} user={null} handleLike={vi.fn()} handleDelete={vi.fn()} />)

  expect(
    screen.getByText(/Component testing is done with react-testing-library/),
  ).toBeDefined()
  expect(screen.getByText('https://example.com/testing')).toBeDefined()
  expect(screen.getByText('likes 5')).toBeDefined()
  expect(screen.queryByText('like')).toBeNull()
  expect(screen.queryByText('remove')).toBeNull()
})

test('authenticated non-creator sees only the like button', () => {
  const otherUser = { username: 'other', name: 'Other User' }
  render(<Blog blog={sampleBlog} user={otherUser} handleLike={vi.fn()} handleDelete={vi.fn()} />)

  expect(screen.getByText('like')).toBeDefined()
  expect(screen.queryByText('remove')).toBeNull()
})

test('creator sees both like and remove buttons', () => {
  const creatorUser = { username: 'tester', name: 'Tester' }
  render(<Blog blog={sampleBlog} user={creatorUser} handleLike={vi.fn()} handleDelete={vi.fn()} />)

  expect(screen.getByText('like')).toBeDefined()
  expect(screen.getByText('remove')).toBeDefined()
})
