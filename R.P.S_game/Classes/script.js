// const employee = {
//     calcTax(){
//         console.log("Calculating tax rate is 10%");
//     }
// };

// const KaranArjun={
//     salary: 50000,

// };

//KaranArjun.__proto__ = employee;//linking two objects


class car{
    start(){
        console.log("car started");
    }
    stop(){
        console.log("car stopped");
    }
    setBrand(brand){
        this.brand = brand;
    }
}


//inheritance
class electricCar extends car{
    start(){
        console.log("electric car started with button");
    }
    chargeBattery(){
        console.log("Battery is charging");
    }
}

class hybridCar extends car{
    start(){
        console.log("hybrid car started with key");
    }
    chargeBattery(){
        console.log("Battery is charging");
    }
}

let car1 = new car();
car1.setBrand("BMW");
let car2 = new car();
car2.setBrand("Audi");
let electricCar1 = new electricCar();
electricCar1.setBrand("Telsa");
let hybridCar1 = new hybridCar();
hybridCar1.setBrand("Toyota");
