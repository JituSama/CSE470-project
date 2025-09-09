import React, { useEffect, useState } from "react"
import axios from "axios"
import { GrLanguage } from "react-icons/gr";
import { useNavigate, useParams } from "react-router-dom"
import { FaHeart } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const ViewBookDetails = () => {

    const{ id } = useParams()
    const navigate = useNavigate()
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn)
    const role = useSelector((state) => state.auth.role)
    const [Data, setData] = useState()
    useEffect(() => {
        const fetch = async() => {
            const response = await axios.get(
                `http://localhost:1000/api/v1/get-book-by-id/${id}`
            )
            
            setData(response.data.data)
        }
        fetch()
    }, [])
    const headers = {
        id: localStorage.getItem("id"),
        authorization: `Bearer ${localStorage.getItem("token")}`,
        bookid: id,
    }
    
    const handleWishlist = async () => {
        const response = await axios.put(
            "http://localhost:1000/api/v1/add-to-wishlist", 
            {}, 
            {headers}
        )
        alert(response.data.message)
    }
    const handleCart = async () => {
        const response = await axios.put("http://localhost:1000/api/v1/add-to-cart", 
            {},
            {headers}
        )
        alert(response.data.message)
        
    }
    const deleteBook = async() => {
        const response = await axios.delete(
            "http://localhost:1000/api/v1/delete-book", 
            {headers}
        )
        alert(response.data.message)
        navigate("/browse")
    }
    return (
        <div className="px-12 py-8 bg-zinc-900 flex gap-8">
            <div className="px-12 py-8 bg-zinc-900">
                {Data ? (
                    <div className="flex gap-8">
  
                        <div className="bg-zinc-800 rounded p-4 h-[88vh] w-3/6 flex items-center justify-center gap-6">
                            <img
                                src={Data.url}
                                alt={Data.title || "Book cover"}
                                className="h-[70vh]"
                            />
                            {isLoggedIn === true && role === "user" &&(
                                <div className="flex flex-col gap-6 items-center justify-center">
                                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:text-red-500"
                                    onClick={handleWishlist}
                                    >
                                        <FaHeart size={30} className="bg-white rounded-full text-4xl"/>
                                    </button>
                                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:text-blue-500"
                                    onClick={handleCart}
                                    >
                                        <FaCartArrowDown size={30} className="bg-white rounded-full text-4xl"/>
                                    </button>
                                </div>
                            )}
                            {isLoggedIn === true && role === "admin" &&(
                                <div className="flex flex-col gap-6 items-center justify-center">
                                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:text-blue-500">
                                        <FaEdit size={30} className="bg-white rounded-full text-4xl"/>
                                    </button>
                                    <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:text-red-500" onClick={deleteBook}>
                                        <MdDelete size={30} className="bg-white rounded-full text-4xl"/>
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="p-4 w-3/6 text-white">
                            <h1 className="text-4xl text-zinc-300 font-semibold">{Data.title}</h1>
                            <p className="text-zinc-400 mt-1">by {Data.author}</p>
                            <p className="text-lg text-zinc-500 italic mt-4">{Data.desc}</p>
                            <p className="flex mt-4 items-center justify-start text-zinc-400">
                                <GrLanguage className="me-3" /> {Data.language}
                            </p>
                            <p className="mt-6 text-green-400 text-3xl font-bold">
                                Price : $ {Data.price}
                            </p>
                        </div>
                    </div>
                ) : (
                    <p className="text-white text-xl">Loading book details...</p>
                )}
            </div>       
        </div>
    )
}

export default ViewBookDetails

{/* <div className="bg-zinc-800 rounded p-4 h-[88vh] w-3/6 flex items-center justify-start">
                {Data ? (
                    <img
                        src={Data.url}
                        alt = "/"
                        className="h-[70vh]"
                    />
                  ) : (
                    <p className="text-white">Loading book details...</p>
            )} 
            </div>    
            <div className="p-4 w-3/6"></div>
                <h1 className="text-4xl text-zinc-300 font-semibold">{Data.title} </h1>
                <p className="text-zinc-400 mt-1">by {Data.author}</p>
                <p className="text-lg text-zinc-500 italic mt-4 text-xl">{Data.desc} </p>
                <p className="flex mt-4 items-center justify-start text-zinc-400">
                <GrLanguage className="me-3"/> {Data.language}
                </p>
                <p className="mt-6 text-green-400 text-3xl font-bold">
                Price : $ {Data.price}
                </p> */}