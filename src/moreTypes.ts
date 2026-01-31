type user = {
    id: number,
    username: string
}


const helperFunction = (msg: string): never => {
    throw new Error(msg)
}

const parseUser = (input: string): user => {
    const parsed: unknown = JSON.parse(input); // unknown type
    if (typeof parsed === "object" && parsed !== null) {
        const temp = parsed as any; // type assertion
        if (typeof temp.id === 'number' && typeof temp.username === "string") {
            return {
                id: temp.id,
                username: temp.username
            };
        }
    }
    return helperFunction("Invalid or corrupted data");
}


console.log(parseUser(`{"id":1,"username":"Abhay"}`));