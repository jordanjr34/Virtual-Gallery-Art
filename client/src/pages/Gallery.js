import React from 'react';
import { Box, Typography, Card, CardContent, CardActions, Avatar, Grid, Button, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';

const artworks = [
  {
    id: 1,
    artist: 'ARTIST1',
    title: 'Sunset Overdrive',
    description: 'A beautiful depiction of a sunset over the ocean.',
    price: 150,
    category: 'Nature',
    image: '/charizard.jpg',
    likes: 0,
  },
  {
    id: 2,
    artist: 'ARTIST2',
    title: 'Urban Jungle',
    description: 'A vibrant cityscape with a touch of nature.',
    price: 200,
    category: 'Cityscape',
    image: '/charizard.jpg',
    likes: 0,
  },
  {
    id: 3,
    artist: 'ARTIST3',
    title: 'Abstract Thoughts',
    description: 'An abstract piece that challenges the mind.',
    price: 300,
    category: 'Abstract',
    image: '/charizard.jpg',
    likes: 0,
  },
];

function Gallery() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Gallery
      </Typography>
      <Grid container spacing={3}>
        {artworks.map((art) => (
          <Grid item xs={12} sm={6} md={4} key={art.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Avatar sx={{ mr: 1 }}>{art.artist.slice(0, 2)}</Avatar>
                  <Typography variant="subtitle2">{art.artist}</Typography>
                </Box>
                <Link to={`/artwork/${art.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <img src={art.image} alt={art.title} style={{ width: '100%', borderRadius: 8, marginBottom: 8, cursor: 'pointer' }} />
                  <Typography variant="subtitle1" fontWeight={600}>{art.title}</Typography>
                </Link>
                <Typography variant="body2" color="text.secondary">{art.description}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Price: ${art.price}<br />Category: {art.category}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: 'space-between' }}>
                <Box>
                  <IconButton color="error"><FavoriteBorderIcon /></IconButton>
                  <span>{art.likes}</span>
                  <IconButton color="primary"><ChatBubbleOutlineIcon /></IconButton>
                </Box>
                <Box>
                  <Button variant="contained" color="success" sx={{ mr: 1 }}>Add to Cart</Button>
                  <Button variant="contained" color="primary">₹ Buy Now</Button>
                </Box>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Gallery;
