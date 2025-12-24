const express = require("express")
const router = express.Router()
const Subscriber = require("../models/subscriber")

//getting all
router.get("/", async (req, res) => {
    try {
        const subscribers = await Subscriber.find()
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})
//getting one 

//creating one

router.post("/", async (req, res) => {
    const subscriber = new Subscriber({
        name: req.body.name,
        subscribedToChanel: req.body.subscribedToChanel
    })
    try {
        const newSubscriber = await subscriber.save()
        res.status(201).json(newSubscriber)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

async function getSubscriber(req, res, next) {

}

module.exports = router