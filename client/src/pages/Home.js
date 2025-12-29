import React from 'react';
import { Box, Typography, Button, Card, CardContent, Avatar, Grid } from '@mui/material';
import { Link } from 'react-router-dom';

const featuredArtworks = [
  {
    id: 1,
    artist: 'ARTIST1',
    title: 'Sunset Overdrive',
    image: '/charizard.jpg',
  },
  {
    id: 2,
    artist: 'ARTIST2',
    title: 'Urban Jungle',
    image: '/charizard.jpg',
  },
  {
    id: 3,
    artist: 'ARTIST3',
    title: 'Abstract Thoughts',
    image: '/charizard.jpg',
  },
];

function Home() {
  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 6 }}>
        <Box>
          <Typography variant="h2" fontWeight={700} gutterBottom>
            Discover the beauty of <span style={{ color: '#1976d2' }}>art</span>
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Explore our gallery to find the perfect piece for your collection.
          </Typography>
          <Button component={Link} to="/gallery" variant="contained" size="large" sx={{ mt: 2 }}>
            Explore Gallery
          </Button>
        </Box>
        <Box sx={{ ml: 6 }}>
          <img src="/charizard.jpg" alt="hero" style={{ width: 300, borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }} />
        </Box>
      </Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Featured Artworks
      </Typography>
      <Grid container spacing={3}>
        {featuredArtworks.map((art) => (
          <Grid item xs={12} sm={6} md={4} key={art.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar sx={{ mr: 1 }}>{art.artist.slice(0, 2)}</Avatar>
                  <Typography variant="subtitle2">{art.artist}</Typography>
                </Box>
                <img src={art.image} alt={art.title} style={{ width: '100%', borderRadius: 8, marginBottom: 8 }} />
                <Typography variant="subtitle1" fontWeight={600}>{art.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Home;
