
import React, {useState} from "react";

function ToDoList() {

const[tasks, setTasks] = useState(['Go-to school', 'Eat breakfast']);
    const [newTask, setNewTask] = useState("");

    function  addTask(){

        if (newTask.trim() !==  '') {
            setTasks(t => [...t, newTask]);
            setNewTask('');
        }

        
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index >  0) {
            const updatedTasks = [...tasks];
            [ updatedTasks[index], updatedTasks[index - 1]] = 
            [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks); 
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [ updatedTasks[index], updatedTasks[index + 1]] = 
            [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks); 
        }
    }

    function handleInputChange(e){

        setNewTask(e.target.value);
    }



    return(<>
    <div className="todolist">
        <h1>
            To-Do-List
        </h1>

        <div className="input-wrapper">
            <input type="text"
                    placeholder="Enter a task........"
                    value={newTask}
                    onChange={handleInputChange}/>

                    <button className="addbtn"
                            onClick={addTask}> Add</button>
        </div>

        <ol>
            {tasks.map((task, index) => 
                   <li key={index}>
                    <span className="text">
                        {task}
                    </span>
                    <button className="deletebtn" onClick={()=> deleteTask(index)}>Delete</button>
                    <button className="movebtn" onClick={()=> moveTaskUp(index)}>Up</button>
                    <button className="movebtn" onClick={()=> moveTaskDown(index)}>Down</button>
                   </li>
                )}
        </ol>
    </div>
    </>)
}

export default ToDoList