import {useState,} from "react";

interface FormProps {
    onSubmit(
        details:{name:string,email:string,role:string}
    ):void;
}
const Form = ({onSubmit}:FormProps)=>{
    const [name,setName] = useState<string>("")
    const [email,setEmail] = useState<string>("")
    const [role,setRole] = useState<string>("")


    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();
        onSubmit({name,email,role})

    }
    return (
        <>
        <div>
            <h3>
                Basic Information 
            </h3> 

            <form onSubmit={handleSubmit}>

                <label> Your Name:
                <input type="text" value={name} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setName(e.target.value)}/>
                </label>

                <label> Your Email: 

                <input type="email" value={email} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setEmail(e.target.value)} />
                </label>

                <label> Your Role: 

                <input type="text" value={role} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setRole(e.target.value)}/>
                </label>

                <button type="submit"> Submit Details </button>

            </form>
        </div>
        </>
    );
}

export default Form;