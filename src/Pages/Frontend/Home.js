import React, { useEffect, useState } from 'react'
import Navbar from '../../Components/Frontend/Header/Navbar'
import Footer from '../../Components/Frontend/Footer/Footer'
import { Link } from 'react-router-dom'
import img from '../../assets/togoImg.jpg'
export default function Home() {
  
  return (
    <>
    <Navbar/>
    <main>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-6 mt-3 mt-md-0 ">
            <img  src={img} alt="" className='w-100 content animated ' />
          </div>
          <div className="col-12 col-md-6 px-5">
          <div className="row  ">
            <div className="col content animated">
              <h1 className="  mt-5  " style={{ textShadow: "1px 2px 2px black" }} >
                Organized Your Task
                 & life
              </h1>
              <h5 className="pt-4   ">
                "Add your tasks, Organize your life & Achieve more every day"
              </h5>
              <h6 style={{color:"GrayText"}} className=''>Become focused, organized, and calm with us. The world’s #1 task manager and to-do list app.Your to-do lists are automatically sorted into your accout/profile . So, click on the button end continue the process</h6>
            </div>

          </div>
          <div className="row my-4 ">
            {/* <div className="col-4"></div> */}
            <div className="col-8 offset-2 col-md-6 offset-md-3">

              <Link to="auth/register" className="btn my-animation rounded-pill py-2  border border-0 btn1 w-100 fw-bold text-white  m-0 ">Get Started &#8594;</Link>
            </div>
            {/* <div className="col-4"></div> */}
          </div>
          </div>
        </div>
      </div>
    </main>
    <Footer/>
    </>
  )
}
