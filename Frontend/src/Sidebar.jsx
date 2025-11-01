import "./Sidebar.css";
import { useContext, useEffect } from "react";
import {MyContext} from "./MyContext.jsx";
function Sidebar(){
    const {prompt,setPrompt,history,setNewChat,setHistory,setReply} = useContext(MyContext);
    const createNewChat  = ()=>{
        setNewChat(true)
        setPrompt("")
        setReply(null)
    }
    return(
        <section className="sidebar">
            <button onClick={createNewChat}>
                <img src="src/assets/blacklogo.png" alt="Gpt Logo" className="logo"/>
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>
        <ul className="history">
            <li onClick={(e)=>setPrompt("What is LangChain")}>What is LangChain?</li>
            <li onClick={(e)=>setPrompt("What is LangGraph")}>What is LangGraph</li>
            <li onClick={(e)=>setPrompt("What is Generatice Ai")}>What is Generatice Ai</li>
            <li onClick={(e)=>setPrompt("what is an api")}>what is an api</li>
            <li onClick={(e)=>setPrompt("Weather in AndhraPradesh")}>Weather in AndhraPradesh</li>
            <li onClick={(e)=>setPrompt("Explain Interstellar Movie")}>Explain Interstellar Movie</li>
            <li onClick={(e)=>setPrompt("How many galaxies are there in the universe")}>How many galaxies are there in the universe</li>
            <li onClick={(e)=>setPrompt("Who is the author of atomic habits")}>Who is the author of atomic habits</li>
            <li onClick={(e)=>setPrompt("defference between agentic ai and agent")}>defference between agentic ai and agent</li>
            <li onClick={(e)=>setPrompt("Tell me top 10 books")}>Tell me top 10 books</li>
            <li onClick={(e)=>setPrompt("Tell me top 10 fictional books")}>Tell me top 10 fictional books</li>
            <li onClick={(e)=>setPrompt("How gravity was observed by newton")}>How gravity was observed by newton</li>

        </ul>



            <div className="sign">
                <p>By Shaik Azad &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;