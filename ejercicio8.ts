function ultimoElemento<T>(arreglo: T[]): T {
    return arreglo[arreglo.length - 1];
}

// Prueba
console.log(ultimoElemento([1, 2, 3]));
console.log(ultimoElemento(["a", "b", "c"]));