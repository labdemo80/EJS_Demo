const productModel = require('../model/productModel');
const showProduct =async(req,resp)=>{
    try {
        const result = await productModel.find();
        resp.render("product",{result})
    } catch (error) {
        console.log(error);
    }
}
const addProduct=async(req,resp)=>{
    try {
        const data = new productModel({
            name:req.body.name,
            price:req.body.price,
            category:req.body.category
        })
        await data.save()
        resp.redirect("/");
    } catch (error) {
        console.log(error);      
    }
}

const updateProduct =async(req,resp)=>{
    try {
        const result=await productModel.findByIdAndUpdate(req.params.id,req.body)
    } catch (error) {
        console.log(error);
    }
}

const deleteProduct =async(req,resp)=>{
    try {
        await productModel.findByIdAndDelete(req.params.id)
        resp.redirect("/")
    } catch (error) {
        console.log(error);
    }
}

module.exports = {showProduct,addProduct,updateProduct,deleteProduct}