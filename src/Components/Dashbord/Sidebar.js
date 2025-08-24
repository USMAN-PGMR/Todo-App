import React, { useContext } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import { AuthContext } from '../../Context/AuthContext'
import swal from 'sweetalert'
import { signOut } from 'firebase/auth'
import { auth } from '../../Config/firebase'
import Dashbord from '../Dashbord'
// import Inbox from '../../Pages/Dashbord/Inbox'


export default function Sidebar() {
  const { isAuthenticated, dispatch } = useContext(AuthContext)

  const handleLogout = () => {
    swal({
      title: "Logout!",
      text: "Are you sure?",
      icon: "warning",
      buttons: ["cancel", "Logout"],
      // buttons: true,
      dangerMode: true,
    })
      .then((willDelete) => {
        if (willDelete) {
          // .then(()=>{
          signOut(auth)
          dispatch({ type: "LOGOUT" })
          // alert("loged ")
          // window.toastify("Loged out successfully","success")
          swal("Loged out successfully", {
            icon: "success", buttons: false, timer: 2000,
          });
          // })

        }

        console.log(isAuthenticated)
      })
      .catch((err) => {
        console.error(err)
        window.toastify("Something went wrong while loged out", "error")
      })
  }
  return (
    <>

      <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 btn1">
        <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-2 text-white min-vh-100">
          <h3

            className='my-2'
          ><i class="fa-regular fa-calendar-check"></i> {" "}
            <span className="fs-5  ms-2 d-none d-sm-inline">TODO</span>
          </h3>
          <hr className='text-light   w-100' />
          <ul
            className="nav nav-pills flex-column mb-auto align-items-center align-items-sm-start"
            id="menu"
          >
            {/* inbox */}
            <li className="nav-item mx-md-3 my-0 linkCustom mt-3 ">
              <Link to='/dashbord/home/'  style={{ textDecoration: 0, outline:'none',  }} className="nav-link    align-middle px-0 py-0">
                <i class="fa-solid fa-plus" style={{ color: '#48cae4' }}></i>{" "}
                <span className="ms-1 d-none d-sm-inline ">New</span>
              </Link>
            </li>
            {/* todo */}
            <li className="nav-item linkCustom  mx-md-3   ">
              <Link to='/dashbord/home/todo' className="nav-link align-middle px-0  ">
                <i class="fa-solid fa-star " style={{ color: 'yellow' }}></i>{" "}
                <span className=" d-none d-sm-inline ">Todo</span>
              </Link>
            </li>
            {/* upcoming */}
            <li className="nav-item mx-md-3 linkCustom">
              <Link to='/dashbord/home/upcoming' className="nav-link align-middle px-0 ">
                <i class="fa-regular fa-calendar-days" style={{ color: '#f08080' }}></i>{" "}
                <span className="ms-1 d-none d-sm-inline ">Upcoming</span>
              </Link>
            </li>
            {/* Anytime */}
            <li className="nav-item mx-md-3 linkCustom">
              <Link to='/dashbord/home/anytime' className="nav-link align-middle px-0 ">
                <i class="fa-brands fa-unity" style={{ color: '#73fbd3' }}></i>{" "}
                <span className="ms-1 d-none d-sm-inline ">Anytime</span>
              </Link>
            </li>

            
            {/* trash */}
            <li className="nav-item mx-md-3 linkCustom">
              <Link to='/dashbord/home/trash' className="nav-link align-middle px-0 ">
                <i class="fa-solid fa-trash" style={{ color: 'gray' }}></i>{" "}
                <span className="ms-1 d-none d-sm-inline ">Trash</span>
              </Link>
            </li>

          </ul>
          <hr className='w-100' />
          <div className="pb-2 linkCustom1  ">
            <Link className="nav-link align-middle px-0  " onClick={handleLogout} >
              <i class="fa-solid fa-arrow-right-from-bracket"></i>{" "}
              <span className="ms-1 d-none d-sm-inline ">Logout</span>
            </Link>
          </div>


        </div>
      </div>




    </>
  )
}
