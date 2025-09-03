import { useState } from 'react'
import './App.css';
import { Link, redirect, Route, Routes, useNavigate } from 'react-router'
import { useEffect } from 'react';
import { useCookies } from 'react-cookie';
import Home from './components/Home';
import Register from './components/register';
import Login from './components/login';

function App() {
  const [cookies, setCookie, removeCookie] = useCookies(['email']);
  return (
    <>   
      {cookies.email ? "" : <button>
        <Link to={'/login'}>Login</Link>
      </button> }
      {cookies.email ? "" : <button>
        <Link to={'/register'}>Register</Link>
      </button>}
      <Routes>
        <Route exact='true' path='/' element={<App />} />
        <Route exact='true' path='/home' element={<Home />} />
        <Route exact path='/login' element={<Login />} />
        <Route exact path='/register' element={<Register />} />
      </Routes>
    </>
  )
}

export default App
