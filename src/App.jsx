
import Header from './components/header';
import ToDoList from './components/ToDoList';
import './components/style.css';
import { useState } from 'react';


function App() {

  const [tasks,setTasks] = useState([
  { id: 1, text: "Learn React basics", completed: false },
  { id: 2, text: "Set up a new project with Vite", completed: false },
  { id: 3, text: "Build To-Do List component", completed: false },
  { id: 4, text: "Add functionality to complete tasks", completed: false },
  { id: 5, text: "Style the app with Tailwind CSS", completed: false }
]);


function addNewTask(newText){
  const newTask={
    id:tasks.length+1,
    text:newText,
     completed: false
  }
  setTasks([...tasks,newTask]);

  }

  function toggleTask(i){
    setTasks(
      tasks.map(task=>
        task.id === i ? { ...tasks, completed: !task.completed} : task
      )
    );

  }

  function deleteTask(i) {
  // filter keeps only tasks whose id is NOT the one we clicked
  setTasks(tasks.filter(task => task.id !== i));
}


function editTask(id, newText) {

  //editing text using  prompt will be wrote in toDoItem
  setTasks(tasks.map(task =>
    task.id === id ? { ...task, text: newText } : task
  ));
}




  return (
    <>
      <Header NewTask= {addNewTask} />
      <ToDoList dataValue ={tasks} 
      toggleTask = {toggleTask}
        deleteTask={deleteTask} 
         editTask={editTask}  />

    </>
  )
}

export default App
