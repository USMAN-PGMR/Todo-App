// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// uses
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvrssM1KRjur1pBDv62NKGv8OnH27yJHk",
  authDomain: "professional-todo-app.firebaseapp.com",
  projectId: "professional-todo-app",
  storageBucket: "professional-todo-app.appspot.com",
  messagingSenderId: "207048314080",
  appId: "1:207048314080:web:f67267bdd25fe94e265485",
  measurementId: "G-G33BZX32VX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const firestore = getFirestore(app);
const storage = getStorage(app);
// for use in otherfiles
export{auth,firestore,storage}