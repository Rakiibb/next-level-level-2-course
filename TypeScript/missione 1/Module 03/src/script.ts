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

    constructor(
        public name : string,
        private basicSallary : number)
        {
        
    }
}

const employee1 = new employee("Rakib", 100000);
const employee2 = new employee("Sakib", 4000);

console.log(employee1);
console.log(employee2);