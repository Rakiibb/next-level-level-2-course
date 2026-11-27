console.log("Works");
//interface employee{
//name : string;
//  sallary : number;
//}
//const employee1 : employee = {
//name : "Rakib",
//sallary : 3454
//}
class employee {
    name;
    basicSallary;
    constructor(name, basicSallary) {
        this.name = name;
        this.basicSallary = basicSallary;
    }
}
const employee1 = new employee("Rakib", 100000);
const employee2 = new employee("Sakib", 4000);
console.log(employee1);
console.log(employee2);
export {};
