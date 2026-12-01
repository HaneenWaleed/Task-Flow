import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';
import "./styles/main.css";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <Header/>
    <Hero/>
    <Features/>
    <Footer/>
    {/* <Header/>
    <Hero/>
    <Features/>
    <Footer/> */}
  </React.StrictMode>
);

