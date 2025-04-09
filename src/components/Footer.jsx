import React from 'react'
import logo from '../assets/logo.png'
const Footer = () => {
  return (
    <div className='py-[132px] container mx-auto'>
        <div className=""><img className='mx-auto' src={logo} alt="" /></div>
        <div className="pt-3 pb-[23px] ">
            <ul className='flex items-center justify-center gap-x-[18px]'>
                <li>Bid.</li>
                <li>Win.</li>
                <li>Own.</li>
            </ul>
        </div>
        <div className="pb-[33px] ">
            <ul className='flex items-center justify-center gap-x-[51px]'>
                <li><a href="#">Home</a></li>
                <li><a href="#">Auctions</a></li>
                <li><a href="#">Categories</a></li>
                <li><a href="#">How to works</a></li>
            </ul>
        </div>
        <p className='text-center'>© 2025 AuctionHub. All rights reserved.</p>

    </div>
  )
}

export default Footer