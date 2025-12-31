import { useState } from "react"
export default function Todocard(){
    const [task,setTask]=useState();
    return(
        <div>
        <h2>To-Do List</h2>
        <input type="text" placeholder="Enter a task" onClick={(event)=>{setTask(event.target.value)}}></input>
        <button onClick={()=>{console.log(task)}}>Add</button>
        <div>No tasks yet</div>
        </div>
    )
}