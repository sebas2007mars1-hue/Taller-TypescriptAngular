interface Respuesta<T> {
    data: T;
    status: number;
}

// string
let r1: Respuesta<string> = {
    data: "OK",
    status: 200
};

// number
let r2: Respuesta<number> = {
    data: 123,
    status: 200
};

console.log(r1);
console.log(r2);