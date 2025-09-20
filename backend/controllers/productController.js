import express from 'express'
import Product from '../models/product.js';
import { protectRoute } from '../middleware/userMiddleware.js';

export const createProduct = async (req, res) => {
  const { productName, productPrice, productDescription, productImage } = req.body;

  try {
    if (!productName || !productPrice || !productDescription || !productImage) {
      return res.status(400).json({ message: "Please fill all Fields" });
    }

    const newProduct = new Product({
      productName,
      productPrice,
      productDescription,
      productImage,
      seller: req.user._id, // ✅ FIXED HERE
    });

    await newProduct.save();

    res.status(200).json({
      id: newProduct._id,
      productName: newProduct.productName,
      productPrice: newProduct.productPrice,
      productDescription: newProduct.productDescription,
      productImage: newProduct.productImage,
    });
  } catch (error) {
    console.log("Error occurred:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


export const getProduct = async (req,res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    }
    catch(error) {
        res.status(500).json({message:"Internal Server Error"});
        console.log(`Error Ocurred ${Error}`);
    }
};

export const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("seller", "name");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};


// controllers/productController.js
export const getSellerProducts = async (req, res) => {
  try {
    const sellerId = req.params.sellerId;
    const products = await Product.find({ seller: sellerId });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};


export const deleteProduct =  async (req,res) => {
    try {
        const product = await Product.findById(req.params.id);
        if(!product) {
            res.status(404).json({message:"Product not found"});
        }
        if(product.seller.toString() !== req.user._id.toString()) {
            res.status(403).json({message:"Not authorized to delete this product"});
        }

        await product.deleteOne();
        res.status(200).json({message:"Product deleted"});
    }
    catch(error) {
        res.status(500).json({message:"Internal Server Error"});
    }
};

export const updateProduct = async (req,res) => {
    try {
        const {productName, productDescription, productPrice, productImage} = req.body;

        const product = await Product.findById(req.params.id);

        if(!product) {
            res.status(404).json({message:"Product not found"});
        }

        if(product.seller.toString() !== req.user._id.toString()) {
            res.status(403).json({message:"Unauthorized to edit this product"})
        }

        product.productName = productName || product.productName;
        product.productDescription = productDescription || product.productDescription;
        product.productPrice = productPrice || product.productPrice;
        product.productImage = productImage || product.productImage;

        const updateProduct = await product.save();
        res.status(200).json({updateProduct});
    }
    catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};