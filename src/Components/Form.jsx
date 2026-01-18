import React, { useState } from 'react'
import Swal from 'sweetalert2'
import {
  Stack,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import { addTeamAPI } from '../services/allAPI';


function Form({value,setValue,teamData,setTeamData}) {
    
      console.log(teamData);
      const handleAddTeam=async ()=>{
        const response= await addTeamAPI(teamData)
        Swal.fire({
      title: 'success!',
      text: 'Do you want to continue',
      icon: 'success',
      confirmButtonText: 'Cool'

    })
    setValue(true);
    console.log(value);
    
      }
  return (
    <div>
        <Stack direction={'row'} justifyContent={'space-around'} padding={'50px'} height={'100vh'} sx={{opacity:0.9}}
              >
                
                <div className='p-5 d-flex flex-column gap-4 rounded'>
                  <Card className="mb-4 shadow"
                  sx={{
                  height: "500px",     
                  overflowY: "auto",  
                  padding: 2
                   }}
                  >
                <CardContent>
                  <Typography variant="h5">Add Team</Typography>
                  <form  className="mt-3">
                    <TextField
                      label="Team Name"
                      fullWidth
                      margin="normal"
                      required
                      onChange={(e)=>setTeamData({...teamData,teamDetails:{...teamData.teamDetails,teamName:e.target.value}})}
                    />
                    <TextField
                      label="City"
                      fullWidth
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamDetails:{...teamData.teamDetails,city:e.target.value}})}
                    />
                    <TextField
                      label="Coach Name"
                      fullWidth
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamDetails:{...teamData.teamDetails,coachName:e.target.value}})}
                    />
                    <TextField
                      label="Team Logo URL"
                      fullWidth
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamDetails:{...teamData.teamDetails,logoURL:e.target.value}})}
                    />
                   
                  </form>
                </CardContent>
                <CardContent>
                  <Typography variant="h5">Team status</Typography>
                  <form  className="mt-3">
                    <TextField
                      label="total matches played"
                       type="number"
                      fullWidth
                      required
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamStatus:{...teamData.teamStatus,matches:e.target.value}})}
                    />
                    <TextField
                      label="Total wins"
                      type="number"
                      fullWidth
                      required
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamStatus:{...teamData.teamStatus,wins:e.target.value}})}
                    />
        
                    <TextField
                      label="Total loose"
                      type='text'
                      fullWidth
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamStatus:{...teamData.teamStatus,loose:e.target.value}})}
                    >
                      
                    </TextField>
                    <TextField
                      label="Total draws"
                      fullWidth
                      margin="normal"
                      onChange={(e)=>setTeamData({...teamData,teamStatus:{...teamData.teamStatus,draws:e.target.value}})}
                    />
                   
                  <Button onClick={handleAddTeam} type="button" variant="contained" color="primary" fullWidth>
                     Add 
                    </Button>
                    
                  </form>
                </CardContent>
              </Card>
             
                </div>
              </Stack>
    </div>
  )
}

export default Form