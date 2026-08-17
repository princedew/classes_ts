class BankAccount {
    owner:string
    #bal:number
    addr:string

    constructor(owner:string, bal?:number, addr?:string) {
        if (!bal) {
            bal = 0
        }
        if (bal < 0) {
            alert("balance cant be negative")
        }
        this.owner = owner,
        this.#bal = !bal || bal < 0 ? 0 : bal
        this.addr = addr ? addr : "" 
    }
    get username() {
        return this.owner
    }
    get userBalance() {
        return this.#bal
    }
    set userAddr(addr:string) {
        this.addr = addr
    }

    deposit(amount:number) {
        if (amount <= 0) {
            return alert("amount can't be negative or zero")
        }
        this.#bal = this.#bal + amount
        return this.#bal
    }

    withdraw(amount:number) {
        if (amount <= 0) {
            return alert("amount can't be negative or zero")
        }
        this.#bal = this.#bal - amount
        return this.#bal   
    }
}

let user = new BankAccount("hola", -3);

console.log("owner : ", user.username);
console.log("amt : ",user.deposit(1000));
console.log("bal : ", user.userBalance);
console.log("amt : ",user.withdraw(800));
console.log("bal : ", user.userBalance);
