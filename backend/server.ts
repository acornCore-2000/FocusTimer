import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();
const port = 5000;

app.use(helmet());
app.use(express.json());
app.use(express.static("public"));
app.use(cors({
    origin:"http://localhost:5173", credentials:true
}))

app.listen(port, ()=>{
    console.log(`App is running on port ${port}`);
});