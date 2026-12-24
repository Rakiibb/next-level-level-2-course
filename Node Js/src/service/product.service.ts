import fs from "fs";
import path from "node:path";
import type { IProduct } from "../types/product";


const filepath =path.join(process.cwd(), "./src/database/db.json");

export const productService = ()=> {
    console.log(filepath);

    const result = fs.readFileSync(filepath, "utf-8");
    //console.log(result.toString());

    //console.log(result);

    return JSON.parse(result);
}

export const createProduct = (payload: IProduct[])=>{
    fs.writeFileSync(filepath, JSON.stringify(payload));
}