const cloudinary = require("cloudinary");
const fs = require("fs");
const keys = require("../config/keys");

cloudinary.config({
  cloud_name: keys.CLOUD_NAME,
  api_key: keys.CLOUD_API_KEY,
  api_secret: keys.CLOUD_API_SECRET,
});
console.log("[Cloudinary Config]", {
  cloud_name: keys.CLOUD_NAME,
  api_key: keys.CLOUD_API_KEY,
  api_secret: keys.CLOUD_API_SECRET ? "HIDDEN" : "NOT SET",
});

exports.uploadImages = async (req, res) => {
  try {
    // Log incoming request details
    console.log("[uploadImages] User:", req.user ? req.user.id : "Unknown");
    if (!req.files || !req.files.file) {
      console.error("[uploadImages] No file uploaded");
      return res.status(400).json({ message: "No file uploaded." });
    }
    const { path } = req.body;
    let images = [];
    console.log(
      `[uploadImages] Uploading file: ${req.files.file.name}, size: ${req.files.file.size}, path: ${path}`
    );
    const url = await uploadToCloudinary(req.files.file, path);
    images.push(url);
    removeTmp(req.files.file);
    console.log(`[uploadImages] Upload successful:`, url);
    res.json(images);
  } catch (error) {
    console.error("[uploadImages] Error:", error);
    return res.status(500).json({
      message: error.message || "Image upload failed. Please try again.",
    });
  }
};

const uploadToCloudinary = async (file, path) => {
  return new Promise((resolve, reject) => {
    cloudinary.v2.uploader.upload(
      file.tempFilePath,
      {
        folder: path,
      },
      (err, cloudRes) => {
        if (err) {
          console.error("[uploadToCloudinary] Cloudinary error:", err);
          removeTmp(file);
          return reject(new Error("Upload image failed: " + err.message));
        }
        if (!cloudRes || !cloudRes.secure_url) {
          console.error(
            "[uploadToCloudinary] No secure_url in Cloudinary response",
            cloudRes
          );
          return reject(new Error("Upload image failed: No URL returned."));
        }
        resolve({
          url: cloudRes.secure_url,
        });
      }
    );
  });
};

const removeTmp = (file) => {
  fs.unlink(file.tempFilePath, (err) => {
    if (err) {
      console.error("[removeTmp] Error removing temp file:", err);
    }
  });
};
