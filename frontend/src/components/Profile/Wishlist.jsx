import axios from "axios";
import React, { useEffect, useState } from "react";
import BookCard from "../BookCard/BookCard"

const Wishlist = () => {
    const [WishlistBooks, setWishlistBooks] = useState()
    const headers = {
        id: localStorage.getItem("id"),
        authorization: `Bearer ${localStorage.getItem("token")}`
    }
    useEffect(() => {
        const fetch = async () => {
            const response = await axios.get("http://localhost:1000/api/v1/get-wishlist", {headers}                
            )
            setWishlistBooks(response.data.data)
        }
        fetch()
    }, [WishlistBooks])
    return (
        <>
            {WishlistBooks?.length === 0 && (
                <div className="text-5xl  h-[100%] font-semibold text-zinc-500 flex items-center justify-center">
                    No Books in Wishlist
                </div>
            )}

            <div className="grid grid-cols-4 gap-4">
                
                {WishlistBooks && WishlistBooks.map((items, i) =>(
                    <div key={i}>
                        <BookCard data={items} wishlist={true}/>
                    </div>
                ))}
            </div>
        </>
        
        )
}

export default Wishlist