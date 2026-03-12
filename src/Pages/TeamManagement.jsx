import React, { useState } from 'react'
import Form from '../Components/Form'
import { Stack } from '@mui/material'
import Preview from '../Components/Preview'
import { Box, Button, Typography } from '@mui/material'
import IconButton from '@mui/material/IconButton';
import { IoIosFootball } from "react-icons/io";
import Toolbar from '@mui/material/Toolbar';
import AppBar from '@mui/material/AppBar';
import { Link } from 'react-router-dom'


function TeamManagement() {
   const [teamData,setTeamData]=useState({
          teamDetails:{
            teamName:"",
            city:"",
            coachName:"",
            logoURL:''
          },
          teamStatus:{
              matches:'',
              wins:'',
              draws:'',
              loose:'',
          }
        })
  const [value,setValue]=useState(false)
    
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
                        <Link to='/'>
                        <Button className='text-light' color="inherit">Back to Home</Button>
                        </Link>
                      </Stack>
                    </Toolbar>
                  </AppBar>
                </Box>
      {
        value ?
        <Stack direction={'row'} justifyContent={'center'} padding={'20px'}>
          
          <Preview teamData={teamData} />
        </Stack>
        :
        <Form value={value} setValue={setValue} teamData={teamData} setTeamData={setTeamData}/>
      }
    </div>
  )
}

export default TeamManagement