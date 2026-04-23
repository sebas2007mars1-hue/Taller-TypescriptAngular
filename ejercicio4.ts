interface Producto {
    nombre: string;
    precio: number;
}

let productos: Producto[] = [
    { nombre: "Camisa", precio: 40 },
    { nombre: "Zapatos", precio: 80 },
    { nombre: "Gorra", precio: 20 }
];

productos.forEach(function(p) {
    if (p.precio > 50) {
        console.log(p);
    }
});