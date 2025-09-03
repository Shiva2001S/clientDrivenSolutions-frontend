import React, { useEffect, useState } from 'react'
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router';
import axios from 'axios';
import Task from './Task';

const Home = () => {
  const navigate = useNavigate();
    const [cookies, setCookie, removeCookie] = useCookies(['email']);
    const [tasks, setTasks] = useState([]);
    const [count, setCount] = useState(0)
    useEffect( ()=>{
      if(!cookies.email){
        navigate('/');
      }

      axios.get("http://localhost:80/view").then((data) => {
        console.log("log data is ", data.data.data);
        console.log("log data is 2 ", data);
        console.log("log data is 3 ", data.data);
        let arr = data.data.data;
        console.log('arr ', arr);
        
        setTasks(arr);
        console.log(tasks);
      }).
      catch((err)=>{
        console.log(err);
        
      });
    }, [])
    
  return (
    <div>
      {tasks?.map((t)=>(
        <Task task={t} key={t.id} />
      ))}
    </div>
  )
}

export default Home
