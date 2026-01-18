import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { IoIosFootball } from "react-icons/io";
import { Stack } from '@mui/material';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div >
         <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'darkblue', height:'60px'}} >
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <IoIosFootball />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Tactix
          </Typography>
          <Stack direction={'row'} gap={'5px'}>
            <Link  to='/choose'>
              <Button className='text-light'>Get started</Button>
            </Link>
           
          </Stack>
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Header