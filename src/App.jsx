
import  './app.scss'
import Dock from './components/Dock'
import Nav from './components/nav'
import Github from './components/window/Github'
import Note from './components/window/Note'
import Spotify from './components/window/Spotify'
import Cli from './components/window/Cli'
import { useState } from 'react'



function App() {
 const [windowState,setWindowState]=useState({
  github: { open: false, minimized: false, maximized: false },
  note: { open: false, minimized: false, maximized: false },
  spotify: { open: false, minimized: false, maximized: false },
  cli: { open: false, minimized: false, maximized: false }
});

  return (
    <main>
      <Nav/>
      <Dock windowState={windowState} setWindowState={setWindowState}/>
      {windowState.github.open && !windowState.github.minimized && (
       <Github windowName="github" windowState={windowState} setWindowState={setWindowState} />
      )}

      {windowState.note.open && !windowState.note.minimized && (
        <Note windowName="note" windowState={windowState} setWindowState={setWindowState} />
      )}

      {windowState.spotify.open && !windowState.spotify.minimized && (
          <Spotify windowName="spotify" windowState={windowState} setWindowState={setWindowState} />
      )}

      {windowState.cli.open && !windowState.cli.minimized && (
        <Cli windowName="cli" windowState={windowState} setWindowState={setWindowState} />
      )}
    </main>
  )
}

export default App
