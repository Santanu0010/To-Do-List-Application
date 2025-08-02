function ToDoItem(props){

    return( 
        <div className="flex justify-between items-center bg-white shadow-md rounded-lg px-5 py-3 mb-3 w-96 ">


       
       <p onClick={() => props.toggleTask(props.task.id)}>
            {props.task.completed ? "✅ This task is Done ":""} {props.task.text} 
            </p>




        <div className="flex gap-2" >
       
       
         <button
        className="bg-red-500 hover:bg-red-700 text-white px-3 py-2 rounded-full"
         onClick={() => props.deleteTask(props.task.id)}>Delete</button>

        <button 
        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full"
        onClick={() => {
      const newText = prompt("Edit task:", props.task.text);
      if (newText) props.editTask(props.task.id, newText);
    }}>Edit</button>
    </div>

        
        </div>

    );
}
export default ToDoItem;