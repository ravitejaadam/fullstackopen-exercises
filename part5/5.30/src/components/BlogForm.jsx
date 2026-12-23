import { useState } from 'react'
import { TextField, Button, Box } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()
    createBlog({ title, author, url })
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Box component="form" onSubmit={addBlog} sx={{ mt: 2 }}>
      <h2>create new</h2>
      <Box sx={{ mb: 2 }}>
        <TextField
          label="title"
          value={title}
          name="Title"
          placeholder="write blog title"
          inputProps={{ 'data-testid': 'title' }}
          onChange={({ target }) => setTitle(target.value)}
        />
      </Box>
      <Box sx={{ mb: 2 }}>
        <TextField
          label="author"
          value={author}
          name="Author"
          placeholder="write blog author"
          inputProps={{ 'data-testid': 'author' }}
          onChange={({ target }) => setAuthor(target.value)}
        />
      </Box>
      <Box sx={{ mb: 2 }}>
        <TextField
          label="url"
          value={url}
          name="Url"
          placeholder="write blog url"
          inputProps={{ 'data-testid': 'url' }}
          onChange={({ target }) => setUrl(target.value)}
        />
      </Box>
      <Button type="submit" variant="contained">
        create
      </Button>
    </Box>
  )
}

export default BlogForm
