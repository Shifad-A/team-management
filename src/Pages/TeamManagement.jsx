import React, { useState } from 'react'
import Header from '../Components/Header'
import Form from '../Components/Form'
import { Stack } from '@mui/material'
import Preview from '../Components/Preview'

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