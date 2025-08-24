import React from 'react'
import Home from './Home'
import { Route, Routes } from 'react-router-dom'
import NoPage404 from '../Frontend/NoPage404'

export default function Index() {
  return (
    <>
    {/* <main> */}

    <Routes>
      <Route path='home/*' element={<Home/>}/>
      <Route path='*' element={<NoPage404/>}/> 
      {/* <Route path='inbox' element={<Inbox/>}/> */}
    </Routes>
    {/* </main> */}
    </>
    
  )
}
