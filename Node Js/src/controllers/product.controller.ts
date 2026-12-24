import type { IncomingMessage, ServerResponse } from "node:http";
import { createProduct, productService } from "../service/product.service";
import type { IProduct,  } from "../types/product";
import { bodyParser } from "../utils/parseBody";

const productController = async (req : IncomingMessage, res : ServerResponse)=>{
    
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
        const product = products.find((p : IProduct)=> p.id === Number(id));
        res.writeHead(200, {"content-type" : "application/json"});
        res.end(JSON.stringify({message : "This is product route", product : product}));
    }

    else if(method === "POST" && url === "/products"){
        const body = await bodyParser(req);

       // console.log(body);

       const newProduct = {
        id : Date.now(),
        ...body,
       }

       const products = productService();

       products.push(newProduct);

       createProduct(products);

       console.log(newProduct);
        
        res.writeHead(201, {"content-type" : "application/json"});
        res.end(
            JSON.stringify(
                { massege : "produce created successfully",
                  data : newProduct,
                }
            ),
        )
    }
    else if(method === "PUT" && id !== null){
        const body = await bodyParser(req);
        const products = productService();

        const index = products.findIndex((p : IProduct)=> p.id === Number(id));

        console.log(index);

        res.writeHead(200, {"content-type" : "application/json"});
        res.end(
            JSON.stringify(
                {massage : "product updated successfully",
                 
                }
            )
        )
    }
    }

    


export default productController;