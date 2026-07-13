 
const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateToken");

module.exports.registerUser = async function (req, res) {
    try {
        let { email, password, fullname } = req.body;
        let existing = await userModel.findOne({ email });
        if (existing) {
            req.flash("error", "You already have an account, please login.");
            return res.redirect("/");
        }

        let hash = await bcrypt.hash(password, 10);
        let user = await userModel.create({
            email,
            password: hash,
            fullname,
        });

        let token = generateToken(user);
        res.cookie("token", token, { httpOnly: true });
        res.redirect("/shop");
    } catch (err) {
        req.flash("error", "Something went wrong, please try again.");
        res.redirect("/");
    }
};

module.exports.loginUser = async function (req, res) {
    try {
        let { email, password } = req.body;
        let user = await userModel.findOne({ email });
        if (!user) {
            req.flash("error", "Email or Password is incorrect!");
            return res.redirect("/");
        }

        let valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            req.flash("error", "Email or Password is incorrect!");
            return res.redirect("/");
        }

        let token = generateToken(user);
        res.cookie("token", token, { httpOnly: true });
        res.redirect("/shop");
    } catch (err) {
        req.flash("error", "Something went wrong, please try again.");
        res.redirect("/");
    }
};

module.exports.logout = function (req, res) {
    res.cookie("token", "", { maxAge: 0 });
    res.redirect("/");
};