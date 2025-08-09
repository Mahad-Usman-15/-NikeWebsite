"use client"
import { FaWhatsapp } from "react-icons/fa"
import Marquee from "react-fast-marquee";
import { FaThumbsUp } from "react-icons/fa6";
import { GiCardExchange } from "react-icons/gi";

import { FaStore } from "react-icons/fa";
import { FaTruck } from "react-icons/fa";
import Image from "next/image";

import men from "../images/mens.webp"
import women from "../images/womens.webp"
import wear from "../images/wear.webp"
import { fourproducts } from "@/sanity/lib/queries";
import Link from "next/link"
// import Marquee from "react-fast-marquee"
import "keen-slider/keen-slider.min.css"
import { useEffect,useState } from "react";
import type { Product } from "../lib/type";
import sanityFetch from "@/sanity/lib/fetch";
import { addtocart } from "../cart/cartContext";
import Swal from "sweetalert2";
const marqueevalues=[{
  id:0,
  tag:"Easy return and exchange",
  icon:<GiCardExchange className="text-white h-10 w-10"/>
},
{
  id:1,
  tag:"10000+ Happy Customers",
  icon:<FaThumbsUp className="text-white h-10 w-10"/>
},
{
  id:3,
tag:"World Wide Shiping",
icon:<FaTruck className="text-white h-10 w-10"/>
}
,
{
  id:4,
tag:"10+ Outlets",
icon:<FaStore className="text-white h-10 w-10"/>

}
]
const categories=[{
  title:"Men",
  image:men,

},
{
  title:"Women",
  image:women,

},
{
  title:"Wear",
  image:wear,
},
]


