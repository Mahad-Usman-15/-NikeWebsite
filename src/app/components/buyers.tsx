"use client"
import { ImCross } from "react-icons/im";
import Image from "next/image";
import blog1 from "../images/blog1.jpg"
import blog2 from "../images/blog2.jpg"
import blog3 from "../images/blog3.jpg"
import blog4 from "../images/blog4.jpg"
import blog5 from "../images/blog5.jpg"
import blog6 from "../images/blog6.jpg"
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const buyers = [
    {
        id: 0,
        Name: "Ali",
        Message: "Ali Bought Nike Air Max",
        image:blog1,
        Location: "Lahore"
    },
    {
        id: 1,
        Name: "Sarah",
         image:blog2,
        Message: "Sarah purchased Adidas Ultraboost",
        Location: "Karachi"
    },
    {
        id: 2,
        Name: "Ahmed",
         image:blog3,
        Message: "Ahmed got Puma RS-X",
        Location: "Islamabad"
    },
    {
        id: 3,
        Name: "Fatima",
         image:blog4,
        Message: "Fatima bought New Balance 574",
        Location: "Faisalabad"
    },
    {
        id: 4,
        Name: "Usman",
         image:blog5,
        Message: "Usman purchased Reebok Nano X1",
        Location: "Peshawar"
    },
    {
        id: 5,
        Name: "Ayesha",
         image:blog2,
        Message: "Ayesha got Vans Old Skool",
        Location: "Multan"
    },
    {
        id: 6,
        Name: "Bilal",
         image:blog3,
        Message: "Bilal bought Jordan Retro 4",
        Location: "Rawalpindi"
    },
    {
        id: 7,
        Name: "Zainab",
         image:blog4,
        Message: "Zainab purchased Converse Chuck Taylor",
        Location: "Gujranwala"
    },
    {
        id: 8,
        Name: "Kamran",
         image:blog6,
        Message: "Kamran got Asics Gel-Kayano",
        Location: "Quetta"
    },
    {
        id: 9,
        Name: "Hina",
         image:blog6,
        Message: "Hina bought Skechers Go Walk",
        Location: "Hyderabad"
    },
    {
        id: 10,
        Name: "Omar",
         image:blog4,
        Message: "Omar purchased Under Armour HOVR",
        Location: "Sialkot"
    },
    {
        id: 11,
        Name: "Sana",
         image:blog3,
        Message: "Sana got Fila Disruptor",
        Location: "Bahawalpur"
    },
    {
        id: 12,
        Name: "Tariq",
         image:blog4,
        Message: "Tariq bought Timberland Boots",
        Location: "Sargodha"
    }
];


export default function GenerateBuyers(){
const [isindex,setisindex]=useState(0)
const [isvisible,setisvisible]=useState(true)
   useEffect(()=>{

const timer =setInterval(() => {
    // setisvisible(false)
setTimeout(()=>{
    setisindex((prev)=>(prev+1)%buyers.length)
      setisvisible(true)
},2000)


}, 4000);


return ()=>clearInterval(timer)
 
        

// return ()=>clearTimeout(timeout)
   },[buyers])
const currentItem=buyers[isindex]



    return(
        
            <motion.div
            initial={{opacity:0,x:0}}
            transition={{duration:0.7,ease:"linear"}}
            whileInView={{opacity:1,x:40}}
            className="bottom-0 fixed left-0 m-2 p-2 z-20"
            >
       {
        isvisible && (
    <div className="bg-slate-300 flex items-center justify-center w-72 md:w-96 p-2 rounded-2xl relative h-40 border border-gray-200">

    <button onClick={()=>setisvisible(!isvisible)} className="bg-gray-900 absolute top-0 -mt-2 -mr-2 right-0 p-1 "><ImCross className="h-8 w-8 fill-white"/></button>


<Image src={currentItem.image} alt={"Image"} className=" object-cobtain w-28 h-3/4 border border-black"/>

<span className="flex flex-col items-start gap-2 ml-1">
   <h1 className="text-gray-600 text-sm md:text-lg font-semibold">Someone Recently Bought</h1> 
    <h1 className="text-lg font-bold text-black">{currentItem.Name}</h1>
    <p className="text-blue-900 font-normal text-sm md:text-lg">{currentItem.Message} from {currentItem.Location}</p>
</span>
    </div>
        )
       }         


                </motion.div>
         

    )
}