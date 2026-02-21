import { initializeApp } from "firebase/app";
import { getRemoteConfig } from "firebase/remote-config";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHRBqb-Mj95Lpt-w0dYFYtvq1HQVM0Ips",
  authDomain: "mitf-portfolio.firebaseapp.com",
  projectId: "mitf-portfolio",
  storageBucket: "mitf-portfolio.firebasestorage.app",
  messagingSenderId: "119955037179",
  appId: "1:119955037179:web:a2c4c29b1b2e26e4c8895e",
  measurementId: "G-5HER23LR8C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Remote Config
const remoteConfig = getRemoteConfig(app);

remoteConfig.settings = {
  minimumFetchIntervalMillis: 5000, // 5 seconds for testing only
  fetchTimeoutMillis: 5000, // 5 seconds for testing only
};

export { remoteConfig };