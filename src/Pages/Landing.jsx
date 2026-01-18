import React from 'react'
import Header from '../Components/Header'
import { Stack, Typography,Box, } from '@mui/material'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import AppFooter from '../Components/AppFooter';
Link

function Landing() {
  return (
    <div >
        <Header/>
        <section id='bgimg' className='m-3 rounded-4 '>
            <Stack direction='row' justifyContent='center' paddingTop={'200px'}  >
                    <Box>
                        <Typography varient="h1" sx={{fontSize:'24px', color:'white',fontWeight:'bold',}} >Where Every Match Begins with Perfect Teamwork</Typography>
                    <div>
                        <Link to='/choose'>
                        <Button variant="contained"
                    sx={{backgroundColor:'darkblue',fontWeight:'bold', marginLeft:'250px'}}
                    >Start</Button>
                        </Link>
                    </div>
                    </Box>
            </Stack>
        </section>
        <section className='vh-100 '>
           <Typography varient='h3' sx={{fontSize:'25px', fontWeight:'bold',textAlign:'center', margin:'20px'}} >AboutUs</Typography>
           <Stack direction='row' justifyContent='space-between' gap='150px' padding='50px'  margin='20px'>
            <Box backgroundColor='' >
              <h1 className='text-center '>TicTax</h1>
              <p className='text-start text-wrap '>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perspiciatis reiciendis commodi omnis, quaerat ut, minus quidem aliquam voluptates maiores vero voluptate iusto itaque voluptatibus, atque dolores numquam est nulla repellendus?
              Sed quia ducimus tempora expedita molestiae doloribus, et dolor corrupti accusamus cum repellat inventore quod sapiente, molestias reprehenderit quaerat! Unde voluptatem perspiciatis tempora, repellendus hic earum accusamus minus quidem a!
              Deserunt consectetur reiciendis adipisci molestiae provident recusandae vero minus? Est, quaerat praesentium. Perferendis, reprehenderit itaque. Excepturi a accusantium officia dolorem suscipit. Et eos fugiat perferendis minima totam itaque magnam veritatis..</p>
            </Box>
            <Box>
              <img id='aboutimg' src="https://cdn.pixabay.com/photo/2015/01/26/22/40/child-613199_640.jpg" width='500px'  alt="" />
            </Box>
           </Stack>
        </section>
        <section>
          <div className='m-5'>
            <h2>Comprehensive solutions for amateur and professional football leagues.</h2>
          <h5>Create and manage your teams easily, schedule matches, and track results all in one place.</h5>
          <Stack direction='row' gap={'20px'} marginTop='50px' >
            <Box className='bg-light p-3'>
              <h5>Create & Manage Teams</h5>
              <p>Add players, assign roles, and organize your squads effortlessly.</p>
            </Box>
            <Box className='bg-light p-3'>
              <h5>Schedule & Track Matches</h5>
              <p>Plan upcoming games, record results, and monitor team performance.</p>
            </Box>
            <Box className='bg-light p-3'>
              <h5>Generate Reports</h5>
              <p>Quickly download match or team summaries as PDF reports for easy sharing.</p>
            </Box>
          </Stack>
          </div>
        </section>
        <AppFooter/>
    </div>
  )
}

export default Landing