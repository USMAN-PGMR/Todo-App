import React from 'react'
import Sidebar from '../../Components/Dashbord/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Anytime from './Anytime'
// import LogBook from './LogBook'
// import Somebody from './Somebody'
import Todo from './Todo'
import Trash from './Trash'
import Upcoming from './Upcoming'
import Addnew from './Addnew'


// const Inbox1 =()=> <Inbox/>

export default function Home() {
  return (
    <>
      <div className="container-fluid " id='root'>
        <div className="row flex-nowrap">
          <Sidebar />

      
        {/* content / data */}
        <div className="col py-3 ">
          {/* <p>jhjhjhj</p> */}
          {/* <main> */}

          <Routes>
            <Route path='/' element={<Addnew />} />
            <Route path='/anytime' element={<Anytime />} />
            <Route path='/todo' element={<Todo />} />
            <Route path='/trash' element={<Trash />} />
            {/* <Route path='/somebody' element={<Somebody />} /> */}
            <Route path='/upcoming' element={<Upcoming />} />
            {/* <Route path='/logbook' element={<LogBook />} /> */}
          </Routes>
          {/* </main> */}

        </div>
        </div>
      </div>
      {/* <div>Home</div> */}
    </>
  )
}
