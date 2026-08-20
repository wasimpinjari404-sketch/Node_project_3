import express from 'express';
import cors from 'cors';
import routerCategory from './routes/categoryRoute.js';


const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/category",routerCategory);

app.listen(process.env.PORT,()=>{
    console.log('Started');
    
});