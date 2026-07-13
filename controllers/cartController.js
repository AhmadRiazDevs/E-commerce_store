const userModel = require("../models/user-model");
const productModel = require("../models/product-model");
const settingsModel = require("../models/settings-model");

async function getSettings() {
    let settings = await settingsModel.findOne();
    if (!settings) {
        settings = await settingsModel.create({});
    }
    return settings;
}

module.exports.getCart = async function (req, res) {
    let user = await userModel.findById(req.user._id).populate("cart.product");
    let cartItems = user.cart || [];
    let total = cartItems.reduce((sum, item) => {
        let product = item.product;
        let price = Number(product.price || 0);
        let discount = Number(product.discount || 0);
        let discounted = Math.round(price * (1 - discount / 100));
        return sum + discounted * item.quantity;
    }, 0);

    let settings = await getSettings();
    res.render("cart", {
        cartItems,
        total,
        settings,
        success: req.flash("success")[0] || "",
        loggedin: true,
        user: req.user,
    });
};

module.exports.addToCart = async function (req, res) {
    let product = await productModel.findById(req.params.productid);
    if (!product) {
        req.flash("error", "Product not found.");
        return res.redirect("/shop");
    }

    if (product.stock <= 0) {
        req.flash("error", "This product is out of stock.");
        return res.redirect("/shop");
    }

    let cartItem = req.user.cart.find((item) => item.product.toString() === req.params.productid);
    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity += 1;
        } else {
            req.flash("error", "No more stock available for this product.");
            return res.redirect("/shop");
        }
    } else {
        req.user.cart.push({ product: req.params.productid, quantity: 1 });
    }

    await req.user.save();
    req.flash("success", "Added to cart");
    res.redirect("/shop");
};

module.exports.removeFromCart = async function (req, res) {
    req.user.cart = req.user.cart.filter((item) => item.product.toString() !== req.params.productid);
    await req.user.save();
    req.flash("success", "Item removed from cart.");
    res.redirect("/cart");
};

module.exports.changeQuantity = async function (req, res) {
    let { action } = req.body;
    let cartItem = req.user.cart.find((item) => item.product.toString() === req.params.productid);
    if (!cartItem) {
        req.flash("error", "Cart item not found.");
        return res.redirect("/cart");
    }

    let product = await productModel.findById(req.params.productid);
    if (!product) {
        req.flash("error", "Product not found.");
        return res.redirect("/cart");
    }

    if (action === "increase" && cartItem.quantity < product.stock) {
        cartItem.quantity += 1;
    }
    if (action === "decrease") {
        cartItem.quantity = Math.max(1, cartItem.quantity - 1);
    }

    await req.user.save();
    res.redirect("/cart");
};

module.exports.clearCart = async function (req, res) {
    req.user.cart = [];
    await req.user.save();
    req.flash("success", "Cart cleared.");
    res.redirect("/cart");
};

module.exports.checkout = async function (req, res) {
    let user = await userModel.findById(req.user._id).populate("cart.product");
    let cartItems = user.cart || [];
    if (cartItems.length === 0) {
        req.flash("error", "Your cart is empty.");
        return res.redirect("/cart");
    }

    let settings = await getSettings();
    let total = 0;
    for (let item of cartItems) {
        let product = item.product;
        if (!product || product.stock < item.quantity) {
            req.flash("error", `Insufficient stock for ${product ? product.name : 'an item'}.`);
            return res.redirect("/cart");
        }

        let price = Number(product.price || 0);
        let discount = Number(product.discount || 0);
        let discounted = Math.round(price * (1 - discount / 100));
        total += discounted * item.quantity;
    }

    if (user.rewardAvailable) {
        let rewardAmount = Math.round(total * (settings.rewardDiscountPercentage / 100));
        total = Math.max(0, total - rewardAmount);
        user.discountProgress = 0;
        user.rewardAvailable = false;
        user.rewardRedeemedAt = new Date();
        req.flash("success", `Reward applied! You saved ₹${rewardAmount}.`);
    } else {
        user.discountProgress = Math.min(100, (user.discountProgress || 0) + 5);
        if (user.discountProgress >= 100) {
            user.rewardAvailable = true;
            req.flash("success", "Congratulations! You are now eligible for a special reward on your next purchase.");
        }
    }

    for (let item of cartItems) {
        await productModel.findByIdAndUpdate(item.product._id, {
            $inc: { stock: -item.quantity },
        });
    }

    user.order.push({
        items: cartItems.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
            price: item.product.price,
            discount: item.product.discount,
        })),
        total,
        purchasedAt: new Date(),
    });

    user.cart = [];
    await user.save();

    req.flash("success", `Purchase successful. Total paid ₹${total}.`);
    res.redirect("/shop");
};