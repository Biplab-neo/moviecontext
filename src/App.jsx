import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Watchlistpage } from '../pages/watchlistpage'

import { Movie } from '../pages/home'

function App() {



  return (
    <>
      <h1>hello</h1>
      <Movie/>
      <Watchlistpage/>
    </>
  )
}

export default App
