//ownersRouter.js
const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owners-model");
const productModel = require("../models/product-model");
const bcrypt = require("bcrypt");

// Yaad rakhein: Ye route sirf tabhi chalega agar terminal mein NODE_ENV="development" set ho!
if (process.env.NODE_ENV === "development") {
    router.post("/create", async function (req, res) {
        try {
            let owners = await ownerModel.find();
            if (owners.length > 0) {
                return res.status(504)
                .send("You don't have permission to create a new owner.");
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
}

router.get("/admin", async function (req, res) {
    let products = await productModel.find();
    let success = req.flash("success");
    res.render("admin", {products, success});
});

router.get("/createproducts", function (req, res) {
    let success = req.flash("success");
    res.render("createproducts", {success});
});

router.get("/", function (req, res) {
    res.send("hey, from Owner.");
});

module.exports = router;