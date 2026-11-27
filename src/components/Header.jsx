import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
// import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import LogoutIcon from '@mui/icons-material/Logout';
import CalculateIcon from '@mui/icons-material/Calculate';
import DownloadIcon from '@mui/icons-material/Download';


function Header({ darkMode, setDarkMode }) {
  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#044f53' }}>
      <Toolbar sx={{ display: 'flex', flexDirection:{xs:'column',md:'row'},justifyContent: 'space-between',alignItems:'center',
    py:1,px:2 }}>
        
        {/* Logo & Project Title */}
        <Box sx={{ display: 'flex'
          // , flexWrap:'wrap',justifyContent:{xs:'center',md:'flex-end'}
          ,alignItems: 'center'
          // , gap:1,width:{xs:'100%',md:'flex-end'}
           }}>
          {/* <FitnessCenterIcon /> */}
          <Typography
            variant="h4"
            component={Link}
            to="/"
            sx={{
              color: 'white',
              textDecoration: 'none',
              fontWeight: 'bold',
              letterSpacing: 1,
              fontFamily:'fangsong'
            }}
          >
            Daily-Diet-Fit-Tracker
          </Typography>
        </Box>

        {/* Navigation Links using MUI Buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button component={Link} to="/home" sx={{ color: 'white' }}>
            Home
          </Button>
          <Button component={Link} to="/calorie" sx={{ color: 'white' }}>
            Calorie/BMI< CalculateIcon/>
          </Button>

          <Button component={Link} to="/diet" sx={{ color: 'white' }}>
            Diet
          </Button>
          <Button component={Link} to="/water" sx={{ color: 'white' }}>
            Water
          </Button>

          <Button component={Link} to="/workout" sx={{ color: 'white' }}>
            Workout
          </Button>
          <Button component={Link} to="/schedule" sx={{ color: 'white' }}>
            Schedule
          </Button>
            <Button component={Link} to="/report" sx={{ color: 'white' }}>
            Report< DownloadIcon/>
          </Button>

          <Button component={Link} to="/logs" sx={{ color: 'white' }}>
            Logs
          </Button>
          <Button component={Link} to="/" sx={{ color: 'white' }}
          onClick={()=>{
            localStorage.removeItem('userId')
            localStorage.removeItem('username')
            localStorage.removeItem('email')

          }}>
            < LogoutIcon/>
          </Button>


          {/* Dark / Light Mode Switch Button */}
          <IconButton
            sx={{ ml: 1, color: 'white' }}
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Header;