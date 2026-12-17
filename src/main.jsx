import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './style.css';
import Navbar from "./compenents/navbar.jsx";
import landing from "/assets/landing.png";
import LoginModalButton from "./compenents/login.jsx";
import Header from "./compenents/header.jsx";
import Statistics from './compenents/statistics.jsx';
import Reviews from './compenents/reviews.jsx';
import Numbers from './compenents/numbers.jsx';
import Footer from './compenents/footer.jsx';
import { useState } from 'react';

export default function App() {
   const [isLoginOpen, setIsLoginOpen] = useState(false);
  return (
     <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      
       <Navbar onOpenLogin={() => setIsLoginOpen(true)} />

       <main className="w-full max-w-7xl mx-auto px-6 pt-16">
    <div className="flex flex-row items-center justify-between gap-12 mb-24">
            <div className="flex flex-col space-y-6 w-1/2 text-left">
    <p className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 leading-tight">
            Gain more <br />
            knowledge <br />
            in less time
          </p>
   <p className="text-lg text-gray-600 leading-relaxed">
            Great summaries for busy people, <br />
            individuals who barely have time to read, <br />
            and even people who don’t like to read.
          </p>
           <LoginModalButton 
           isOpen={isLoginOpen}
              onOpen={() => setIsLoginOpen(true)}
              onClose={() => setIsLoginOpen(false)}
           />
          </div>
          <div className="w-1/2 flex justify-end">
        <img 
          src={landing} 
          alt="Landing" 
          className="w-full h-auto"
          style={{
    mixBlendMode: 'multiply',
     filter: 'contrast(1.) brightness(0.96)',
  }}
        />
      
        </div>
      </div>
      <Header />
      <Statistics />
      <Reviews />
      <Numbers />   
      <Footer />   
      </main>
      </div>
  );
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App/>
    </BrowserRouter>
  </StrictMode>
);