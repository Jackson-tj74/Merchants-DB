
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Merchant from "./model/merchant.js";

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;
const database = process.env.DATABASE_URL;


app.get("/", (req, res) => {
  res.send("Nice to meet you");
});

app.get("/merchants", (req, res) => {
  res.send("loading merchant....");
});

app.get("/api/merchants", async (req, res) => {
  try {
    const merchants = await Merchant.find();
    res.status(200).json(merchants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/api/merchants", async (req, res) => {
  try {
    const merchant = new Merchant(req.body);
    await merchant.save();
    res.status(201).json(merchant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/api/merchants/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const merchant = await Merchant.findByIdAndDelete(id);

    if (!merchant) {
      return res.status(404).json({ message: "Merchant not found" });
    }

    res.status(200).json({ message: "Merchant deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


mongoose.connect(database)
  .then(() => {
    console.log("Connected to database successfully");
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch(error => {
    console.log("Failed to connect: " + error);
  });
