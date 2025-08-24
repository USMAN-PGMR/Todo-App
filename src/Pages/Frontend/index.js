import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import NoPage404 from './NoPage404'

export default function index() {
  return (
    <>
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='*' element={<NoPage404/>} />
    </Routes>
    </>
  )
}
