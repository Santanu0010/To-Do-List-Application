
import ToDoItem from "./ToDoItem"; 

function ToDoList(props){
    return( 
        <div className="flex flex-col justify-center items-center gap-3 mb-6">

        {props.dataValue.map((data) =>(

                
                <ToDoItem key={data.id} task= {data} toggleTask= {props.toggleTask}
                deleteTask={props.deleteTask}
                editTask={props.editTask}  />

        )

        )}

        </div>

    );
}
export default ToDoList;


