type Usar = {
    id : number,
    name : string,
    isActive : boolean,
}

const users : Usar[] = [];

let lastId = 0;

function addUser(usar : Omit<Usar, 'id'>) :Usar {
    const newUser = {
        ...usar,
        id : ++lastId
    }
    users.push(newUser);
    return newUser;
}

addUser({name : "Rakib", isActive : true});
console.log(users);