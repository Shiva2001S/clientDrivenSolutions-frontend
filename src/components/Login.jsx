import React from 'react'
import { app } from '../firebase';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useCookies } from 'react-cookie';
const auth = getAuth(app);
const Login = () => {
    const [cookies, setCookie, removeCookie] = useCookies(['email']);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handle = async (e) => {
        e.preventDefault();
        const data = await signInWithEmailAndPassword(auth, email, password);
        setCookie('email', email, {path : '/', maxAge : 60*60*12});
        console.log(data);
        navigate('/home');
    }
    return (
        <div>
            <form onSubmit={handle}>
                <input type="text" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} value={email} />
                <input type="text" placeholder='Enter your password' onChange={(e) => setPassword(e.target.value)} value={password} />
                <button type='submit'>Login</button>
            </form>
            <Link>Register</Link>
        </div>
    )
}

export default Login
