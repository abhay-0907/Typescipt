import axios from "axios";
import type { AxiosResponse } from "axios";
interface TODO{
    userId:number;
    id:number;
    title:string;
    completed:boolean;
}

const fetchData = async () => {
    try {
        const response: AxiosResponse<TODO> = await axios.get('https://jsonplaceholder.typicode.com/todos/1')
        console.log(response.data);
    } catch (error) {
        if(axios.isAxiosError(error)){
            console.log("axios error: ", error.message);
        }
        else{
            console.log(error);
        }
    }
}

fetchData();