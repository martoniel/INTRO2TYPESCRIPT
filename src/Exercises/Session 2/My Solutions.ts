    type EmployeeID = string|number

    function manipulateEMPLOYEEID(ID:EmployeeID):string {
        return `EmployeeID: E${ID}`;
    }

    

console.log(manipulateEMPLOYEEID("1234"));


// TUple///////

type LocationData = [number, number]

function logloc(Loc:LocationData) {
    
const [Latitude, Longitude] = Loc;

console.log(`Latitude (${Latitude})°N, Longitude (${Longitude})°N`);

}

logloc([6.5244, 3.3792]);


// ENUM

enum stat {
    status1 = "pending",
    status2 = "Inprogress",
    status3 = "Completed"}

    let Task1: stat = stat.status1
    let Task2: stat = stat.status2
    let Task3: stat = stat.status3

    console.log(`My Programming status:`, Task2);
    console.log(`My OcularPath Reading status:`, Task2);
    console.log(`My optdeptfee status:`, Task1);
    console.log(`My Jup Thread Writing:`, Task2);
    console.log(`My Session1 ass on TS:`, Task3);

    
// INTERFACE

interface Person extends employee{
    name: string,
    age: number
}

interface employee {
  department: string,
  Salary: string
}

let Person: Person = {
    name: 'Martin',
    age: 45,
    department: 'Health',
    Salary: 'N5000'
}

console.log(Person);



//CLASS//////


class car{
    constructor(
       public brand: string,
       public model: string,
       protected engineerNumber: number,
       protected year: number
    )
    
{       this.brand = brand;
        this.model = model;
        this.engineerNumber;
        this.year = year;    
    }
}

const Camry = new car("Toyota", "2007", 2003, 2015)

console.log(Camry.brand);

class ElectricCar extends car{
    constructor(
       public batteryLife: string,
       public brand: string,
       public model: string,
       protected engineerNumber: number,
       protected year: number)

         {super(brand, model, engineerNumber, year)
         this.batteryLife = batteryLife;
}
} 

const renewed = new ElectricCar("80%", "Toyota", "2007", 2003, 2015)

console.log(renewed.batteryLife);
