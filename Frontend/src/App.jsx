import './App.css';
import Sidebar from './Sidebar';
import Chat from './Chat';
import ChatWindow from './ChatWindow';
import { useState } from 'react';
import { MyContext } from './MyContext';
import { v1 as uuidv1 } from "uuid";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChefForm from "./Form.jsx";

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [newChat, setNewChat] = useState(true);
  const [prevChats, setPrevChats] = useState([]); // All previous chats of current thread
  const [allThreads, setAllThreads] = useState([]);
  const [history, setHistory] = useState([]);

  const provideValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    newChat, setNewChat,
    prevChats, setPrevChats,
    allThreads, setAllThreads,
    history, setHistory
  };

  return (
    <Router>
      <MyContext.Provider value={provideValues}>
        <Routes>
          {/* Default route: Chat interface */}
          <Route
            path="/"
            element={
              <div className='app'>
                <Sidebar />
                <ChatWindow />
              </div>
            }
          />
          {/* AddChef page route */}
          <Route path="/add-chef" element={<ChefForm />} />
        </Routes>
      </MyContext.Provider>
    </Router>
  );
}

export default App;
