import React, { useEffect, useState } from 'react'
// import styles from '../styles/Task.module.css'
import axios from 'axios'
import { useCookies } from 'react-cookie';
const Task = ({task}) => {
  const [cookies, setCookie, removeCookie] = useCookies(['email']);
  const [flag, setFlag] = useState(false);
  const [newCotent, setNewCotent] = useState('');
  const handleEdit = async () => {
    if(cookies.email != task.email){
      console.warn('You are not authorized to delete the task');
      return;
    }
    let newEmail = task.email;
    const data = await axios.put(`http://localhost:80/update/${task.id}`, {newEmail, newCotent })
    setFlag(false);
  }

  const handleDelete = async ()=> {
    if(cookies.email != task.email){
      console.warn('You are not authorized to delete the task');
      return;
    }
    const data = await axios.delete(`http://localhost:80/update/${task.id}`);
  }
  return (
    <div>
    <div className='taskclass'>
      {task.content}
    </div>
    <div onClick={handleDelete}>X</div>
    {flag == true ? "" : <button onClick={()=>setFlag(true)}>Edit</button>}
    {flag == true ? <input placeholder='Enter the new cotent' onChange={(e) => setNewCotent(e.target.value)} value={newCotent} /> : ""}
    {flag == true ? <button onClick={handleEdit}>Done</button> : ""}
    </div>
  )
}

export default Task
