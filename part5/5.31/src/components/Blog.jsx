import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Link as MuiLink,
} from '@mui/material'

const Blog = ({ blog, handleLike, user, handleDelete }) => {
  if (!blog) {
    return null
  }

  const showRemove =
    user && blog.user && blog.user.username === user.username

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {blog.title} — {blog.author}
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <MuiLink href={blog.url} target="_blank" rel="noreferrer">
            {blog.url}
          </MuiLink>
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="body1">likes {blog.likes}</Typography>
          {user && (
            <Button
              variant="contained"
              size="small"
              onClick={() => handleLike(blog)}
            >
              like
            </Button>
          )}
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          added by {blog.user?.name || 'unknown'}
        </Typography>
        {showRemove && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => handleDelete(blog)}
          >
            remove
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default Blog
