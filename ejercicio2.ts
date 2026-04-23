function sumarArreglo(numeros: number[]): number {
    let suma: number = 0;

    numeros.forEach(function(num) {
        suma = suma + num;
    });

    return suma;
}

// Prueba
console.log(sumarArreglo([1, 2, 3, 4]));