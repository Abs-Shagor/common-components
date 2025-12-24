import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// just change the firebaseConfig for new project
const firebaseConfig = {
  apiKey: "AIzaSyDRDrxMvS3PNLCizHuITdGDkaGgme_FuTA",
  authDomain: "common-components-78e91.firebaseapp.com",
  projectId: "common-components-78e91",
  storageBucket: "common-components-78e91.firebasestorage.app",
  messagingSenderId: "1081762497462",
  appId: "1:1081762497462:web:d2abcc62ba8cbe3096b717"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;

