
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCEP_WQCnWXKFqHCxuthscfFSNfotjPWu",
  authDomain: "umi-ai-79463.firebaseapp.com",
  projectId: "umi-ai-79463",
  storageBucket: "umi-ai-79463.firebasestorage.app",
  messagingSenderId: "639410179618",
  appId: "1:639410179618:web:9131b34e76559e25a0047b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
