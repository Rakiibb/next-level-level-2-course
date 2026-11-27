import { createServer, IncomingMessage } from "http";
import routeHandaler from "./routes/route";

const server = createServer((req : IncomingMessage, res)=> {
    //console.log("Request is : ", req);
    //console.log("Response is : ", res);
    //console.log(req.url);
    //console.log(req.method);

    routeHandaler(req, res);
    
})

server.listen(5000, ()=> {
    console.log("Server is running on port 5000");
})