import React from 'react'
import Header from '../Components/Header'
import { Box, Stack,Button, Card } from '@mui/material'
import { Link } from 'react-router-dom'

function Choose() {
  return (
    <div>
      <Header/>
      <Stack direction='row'gap={'20px'} padding={'100px'} textAlign={'center'} >
       <Card className='p-5'>
        <img src="./team.png" width='50px' alt="" />
        <h3 className='mb-3'>Team management </h3>
          <h5>Efficiently organize, manage, and coordinate your team in one place. </h5>
          <Link to='/team-mng'>
            <Button className='bg-primary text-light'>start</Button>
          </Link>
       </Card>
       <Card className='p-5'>
        <img src="./puzzle.png" width='50px' alt="" />
        <h3 className='mb-3'>Mathch management</h3>
          <h5> Streamline match scheduling, updates, and performance tracking.</h5>
          <Link to='/match-mng'>
            <Button className='bg-primary text-light'>start</Button>
          </Link>
       </Card>
      </Stack>
    </div>
  )
}

export default Choose