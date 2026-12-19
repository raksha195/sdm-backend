import express from'express';
import { addProduct,getProduct,getsingleItem,deleteProduct,updateProd } from '../controller/productController.js';

const router=express.Router()
router.post("/add",addProduct)
router.get("/get",getProduct)
router.get("/single/:item",getsingleItem)
router.delete("/delete/:id",deleteProduct)
router.put("/update/:pid",updateProd)
export default router
