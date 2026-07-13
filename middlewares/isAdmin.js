module.exports = function (req, res, next) {
    if (!req.user || !req.user.isAdmin) {
        req.flash("error", "You need admin access to view that page.");
        return res.redirect("/shop");
    }

    next();
};