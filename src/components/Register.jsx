import React from 'react'
import { app } from '../firebase';
import {createUserWithEmailAndPassword, getAuth} from 'firebase/auth';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCookies } from 'react-cookie';

const auth = getAuth(app);
const Register = () => {
  const [cookies, setCookie, removeCookie] = useCookies(['email']);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const handle = async (e) => {
        e.preventDefault();
        const data = await createUserWithEmailAndPassword(auth, email, password);
        setCookie('email', email, {path : '/', maxAge : 60*60*12});
        console.log(data);  
        navigate('/home');
    }
  return (
    <div>
      <form onSubmit={handle}>
        <input type="text" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} value={email} />
        <input type="text" placeholder='Enter your password' onChange={(e) => setPassword(e.target.value)} value={password} />
        <button type='submit'>Register</button>
      </form>
    </div>
  )
}

export default Register
