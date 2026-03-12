import { Box, Button, Modal, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { getTeamAPI, updateTeamAPI } from '../services/allAPI';



const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 500,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    height: "500px",
    overflowY: "auto",
    padding: 2
};

function Edit({ teamId, onUpdate }) {
    const [teamData, setTeamData] = useState({
        id: "",
        teamDetails: {
            teamName: "",
            city: "",
            coachName: "",
            logoURL: ''
        },
        teamStatus: {
            matches: '',
            wins: '',
            draws: '',
            loose: '',
        }
    })
    console.log(teamData);

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const getTeamById = async (id) => {
        console.log(id);
        
        const response = await getTeamAPI(id)
        console.log(response);
        
        setTeamData(response.data)
    }

    useEffect(() => {
        getTeamById(teamId, onUpdate)
    }, [teamId])

    const handleUpdate = async (teamId) => {
        const response = await updateTeamAPI(teamId, teamData);
        console.log(response)
        onUpdate(response.data)
        alert('Team updated successfully')

    }
    return (
        <div>
            <Button onClick={handleOpen}><img src="./edit (2).png" alt="" width='30px' /></Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Team Details :
                    </Typography>
                    <form className="mt-3">
                        <TextField
                            label="Team Name"
                            fullWidth
                            margin="normal"
                            required
                            value={teamData?.teamDetails?.teamName}
                            onChange={(e) => setTeamData({ ...teamData, teamDetails: { ...teamData.teamDetails, teamName: e.target.value } })}
                        />
                        <TextField
                            label="City"
                            fullWidth
                            margin="normal"
                            value={teamData?.teamDetails?.city}
                            onChange={(e) => setTeamData({ ...teamData, teamDetails: { ...teamData.teamDetails, city: e.target.value } })}
                        />
                        <TextField
                            label="Coach Name"
                            fullWidth
                            margin="normal"
                            value={teamData?.teamDetails?.coachName}
                            onChange={(e) => setTeamData({ ...teamData, teamDetails: { ...teamData.teamDetails, coachName: e.target.value } })}
                        />
                        <TextField
                            label="Team Logo URL"
                            fullWidth
                            margin="normal"
                            value={teamData?.teamDetails?.logoURL}
                            onChange={(e) => setTeamData({ ...teamData, teamDetails: { ...teamData.teamDetails, logoURL: e.target.value } })}
                        />
                    </form>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Team Status :
                    </Typography>
                    <form className="mt-3">
                        <TextField
                            label="total matches played"
                            type="number"
                            fullWidth
                            required
                            margin="normal"
                            value={teamData?.teamStatus?.matches}
                            onChange={(e) => setTeamData({ ...teamData, teamStatus: { ...teamData.teamStatus, matches: e.target.value } })}
                        />
                        <TextField
                            label="Total wins"
                            type="number"
                            fullWidth
                            required
                            margin="normal"
                            value={teamData?.teamStatus?.wins}
                            onChange={(e) => setTeamData({ ...teamData, teamStatus: { ...teamData.teamStatus, wins: e.target.value } })}
                        />
                        <TextField
                            label="Total loose"
                            type='text'
                            fullWidth
                            margin="normal"
                            value={teamData?.teamStatus?.loose}
                            onChange={(e) => setTeamData({ ...teamData, teamStatus: { ...teamData.teamStatus, loose: e.target.value } })}
                        >
                        </TextField>
                        <TextField
                            label="Total draws"
                            fullWidth
                            margin="normal"
                            value={teamData?.teamStatus?.draws}
                            onChange={(e) => setTeamData({ ...teamData, teamStatus: { ...teamData.teamStatus, draws: e.target.value } })}
                        />
                        <Button fullWidth onClick={() => handleUpdate(teamId)} >update</Button>
                    </form>

                </Box>
            </Modal>

        </div>
    )
}

export default Edit