"use client"
import { useEffect, useState } from "react"
import { Product } from "../lib/type"
import { getCartItems} from "../cart/cartContext"
import Image from "next/image"
import { client } from "@/sanity/lib/client"
import { useRouter } from "next/navigation"
import mastercard from "../images/mastercard.png"
import visa from "../images/visa.png"
const Checkout=()=>{
  const router =useRouter()
  const [checkoutdata,setischeckoutdata]=useState({
    Firstname:"",
    Lastname:"",
    Address:"",
    City:"",
    Postalcode:"",
    Phone:"",
  })
const [isloading,setisloading]=useState(false)
  const Handleinputchange = (e:React.ChangeEvent<HTMLInputElement>)=>{


setischeckoutdata({
  ...checkoutdata,
  [e.target.name]:e.target.value,

})

  }

  const Handlesubmit=async (e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    if(checkoutdata){
localStorage.getItem("applied discount")
    }

    const orderData={
      _type:"order",
      Firstname:checkoutdata.Firstname,
      Lastname:checkoutdata.Lastname,
      Address:checkoutdata.Address,
      City:checkoutdata.City,
      Postalcode:checkoutdata.Postalcode,
      Phone:checkoutdata.Phone,
      cartItems:cartItems.map(item=>({
          _type:"reference",
          _ref:item._id
        })),
      total:`Rs${totalPrice}`,
      orderdate:new Date().toISOString

    }
    console.log(orderData)
    try {
      setisloading(true)
      await client.create(orderData)
      localStorage.removeItem("applied")
  router.push("/success")
    }catch(error){
      console.error("Error Fetching",error)
      router.push("/cancel")
    }finally {
      setisloading(false);
    }
  }
  const [cartItems,setCartItems]=useState<Product[]>([])
  useEffect(()=>{
  setCartItems(getCartItems())
    },[])
     const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price * item.inventory;
  }, 0);
    return(
        <div className="bg-white p-4">
  <div className="md:max-w-5xl max-w-xl mx-auto">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">


      <div className="lg:col-span-2 max-md:order-1">
        <h2 className="text-3xl font-semibold text-slate-900">
          Make a payment
        </h2>
        <p className="text-slate-500 text-sm mt-4">
          Complete your transaction swiftly and securely with our easy-to-use
          payment process.
        </p>
        <div className="mt-8 max-w-lg">
          <h3 className="text-lg font-semibold text-slate-900">
            Payment
          </h3>
          <div className="flex flex-wrap gap-4 justify-between mt-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="w-5 h-5 cursor-pointer"
                id="card"
                // defaultChecked=""
              />
              <label htmlFor="card" className="ml-4 flex gap-2 cursor-pointer">
                <Image
                  src={mastercard}
                  className="w-12"
                  alt="card1"
                   width={100} height={100}
                />
                <Image
                src={visa}                  className="w-12"
                  alt="card3"
                   width={100} height={100}
                />
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="w-5 h-5 cursor-pointer"
                id="paypal"
              />
              <label
                htmlFor="paypal"
                className="ml-4 flex gap-2 cursor-pointer text-lg font-normal text-gray-400"
              >
                Cash on delivery(COD)
              </label>
            </div>
          </div>
        </div>
      </div>

<div className="lg:col-span-2 max-md:order-1">
        <h2 className="text-3xl font-semibold text-slate-900">
         Delivery Details
        </h2>
       
        {/* <div className="mt-8 max-w-lg">
          <h3 className="text-lg font-semibold text-slate-900">
            Payment
          </h3>
          <div className="flex flex-wrap gap-4 justify-between mt-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="w-5 h-5 cursor-pointer"
                id="card"
                // defaultChecked=""
              />
              <label htmlFor="card" className="ml-4 flex gap-2 cursor-pointer">
                <img
                  src="https://readymadeui.com/images/visa.webp"
                  className="w-12"
                  alt="card1"
                />
                <img
                  src="https://readymadeui.com/images/master.webp"
                  className="w-12"
                  alt="card3"
                />
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="w-5 h-5 cursor-pointer"
                id="paypal"
              />
              <label
                htmlFor="paypal"
                className="ml-4 flex gap-2 cursor-pointer text-lg font-normal text-gray-400"
              >
                Cash on delivery(COD)
              </label>
            </div>
          </div>
          <form className="mt-12">
            <div className="grid gap-4">
              <div>
                <input
                  type="text"
                  placeholder="Cardholder's Name"
                  className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"
                />
              </div>


              <div className="flex bg-gray-100 border border-gray-200 rounded-md focus-within:border-purple-500 focus-within:bg-transparent overflow-hidden">
              
                 
                 
                
                <input
                  type="number"
                  placeholder="Card Number"
                  className="px-4 py-3.5 text-slate-900 w-full text-sm outline-0 bg-transparent"
                />
              </div>



              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="number"
                    placeholder="EXP."
                    className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"
                  />
                </div>
                <div>
                  <input
                    type="number"
                    placeholder="CVV"
                    className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"
                  />
                </div>
              </div>
            </div>
            <button
              type="button"
              className="mt-8 w-40 py-3 text-[15px] font-medium bg-purple-500 text-white rounded-md hover:bg-purple-600 tracking-wide cursor-pointer"
            >
              Pay
            </button>
          </form>
        </div> */}

        <div className="mt-8 max-w-lg space-y-4">
          <form action="
          "
          onSubmit={Handlesubmit}
          className="mt-8 max-w-lg space-y-4"
          >
            <select className="mb-2 px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0">
  <option value="">Pakistan</option>
</select>


  <input name="Firstname" value={checkoutdata.Firstname} onChange={Handleinputchange} required type="text" placeholder="First Name" className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"/>

  {/* {formerrors.Firstname && (<p>Hello</p>) } */}




<input name="Lastname" value={checkoutdata.Lastname} onChange={Handleinputchange} required type="text" placeholder="Last Name" className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"/>
<input name="Address" value={checkoutdata.Address} onChange={Handleinputchange} required type="text" placeholder="Address" className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"/>
<input name="City" value={checkoutdata.City} onChange={Handleinputchange} required type="text" placeholder="City" className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"/>
<input name="Postalcode"value={checkoutdata.Postalcode} onChange={Handleinputchange} required type="number" placeholder="Postal code" className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"/>
<input name="Phone" value={checkoutdata.Phone} onChange={Handleinputchange} required type="tel" placeholder="Phone" className="px-4 py-3.5 bg-gray-100 text-slate-900 w-full text-sm border border-gray-200 rounded-md focus:border-purple-500 focus:bg-transparent outline-0"/>
<button
              type="submit"
              className="mt-8 w-40 py-3 text-[15px] font-medium bg-blue-500 text-white rounded-md hover:bg-blue-600 tracking-wide cursor-pointer"
            >
              Pay
            </button>
            {
isloading &&(<div
  className="bg-green-500 text-white font-semibold tracking-wide flex items-center w-full min-w-xs max-w-lg p-4 rounded-md shadow-md shadow-green-100"
  role="alert"
>
  <div className="shrink-0 mr-3">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 fill-white inline"
      viewBox="0 0 512 512"
    >
      <ellipse
        cx={256}
        cy={256}
        fill="#fff"
        data-original="#fff"
        rx={256}
        ry="255.832"
      />
      <path
        className="fill-green-600"
        d="m235.472 392.08-121.04-94.296 34.416-44.168 74.328 57.904 122.672-177.016 46.032 31.888z"
        data-original="#ffffff"
      />
    </svg>
  </div>
  <span className="text-[15px] mr-3">Payment Succesfully</span>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-3 cursor-pointer shrink-0 fill-white ml-auto"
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
  </svg>
</div>
)        }
          </form>

        </div>
      </div>


      <div className="bg-gray-100 p-6 rounded-md top-0 right-0 h-full">
        <h2 className="text-2xl font-semibold text-slate-900">Rs {totalPrice}</h2>
        <ul className="text-slate-500 font-medium mt-8 space-y-4">
{
  cartItems.map((item,index)=>(
<li key={index} className="flex flex-wrap gap-4 text-sm items-center">
  <span className="grid space-y-2">
  <Image src={item.imageUrl} alt="productimage" width={100} height={100}/>
 {item.productName}{" "}
 <h1>{"Quantity:"}{item.inventory}</h1>
  </span>
           
            <span className="ml-auto font-semibold text-slate-900">
              Rs {item.price}
            </span>
          </li>
  ))
}
          

        
          
          <li className="flex flex-wrap gap-4 text-[15px] font-semibold text-slate-900 border-t border-gray-300 pt-4">
            Total <span className="ml-auto">Rs{totalPrice}</span>
          </li>
        </ul>
      </div>


    </div>
  </div>
</div>

    )
}

export default Checkout