import student from "../models/student.js";
import product from "../models/product.js";
//create
export const addProduct=async(req,res)=>{
    try {
        const {pname,pprice,pimage}=req.body;
        const newProduct =await product.create({
            pname: pname,
            pprice: pprice,
            pimage:pimage
        })
        res.json({
            message:"data added successfully",
            success:true
        })
      
    } catch (error) {
        console.log(error)
        res.json({
            message:" failed to add data  ",
            success:false
        })
    }
}
//retrive
export const getProduct=async(req,res)=>{
    try {
        const products=await product.find()
        res.json({
            message:"data retrived",
            success:true,
            Data:products
        })
    } catch (error) {
        console.log(error)
        res.json({
            message:" failed to retrive  ",
            success:false
        })
    }
}
//single data using ID
export const getsingleItem=async(req,res)=>{
    try {
       const prodId=req.params.item;
       const prodData=await product.findById(prodId)
       res.json({
            message:" i got data ",
            success:true,
            info:prodData

        })
    } catch (error) {
        console.log(error)
        res.json({
            message:" did not got the data  ",
            success:false
        })
    }
}
//delete
export const deleteProduct=async(req,res)=>{
    try {
       const prodId=req.params.id 
       const delProd=await product.findByIdAndDelete(prodId)
        res.json({
            message:"data deleted",
            success:true,
        
        })
    } catch (error) {
       console.log(error) 
        res.json({
            message:"failed to delete data",
            success:false,
            
        })
    }
}
//update
export const updateProd=async(req,res)=>{
    try {
      const prodId=req.params.pid 
      const {pname,pprice,pimage}=req.body;
      const updateProd=await product.findByIdAndUpdate(prodId,
          {  pname: pname,
            pprice: pprice,
            pimage:pimage}
      ,{new:true}) 
       res.json({
            message:"data updated",
            success:true,
            data:updateProd
        
        })
    } catch (error) {
        console.log(error)
        res.json({
            message:"failed to update data",
            success:false,
        
        }) 
    }
}
