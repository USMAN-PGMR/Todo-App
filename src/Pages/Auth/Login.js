import { auth } from '../../Config/firebase'
import { AuthContext } from '../../Context/AuthContext'
import {  signInWithEmailAndPassword } from 'firebase/auth'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


const initialState={
  email:"",
  password:""
}
export default function Login() {

  const dispatch=useContext(AuthContext)
  const navigate=useNavigate()
  
  const [state,setState]=useState(initialState)
  const [isProcessing,setIsprocessing]=useState(false)


  const handleChange=e=>{
    
    const {name,value}=e.target
    
    setState(s=>({...s,[name]:value}))
    // OR 
    // setState(s=>({...s,[e.target.name]:e.target.value}))
  }
  // ---handleSubmit----------
  const handleSubmit=e=>{
    e.preventDefault()
    let {email,password}=state
    
    console.log(email,password)
    
    setIsprocessing(true)
    // here will be the code of firebase start
    
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    window.toastify("Loged in successfully","success");
    console.log(user.uid)
    dispatch({type:"LOGIN",payload:{user}})
    navigate("/dashboard/home")
    // ...
  })
  .catch((error) => {
    // window.toastify("Some thing wronge while creating user","error");
    console.log(error)
  })
//firebase close
.finally(()=>{
  setIsprocessing(false)

})

}
  
  
  return (
    <div className=' auth'>

      <div className="container font-monospace">
        <div className="row">
          <div className="col">
            <div className="card shadow-lg p-3 p-md-5">
              <h2 className="text-center mb-3 fw-bold" style={{textShadow:" 2px 2px 2px black"}}>Login</h2>
              <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-12 mb-3">
                  <input type="email" className='form-control' placeholder='Email' name='email' onChange={handleChange} />
                </div>
                <div className="col-12 mb-3">
                  <input type="password" className='form-control' placeholder='Password' name='password' onChange={handleChange} />
                </div>
                
                <div className="col-12 mb-3">
                  <button className='btn btn1 text-white font-monospace fw-bold w-100' type='submit' disabled={isProcessing}>
                    {!isProcessing
                    ?<span>Login</span>
                    : <div className="spinner spinner-grow spinner-grow-sm"></div>
                  }
                  </button>
                </div>
                <div className="row">
                      <div className="col">
                        <div className="mb-0 text-center">Need an account?<Link to='/auth/register'className="btn btn-link" >Register</Link></div>
                      </div>
                    </div>
              </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      </div>
      
  );
}

