import { useState } from "react";
interface addTask{
    onAddTask:(task:string)=>void
}
const TaskInput = ({onAddTask}:addTask) => {
    const [task, setTask] = useState<string>("");
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if(task.trim() === "") return
        onAddTask(task);
        setTask("");
    }   
    return (
        <div>
            <h3>
                Add task
            </h3>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Task" 
                value={task}
                onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setTask(e.target.value)}
                />

                <button type="submit">Add Task</button>
            </form>
        </div>
    )
}

export default TaskInput