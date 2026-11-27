import type { IncomingMessage, ServerResponse } from "node:http";
import { productService } from "../service/product.service";
import type { productType } from "../types/product";

const productController =(req : IncomingMessage, res : ServerResponse)=>{
    
    const url = req.url;
    const method = req.method;

    const urlParams = url?.split("/");

    const id = urlParams && urlParams[1] ==="products"? urlParams[2] : null;
    console.log(id);

    if(url === "/products" && method === "GET"  ){

       const products = productService();
        res.writeHead(200, {"content-type" : "application/json"});
        res.end(JSON.stringify({message : "This is product route", product : products}));
    }
    else if(method === "GET" && id !== null){
        const products = productService();
        const product = products.find((p : productType)=> p.id === Number(id));
        res.writeHead(200, {"content-type" : "application/json"});
        res.end(JSON.stringify({message : "This is product route", product : product}));
    }
    }

    


export default productController;