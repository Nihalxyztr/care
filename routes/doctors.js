const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// BLOCK DOCTOR FROM ACCESSING THERAPISTS PAGE
function blockDoctor(req, res, next) {
    if (res.locals.doctor) {
        return res.status(403).send("❌ Doctors cannot access this page.");
    }
    next();
}

// Show all doctors (ONLY USERS / GUESTS)
router.get("/therapists", async (req, res) => {
    const { specialization } = req.query;

    let filter = {};
    if (specialization && specialization.trim() !== "") {
        filter.specialization = specialization;
    }

    const doctors = await Doctor.find(filter);

    res.render("therapists", {
        doctors,
        specialization
    });
});


// Doctor profile page
router.get("/doctor/:id", blockDoctor, async (req, res) => {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.send("Doctor not found");

    res.render("doctor-profile", { doctor });
});

module.exports = router;
