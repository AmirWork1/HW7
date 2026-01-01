import { useState } from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom";

import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import Header from './components/Header';
import StudenPage from './pages/StudenPage';
import AppContextProvider from './context/AppContext';

function App() {
  

  return (
    <AppContextProvider>

    <BrowserRouter>
      {/* header */}
      <Header />
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} /> */}
        <Route path="/" element={<StudenPage />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
        </AppContextProvider>
  )
}

export default App
