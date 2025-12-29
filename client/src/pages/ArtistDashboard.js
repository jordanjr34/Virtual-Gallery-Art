import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Card, CardContent, Avatar, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

function TabPanel({ value, index, children }) {
  return value === index && <Box sx={{ p: 2 }}>{children}</Box>;
}

function ArtistDashboard() {
  const [tab, setTab] = useState(0);
  const handleTab = (e, v) => setTab(v);
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    bio: 'Passionate artist with a love for abstract art.',
  };
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>Artist Dashboard</Typography>
      <Tabs value={tab} onChange={handleTab} sx={{ mb: 2 }}>
        <Tab label="Profile" />
        <Tab label="Artworks" />
        <Tab label="Orders" />
        <Tab label="Artworks Sold" />
        <Tab label="Liked Artworks" />
      </Tabs>
      <TabPanel value={tab} index={0}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300 }}>
          <Card sx={{ minWidth: 350, p: 2, boxShadow: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 80, height: 80, mb: 2 }}>JD</Avatar>
                <Typography variant="h6" fontWeight={700}>Profile Details</Typography>
              </Box>
              <Box sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <Typography variant="caption" sx={{ minWidth: 60 }}>Name</Typography>
                <Typography sx={{ flex: 1 }}>{user.name}</Typography>
                <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
              </Box>
              <Box sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <Typography variant="caption" sx={{ minWidth: 60 }}>Email</Typography>
                <Typography sx={{ flex: 1 }}>{user.email}</Typography>
                <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
              </Box>
              <Box sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
                <Typography variant="caption" sx={{ minWidth: 60 }}>Bio</Typography>
                <Typography sx={{ flex: 1 }}>{user.bio}</Typography>
                <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </TabPanel>
      <TabPanel value={tab} index={1}>
        <Typography>Artwork management will be shown here.</Typography>
      </TabPanel>
      <TabPanel value={tab} index={2}>
        <Typography>Order details will be shown here.</Typography>
      </TabPanel>
      <TabPanel value={tab} index={3}>
        <Typography>Artworks sold will be shown here.</Typography>
      </TabPanel>
      <TabPanel value={tab} index={4}>
        <Typography>Liked artworks will be shown here.</Typography>
      </TabPanel>
    </Box>
  );
}

export default ArtistDashboard;
