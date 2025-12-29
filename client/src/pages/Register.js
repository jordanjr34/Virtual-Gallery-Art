import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, ToggleButton, ToggleButtonGroup } from '@mui/material';

function Register() {
  const [role, setRole] = useState('user');
  const handleRole = (event, newRole) => {
    if (newRole) setRole(newRole);
  };
  return (
    <Box sx={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f6fa' }}>
      <Card sx={{ minWidth: 400, p: 2, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h5" fontWeight={700} align="center" gutterBottom>
            Create Your Account
          </Typography>
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={handleRole}
            sx={{ display: 'flex', mb: 2, width: '100%' }}
          >
            <ToggleButton value="artist" sx={{ flex: 1 }}>Become an Artist</ToggleButton>
            <ToggleButton value="user" sx={{ flex: 1 }}>Join as Normal User</ToggleButton>
          </ToggleButtonGroup>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Username" fullWidth required />
            <TextField label="Email" type="email" fullWidth required />
            <TextField label="Password" type="password" fullWidth required />
            <TextField label="Bio" multiline rows={2} fullWidth />
            <Button variant="outlined" component="label" sx={{ alignSelf: 'flex-start' }}>
              Choose File
              <input type="file" accept="image/jpeg" hidden />
            </Button>
            <Typography variant="caption" color="text.secondary" sx={{ ml: 1, mb: 1 }}>
              Profile Image (JPG only)
            </Typography>
            <Button variant="contained" color="primary" fullWidth sx={{ mt: 1, bgcolor: '#8f3fff' }}>
              Register
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Register;
