import { Box, Button, Card, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { addMatchAPI, deleteHistoryAPI, deleteMatchAPI, getHIstoryAPI, getMatchAPI } from '../services/allAPI'
import { Grid } from "@mui/material";

function MatchManagement() {
  useEffect(() => {getMatchAPI()}, []);
  const [scheduledMatch,setscheduledMatch]=useState([])
  const [matchData,setMatchData]=useState(
    {
      team1:'',
      team2:'',
      matchtime:'',
      venue:''
   }
  )
  const allMatches=async ()=>{
    const response=await getMatchAPI()
    setscheduledMatch(response.data)
  }
  useEffect(() => {allMatches()}, []);
  const [historyData, setHistoryData] = useState([])
  const getHistory = async () => {
    const response = await getHIstoryAPI(matchData)
    console.log(response);
    setHistoryData(response.data)

  }
  console.log(historyData);
  useEffect(() => { getHistory() }, [])

  const addMatch=async()=>{
      const response= await addMatchAPI(matchData)
      console.log(response);
      alert("match Added Successfully")
      setMatchData({})
      const res= await getMatchAPI()
      setscheduledMatch(res.data)
  }
const handleDelete=async (id)=>{
    const response= await deleteMatchAPI(id)
    console.log(response);
    
    allMatches()
}

 


  return (
    <div>
      <Grid
      container
      sx={{
        width: "100%",
        height: "100vh",
        flexWrap:'wrap'
      }}
    >
      <Grid
        item
        md={3}
        sx={{
           background: "#f5f5f5",
          p: 2,
          height: "100vh",     
          overflowY: "auto",   
          }}
      >
        <Box>
          <h2 className='p-3'>Sheduled matches</h2>
          <Box>
         <Stack direction={'column'} flexWrap={'wrap'}>
           {
            scheduledMatch.slice(0).reverse().map(item=>(
                <Card className='p-3 m-3'>
                  <Stack direction={'row'} justifyContent={'end'}>
                    <Button onClick={()=>handleDelete(item.id)}><img src="./bin.png" width={'20px'} alt="" /></Button>
                  </Stack>
            <Stack direction={'row'} justifyContent={'space-around'}>
                <div>
                  <img src={item.team1?.teamDetails?.logoURL} width={'50px'} alt="" />
                  <p>{item.team1?.teamDetails?.teamName}</p>
                </div>
                <div>
                  <h5>v/s</h5>
                </div>
                <div>
                   <img src={item.team2?.teamDetails?.logoURL} width={'50px'} alt="" />
                  <p>{item.team2?.teamDetails?.teamName}</p>
                </div>
            </Stack>
            <div>
              <h4 className='text-center'>{item.matchtime}</h4>
              <h5 className='text-center'>{item.venue}</h5>
            </div>
           </Card>
            ))
          }
         </Stack>

          </Box>
        </Box>
      </Grid>

      <Grid
        item
        md={9}
        sx={{ p: 2 }}
      >
         <h2 className='text-center m-5'>Schedule Match </h2>
      <Box marginX={'100px'} className='shadow rounded p-5' flexWrap={'wrap'}>
        <Stack direction={'row'} justifyContent={'center'} gap={'20px'} >
      <FormControl className='w-75' >
              <InputLabel>Team</InputLabel>
              <Select
                value={historyData?.teamDetails?.teamName}
                label="Team"
                onChange={(e) => setMatchData({...matchData,team1:e.target.value})}
              >
                {historyData.map((t, index) => (
                  <MenuItem key={index} value={t}>
                    <Stack direction={'row'}>
                      <img src={t.teamDetails.logoURL} width={'30px'} alt="" />
                      <p>{t.teamDetails.teamName}</p>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Typography variant='h6' >v/s</Typography>
            <FormControl className='w-75' >
              <InputLabel>Team</InputLabel>
              <Select
                value={historyData.teamDetails}
                label="Team"
                onChange={(e) => setMatchData({...matchData,team2:e.target.value})}
              >
                {historyData.map((t, index) => (
                  <MenuItem key={index} value={t}>
                     <Stack direction={'row'}>
                      <img src={t.teamDetails.logoURL} width={'30px'} alt="" />
                      <p>{t.teamDetails.teamName}</p>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
      </Stack>
      <Stack direction={'row'} justifyContent={'center'} padding={'30px'} marginRight={'40px'}>
        <Typography variant='h6' className='text-center m-2'>Match time : </Typography>
        <TextField className='w-55' type='datetime-local'
        onChange={(e) => setMatchData({...matchData,matchtime:e.target.value})}
        />
      </Stack>
      <Stack direction={'row'} justifyContent={'center'} padding={'30px'}>
        <Typography variant='h6' className='text-center m-2'>Venue: </Typography>
        <TextField className='w-50' type='vtext'
        onChange={(e) => setMatchData({...matchData,venue:e.target.value})}
        />
      </Stack>
      <Stack>
        <Button onClick={()=>addMatch(matchData)} className='btn btn-primary'>Schedule</Button>
      </Stack>
      </Box> 
      </Grid>
    </Grid>
      
    </div>
  )
}

export default MatchManagement

{/* <h2 className='text-center m-5'>Schedule Match </h2>
      <Box marginX={'100px'} className='shadow rounded p-5'>
        <Stack direction={'row'} justifyContent={'center'} gap={'20px'} >
      <FormControl className='w-25' >
              <InputLabel>Team</InputLabel>
              <Select
                value={historyData.teamDetails}
                label="Team"
                onChange={(e) => setTeam(e.target.value)}
              >
                {historyData.map((t, index) => (
                  <MenuItem key={index} value={t}>
                    <Stack direction={'row'}>
                      <img src={t.teamDetails.logoURL} width={'30px'} alt="" />
                      <p>{t.teamDetails.teamName}</p>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Typography variant='h6' >v/s</Typography>
            <FormControl className='w-25' >
              <InputLabel>Team</InputLabel>
              <Select
                value={historyData.teamDetails}
                label="Team"
                onChange={(e) => setTeam(e.target.value)}
              >
                {historyData.map((t, index) => (
                  <MenuItem key={index} value={t}>
                     <Stack direction={'row'}>
                      <img src={t.teamDetails.logoURL} width={'30px'} alt="" />
                      <p>{t.teamDetails.teamName}</p>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
      </Stack>
      <Stack direction={'row'} justifyContent={'center'} padding={'30px'} marginRight={'40px'}>
        <Typography variant='h6' className='text-center m-2'>Match time : </Typography>
        <TextField className='w-25' type='datetime-local'/>
      </Stack>
      <Stack direction={'row'} justifyContent={'center'} padding={'30px'}>
        <Typography variant='h6' className='text-center m-2'>Venue: </Typography>
        <TextField className='w-25' type='vtext'/>
      </Stack>
      <Stack>
        <Button className='btn btn-primary'>Schedule</Button>
      </Stack>
      </Box> */}