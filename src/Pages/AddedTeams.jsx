import React, { useEffect, useState } from 'react'
import { deleteHistoryAPI, getHIstoryAPI } from '../services/allAPI'
import { Box, Button, Card, Stack, TextField, Typography } from '@mui/material'
import Edit from '../Components/Edit'
import IconButton from '@mui/material/IconButton';
import { IoIosFootball } from "react-icons/io";
import Toolbar from '@mui/material/Toolbar';
import AppBar from '@mui/material/AppBar';
import { Link } from 'react-router-dom';


function AddedTeams() {
     const [historyData,setHistoryData]=useState([])
     const getHistory=async()=>{
        const response=await getHIstoryAPI()
        console.log(response);
        setHistoryData(response.data)
        
     }
     console.log(historyData);
     useEffect(()=>{getHistory()},[])
     const handleDelete=async(id)=>{
        const response= await deleteHistoryAPI(id)
        console.log(response);
        getHistory()
        
     }
     const [search,setSearch]=useState("");
     const filteredTeam=historyData.filter((team)=> search==="" ? true : (team.teamDetails.teamName || "").toLowerCase().includes(search.toLowerCase()))
     
  return (
    <div>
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
            <Link  to="/team-mng">
              <Button className='text-light'>Add Team</Button>
            </Link>
            <Link to='/'>
            <Button className='text-light' color="inherit">Back to Home</Button>
            </Link>
          </Stack>
        </Toolbar>
      </AppBar>
    </Box>
        <Stack direction={'row'} justifyContent={'center'} padding={'20px'}>
            <TextField
            label='search'
            type='search'
            placeholder='search here'
            className='w-50 rounded-lg'
            onChange={(e) => setSearch(e.target.value)}
        />
        </Stack>

       <Stack direction={'row'} justifyContent={'space-around'} flexWrap={'wrap'} padding={'30px'} >
         {
            filteredTeam.length > 0? 
            filteredTeam.map((item,index)=>(
               <Box padding={'20px'} key={index}>
                 <Card
        id="result"
        elevation={3}
        sx={{
          width: 350,
          minHeight: 250,
          p:2,
          borderRadius: 3,
        }}
        >
             <Stack direction={'row'} justifyContent={'end'}>
                <Button onClick={()=>handleDelete(item.id)}><img src="bin.png" width={'40px'} alt="" /></Button>
          </Stack>
          <div className='d-flex justify-content-center '>
            <img src={item.teamDetails.logoURL} width={'100px'} height={'100px'} alt="team logo" />
          </div>
          <Typography variant='h4' className='text-center'>{item.teamDetails.teamName}</Typography>
          <div className='d-flex flex-column text-center gap-3 p-2'>
            <Typography>coach:{item.teamDetails.coachName}</Typography>
            <Typography>city/country:{item.teamDetails.city}</Typography>
          </div>
        </Card>
               </Box>
            ))
            :"No Team available"
        }
       </Stack>
    </div>
  )
}

export default AddedTeams