export default function Main(){
 const [sixproducts,setisproducts]=useState<Product[]>([])
 const videosautocarousel=[
{
id:0,
src:"/videos/video1.mp4",
alt:"video1"
},
{
id:1,
src:"/videos/video1.mp4",
},
{
id:2,
src:"/videos/video2.mp4",
},
{
id:3,
src:"/videos/video3.mp4",
}

]
//  const [currentIndex, setCurrentIndex] = useState(0);
const [isactiveindex,setisactiveindex]=useState(0)
  const [bannerIndex, setBannerIndex] = useState(0);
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


    const nextBanner = () => {
        setBannerIndex((prevIndex) =>
            prevIndex === videosautocarousel.length - 1 ? 0 : prevIndex + 1
        );
    };
    

    useEffect(() => {
        const interval = setInterval(() => {
            nextBanner()
        }, 4000);
        return () => clearInterval(interval)
    }, [bannerIndex])
useEffect(()=>{
const timer=
setTimeout(()=>{
  setisactiveindex((prev)=>(prev+1)%videosautocarousel.length)
},5000)

return ()=>clearTimeout(timer)


},[videosautocarousel,isactiveindex])
const videos=videosautocarousel[isactiveindex]
useEffect(()=>{
  const fetched=async()=>{
    try{
      const fetched=await sanityFetch({
        query:fourproducts,
      })
      console.log("Fetched products:", fetched)
      setisproducts(fetched)
    }catch(error){
      console.error("Error Fetching products",error)
    }finally{
      console.log("Error Fetching")
    }
  }
  const result=fetched()
  console.log(result)
},[])

    return(
        <div>
            <div className="fixed bottom-4 left-4 z-50">
          <div className="relative group">
            <a
              href="https://wa.me/9233345678"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact us on WhatsApp"
            >
              <FaWhatsapp className="w-12 h-12 p-2 bg-green-400 rounded-full shadow-lg hover:bg-green-500 transition-colors duration-200" />
            </a>

            <div className="absolute hidden group-hover:block left-full ml-3 top-1/2 transform -translate-y-1/2">
              <div className="relative bg-white text-green-900 text-sm font-semibold px-3 py-2 rounded shadow-lg whitespace-nowrap">
                Chat with us!
                {/* <div className="absolute w-3 h-3 transform rotate-45 -left-1 top-1/2 -translate-y-1/2"></div> */}
              </div>
            </div>
          </div>
        </div>




 <div className="bg-[#021526]">
  <div className="relative overflow-hidden">

    <div className=" max-w-screen-xl w-full mx-auto py-16 lg:py-28 px-6 sm:px-8">
      <div className="flex flex-col justify-center items-start relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
          Welcome to
          <span className="text-indigo-400 block">Shoes.com</span>
        </h1>
        <div className="mt-6 "> 
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed w-full text-start line-clamp-2">
    Step into luxury with our exclusive premium footwear collection. <br className="hidden lg:block"/>
    Experience unmatched style and ultimate comfort.
          </p>
          <div className="mt-5 flex flex-wrap items-start gap-6">
            <div className="rounded-md shadow-sm">
           <Link href={"/shop"}>  <button className="w-full flex items-center justify-center px-8 py-4 font-medium text-base tracking-wide rounded-full text-slate-900 bg-white hover:bg-indigo-100 transition border-0 cursor-pointer">
                Get Started
              </button></Link> 
            </div>
            <div>
            
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">

   
<video key={videos.id} src={videos.src} muted autoPlay loop className="object-cover object-top aspect-square w-full"></video>
       
    </div>

  </div>
</div>



<div className="p-4 mx-auto lg:max-w-6xl md:max-w-4xl">
  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-blue-900 mb-6 sm:mb-8 text-center">
 Best Sellers
  </h2>
  <div className="grid grid-cols-2 sm:grid-cols-3  gap-4 sm:gap-6">
    {
      sixproducts.map((product)=>(
 <div key={product._id} className="bg-white flex flex-col rounded-sm overflow-hidden shadow-md hover:scale-[1.01] transition-all relative">
      <Link href={`/productsdetailpage/${product.slug.current}`}>
        <div className="w-full">
          <Image
            src={product.imageUrl}
            alt={`product-${product._id}`}
            className="w-full  object-cover"
            width={348}
            priority
            height={348}
          />
        </div>
        <div className="p-4">
          <h5 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2">
           {product.productName}
          </h5>
          <div className="mt-2 flex items-center flex-wrap gap-2">
            <h6 className="text-sm sm:text-base font-semibold text-slate-900">
              Rs{product.price}.000
            </h6>
           
          </div>
        </div>
      </Link>
      <div className="min-h-[50px] p-4 !pt-0">
        <button
          type="button"
          onClick={(e)=>handleaddtocart(e,product)}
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
<Link href="/">
<div className="w-full h-full bg-image">

</div>
</Link>

<div className=" py-4 mx-auto lg:max-w-6xl md:max-w-4xl max-w-xl">
  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">
    Top Categories
  </h2>
  <div className="grid grid-cols-1 md:grid-cols-3  sm:gap-6 gap-4">
    {
      categories.map((cat,index)=>(
 <div key={index} className="bg-gray-100 rounded-lg group overflow-hidden cursor-pointer relative z-20 hover:before:bg-black before:absolute before:inset-0 before:opacity-20 before:transition-all">
      <Link href={"/shop"}>
      <div className="w-full aspect-[41/50] overflow-hidden ">
        <Image
          src={cat.image}
          alt={cat.title}
          className="h-full w-full object-cover"
        />
      </div></Link>
   <span className="flex items-center justify-center absolute opacity-0 inset-0  group-hover:opacity-100 transform transition-all ease-in duration-300">
<h1 className="  text-3xl md:text-4xl text-center font-bold text-white ">{cat.title}</h1>
   </span>
        
   
    </div>
      ))
    }
   

   
  </div>
</div>
<div className="w-full mt-5 mb-5">
<Marquee speed={50} gradient={false}   direction={"left"} className="bg-blue-900 h-36 ">
  {
    marqueevalues.map((value)=>(
<span key={value.id} className="h-full flex flex-col items-center w-60">
<i className="">{value.icon}</i>
<h1 className="text-lg md:text-2xl text-center font-normal text-white text-balance">{value.tag}</h1>
</span>
    ))
  }

</Marquee>
</div>
<div className="inset-0 fixed  z-[-1] overflow-hidden">
  <video
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
  >
    {/* <source src="/videos/fixedvideo.mp4" type="video/mp4" /> */}

  </video>
</div>


        </div>
       

    )
}