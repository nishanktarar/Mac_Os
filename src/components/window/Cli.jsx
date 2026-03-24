import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import './cli.scss'

const Cli = ({windowName,windowState,setWindowState}) => {
  const commands = {
    echo: {
      description: 'Echo a passed string.',
      usage: 'echo <string>',
      fn: (...args) => args.join(' ')
    },
    about: {
      description: 'Display a short portfolio preview message.',
      usage: 'about',
      fn: () => 'I am Nishank, a frontend-focused developer building a macOS-style portfolio experience.'
    },
    skills: {
      description: 'Show sample skills.',
      usage: 'skills',
      fn: () => 'JavaScript, React, CSS, HTML, Vite, Node.js, scss, UI/UX'
    },
    projects: {
      description: 'List a few demo projects.',
      usage: 'projects',
      fn: () => [
        'Project 1: macOS Portfolio UI',
        'Project 2: Interactive terminal interface',
        'Project 3: Responsive dock and navigation',
      ]
    },
    contact: {
      description: 'Show contact details.',
      usage: 'contact',
      fn: () => 'Email: nishank@example.com | GitHub: https://github.com/nishank'
    }
  }

  return (
    <MacWindow  windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
          <div className="cli-window">
           <Terminal
            commands={commands}
            welcomeMessage={
              'Welcome to Nishamk\'s Portfolio CLI! Type help to see available commands.'
            }
            promptLabel={'nishank:~$'}
            promptLabelStyle={{ color: '#e9d648'}}/>
          </div>
    </MacWindow>
  )
}

export default Cli
