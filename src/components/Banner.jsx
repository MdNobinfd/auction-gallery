import React from 'react'

const Banner = () => {
  return (
    <div className='bg-[url(./assets/Banner-min.jpg)] bg-center bg-cover bg-no-repeat pt-[229px] pb-[202px] text-white'>
        <div className="container mx-auto">
        <div className="max-w-[631px]">
        <h2 className='font-sora font-semibold text-5xl'>Bid on Unique Items from Around the World</h2>
        <p className='font-sora font-light text-2xl pt-5 pb-8'>Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</p>
        <button className='font-sora font-medium  text-xl py-4 px-8 text-black bg-white rounded-4xl cursor-pointer hover:bg-[#ffd337] duration-300 hover:text-white'>Explore Auctions</button>
        </div>
        </div>
            
    </div>
  )
}

export default Banner