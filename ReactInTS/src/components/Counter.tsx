import { useState } from "react";
const Counter = ()=>{
    const [counter, setCounter] = useState<number>(0);
    return (
        <div>
            <h1>Counter</h1>
            <h3>{counter}</h3>

            <button onClick={() => setCounter(counter + 1)}>Increment</button>
            <button onClick={() => setCounter(counter - 1)}>Decrement</button>
        </div>
    )
}

export default Counter