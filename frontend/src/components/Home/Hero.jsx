import React from "react"
import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <div className="h-[75vh] flex md:flex">
        <div className="w-fulll lg:w-3/6 flex flex-col items-center lg:items-start justify-center">
            <h1 className="text-4xl lg:text-6xl font-semibold text-white-100 text-center lg:text-left">
                Start Your Journey Now
            </h1>
            
            <p className="mt-4 text-xl text-zinc-300 text-center lg:text-left">
                Discover your favourite stories, enriching knowledge and boundless inspiration in our vast empire of books
            </p>
            <div className="mt-8">
                <Link to="/browse" className="text-white-100 text-xl lg:text-2xl font-semibold border border-white-100 px-10 py-2 hover:bg-zinc-800 rounded-full">
                Explore Books
                </Link>
            </div>

        </div>
        <div className="w-full lg:w-2/6 h-auto lg:h-[100%] flex items-center justify-center ml-40">
            <img src="./hero.png" alt="hero" />
        </div>
    </div>
   )
}

export default Hero