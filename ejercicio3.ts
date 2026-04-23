interface Persona {
    nombre: string;
    edad: number;
    saludar(): string;
}

let persona: Persona = {
    nombre: "Sebastian",
    edad: 18,
    saludar: function() {
        return "Hola soy " + this.nombre + "  y tengo " + this.edad + " años";
    }
};

console.log(persona.saludar());