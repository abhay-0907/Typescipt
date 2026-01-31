var helperFunction = function (msg) {
    throw new Error(msg);
};
var parseUser = function (input) {
    var parsed = JSON.parse(input);
    if (typeof parsed === "object" && parsed !== null) {
        var temp = parsed;
        if (typeof temp.id === 'number' && typeof temp.username === "string") {
            return {
                id: temp.id,
                username: temp.username
            };
        }
    }
    return helperFunction("Invalid or corrupted data");
};
console.log(parseUser("{\"id\":1,\"username\":\"Abhay\"}"));
