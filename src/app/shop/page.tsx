"use client"

import { BsFilterRight } from "react-icons/bs";
import Hero from "../images/hero.jpg"

import { useEffect, useState } from "react"

import Swal from 'sweetalert2'
import { allProducts } from "@/sanity/lib/queries"
import Image from "next/image"

import sanityFetch from "@/sanity/lib/fetch"
import type { Product } from "../lib/type"
import { addtocart} from "../cart/cartContext"
import Link from "next/link"
const categories = ["All", "Just In", "Promo Exclusion", "Sustainable Materials", 'Trending', 'Best Seller']
export default function Shop() {
  const [isproducts, setisproducts] = useState<Product[]>([])
  const [isactivecategory, setisactivecategory] = useState("All")
  const [isopen, setIsOpen] = useState(false)
  const [filtered, setisfiltered] = useState<Product[]>([])
  const [priceRange, setisPriceRange] = useState<number>(11000)
  const handlecategory = (category: string) => {
    setisactivecategory(category)
    if (category === "All") {
      setisfiltered(isproducts)
    } else {
      setisfiltered(isproducts.filter((cat) => cat.status === category))
    }
  }
  useEffect(() => {
    const filtered = isproducts.filter((product) => product.price <= priceRange)
    setisfiltered(filtered)

  }, [priceRange, isproducts])

  const handlepricechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setisPriceRange(Number(e.target.value))
  }
  const handleopen = () => {
    setIsOpen(!isopen)
  }
  const handleaddtocart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault()
    Swal.fire({
      title: 'Confirmation',
      text: `${product.productName} added to cart`,
      icon: 'success',
      iconColor: "green",
      confirmButtonText: "OK",

      position: "center"
    })
    addtocart(product)
  }


  useEffect(() => {
    async function fetchproducts() {
      try {
        const fetcheddata: Product[] = await sanityFetch({
          query: allProducts
        })


        console.log("Fetched products:", fetcheddata)

        setisproducts(fetcheddata)
      } catch (err) {
        console.error("Error Fetching data", err)
      }

    }
    fetchproducts()


  }, [])
  const handleATOZ = () => {
    const sorted = [...isproducts].sort((a, b) => a.productName.localeCompare(b.productName))
    setisfiltered(sorted)
  }
  const handleZTOA = () => {
    const sorted = [...isproducts].sort((a, b) => b.productName.localeCompare(a.productName))
    setisfiltered(sorted)
  }
  const featured = () => {
    setisfiltered(filtered)
  }

  const handleonchange = (value: string) => {
    if (value === "Featured") {
      return featured()
    }
    else if (value === "Alphabetically,AtoZ") {
      return handleATOZ()
    }
    else if (value === "Alphabetically,ZtoA") {
      handleZTOA()
    }

  }
  return (
    <div className="flex flex-col ">

{/* hero Section */}
      <div className="relative h-100 w-full flex items-center justify-center">
        <Image src={Hero} alt="image" className="w-full  tranform animate-pulse duration-1000" />
        <span className="flex flex-col items-center justify-center  lg:justify-self-end text-justify inset-0 absolute z-20 px-2 py-2 m-6">
          <h2 className="text-2xl sm:text-4xl lg:text-6xl text-white font-bold md:text-slate-900 text-center">Shoes Collection</h2>
          <p className="text-xl lg:text-3xl font-normal text-cyan-500 px-1 py-1 bg-white">Wear your style</p>
        </span>
      </div>


      <div className="flex justify-between gap-10 flex-row items-start mt-10">



        <div className="sticky z-20 bg-white min-h-screen hidden lg:block  top-0 left-0 w-full max-w-[300px]  shadow-md px-6 sm:px-8  py-6">
          <div className="flex items-center border-b border-gray-300 pb-2 mb-6">
            <h3 className="text-slate-900 text-lg font-semibold">Filter</h3>

          </div>



          <div>
            <h6 className="text-slate-900 text-sm font-semibold">Price</h6>
            <input min={2000} max={12000} type="range" className="bg-blue-900 border-2 border-blue-700 rounded px-1 py-1 fill-blue-400 top-0 w-full h-1.5 bg-transparent appearance-none cursor-pointer 
              [&::-webkit-slider-thumb]:appearance-none 
              [&::-webkit-slider-thumb]:w-5 
              [&::-webkit-slider-thumb]:h-5 
              [&::-webkit-slider-thumb]:bg-blue-500 
              [&::-webkit-slider-thumb]:rounded-full 
              [&::-webkit-slider-thumb]:border-2 
              [&::-webkit-slider-thumb]:border-blue-700 
              [&::-webkit-slider-thumb]:shadow-md 
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-5 
              [&::-moz-range-thumb]:h-5 
              [&::-moz-range-thumb]:bg-pink-500 
              [&::-moz-range-thumb]:rounded-full 
              [&::-moz-range-thumb]:border-2 
              [&::-moz-range-thumb]:border-blue-200 
              [&::-moz-range-thumb]:shadow-md 
              [&::-moz-range-thumb]:cursor-pointer
              [&::-moz-range-thumb]:border-none" value={priceRange} onChange={handlepricechange} />

          </div>

          <div>
            <hr className="my-6 border-gray-300" />
            <ul className="mt-6 space-y-4">
              {
                categories.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <input onClick={() => handlecategory(item)} id="zara" type="checkbox"
                      className={`w-4 h-4 cursor-pointer ${isactivecategory === item ? "bg-blue-900" : "bg-none"}`} />
                    <label htmlFor="zara" className="text-slate-600 font-medium text-sm cursor-pointer">{item}</label>
                  </li>
                ))
              }



            </ul>


          </div>



        </div>










        



       
            <div className={`w-full top-0 left-0 fixed block lg:hidden  bg-white  z-50  max-w-[250px] transform transition-all duration-300 ease-in    shadow-md px-6 sm:px-8 h-screen py-6 ${isopen ? "translate-x-0" : "-translate-x-full"}`}>
              <div className="flex items-center border-b border-gray-300 pb-2 mb-6">
                <h3 className="text-slate-900 text-lg font-semibold">Filter</h3>
                
              </div>


              <div>
                <h6 className="text-slate-900 text-sm font-semibold">Price</h6>
                 <input min={2000} max={12000} type="range" className="bg-blue-900 border-2 border-blue-700 rounded px-1 py-1 fill-blue-400 top-0 w-full h-1.5 bg-transparent appearance-none cursor-pointer 
              [&::-webkit-slider-thumb]:appearance-none 
              [&::-webkit-slider-thumb]:w-5 
              [&::-webkit-slider-thumb]:h-5 
              [&::-webkit-slider-thumb]:bg-blue-500 
              [&::-webkit-slider-thumb]:rounded-full 
              [&::-webkit-slider-thumb]:border-2 
              [&::-webkit-slider-thumb]:border-blue-700 
              [&::-webkit-slider-thumb]:shadow-md 
              [&::-webkit-slider-thumb]:cursor-pointer
              [&::-moz-range-thumb]:w-5 
              [&::-moz-range-thumb]:h-5 
              [&::-moz-range-thumb]:bg-pink-500 
              [&::-moz-range-thumb]:rounded-full 
              [&::-moz-range-thumb]:border-2 
              [&::-moz-range-thumb]:border-blue-200 
              [&::-moz-range-thumb]:shadow-md 
              [&::-moz-range-thumb]:cursor-pointer
              [&::-moz-range-thumb]:border-none" value={priceRange} onChange={handlepricechange} />

              </div>
          


              <div>
                <hr className="my-6 border-gray-300" />
                <ul className="mt-6 space-y-4">
                  {
                    categories.map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <input onClick={() => handlecategory(item)} id="zara" type="checkbox"
                          className={`w-4 h-4 cursor-pointer ${isactivecategory === item ? "bg-blue-900" : "bg-none"}`} />
                        <label htmlFor="zara" className="text-slate-600 font-medium text-sm cursor-pointer">{item}</label>
                      </li>
                    ))
                  }



                </ul>


              </div>




            </div>

         
          

