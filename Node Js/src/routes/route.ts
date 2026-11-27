import type { IncomingMessage, ServerResponse } from "node:http";
import productController from "../controllers/product.controller";

const routeHandaler =(req : IncomingMessage, res : ServerResponse)=>{

    const url = req.url;
    const method = req.method;

    if(url === "/" && method === "GET"){
        //console.log("This root is define");
        res.writeHead(200, {"content-type": "application/json"});
        res.end(JSON.stringify({message : "This is json responce in root"}));
    }
    else if(url?.startsWith("/products")){
        productController(req, res);
    }
    else{
        //console.log("This root is not define");
        res.writeHead(200, {"content-type" : "application/json"});
        res.end(JSON.stringify({message : "This is json responce is not in root"}));
    }
}

export default routeHandaler;