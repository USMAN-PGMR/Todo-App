import React, { useContext, useState } from 'react'
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { AuthContext } from '../../Context/AuthContext';
// import { async } from '@firebase/util';
import { firestore } from '../../Config/firebase';

const initialState = {
  title: "",
  location: "",
  discription: "",
  time:'',
}

// const clearInput=()=>{
//  initialState.value=""
// }

export default function Addnew() {

  const [state, setState] = useState(initialState)
  const [isProcessing, setisProcessing] = useState(false)

  const { user } = useContext(AuthContext)

  //--------Handle Change-----------
  const handleChange = e => {
    setState(s => ({ ...s, [e.target.name]: e.target.value }))
  }


  // ----------Handle Submit---------
  const handleSubmit = e => {
    e.preventDefault();

    let { title, location,time, discription } = state

    title = title.trim()
    location = location.trim()
    discription = discription.trim()
    time= time.trim()

    if (!title) {
      return window.toastify('Please enter your title', 'error')
    }
    if (title.length < 3) {
      return window.toastify('Title should be atleast 3 character', 'error')
    }
    if (!location) {
      return window.toastify('Please enter the location', 'error')
    }
    if (!time) {
      return window.toastify('Please set the time', 'error')
    }
    if (!discription) {
      return window.toastify('Please enter the discription', 'error')
    }
    if (discription.length < 10) {
      return window.toastify('Your discription is too short', 'error')
    }


    // let formData={title,location,discription,

    // dateCreated:serverTimestamp(),
    // id:window.geRandomId(),
    // status:"active",
    // createdBy:{
    //   email:user.email,
    //   uid:user.uid
    // }}                        //OR

    let formData = { title, location,time, discription }

    formData.dateCreated = serverTimestamp()
    formData.id = window.geRandomId()
    formData.status = "active"
    formData.createdBy = {
      email: user.email,
      uid: user.uid
    }

    // console.log(state)
    createDocument(formData)
  }


  //----------------Create Document----------------
  const createDocument = async (formData) => {
    // console.log(formData)
    setisProcessing(true)
    try {
      await setDoc(doc(firestore, "Todos", formData.id), formData);
      window.toastify("Todo has been added successfully", "success")
      setState(initialState)
      // clearInput()
    } catch (err) {
      console.error(err)
      window.toastify("Something went wrong! Todo isn't added", "error")
    }
    // setState(initialState)

    setisProcessing(false)
  }


  return (
    <>
      <div className="container  addTodo ">
        <div className="row">
          <div className="col">
            <h3>New</h3>
            {/* <p>Here Your Can Add New Todo According to Your Requirements</p> */}
          </div>
        </div>
        <hr className='mb-4' />
        <div className="row py-sm-auto py-md-5 " >
          <div className="col" >
            <div className="row">
              <h1 className="text-center" style={{ textShadow: "1px 2px 2px black" }}>Add Todo</h1>
            </div>
            <div className="card border border-0 py-3 mt-3">
              <form onSubmit={handleSubmit}>
                <div className="row p-4">
                  <div className="col">
                    <div className="row">
                    <div className="col-12 col-md-6 mb-3">
                      <input type="text" name="title" className='form-control' placeholder='Enter Title' value={state.title} onChange={handleChange} />
                    </div>
                    <div className="col-12 col-md-6 mb-3">
                      <input type="text" name="location" className='form-control' placeholder='Enter Location' value={state.location} onChange={handleChange} />
                    </div>
                    </div>
                    <div className="col-12 mb-3 ">
                      <input type="date"   name="time" className='textbox-n form-control' placeholder="Set Date"  value={state.time} onChange={handleChange} />
                    </div>
                    
                    <div className="col-12  mb-4">
                      <textarea type="text" name="discription" className='form-control' rows='3' placeholder='Enter the discription' value={state.discription} onChange={handleChange} />
                    </div>
                    <div className="row  ">
                      <div className="col-12 col-md-6 offset-md-3 text-center">
                        <button className='btn  w-100 text-white btn1 border border-0' disabled={isProcessing}>
                          {!isProcessing ? "Add Todo" : <div className='spinner spinner-border spinner-border-sm'></div>}
                        </button>

                      </div>
                    </div>
                  </div>

                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
