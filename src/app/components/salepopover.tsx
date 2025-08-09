"use client"
import { useEffect, useState } from "react"
import {AnimatePresence,motion} from "framer-motion"
import { AiTwotoneShopping } from "react-icons/ai";

export default function SalePopover(){
    const [isloading,setisloading]=useState(false)
    const [ispopopen,setispopopen]=useState(false)
    const togglepop=()=>{
      setisloading(false)
      setispopopen(!ispopopen)
    }
    useEffect(()=>{
const timeout=setTimeout(()=>{
setisloading(true)

},5000)

return ()=>clearTimeout(timeout)
    },[])
    return(
        <div className="mx-auto flex items-center justify-center">
 {
isloading && (
   <AnimatePresence mode="popLayout">
    <motion.div 
        initial={{opacity:0,y:0}}
        animate={{opacity:1,y:30}}
        transition={{duration:0.5,ease:"easeIn"}}
      className="fixed w-full max-w-[300px] px-6 py-6 rounded bg-gray-100 z-50  -top-10"
        >

  <div className="">
  <div className="relative">
    <h3 className="text-base font-semibold text-blue-900">Never miss a sale 🛍️</h3>
    
  </div>
  <div className="mt-3">
    <p className="text-sm text-slate-500 leading-relaxed">Subscribe to get updates on our new products and exclusive promotions </p>
  </div>
  <div className="flex justify-end gap-6 w-full mt-6">
    <button
      type="button"
      onClick={togglepop}
      className="flex items-center justify-center shrink-0 text-slate-900 hover:text-blue-600 bg-white px-2 py-2 rounded cursor-pointer text-sm font-semibold"
    >
     
      Allow
    </button>
    <button
      type="button"
      onClick={()=>setisloading(!isloading)}
      className="flex items-center justify-center shrink-0 text-white transition-all duration-300 ease-out hover:text-white bg-blue-600 px-2 py-2 rounded cursor-pointer text-sm font-semibold"
    >
   Dismiss
     
    </button>
  </div>
</div>
</motion.div>
</AnimatePresence>
)
        }
        {ispopopen && (
          <div>
  <div onClick={togglepop} id="modal">
    <div className="fixed inset-0 p-4 flex flex-wrap justify-center items-center w-full h-full z-[1000] before:fixed before:inset-0 before:w-full before:h-full before:bg-[rgba(0,0,0,0.5)] overflow-auto">
      <div className="w-full place-items-center bg-transparent shadow-lg rounded-lg p-6 relative">
        <div className="flex items-center pb-3">
          <h3 className="flex gap-2 items-center text-white text-center text-3xl md:text-6xl tracking-wider font-semibold">
          Never Miss A Sale <AiTwotoneShopping className="fill-blue-700 w-8 md:w-16 md:h-16 h-8"/>
          </h3>
        
        </div>
     
    
      </div>
    </div>
  </div>
 
</div>

        )}
        </div>
       
      

    )
}




 
      
        
            
            
        