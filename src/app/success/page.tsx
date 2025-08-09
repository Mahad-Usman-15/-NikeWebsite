import { IoIosArrowRoundBack } from "react-icons/io";
import Link from "next/link";
export default function Success(){
    return(
        <div className="flex flex-col items-center justify-center h-[400px] px-1 py-2">
<h1 className="text-2xl md:text-4xl font-normal tracking-wider text-blue-700">Payment Successfully</h1>
<Link href="/shop"><button className="relative group inline-flex scale-100 hover:scale-105 transform transition-all ease-in duration-500 bg-gradient-to-r from-blue-600 via-blue-400 mt-2 to-blue-700 px-2 text-white items-center gap-1 p-2">
<IoIosArrowRoundBack className="opacity-0 group-hover:opacity-100 transition-all  ease-in  w-8 h-8"/>Continue Shopping
             </button></Link>
        </div>
    )
}