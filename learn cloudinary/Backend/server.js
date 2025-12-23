const fileUploader = require("express-fileupload");
const cloudinary = require("cloudinary");
const express = require("express");
const cors = require("cors");
const app = express();
const { getPersons, insertPersone } = require("./db/async");
require("dotenv").config();
app.use(cors({ origin: "*" }));
app.use(fileUploader({ useTempFiles: true, tempFileDir: "/temp/" }));
app.use(express.json());
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
app.get("/persons", async (req, res) => {
  try {
    const result = await getPersons();
    console.log(result);
    return res
      .status(200)
      .json({ message: "The Data Fetched successefully", data: result });
  } catch (err) {
    console.log(err);
    return res
      .status(404)
      .json({ message: "Failed to fetch Data", error: err });
  }
});
app.get("/upload", (req, res) => {
  res.send("this is a GeT methode");
});
app.post("/upload", async (req, res) => {
  if (!req.files || !req.files.file) {
    return res.status(400).json({ message: "No files were uploaded" });
  }
  // return res.status(200).json({ data: req.body });
  const file = req.files.file;
  console.log("File received:", file.name);
  try {
    const result = await cloudinary.uploader.upload(file.tempFilePath);
    console.log("Cloudinary upload result:", result);
    try {
      const data = await insertPersone({
        ...req.body,
        image_url: result.secure_url,
      });
      console.log("the data inreted properly : ", data);
    } catch (err) {
      console.log("are not inserted properly");
    }
    return res.status(200).json({
      message: "File uploaded successfully",
      url: result.secure_url,
    });
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    return res
      .status(500)
      .json({ message: "Error uploading file to Cloudinary", error: err });
  }
});
app.listen(process.env.PORT, () => {
  console.log(`server demarre sur le port ${process.env.PORT}`);
});
