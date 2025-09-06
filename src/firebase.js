import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Configuration Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDHxLISJbYimZpgyr8UOAxL_M3WEqx482g",
  authDomain: "fitness-ia-7252d.firebaseapp.com",
  projectId: "fitness-ia-7252d",
  storageBucket: "fitness-ia-7252d.appspot.com",
  messagingSenderId: "258987160004",
  appId: "1:258987160004:web:8d292530e5f4bf58683491",
  measurementId: "G-B9VFY700N8"
};

// Initialisation de Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
