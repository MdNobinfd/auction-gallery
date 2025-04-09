import React, { useState } from 'react'
import logo from '../assets/logo.png'
import aveture from '../assets/aveture.png'
import { FaBars } from "react-icons/fa";
import { MdNotificationAdd } from "react-icons/md";

const Navbar = () => {
    const[show, setShow] = useState(true)
    const handleshow= ()=>{
        setShow(!show)
    }
  return (
    <div className='flex items-center justify-between container mx-auto py-6'>
        <div className="">
            <a href="#">
            <img src={logo} alt="" />
            </a>
        </div>
        <div className={`lg:block ${show ? 'hidden ' : 'block absolute top-10 left-1/2 '}`}>
            <ul className={`lg:flex items-center gap-x-[78px] font-poppins font-normal text-[22px] `}>
                <li><a href="#">Home</a></li>
                <li><a href="#">Auctions</a></li>
                <li><a href="#">Categories</a></li>
                <li><a href="#">How to works</a></li>
            </ul>
        </div>
        <div className="flex items-center justify-between gap-x-4">
            <MdNotificationAdd size={30} />
            <img className='w-[40px]' src={aveture} alt="" />

        </div>
        <button className='lg:hidden block cursor-pointer' onClick={handleshow}><FaBars />

        </button>
    </div>
  )
}

export default Navbar