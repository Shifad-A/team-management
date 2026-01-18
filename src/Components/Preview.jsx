import React, { useEffect, useState } from 'react'
import {
  Stack,
  Typography,
  Paper,
  Button,
} from "@mui/material";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import { addHistoryAPI } from '../services/allAPI';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function Preview({teamData}) {
    const handleDownload=async ()=>{
        //to get the content as a div
        console.log(document.getElementById('result'));
        //to convert canvas from the div
        const canvas= await html2canvas(document.getElementById('result'),{scale:3})
        console.log(canvas);//it returns a promise
        // convert canvas to image usong toDataURL
        const imageData=canvas.toDataURL('image/png');
        console.log(imageData);
        // pdf generation using jspdf
        const pdf=new jsPDF('p','mm','a4')
        // define width and height
        const pdfWidth=pdf.internal.pageSize.getWidth()
        const pdfHeight=(canvas.height*pdfWidth)/canvas.width
        //add image to pdf
        pdf.addImage(imageData,'PNG',0,0,pdfWidth,pdfHeight);
        //save pdf
        pdf.save('team.pdf')
      }
    const {teamDetails,teamStatus}=teamData
    const [teamId,setTeamId]=useState('')
    const [updatedData,setUpdatedData]=useState([])
    console.log(teamData);
    const handleAddHIstory=async()=>{
        const response= await addHistoryAPI(teamData)
        setTeamId(response.data.id)
        console.log(response);
        alert("Team Added successfully")
    }
     const handleUpdatedData=(data)=>{
        setUpdatedData(data)
      }
      console.log(updatedData);
      
    
      useEffect(()=>{
        if(updatedData){
          setUpdatedData(updatedData)
        }
      }
          ,[updatedData])
          const fixURL = (url) => {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return "https://" + url;
  }
  return url;
};
    
  return (
    <div>
        
        <Stack direction={'row'} justifyContent={'space-between'} >
            <Button onClick={handleAddHIstory}>Add to list</Button>
            <Link to='/added-team'>
            <Button>View Added List</Button>
            </Link>
        </Stack>
        <Stack direction={'row'} justifyContent={'space-between'}>
                <Button onClick={handleDownload}><img src="./download.png" alt="" width={'30px'} /></Button>
                <Edit teamId={teamId} onUpdate={handleUpdatedData}/>
          </Stack>
      <Stack direction={'row'} justifyContent={'center'}>
        <Paper
        id="result"
        elevation={3}
        sx={{
          width: 430,
          minHeight: 300,
          p: 4,
          borderRadius: 3,
        }}
        >
             
          <div className='d-flex justify-content-center p-3'>
            <img src={fixURL(teamData.teamDetails.logoURL)} width={'100px'} alt="team logo" />
          </div>
          <Typography vlaue={teamDetails.teamName} variant='h4' className='text-center'>{updatedData && updatedData?.teamDetails?.teamName ? updatedData.teamDetails.teamName:teamDetails.teamName ? teamDetails.teamName:"Team Name"}</Typography>
          <div className='d-flex flex-column text-center gap-3 p-3'>
            <Typography> <b>coach:{updatedData && updatedData?.teamDetails?.coachName ? updatedData.teamDetails.coachName:teamDetails.coachName ? teamDetails.coachName:""}</b></Typography>
            <Typography> <b>city/country:{updatedData && updatedData?.teamDetails?.city ? updatedData.teamDetails.city:teamDetails.city ? teamDetails.city:""}</b></Typography>
          </div>
          <Typography variant='h5' className='my-5'>Team Status: </Typography>
          <div className='d-flex  justify-content-between '>
            <div>
             <p> <b>Total mtches played: {updatedData && updatedData?.teamStatus?.match ? updatedData.teamStatus.match:teamStatus.match ? teamStatus.match:""}</b></p>
            <p><b>Total wins: {updatedData && updatedData?.teamStatus?.wins ? updatedData.teamStatus.wins:teamStatus.wins ? teamStatus.wins:""}</b></p>
            </div>
            <div>
             <p> <b>Total loose: {updatedData && updatedData?.teamStatus?.loose ? updatedData.teamStatus.loose:teamStatus.loose ? teamStatus.loose:""}</b></p>
            <p><b>Total draws:{updatedData && updatedData?.teamStatus?.draws ? updatedData.teamStatus.draws:teamStatus.draws ? teamStatus.raws:""}</b></p>
            </div>
          </div>
         
        </Paper>
      </Stack>
    </div>
  )
}

export default Preview