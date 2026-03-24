import React from 'react'
import { Rnd } from 'react-rnd'
import './window.scss'

const MacWindow = ({children,width="40vw",height="40vh",windowName,windowState,setWindowState}) => {
  return (
     <Rnd
  key={windowState[windowName].maximized ? "max" : "default"}
  default={{
    width: width,
    height: height,
    x: 100,
    y: 100
  }}
  size={windowState[windowName].maximized ? { width: "100vw", height: "100vh" } : undefined}
  position={windowState[windowName].maximized ? { x: 0, y: 0 } : undefined}
  enableResizing={!windowState[windowName].maximized}
  disableDragging={windowState[windowName].maximized}
>
    <div className={`window ${windowState[windowName].maximized ? "maximized" : ""}`}>

       <div className="nav">
        <div className="dots">
            <div onClick={()=>setWindowState(prev=>({...prev,[windowName]:{open:false,minimized:false,maximized:false}}))} className="dot red"></div>
            <div onClick={() =>setWindowState(prev => ({...prev,[windowName]: {...prev[windowName], minimized: true}}))}  className="dot yellow"></div>
           <div onClick={()=>setWindowState(prev=>({...prev,[windowName]:{...prev[windowName],minimized:false,maximized:!prev[windowName].maximized}}))} className="dot green"></div>
        </div>
        <div className="title"><p>nishanktarar - abc</p></div>
       </div>
       <div className="main-content">
        {children}
       </div>
    </div> 
    </Rnd>
  )
}

export default MacWindow
