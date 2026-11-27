const frouts : string[] = ['apple', 'banana', 'cherry', 'date', 'elderberry'];
const numbers : number[] = [1, 2, 3, 4, 5];

function getFirst<T> (item : T[]) : T{
    return item[0];
}

console.log(getFirst(frouts));
console.log(getFirst(numbers));
