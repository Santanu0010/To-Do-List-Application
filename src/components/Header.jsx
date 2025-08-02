 import { useState } from "react";
 
 function Header(props){

    const [addText,setAddText] = useState("");

    const handleClick= ()=>{

        if(addText.trim()!==""){
            props.NewTask(addText);
            setAddText("");
        }
        

    }

    return( 
        <>

        <h1 className = "text-3xl font-bold text-center my-4 text-blue-600" >To-Do List </h1>


        
        <div className="add-section flex  justify-center items-center gap-3 mb-6 ">

        <input type="text" className ="task-enter border border-gray-300 p-1.5 rounded-full  w-80 focus:outline-none focus:ring-2 focus:ring-blue-400 " 
        value ={addText}
         onChange={(e)=>(setAddText(e.target.value))} /> 

         
        <button className =" btn bg-cyan-500  text-white px-4 py-2 rounded-full shadow-lg shadow-cyan-500/5 w-24" onClick={handleClick}>Add</button>
        </div>

        </>
    );
 }

 export default Header;