"use client"
import { useEffect, useState } from "react"
import { IoIosArrowRoundBack } from "react-icons/io";

import master from "../images/mastercard.png"
import visa from "../images/visa.png"
import type { Product } from "../lib/type"
import Image from "next/image"
import { RiDeleteBinLine } from "react-icons/ri";
import {removeCart,updateQuantity,getCartItems} from "./cartContext"
import Link from "next/link"
import { FaMinus, FaPlus } from "react-icons/fa";
export default function Cart(){
  const [cartItems,setCartItems]=useState<Product[]>([])
// const [quantity,setisquantity]=useState(1)
// const handlequanity=(id:number,quantity:number)=>{
//   if (quantity<1)return;
//   updateQuantity(id,quantity)
//   setCartItems(getCartItems())
// }

// const increment=(id:number)=>{
//   setisquantity((prev)=>prev+1)
//   updateQuantity(id,quantity)

// }

// const decrement=(id:number)=>{
// if(quantity<1)return;
// setisquantity((prev)=>prev-1)
// updateQuantity(id,quantity)
// }

const handlequanity=(id:number,newQuantity:number)=>{
  if(newQuantity<1)return;
  updateQuantity(id,newQuantity)

  const updatecartitems=cartItems.map((item)=>
  item._id===id?{...item,inventory:newQuantity}:item
  )
  setCartItems(updatecartitems)
}
 const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price * item.inventory;
  }, 0);


  useEffect(()=>{
setCartItems(getCartItems())
  },[])

const handleremove=(id:number)=>{
removeCart(id)
const updatedcart=getCartItems()
setCartItems(updatedcart)
}
    return(
        <div className="max-w-full max-lg:max-w-2xl mx-auto p-4 bg-gray-100">
  <h1 className="text-xl md:text-3xl font-semibold text-blue-900">Shopping Cart</h1>
  <div className="grid lg:grid-cols-3 lg:gap-x-8 gap-x-6 gap-y-8 mt-6">
    <div className="lg:col-span-2 ">
      {
        cartItems.length>0 ? (
          <div>
  {
      cartItems.map((product,index)=>(
<div key={index} className="flex gap-4 px-4 py-6 rounded-md shadow-sm border border-gray-200">
        <div className="flex gap-6 sm:gap-4 max-sm:flex-col">
          <div className="w-24 h-24 max-sm:w-24 max-sm:h-24 shrink-0">
            <Image
              src={product.imageUrl}
              className="w-full h-full object-contain"
              alt={`product-${index}`}
              width={100}
              height={100}
              priority
            />
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-900">
          {product.productName}
              </h3>
              <p className="text-[13px] font-medium text-slate-500 mt-2 flex items-center gap-2">
                Colors:
                {
                  product.colors.map((bg,index)=>(
                    <span key={index} className={`inline-block w-4 h-4 rounded-sm `} style={{backgroundColor:bg}}/>
                  ))
                }
              </p>
            </div>
            <div className="mt-auto">
              <h3 className="text-sm font-semibold text-slate-900">Rs {product.price}.00</h3>
            </div>
          </div>
        </div>
        <div className="ml-auto flex flex-col">
          <div className="flex items-start gap-4 justify-end">
         
           
<RiDeleteBinLine onClick={()=>handleremove(product._id)} className="w-4 h-4 cursor-pointer fill-slate-400 hover:fill-red-600 inline-block"/>


          </div>
          <div className="flex items-center gap-3 mt-auto">
            <button
              type="button"
              onClick={()=>handlequanity(product._id,product.inventory-1)}
              className="flex items-center justify-center w-[18px] h-[18px] cursor-pointer bg-slate-400 outline-none rounded-full"
            >
             
              <FaMinus className="w-2 fill-white"/>

            </button>
            <span className="font-semibold text-base leading-[18px]">{product.inventory}</span>
            <button
            onClick={()=>handlequanity(product._id,product.inventory+1)}
              type="button"
              className="flex items-center justify-center w-[18px] h-[18px] cursor-pointer bg-slate-800 outline-none rounded-full"
            >
            
              <FaPlus   className="w-2 fill-white"/>

            </button>
          </div>
        </div>
      </div>
      ))
      }
      <div className="bg-white rounded-md px-4 py-6 h-max shadow-sm border border-gray-200">
      <ul className="text-slate-500 font-medium space-y-4">
      
       
       
       
        <li className="flex flex-wrap gap-4 text-sm font-semibold text-slate-900">
          Total <span className="ml-auto">Rs {totalPrice}</span>
        </li>
      </ul>
      <div className="mt-8 space-y-4">
     <Link href="/checkout">   <button
          type="button"
          className="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-slate-800 hover:bg-slate-900 text-white rounded-md cursor-pointer"
        >
          Buy Now
        </button>
        </Link>
<Link href="/shop"><button
          type="button"
          className="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-slate-50 hover:bg-slate-100 text-slate-900 border border-gray-300 rounded-md cursor-pointer"
        >
          Continue Shopping
        </button></Link>  
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-4">
        <Image
          src={master}
          alt="card1"
          className="w-10 object-contain"
           width={100}
              height={100}
              priority
        />
        <Image
          src={visa}
          alt="card2"
          className="w-10 object-contain"
           width={100}
              height={10}
              priority
        />
       
      </div>
    </div>
          </div>
        ):(
          <div className="mx-auto p-2 grid grid-cols-1 items-center justify-center">
            <p className="text-xl font-normal cursor-pointer text-blue-700 ">No items in the Cart</p>
           <Link href="/shop">  <button className="relative group inline-flex scale-100 hover:scale-105 transform transition-all ease-in duration-500 bg-gradient-to-r from-blue-600 via-blue-400 mt-2 to-blue-700 px-2 text-white items-center gap-1 p-2">
<IoIosArrowRoundBack className="opacity-0 group-hover:opacity-100 transition-all  ease-in  w-8 h-8"/>Continue Shopping
             </button></Link>
          </div>
        )
      }
    
      
    </div>
    
  </div>
</div>

    )
}