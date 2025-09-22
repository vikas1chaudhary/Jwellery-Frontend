import { useState } from 'react'

import './App.css'
import Landingpage from './Pages/Landingpage';
import Customj from './Pages/Customj';
import Engagement from './Pages/Engagement';
import Manufacturepage from './Pages/Manufacturepage';
import Contactpage from './Pages/Contactpage';



function App() {
  

  return (
    <>
      <Landingpage/>
      <Customj/>
      <Engagement/>
      <Manufacturepage />
      <Contactpage/>
    </>
  );
}

export default App
