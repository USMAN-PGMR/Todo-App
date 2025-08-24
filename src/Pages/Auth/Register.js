import { auth, firestore } from "../../Config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState,useContext } from "react";
import { Link } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { AuthContext } from "../../Context/AuthContext";

// REGISTER------------
const initialState = {
  email: "",
  password: "",
  confirmPassword: "",
};
export default function Register() {

  const {dispatch}=useContext(AuthContext)

  const [state, setState] = useState(initialState);
  const [isProcessing, setIsprocessing] = useState(false);
  // ---handleChange----------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setState((s) => ({ ...s, [name]: value }));
  };
  // ---handleSubmit----------
  const handleSubmit = (e) => {
    e.preventDefault();
    let { email, password, confirmPassword } = state;

    console.log(email, password, confirmPassword);
    if(!window.isEmail(email)){
      return window.toastify('Enter Your Email Correctly','error')
    }
    if(!password.length ){
      return window.toastify("Please enter the password","error");
    }
    if(password.length < 6){
      return window.toastify("Password Should be atleast 6 Character","error");
    }
    if (confirmPassword !== password) {
      return window.toastify("Password doesn't match", "error");
    }
    setIsprocessing(true);
    // here will be the code of firebase start

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        let user = userCredential.user;
        window.toastify("You are registered successfully", "success");
        console.log ("user created")
        addDocument(user);
        console.log(user);
        // ...
      })
      .catch((error) => {
        window.toastify("Some thing wronge while creating user", "error");
        console.log(error);
        setIsprocessing(false);
      })
      //firebase close
      // .finally(() => {
      //   setIsprocessing(false);
      // });
  };


  // Add Documents-----------
  const addDocument = async (user) => {              //async() me user to use krna ha warna user.uid nhi mily gi
   try{
     // Add a new document in collection "cities"
     await setDoc(doc(firestore, "users", user.uid,), {
      firstName: "",
      // email:user.email,
      // passWord:user.password,
      uid:user.uid,
    });
    // window.toastify("A new Doc has been added successfully", "success");
    console.log('doc created')
    dispatch({type:"LOGIN",payload:{user}})

   }
   catch(error){
    console.log(error)
    window.toastify("Some thing wronge while creating Doc", "error");
   }
   setIsprocessing(false);

  };

  return (
    <div className="auth">
      <div className="container font-monospace ">
        <div className="row">
          <div className="col">
            <div className="card shadow-lg p-3 p-md-5">
              <h2
                className="text-center  mb-3 fw-bold"
                style={{ textShadow: " 2px 2px 2px black" }}
              >
                Register
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-12 mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      name="email"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Password"
                      name="password"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Confirm Password"
                      name="confirmPassword"
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12 mb-3">
                    <button
                      className="btn btn1 text-white font-monospace fw-bold w-100"
                      type="submit"
                      disabled={isProcessing}
                    >
                      {!isProcessing ? (
                        <span>Register</span>
                      ) : (
                        <div className="spinner spinner-grow spinner-grow-sm"></div>
                      )}
                    </button>
                  </div>
                </div>
              </form>
              <div className="row">
                <div className="col">
                  <div className="mb-0 text-center">
                    Already have an account?
                    <Link to="/auth/login" className="btn btn-link">
                      Login
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
