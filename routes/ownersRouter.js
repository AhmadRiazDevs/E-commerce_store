//ownersRouter.js
const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owners-model");
const bcrypt = require("bcrypt");
const isLoggedin = require("../middlewares/isLoggedIn");
const isAdmin = require("../middlewares/isAdmin");
const productController = require("../controllers/productController");

// Development owner creation route
router.post("/create", async function (req, res) {
    try {
        let owners = await ownerModel.find();
        if (owners.length > 0) {
            return res.status(504).send("You don't have permission to create a new owner.");
        }

        let { fullname, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        let createdOwner = await ownerModel.create({
            fullname,
            email,
            password: hash,
        });

        res.status(201).send(createdOwner);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.get("/admin", isLoggedin, isAdmin, productController.getAdminPanel);

module.exports = router;