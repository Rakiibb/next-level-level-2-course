In TypeScript, Union (|) means a value can be one of multiple types. On the other hand, Intersection (&) combines multiple types into one

Example:-

type Person = {
    name: string;
    age: number;
};

type Admin = {
    role: "Admin";
    permissions: string[];
};

type User = {
    role: "User";
};

type Account = Person & (Admin | User);

const admin: Account = {
    name: "Rakib",
    age: 22,
    role: "Admin",
    permissions: ["Add User", "Delete User"]
};

const user: Account = {
    name: "Sadia",
    age: 20,
    role: "User"
};

Here, & combines Person with another type, so every account must have name and age. The | allows the account to be either Admin or User.

This is a practical example of using Union and Intersection types together.