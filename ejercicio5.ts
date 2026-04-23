interface Empleado {
    nombre: string;
    salario: number;
}

function evaluarSalario(emp: Empleado): string {
    if (emp.salario > 2000000) {
        return "Salario alto";
    } else {
        return "Salario bajo";
    }
}

// Prueba
console.log(evaluarSalario({ nombre: "Ana", salario: 2500000 }));