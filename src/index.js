// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';
// import ReactPWAInstallProvider from 'react-pwa-install';
// import * as serviceWorkerRegistration from './serviceWorkerRegistration';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <div className='tb'>
//   <React.StrictMode>
//     <ReactPWAInstallProvider>
//     <App />
//     </ReactPWAInstallProvider>
//   </React.StrictMode>
//   </div>
// );
// serviceWorkerRegistration.register();

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();



import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import ReactPWAInstallProvider from 'react-pwa-install';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import { BrowserRouter as Router} from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div className='tb'>
  <React.StrictMode>
    <ReactPWAInstallProvider>
    <Router>
    <App />
    </Router>
    </ReactPWAInstallProvider>
  </React.StrictMode>
  </div>
);
serviceWorkerRegistration.register();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
