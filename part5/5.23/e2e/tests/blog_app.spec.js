const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Test User',
        username: 'testuser',
        password: 'password',
      },
    })
    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('Log in to application')).toBeVisible()
    await expect(page.getByTestId('username')).toBeVisible()
    await expect(page.getByTestId('password')).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'testuser', 'password')
      await expect(page.getByText('Test User logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'testuser', 'wrong')
      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText('Test User logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'testuser', 'password')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Playwright E2E', 'Test Author', 'https://example.com')
      await expect(page.getByText('Playwright E2E Test Author')).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Likeable Blog', 'Author', 'https://example.com')
      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('a blog can be deleted by the user who added it', async ({ page }) => {
      await createBlog(page, 'Deletable Blog', 'Author', 'https://example.com')
      await page.getByRole('button', { name: 'view' }).click()
      page.on('dialog', (dialog) => dialog.accept())
      await page.getByRole('button', { name: 'remove' }).click()
      await expect(page.getByText('Deletable Blog Author')).not.toBeVisible()
    })

    test('only the creator sees the remove button', async ({ page, request }) => {
      await createBlog(page, 'Creator Blog', 'Author', 'https://example.com')
      await page.getByRole('button', { name: 'logout' }).click()
      await request.post('http://localhost:3003/api/users', {
        data: {
          name: 'Other User',
          username: 'otheruser',
          password: 'password',
        },
      })
      await loginWith(page, 'otheruser', 'password')
      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered by likes descending', async ({ page }) => {
      await createBlog(page, 'First Blog', 'Author 1', 'https://example.com/1')
      await createBlog(page, 'Second Blog', 'Author 2', 'https://example.com/2')

      const secondBlog = page.locator('.blog').filter({ hasText: 'Second Blog' })
      await secondBlog.getByRole('button', { name: 'view' }).click()
      await secondBlog.getByRole('button', { name: 'like' }).click()
      await expect(secondBlog.getByText('likes 1')).toBeVisible()

      const blogs = page.locator('.blog')
      await expect(blogs.nth(0)).toContainText('Second Blog')
      await expect(blogs.nth(1)).toContainText('First Blog')
    })
  })
})
