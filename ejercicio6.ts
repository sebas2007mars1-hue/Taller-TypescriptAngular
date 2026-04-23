class CuentaBancaria {
    private saldo: number;

    constructor() {
        this.saldo = 0;
    }

    depositar(monto: number): void {
        this.saldo = this.saldo + monto;
    }

    retirar(monto: number): void {
        if (this.saldo - monto >= 0) {
            this.saldo = this.saldo - monto;
        } else {
            console.log("Saldo insuficiente");
        }
    }

    verSaldo(): number {
        return this.saldo;
    }
}

// Prueba
let cuenta = new CuentaBancaria();
cuenta.depositar(100);
cuenta.retirar(30);
console.log(cuenta.verSaldo());