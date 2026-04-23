interface Empresa {
    empleados: Empleado[];
}

function mostrarEmpleados(emp: Empresa): void {
    emp.empleados.forEach(function(e) {
        console.log(e.nombre);
    });
}

// Prueba
let empresa: Empresa = {
    empleados: [
        { nombre: "Luis", salario: 1000 },
        { nombre: "Maria", salario: 3000 }
    ]
};

mostrarEmpleados(empresa);