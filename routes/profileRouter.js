const express = require("express");
const router = express.Router();
const isLoggedin = require("../middlewares/isLoggedIn");

router.get("/profile", isLoggedin, function (req, res) {
    res.render("profile", {
        loggedin: true,
        user: req.user,
    });
});

module.exports = router;