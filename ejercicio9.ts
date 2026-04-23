class Estudiante {
    public nombre: string;
    public nota: number;

    constructor(nombre: string, nota: number) {
        this.nombre = nombre;
        this.nota = nota;
    }

    aprobar(): string {
        if (this.nota >= 3) {
            return "Aprobó";
        } else {
            return "No aprobó";
        }
    }
}

// Prueba
let est = new Estudiante("Carlos", 4);
console.log(est.aprobar());