import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Header from './components/PageStructure/Header/Header'
import Play from './Pages/Authenticated/Play'
import Profile from './Pages/Authenticated/Profile'
import Playlists from './Pages/Authenticated/Playlists'
import Menu from './components/PageStructure/Menu/Menu'
import SongManagment from './Pages/Admin/SongManagment'
import PlaylistManagment from './Pages/Admin/PlaylistManagment'
import ArtistManagment from './Pages/Admin/ArtistManagment'
import UserManagment from './Pages/Admin/UserManagment'
import HistoryManagment from './Pages/Admin/HistoryManagment'


function App() {
  return (
    <BrowserRouter>
      <Header title="Spotify" user={'Ayoub'} />
      <Routes>
        <Route path="/" element={<Menu />}></Route>
        <Route path="/Usuari" element={<Menu />}></Route>
        <Route path="/Admin" element={<Menu />}></Route>
        <Route path="/Play" element={<><Menu /><Play /></>}></Route>
        <Route path="/Profile" element={<><Menu /><Profile /></>}></Route>
        <Route path="/Playlists" element={<><Menu /><Playlists /></>}></Route>
        <Route path="/SongManagment" element={<><Menu /><SongManagment /></>}></Route>
        <Route path="/PlaylistManagment" element={<><Menu /><PlaylistManagment /></>}></Route>
        <Route path="/ArtistManagment" element={<><Menu /><ArtistManagment /></>}></Route>
        <Route path="/UserManagment" element={<><Menu /><UserManagment /></>}></Route>
        <Route path="/HistoryManagment" element={<><Menu /><HistoryManagment /></>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
