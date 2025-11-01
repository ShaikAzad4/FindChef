import "./ChatWindow.css"
import Chat from "./Chat.jsx"
import {MyContext} from "./MyContext.jsx"
import { useContext,useState,useEffect } from "react"
import {ScaleLoader} from "react-spinners"
import { Link } from "react-router-dom";


function ChatWindow(){


    const {prompt,setPrompt,reply,setReply,prevChats,setPrevChats,history,setHistory} = useContext(MyContext);
    const [loading,setLoading] = useState(false)
    const getReply = async ()=>{
        setLoading(true)
        try {
            const response = await fetch("http://localhost:5000/ask", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: prompt }),
            });
            const data = await response.json();
            setReply(data.answer)
            setLoading(false)
} catch (err) {
  console.error("Error:", err);
}
    }

    useEffect(()=>{
        if(prompt && reply){
            setPrevChats(prevChats =>(
                [...prevChats,{
                    role:"user",
                    content:prompt
                },
                {
                    role:"assistant",
                    content:reply
                }]
            ))

            setHistory(prevChats=>(
                [...prevChats,{
                    question:prompt,
                    answer:reply
                }]
            ))
        }
        setPrompt("")
    },[reply])

    return(
        <div className="chatWindow">
            <div className="navbar">
                <span>AZAD GPT&nbsp;<i className="fa-solid fa-caret-down"style={{fontSize:21}}></i><Link to="/add-chef">Add Chef</Link></span>
                <div className="usericondiv">
                    <span className="userIcon">
                        <i className="fa-solid fa-user"></i>
                        </span>
                </div>
            </div>

            <Chat></Chat>
            <ScaleLoader color="#fff" loading={loading}></ScaleLoader>
            <div className="chatInput">
                <div className="userInput">
                    <input className="azada" onKeyDown ={(e)=>e.key ==='Enter'? getReply():''} type="text" placeholder="Ask Anything" value={prompt} onChange={(e)=>setPrompt(e.target.value)}/>
                    <div id="submit" onClick={getReply}>
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>
                </div>
                <p className="info">
                    AZADGPT can make mistakes.Check important info.See Cookies Preferences.
                </p>
            </div>
        </div>
    )
}

export default ChatWindow;