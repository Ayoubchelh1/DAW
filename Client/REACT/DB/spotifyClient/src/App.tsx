import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Header from './components/PageStructure/Header/Header'
import Play from './Pages/Authenticated/Play'
import Profile from './Pages/Authenticated/Profile'
import Menu from './components/PageStructure/Menu/Menu'
import SongManagment from './Pages/Admin/SongManagment'


function App() {
  return (
    <BrowserRouter>
      <Header title="Spotify" user={'Ayoub'} />
      <Menu />
      <Routes>
        <Route path="/Play" element={<Play />}></Route>
        <Route path="/Profile" element={<Profile />}></Route>
        <Route path="/SongManagment" element={<SongManagment />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
