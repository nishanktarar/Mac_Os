import './dock.scss'

function Dock({windowState,setWindowState}) {
  return (
    <footer className='dock'>

      <div onClick={()=>{setWindowState(prev=>({...prev,github:{...(prev.github||{}),open:true,minimized:false}}))}} className="icon github">
        <img src="dock-icons/github.svg" alt="" />
      </div>

      <div onClick={() => window.open("https://accounts.google.com/AccountChooser?continue=https://calendar.google.com","_blank")} className="icon calender">
        <img src="dock-icons/calender.svg" alt="" />
      </div>

      <div onClick={()=>{window.open('https://in.linkedin.com/in/nishanktarar')}} className="icon link">
        <img src="dock-icons/link.svg" alt="" />
      </div>

      <div onClick={()=>{setWindowState(prev=>({...prev,note:{...(prev.note||{}),open:true,minimized:false}}))}} className="icon note">
        <img src="dock-icons/note.svg" alt="" />
      </div>

      <div onClick={()=>{setWindowState(prev=>({...prev,cli:{...(prev.cli||{}),open:true,minimized:false}}))}} className="icon cli">
        <img src="dock-icons/cli.svg" alt="" />
      </div>

      <div onClick={() => window.open("https://accounts.google.com/AccountChooser?continue=https://mail.google.com","_blank","noopener,noreferrer")} className="icon mail">
        <img src="dock-icons/mail.svg" alt="" />
      </div>

      <div onClick={()=>{setWindowState(prev=>({...prev,spotify:{...(prev.spotify||{}),open:true,minimized:false}}))}} className="icon spotify">
        <img src="dock-icons/spotify.svg" alt="" />
      </div>

    </footer>
  )
}

export default Dock