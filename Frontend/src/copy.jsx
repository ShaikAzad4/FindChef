import './App.css';
import Sidebar from './Sidebar';
import Chat from './Chat';
import ChatWindow from './ChatWindow';
import { useState } from 'react';
import { MyContext } from './MyContext';
import {v1 as uuidv1} from "uuid";
function App() {
  const [prompt,setPrompt] = useState("");
  const [reply,setReply] = useState(null)
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [newChat,setNewChat] = useState(true)
  const [prevChats,setPrevChats] = useState([]);//All previous chats of curr threads
  const [allThreads,setAllThreads] = useState([])
  const [history,setHistory] = useState([])
  
  const provideValues = {
    prompt,setPrompt,
    reply,setReply,
    currThreadId,setCurrThreadId,
    newChat,setNewChat,
    prevChats,setPrevChats,
    allThreads,setAllThreads,
    history,setHistory
  };

  return (
    <div className='app'>
      <MyContext.Provider value={provideValues}>
      <Sidebar></Sidebar>
      <ChatWindow></ChatWindow>
      </MyContext.Provider>
    </div>
  )
}

export default App
