function validarValor(dato: number | string): void {
    if (typeof dato === "number") {
        console.log(dato * 2);
    } else {
        console.log(dato.toUpperCase());
    }
}

// Prueba
validarValor(5);
validarValor("hola");