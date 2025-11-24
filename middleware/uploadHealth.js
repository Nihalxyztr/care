const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/healthRecords");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "_" + file.originalname);
    }
});

const allowed = ["image/jpeg", "image/png", "application/pdf"];

const fileFilter = (req, file, cb) => {
    // Always accept file
    cb(null, true);

    // But store error so route can handle it
    if (!allowed.includes(file.mimetype)) {
        req.invalidFile = true;
    }
};

module.exports = multer({ storage, fileFilter });
