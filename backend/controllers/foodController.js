import foodModel from "../models/foodModel.js";
import fs from "fs";
import path from "path";
import { json } from "stream/consumers";

// ADD FOOD
const addFood = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image not uploaded",
      });
    }

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price),
      category: req.body.category,
      image: req.file.filename,
    });

    await food.save();

    res.json({
      success: true,
      message: "Food Added Successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// LIST FOOD
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    console.log("full item" ,JSON.stringify(foods[0]));
    const data = foods.map(item => ({
      // ...item._doc,
      _id: item._id,
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: `http://localhost:4000/images/${item.image}`,
    }));
    

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching food list",
    });
  }
};

// REMOVE FOOD
const removeFood = async (req, res) => {
  try {
    const { id } = req.params;

    const food = await foodModel.findById(id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found",
      });
    }
    const filename= food.image.split('/').pop();
    const imagePath = path.join(process.cwd(), "uploads", filename);

    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await foodModel.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Food Removed Successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error deleting food",
    });
  }
};

export { addFood, listFood, removeFood };