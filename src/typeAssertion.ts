interface databaseConfig {
    readonly url: string;
    port: number;
}

interface advancedConfig extends databaseConfig {
    ssl: boolean;
}

const dbConnection: advancedConfig = {
    url: "https://example.com",
    port: 3000,
    ssl: true
}
//dbConnection.url = "https://mainDb.com"; // error can not assign property to url because it is readonly

type Vehicle = {
    brand: string,
    name: string,
}

type car = Vehicle & {
    readonly wheel: number;
    type: string,
    transmission: string,
    price?: number
}

const Tesla: car & Vehicle = {
    brand: "Tesla",
    name: "model-X",
    wheel: 4,
    type: "SUV",
    transmission: "Electric Automatic",

}


console.log(Tesla);