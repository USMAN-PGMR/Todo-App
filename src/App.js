// import logo from './logo.svg';
import './App.scss';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import './Config/global'
// import '../node_modules/react-toastify/dist/'

import Routes from './Pages/Routes';
import { BrowserRouter } from 'react-router-dom';
import AuthContextProvider from './Context/AuthContext';
import { ToastContainer } from 'react-toastify';
import { useState } from 'react';
import Loader from './Components/Frontend/Loader/Loader';
// import { ToastContainer } from '../node_modules/react-toastify/dist/';

function App() {
  const [isLoading, setIsLoading] = useState(true)

  setTimeout(() => {
    setIsLoading(false)
  }, 3000);
  return (
    <>
    {
        isLoading ?
          <Loader/>
          :
          (
    <AuthContextProvider>

    <BrowserRouter>
    <Routes/>
    <ToastContainer
        position="bottom-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        />
    </BrowserRouter>
    
    </AuthContextProvider>
      )
    }
    </>
  );
}

export default App;
