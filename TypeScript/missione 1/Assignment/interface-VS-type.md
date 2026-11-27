In TypeScript, interface and type both are used to define the structure and type of data. In most cases, they work in a similar way.

interface :-

interface Student {
    name: string;
    age: number;
    department: string;
}

Type :- 

type Student = {
    name: string;
    age: number;
    department: string;
};

Now, let's talk about some differences.

1. Defining Different Types:

An interface is mainly used to define object structures. But type can define objects, primitives, unions, and tuples.

Example:

type Age = number;
type Status = "Active" | "Inactive";
type Coordinate = [number, number];

2. Extending:

We can extend an interface using the extends keyword.

interface Person {
    name: string;
}

interface Student extends Person {
    age: number;
}

For type, we can use the intersection (&) operator to combine types.

type Person = { name: string };
type Student = Person & { age: number };

Declaration Merging:

We can declare the same interface more than once, and TypeScript will automatically merge them. But we cannot declare the same type name more than once.

When should we use them?
Use interface mainly for defining object structures and extending other interfaces.

Use type for union types, tuples, primitives, and complex type definitions.

Conclusion:

Both are useful in TypeScript. I prefer using interface for object structures and type for union types and other complex types.