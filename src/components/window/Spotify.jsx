import React from 'react'
import MacWindow from './MacWindow'
import './spotify.scss'

const Spotify = ({windowName,windowState, setWindowState}) => {
  return (
   <MacWindow  windowName={windowName} windowState={windowState} setWindowState={setWindowState} width="30vw" height="60vh">
         <div className="spotify-window">
            <iframe data-testid="embed-iframe" style={{ borderRadius: '12px' }} src="https://open.spotify.com/embed/album/4TJCkEg2d87LQ6CLjbmXee?utm_source=generator" width="100%" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
         </div>
   </MacWindow>
  )
}

export default Spotify
