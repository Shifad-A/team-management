import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Landing from './Pages/Landing'
import Choose from './Pages/Choose'
import TeamManagement from './Pages/TeamManagement'
import MatchManagement from './Pages/MatchManagement'
import Pnf from './Pages/Pnf'
import AddedTeams from './Pages/AddedTeams'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/choose" element={<Choose/>}/>
        <Route path="/team-mng" element={<TeamManagement/>}/>
        <Route path="/match-mng" element={<MatchManagement/>}/>
        <Route path="/added-team" element={<AddedTeams/>}/>
        <Route path="*" element={<Pnf/>}/>
      </Routes>
    </>
  )
}

export default App
