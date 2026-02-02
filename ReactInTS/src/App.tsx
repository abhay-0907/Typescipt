// import Card from './components/Card.tsx'
// import Counter from './components/Counter.tsx'
// import Form from './components/Form.tsx'
import { useState } from "react"
import "./App.css"
import TaskInput from "./components/TaskInput.tsx"
import TaskItems from "./components/TaskItem.tsx"
import type { task } from "./type"

const App: React.FC = ()=>{
const [tasks, setTasks] = useState<task[]>([])

  const addTask = (text:string)=>{
    const newTask = {
    id:Date.now(),
    title:text,
    isComplete:false
      }
      setTasks([...tasks,newTask])
    }
  


  const deleteTask = (id: number) => {
    // Keep tasks where the ID does NOT match the one we want to delete
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          // Return a COPY of the task with isCompleted flipped
          return { ...task, isComplete: !task.isComplete };
        }
        // Return the original task untouched
        return task;
      })
    );
  };

  return (
    <>
    {/* <Card name="React With TypeScipt" price={399} isAvailable={true} rating={4.9}/>
    <Counter/>
    <Form
    onSubmit={(details)=>{
      console.log("User Details: ");
      console.log("Name: ",details.name);
      console.log("Email: ",details.email);
      console.log("Role: ",details.role);
    }}
    /> */}
    <TaskInput onAddTask={addTask}/>
    <div>
      {tasks.map((singleTask) => (
          <TaskItems 
            key={singleTask.id}       // unique key is required
            task={singleTask}         // Pass ONE task
            onDelete={deleteTask} 
            onComplete={toggleTask}
          />
        ))}
    </div>
    </>
  )
}

export default App
