// middleware/uploadPrescription.js
const multer = require("multer");
const path = require("path");

// Ensure folder "uploads/prescriptions" exists in project root.

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/prescriptions");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "_" + file.originalname);
    }
});

const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png"
];

const fileFilter = (req, file, cb) => {
    cb(null, allowedTypes.includes(file.mimetype));
};

module.exports = multer({
    storage,
    fileFilter
});
