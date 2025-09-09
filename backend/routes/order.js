const router = require("express").Router()
const { authenticateToken } = require("./userAuth")
const Book = require("../models/book")
const Order = require("../models/order")
const User = require("../models/user")

//place order
router.post("/place-order", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers
        const { order } = req.body

        for (const orderData of order) {
            const newOrder = new Order({user: id, orderData: orderData._id})
            const orderDataFromDb = await newOrder.save()

            //saving order in user model
            await User.findByIdAndUpdate(id, {
                $push: {orders: orderDataFromDb._id},
            })
            //clearing cart
            await User.findByIdAndUpdate(id, {
                $pull: {cart: orderData._id}
            })

        }

        return res.json({
            status: "Success",
            message: "Order Placed Successfully!"
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error"})
    }
})

//get order history of user
router.get("/get-order-history", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers
        const userData = await User.findById(id).populate({
            path: "orders",
            populate: { path: "book" },
        })

        const ordersData = userData.orders.reverse();
        return res.json({
            status: "Success",
            data: ordersData,
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "Internal server error"})
    }
})

//get all orders (admin)
router.get("/get-all-orders", authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(id)
        if (user.role !== "admin") {
            return res.status(400).json({message: "You don't have the authority to update orders!"})
        }
        const userData = await Order.find()
            .populate({
                path: "book",
            })
            .populate({
                path: "user",
            })
            .sort({ createdAt: -1})
        return res.json({
            status: "Success",
            data: userData
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error"})
    }
})

//update order (admin)
router.put("/update-order/:id", authenticateToken, async (req, res) => {
    try {
        const {id} = req.headers

        //check if its an admin 
        const user = await User.findById(id)
        if (user.role !== "admin") {
            return res.status(400).json({message: "You don't have the authority to update orders!"})
        }

        await Order.findByIdAndUpdate(id, {status: req.body.status})
        return res.json({
            status: "Success",
            message: "Status Updated Successfully",
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error"})
    }
})



module.exports = router