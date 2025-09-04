import React from 'react'
import ProfileForm from './ProfileForm';
import { Grid, Card, Tabs, Typography, Tab, Box } from '@mui/material';
import { ShoppingBag } from '@mui/icons-material';
import Pic1 from '../../images/pic1.png'


const ProfileDetails = () => {
  return (
  <Grid container sx={{ height: '180vh' }} style={{outline: "scroll"}}> 
    <Grid item lg={7} sm={7} xs={12}>
      <Card sx={{ width: '100%', height: '100%' }}>
        <Box sx={{ mx: 3, height: 530 }}>
            <ProfileForm />
        </Box>
      </Card>
    </Grid>
    <Grid item lg={5} sm={5} sx={{
      backgroundImage: `url(${Pic1})`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: { xs: 'none', sm: 'block' }
    }}></Grid>
  </Grid>
    
  )
}

export default ProfileDetails