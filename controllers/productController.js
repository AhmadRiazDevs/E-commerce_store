const productModel = require("../models/product-model");
const settingsModel = require("../models/settings-model");

async function getSettings() {
    let settings = await settingsModel.findOne();
    if (!settings) {
        settings = await settingsModel.create({});
    }
    return settings;
}

module.exports.listProducts = async function (req, res) {
    let sortby = req.query.sortby;
    let products = await productModel.find().sort({ createdAt: -1 });

    if (sortby === "popular") {
        products = products.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    let newArrivals = products.slice(0, 4);
    let hotSelling = products.filter((product) => product.stock <= 5).slice(0, 4);
    let specialSale = products.filter((product) => product.discount >= 15).slice(0, 4);

    if (hotSelling.length === 0) {
        hotSelling = products.slice(0, 4);
    }
    if (specialSale.length === 0) {
        specialSale = products.filter((product) => product.discount > 0).slice(0, 4);
    }

    let settings = await getSettings();
    let success = req.flash("success");
    res.render("shop", {
        products,
        newArrivals,
        hotSelling,
        specialSale,
        settings,
        success: success[0] || "",
        loggedin: true,
        user: req.user,
    });
};

module.exports.createProduct = async function (req, res) {
    try {
        let { name, description, category, price, discount, stock, bgcolor, panelcolor, textcolor, size } = req.body;
        await productModel.create({
            image: req.file.buffer,
            name,
            description,
            category,
            price: Number(price || 0),
            discount: Number(discount || 0),
            stock: Number(stock || 0),
            bgcolor,
            panelcolor,
            textcolor,
            size: size ? size.split(",").map((item) => item.trim()) : [],
        });

        req.flash("success", "Product created successfully!");
        res.redirect("/owners/admin");
    } catch (err) {
        req.flash("error", "Unable to create product.");
        res.redirect("/owners/admin");
    }
};

module.exports.getAdminPanel = async function (req, res) {
    let products = await productModel.find();
    let settings = await getSettings();
    let success = req.flash("success");
    let error = req.flash("error");

    res.render("createproducts", {
        products,
        settings,
        success: success[0] || "",
        error: error[0] || "",
        loggedin: true,
        user: req.user,
    });
};

module.exports.editProductPage = async function (req, res) {
    let product = await productModel.findById(req.params.id);
    if (!product) {
        req.flash("error", "Product not found.");
        return res.redirect("/owners/admin");
    }

    res.render("editproduct", {
        product,
        loggedin: true,
        user: req.user,
    });
};

module.exports.updateProduct = async function (req, res) {
    try {
        let updates = req.body;
        if (req.file && req.file.buffer) {
            updates.image = req.file.buffer;
        }
        updates.stock = Number(updates.stock || 0);
        updates.size = updates.size ? updates.size.split(",").map((item) => item.trim()) : [];
        updates.price = Number(updates.price || 0);
        updates.discount = Number(updates.discount || 0);

        await productModel.findByIdAndUpdate(req.params.id, updates, { new: true });
        req.flash("success", "Product updated successfully.");
        res.redirect("/owners/admin");
    } catch (err) {
        req.flash("error", "Unable to update product.");
        res.redirect("/owners/admin");
    }
};

module.exports.deleteProduct = async function (req, res) {
    try {
        await productModel.findByIdAndDelete(req.params.id);
        req.flash("success", "Product deleted successfully.");
        res.redirect("/owners/admin");
    } catch (err) {
        req.flash("error", "Unable to delete product.");
        res.redirect("/owners/admin");
    }
};