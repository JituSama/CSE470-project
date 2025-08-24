const router = require("express").Router()
const User = require("../models/user")
const { authenticateToken } = require("./userAuth")

//add book to wishlist

router.put("/add-to-wishlist", authenticateToken, async (req, res) => {
    try {
        const {bookid, id} = req.headers
        const userData = await User.findById(id)
        const isBookWishlist = userData.wishlist.includes(bookid)

        if (isBookWishlist) {
            return res.status(200).json({message:"Book is already in Wishlist"})
        }

        await User.findByIdAndUpdate(id, {$push: { wishlist: bookid }})
        return res.status(200).json({message:"Book Added in Wishlist"})

    } catch (error) {
        return res.status(500).json({message: "An error occured!"})
    }
})


//remove a book from wishlist
router.put("/remove-from-wishlist", authenticateToken, async (req, res) => {
    try {
        const {bookid, id} = req.headers
        const userData = await User.findById(id)
        const isBookWishlist = userData.wishlist.includes(bookid)

        if (isBookWishlist) {
            await User.findByIdAndUpdate(id, {$pull: { wishlist: bookid }})
        }

        return res.status(200).json({message:"Book removed from Wishlist"})

    } catch (error) {
        return res.status(500).json({message: "An error occured!"})
    }
})

//show wishlist of a particular user
router.get("/get-wishlist", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers
        const userData = await User.findById(id).populate("wishlist")
        const wishlistBooks = userData.wishlist
        return res.status(200).json({
            status: "Success",
            data: wishlistBooks,
        })
    } catch (error) {
        return res.status(500).json({message: "An error occured!"})
    }
})

module.exports = router