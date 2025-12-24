const mongoose = require("mongoose")

const subscriberSchema = new mongoose.Schema({
    name: {
        type: String,
        requiered: true,
    },
    subscribedToChanel: {
        type: String,
        requiered: true,
    },
    subscribeDate: {
        type: Date,
        requiered: true,
        default: Date.now(),
    }
})

module.exports = mongoose.model("Subscriber", subscriberSchema)