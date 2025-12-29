import React from 'react';
import { Box, Typography, Button, Avatar, List, ListItem, ListItemText } from '@mui/material';

const artwork = {
  title: 'Sunset Overdrive',
  image: '/charizard.jpg',
  description: 'A beautiful depiction of a sunset over the ocean.',
  artist: 'artist1',
  category: 'Nature',
  price: 150,
  likes: 0,
  comments: [
    { id: 1, text: 'Stunning view!' },
    { id: 2, text: 'Love the colors.' },
  ],
};

function ArtworkDetail() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        {artwork.title}
      </Typography>
      <img src={artwork.image} alt={artwork.title} style={{ width: 400, borderRadius: 12, marginBottom: 16 }} />
      <Typography variant="body1" sx={{ mb: 1 }}>{artwork.description}</Typography>
      <Typography variant="body2" color="text.secondary">
        Artist ID: {artwork.artist}<br />
        Category: {artwork.category}<br />
        Price: ${artwork.price}<br />
        Likes: {artwork.likes}
      </Typography>
      <Box sx={{ mt: 2 }}>
        <Button variant="contained" color="success" sx={{ mr: 1 }}>Add to Cart</Button>
        <Button variant="contained" color="primary">Buy Now</Button>
      </Box>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Comments:</Typography>
        <List>
          {artwork.comments.map((c) => (
            <ListItem key={c.id}>
              <ListItemText primary={c.text} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
}

export default ArtworkDetail;
