const express = require('express');
const { showProduct, addProduct, deleteProduct } = 
require('../controller/productController');
const router = express.Router();

router.get("/",showProduct);
router.get("/add",(req,resp)=>{
    resp.render("addProduct")
})
router.post("/add",addProduct);
router.get("/delete/:id",deleteProduct);

module.exports = router