const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const isLoggedin = require("../middlewares/isLoggedIn");
const isAdmin = require("../middlewares/isAdmin");
const productController = require("../controllers/productController");

router.get("/", function (req, res) {
    res.redirect("/shop");
});

router.post("/create", isLoggedin, isAdmin, upload.single("image"), productController.createProduct);
router.get("/edit/:id", isLoggedin, isAdmin, productController.editProductPage);
router.post("/edit/:id", isLoggedin, isAdmin, upload.single("image"), productController.updateProduct);
router.post("/delete/:id", isLoggedin, isAdmin, productController.deleteProduct);

module.exports = router;