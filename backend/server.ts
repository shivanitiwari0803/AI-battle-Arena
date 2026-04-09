import { config as dotenvConfig } from "dotenv";
dotenvConfig();
import app from "./src/app.js"

app.listen(3000,()=>{
    console.log("server is listening to port no. :3000");
    
})