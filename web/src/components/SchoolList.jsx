import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Box,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SchoolList = () => {
  const schools = [
    {
      id: 1,
      name: 'University of Cape Town',
      location: 'Cape Town, South Africa',
      description: 'A leading African university.',
    },
    {
      id: 2,
      name: 'Makerere University',
      location: 'Kampala, Uganda',
      description: 'One of the oldest universities in East Africa.',
    },
    {
      id: 3,
      name: 'University of Nairobi',
      location: 'Nairobi, Kenya',
      description: 'A premier institution of higher learning in Kenya.',
    },
  ];

  const filters = ['Public', 'Private', 'Engineering', 'Medical', 'Law'];

  return (
    <Box>
      <Typography variant="h5" component="h1" sx={{ mb: 2 }}>
        Schools
      </Typography>

      {/* Search Bar */}
      <TextField
        fullWidth
        placeholder="Search schools"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />

      {/* Filter Chips */}
      <Box sx={{ mb: 2 }}>
        {filters.map((filter) => (
          <Chip key={filter} label={filter} sx={{ mr: 1 }} />
        ))}
      </Box>

      {/* School List */}
      <Grid container spacing={3}>
        {schools.map((school) => (
          <Grid item xs={12} sm={6} md={4} key={school.id}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" component="div">
                  {school.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {school.location}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {school.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SchoolList;
