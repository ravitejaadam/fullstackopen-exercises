import { TextField, Button, Box } from '@mui/material'

const LoginForm = ({
  handleLogin,
  username,
  setUsername,
  password,
  setPassword,
}) => (
  <Box component="form" onSubmit={handleLogin} sx={{ mt: 2 }}>
    <h2>Log in to application</h2>
    <Box sx={{ mb: 2 }}>
      <TextField
        label="username"
        value={username}
        name="Username"
        inputProps={{ 'data-testid': 'username' }}
        onChange={({ target }) => setUsername(target.value)}
      />
    </Box>
    <Box sx={{ mb: 2 }}>
      <TextField
        label="password"
        type="password"
        value={password}
        name="Password"
        inputProps={{ 'data-testid': 'password' }}
        onChange={({ target }) => setPassword(target.value)}
      />
    </Box>
    <Button type="submit" variant="contained">
      login
    </Button>
  </Box>
)

export default LoginForm
