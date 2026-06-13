
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";


const firebaseConfig = {
    apiKey: "AIzaSyBuiY6PFOSNcayHEkH-xX4ESzOgMpA5f-8",
    authDomain: "coffeeshop-a9feb.firebaseapp.com",
    projectId: "coffeeshop-a9feb",
    storageBucket: "coffeeshop-a9feb.firebasestorage.app",
    messagingSenderId: "720144157281",
    appId: "1:720144157281:web:5e63a9431c630fd44ef820",
    measurementId: "G-CY4NQS9F40"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { app, auth };