import React from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Link as MuiLink } from '@mui/material';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <Box sx={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f6fa' }}>
      <Card sx={{ minWidth: 350, p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" fontWeight={700} align="center" gutterBottom>
            Login
          </Typography>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <TextField label="Email" type="email" fullWidth required />
            <TextField label="Password" type="password" fullWidth required />
            <Button variant="contained" color="primary" fullWidth sx={{ mt: 1 }}>
              Login
            </Button>
          </Box>
          <Typography align="center" sx={{ mt: 2 }}>
            Don't have an account?{' '}
            <MuiLink component={Link} to="/register">Register</MuiLink>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
