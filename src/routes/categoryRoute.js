import express from  'express';
import { getCategory,insertCategory } from '../controllers/categoryController.js';
const routerCategory = express.Router();

routerCategory
.get("/",getCategory)
.post("/",insertCategory);


export default routerCategory;