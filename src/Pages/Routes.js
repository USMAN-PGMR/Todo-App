import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Frontend from './Frontend'
import Dashbord from './Dashbord'
import Auth from './Auth'
import { AuthContext } from '../Context/AuthContext'
import PrivateRoute from './PrivateRoute'
import NoPage404 from './Frontend/NoPage404'

export default function Index() {
  const { isAuthenticated } = useContext(AuthContext)
  console.log('isAuthenticated', isAuthenticated)
  return (
    <Routes>
      <Route path='/*' element={<Frontend />} />
      <Route path='/auth/*' element={!isAuthenticated ? <Auth /> : <Navigate to="/dashbord/home" />} />
      <Route path='/dashbord/*' element={<PrivateRoute Component={Dashbord} />} />
      {/* <Route path='/auth/*' element={<Auth/>} /> */}

      <Route path='*' element={<NoPage404/>} />
    </Routes>
  )
}
