'use client'
import Image from "next/image"
import logo from "../images/Logo.png"
import Link from "next/link"
import { IoBag } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
// import Marquee from "react-fast-marquee";
import { FaChevronRight } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useEffect, useState } from "react";
import { BsLightningChargeFill } from "react-icons/bs";
import { usePathname } from "next/navigation";
import Marquee from "react-fast-marquee";
const hitems=["Free Shipping all over Pakistan","Up to 55% Off","Welcome to our store","Summer sale"]
export default function Navbar(){
const [isopen,setisopen]=useState(false)
  const [cartCount, setCartCount] = useState(0);
const [isClient, setIsClient] = useState(false);
const pathame=usePathname()
  useEffect(() => {
    setIsClient(true);
  }, []);
  // Fetch cart count from localStorage on initial load
  useEffect(() => {
    const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(cartItems.length);
  }, []);

 
    return (
      <div className="">
        {
          pathame==="/"&&(
 <div className="gap-20">
            <Marquee loop={0} speed={70} autoFill direction="right" pauseOnHover className="flex items-center px-2 py-2  bg-gradient-to-tr from-blue-300 via-blue-500 to-blue-700  gap-20">
              {
                hitems.map((item,index)=>(
                <span key={index} className="gap-5 flex items-center">
                  <h1 className="text-lg text-white">{item}</h1>
<BsLightningChargeFill className="fill-blue-50"/>

                </span>
                ))
              }
            </Marquee>
          </div>  
          )
        }
       
 <header className="sticky top-0 left-0 shadow-md tracking-wide  z-50">
          
  <div className="flex flex-wrap items-center justify-between gap-4 px-10 py-3 bg-white min-h-[65px]">
    <Link href="/">
      <Image
        src={logo}
        alt="logo"
        className="w-20 sm:w-24 "
      />
    </Link>

    {/* For Larger screens */}
    <div
      id="collapseMenu"
      className="max-lg:hidden lg:!block max-lg:before:fixed max-lg:before:bg-black max-lg:before:opacity-50 max-lg:before:inset-0 max-lg:before:z-50"
    >
      <button
        id="toggleClose"
        className="lg:hidden fixed top-2 right-4 z-[100] rounded-full bg-white w-9 h-9 flex items-center justify-center border border-gray-200 cursor-pointer"
      >
        {/* <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-3.5 h-3.5 fill-black"
          viewBox="0 0 320.591 320.591"
        >
          <path
            d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"
            data-original="#000000"
          />
          <path
            d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"
            data-original="#000000"
          />
        </svg> */}
      </button>
      <ul className="lg:flex lg:gap-x-5 max-lg:space-y-3 max-lg:fixed max-lg:bg-white max-lg:w-1/2 max-lg:min-w-[300px] max-lg:top-0 max-lg:left-0 max-lg:p-6 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50">
        <li className="mb-6 hidden max-lg:block">
        
        </li>
        <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
          <Link
            href="/"
            className="hover:text-blue-700 hover-underline-animation text-blue-700 block font-medium text-xl"
          >
            Home
          </Link>
        </li>
        <li className="max-lg:border-b  max-lg:border-gray-300 max-lg:py-3 px-3">
          <Link
            href="/shop"
            className="hover:text-blue-700 hover-underline-animation
         transition-all ease-in duration-300 text-slate-900 block font-medium text-xl"
          >
            Shop
          </Link>
        </li>
        <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
          <Link
            href="/blogs"
            className="hover:text-blue-700 hover-underline-animation
         transition-all ease-in duration-300 text-slate-900 block font-medium text-xl"
          >
          Blogs
          </Link>
        </li>
        <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
          <Link
            href="/about"
            className="hover:text-blue-700 hover-underline-animation
         transition-all ease-in duration-300 text-slate-900 block font-medium text-xl"
          >
          About
          </Link>
        </li>
        <li className="max-lg:border-b max-lg:border-gray-300 max-lg:py-3 px-3">
          <Link
            href="/contact"
            className="hover:text-blue-700 hover-underline-animation
         transition-all ease-in duration-300  text-slate-900 block font-medium text-xl"
          >
           Contact
          </Link>
        </li>
        
       
      </ul>
    </div>

   {/* <div  className="flex  max-lg:ml-auto menu-toggler">
    
      <button    className=" lg:hidden cursor-pointer">
        <GiHamburgerMenu onClick={()=>setisopen(!isopen)} name="menu" id="menu" className="fill-[#03346E] w-6 h-6"/>

      </button>
        
    </div> */}
 <div className="block lg:hidden  h-full max-lg:ml-auto">
        <button onClick={() => setisopen(!isopen)}><GiHamburgerMenu className={`w-7 h-7 z-50 `} /></button>
        {isopen && (
          <div onClick={() => setisopen(!isopen)} className="fixed bg-black/45 inset-0 bg-opacity-30 z-[-1] lg:hidden">
            <div
              className="absolute inset-0  opacity-30 h-screen"
            ></div>
          </div>
        )}
      </div>

    
<div className={`container fixed  block items-start h-screen bg-white w-64 left-0 top-0 lg:hidden z-20 transform bg-gradient-to-t  transition-all duration-300 ease-in ${isopen?"translate-x-0":"-translate-x-full"}` }>
  <div className="flex items-center justify-between">
     <Link href="/">
      <Image
        src={logo}
        alt="logo"
        className="w-20 sm:w-24 "
      />
    </Link>
  <button onClick={()=>setisopen(!isopen)} className="fixed top-0 right-0 p-5 hover:rotate-45 cursor-default"><RxCross2 style={{color:"black",width:30,height:30}}/></button>

  </div>
  
  

      <ul
     
    className=" flex flex-col items-start justify-start w-full space-y-4 mt-16 p-4 mx-auto"
     >
      
 <Link href="/" className="flex items-center justify-between w-full hover:text-black/55"><li   className=" text-2xl cursor-pointer font-medium   ">Home</li><FaChevronRight className="w-5 h-5"/></Link>
 <hr className="border w-full border-slate-200"/>
 <Link href="/shop" className="flex items-center justify-between w-full  text-blue-700 animate-pulse"><li  className="text-2xl cursor-pointer   font-medium">Shop</li><FaChevronRight className="w-5 h-5 font-thin"/></Link>
  <hr className="border w-full border-slate-200"/>
 
 <Link href="/about" className="flex items-center justify-between w-full  hover:text-black/55"><li  className="text-2xl cursor-pointer  text-black font-medium">About</li><FaChevronRight className="w-5 h-5"/></Link>
  <hr className="border w-full border-slate-200"/>
 <Link href="/blogs" className=" flex items-center justify-between w-full  hover:text-black/55"><li  className="text-2xl cursor-pointer  text-black font-medium">Blogs</li><FaChevronRight className="w-5 h-5"/></Link>
  <hr className="border w-full border-slate-200"/>
 <Link href="/contact" className="flex items-center justify-between w-full  hover:text-black/55"><li  className="text-2xl cursor-pointer  text-black font-medium">Contact</li><FaChevronRight className="w-5 h-5"/></Link>
   </ul>

             
        
  
  
 

  
</div>
           


    
      <div className="relative">
  <Link href="/cart"><IoBag className="fill-[#03346E] w-6 h-6"/></Link>
  {
   isClient && cartCount>0&&(
      <span className="absolute -top-0 -right-5  bg-blue-900 text-white px-2 py-2 rounded-3xl w-6 h-6 flex items-center justify-center">{cartCount}</span>
    )
  }
      </div>
    
    
  </div>

</header>

      </div>
       

    )
}