<div className="flex flex-col items-center gap-3 ">

          <div className="flex lg;hidden w-full  mb-5  lg:hidden p-1">
            <span onClick={handleopen} className="border items-center flex justify-center hover:bg-slate-200 border-slate-900 px-3 py-2 w-full">
              <BsFilterRight />
              <button className="font-normal font-[Poppins] text-lg">Filter</button>
            </span>
            <span className="border justify-center hover:bg-slate-200 border-slate-900 inline-flex items-center  px-3 py-2 w-full">
              <select onChange={(e) => handleonchange(e.target.value)} className=" hover:bg-slate-200">
                <option onClick={featured}  value="Featured">Featured</option>
                <option onClick={handleATOZ} value="Alphabetically,AtoZ" >Alphabetically,AtoZ</option>
                <option onClick={handleZTOA} value="Alphabetically,ZtoA">Alphabetically,ZtoA</option>

              </select>

            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 z-20  gap-4 sm:gap-6 px-2 py-2">
            {
              filtered.map((product) => (

                <div key={product._id} className="bg-white flex flex-col rounded-sm overflow-hidden shadow-md hover:scale-[1.01] transition-all relative">
                  <Link href={`/productsdetailpage/${product.slug.current}`}>

                    <div className="w-full">

                      <Image
                        src={product.imageUrl}
                        alt={`Product-${product.productName}`}
                        className=" w-full brightness-100"
                        width={700}
                        height={700}
                        priority
                      />
                    </div>


                    <div className="p-4">
                      <h5 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2">
                        {product.productName}
                      </h5>
                      <div className="mt-2 flex items-center flex-wrap gap-2">
                        <h6 className="text-sm sm:text-base font-semibold text-slate-900">
                          Rs{""}{product.price}.00
                        </h6>

                      </div>
                    </div>
                  </Link>
                  <div className="min-h-[50px] p-4 !pt-0">
                    <button
                      onClick={(e) => handleaddtocart(e, product)}
                      type="button"
                      className="absolute left-0 right-0 bottom-3 cursor-pointer max-w-[88%] mx-auto text-sm px-2 py-2 font-medium w-full bg-blue-600 hover:bg-blue-700 text-white tracking-wide outline-none border-none rounded-sm"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              ))
            }


          </div>
</div>
          


        </div>
            <div className="block lg:hidden  h-screen w-full ">
              {isopen && (
          <div onClick={() => setIsOpen(!isopen)} className="fixed inset-0 bg-black/45 bg-opacity-30 z-40 lg:hidden">
            <div
              className="absolute inset-0  opacity-30 h-screen"
            ></div>
          </div>
        )}
              </div>

      </div>
  


  )
}