import React, {useState} from 'react';
import {v4 as uuidv4} from 'uuid';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate=useNavigate();
  const [roomId, setRoomId]=useState('');
  const [userName, setUserName]=useState('');


  const createNewRoom=(e)=>{
    e.preventDefault();
    const id=uuidv4();
    setRoomId(id);
    toast.success('Created a new room')
  

  }
  const joinRoom=()=>{
    if(!roomId || !userName){
      toast.error("Room ID and Username are required")
      return
    }
    navigate(`/editor/${roomId}`,{
      state:{
        userName
      },
    } )
  };
  const handleInputEnter=(e)=>{
    if(e.code==='Enter'){
      joinRoom();
    }
  };
  return (
    <div className='homePageWrapper'>
        <div className='formWrapper'>
            <img className='homeLogo' src='/code-sync.png' alt='code-sync-logo'/>
            <h4 className='mainLabel'>Paste invitation ROOM ID </h4>
            <div className='inputGroup'>
              <input type="text" className='inputBox' placeholder='ROOM ID' value={roomId} 
              onChange={(e)=>setRoomId(e.target.value)} 
              onKeyUp={handleInputEnter}
              
              />
              <input type="text" className='inputBox' placeholder='UserName'
              onChange={(e)=>setUserName(e.target.value)}
              value={userName}
              onKeyUp={handleInputEnter} />
              <button className='btn join-btn' onClick={joinRoom}>Join</button>
              <span className='createInfo'>If you don't have an invite then create  &nbsp;
                <a onClick={createNewRoom} className='create-new-btn' href="">new room</a>
              </span>

            </div>
        </div>
        <footer>Built with 💛 by <a href="https://github.com/krishna7838/real-time-collaborative-code-editor">Team</a>
          </footer>   
           </div>
  );
};

export default Home;
