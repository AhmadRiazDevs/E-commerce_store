const mongoose = require('mongoose');

const settingsSchema = mongoose.Schema({
    rewardDiscountPercentage: {
        type: Number,
        default: 10,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("settings", settingsSchema);