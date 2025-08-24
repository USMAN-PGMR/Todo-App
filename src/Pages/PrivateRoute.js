import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'
import React, { useContext } from 'react'

export default function PrivateRoute({ Component }) {

  // 1st Method
  // const {authenticated} = useContext(AuthContext)
  // const {isAuthenticated}=authenticated


  //2nd Method
  // state ko spread keya ha AuthContext me to ab direct hi isAuthenticated mil jy ga
  const { isAuthenticated } = useContext(AuthContext)

  if (!isAuthenticated)
    return (<Navigate to="/auth/login" />)

  return (
    <Component />
  )
}
