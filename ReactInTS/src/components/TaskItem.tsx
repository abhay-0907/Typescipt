import type { task } from "../type";


interface taskItemsProps{
    task:task,
    onDelete:(id:number)=>void,
    onComplete:(id:number)=>void
}
const TaskItems = ({task,onDelete,onComplete}:taskItemsProps) =>{
    return(
    <div>
        <div>
            <h4>
                Your Task
            </h4>

            <div>
               
                    {task.isComplete ? <h3 style={{textDecoration:"line-through", color:"red"}}>
                        {task.title}
                    </h3> : 
                    <h3>
                        {task.title}
                    </h3>}
                
                <span>
                    <button onClick={() => onDelete(task.id)}>Delete</button>
                    <span> </span>
                    <button onClick={() => onComplete(task.id)}>Complete</button> 
                </span>
            </div>

        </div>
    </div>
    )
}

export default TaskItems;