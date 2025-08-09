"use client"
import Image from "next/image";
import { StaticImageData } from "next/image";
import blog1 from "../images/blog1.jpg"
import blog2 from "../images/blog2.jpg"
import blog3 from "../images/blog3.jpg"
import blog4 from "../images/blog4.jpg"
import blog5 from "../images/blog5.jpg"
import blog6 from "../images/blog6.jpg"
import blog7 from "../images/blog7.jpg"
import blog8 from "../images/blog8.jpg"
import blog9 from "../images/blog9.jpg"
import blog10 from "../images/blog10.jpg"
import { useState } from "react";
import Link from "next/link";
 type BlogsPost = {
  id: number;
  title: string;
  shortdescription: string;
  views: string;
  comments: string;
  
  image:StaticImageData
  slug: string;
};

const shoeBlogPosts: BlogsPost[] = [
  {
    id: 1,
    title: "10 Must-Have Running Shoes for 2024",
    shortdescription: "Discover the top running shoe trends this year and find your perfect pair.",
    views: "15,342",
    comments: "87",
    image:blog1,
    slug: "must-have-running-shoes-2024"
  },
  {
    id: 2,
    title: "How to Clean Your Sneakers Like a Pro",
    shortdescription: "Step-by-step guide to keeping your favorite sneakers looking brand new.",
    views: "23,156",
    comments: "124",
     image:blog2,
    slug: "how-to-clean-sneakers"
  },
  {
    id: 3,
    title: "The Ultimate Guide to Sustainable Footwear",
    shortdescription: "Eco-friendly shoe brands that don't compromise on style or comfort.",
    views: "9,876",
    comments: "56",
     image:blog3,
    slug: "sustainable-footwear-guide"
  },
  {
    id: 4,
    title: "Basketball Shoes: Performance vs. Style",
    shortdescription: "What to look for when choosing basketball shoes for different needs.",
    views: "12,543",
    comments: "43",
     image:blog4,
    slug: "basketball-shoes-performance-vs-style"
  },
  {
    id: 5,
    title: "Why Comfortable Work Shoes Matter",
    shortdescription: "How the right work shoes can improve your productivity and health.",
    views: "8,921",
    comments: "32",
     image:blog5,
    slug: "comfortable-work-shoes"
  },
  {
    id: 6,
    title: "The History of Iconic Sneaker Designs",
    shortdescription: "From Air Jordans to Stan Smiths - the stories behind legendary sneakers.",
    views: "18,765",
    comments: "98",
     image:blog6,
    slug: "history-iconic-sneakers"
  },
  {
    id: 7,
    title: "Winter Boot Buying Guide: What to Consider",
    shortdescription: "Key features to look for when shopping for winter boots this season.",
    views: "11,234",
    comments: "67",
     image:blog7,
    slug: "winter-boot-buying-guide"
  },
  {
    id: 8,
    title: "Are Expensive Shoes Worth the Price?",
    shortdescription: "We break down when premium footwear is justified and when it's not.",
    views: "14,678",
    comments: "112",
     image:blog8,
    slug: "expensive-shoes-worth-it"
  },
  {
    id: 9,
    title: "How to Choose the Right Shoe Size Every Time",
    shortdescription: "Avoid returns and discomfort with our comprehensive sizing guide.",
    views: "20,456",
    comments: "145",
     image:blog9,
    slug: "choose-right-shoe-size"
  },
  {
    id: 10,
    title: "The Best Shoes for Travel in 2024",
    shortdescription: "Our top picks for comfortable, versatile shoes perfect for globetrotters.",
    views: "16,789",
    comments: "92",
     image:blog10,
    slug: "best-travel-shoes-2024"
  }
];
export default function About(){
   const [query,setisquery]=useState("")
  const [blogs,setisblogs]=useState(shoeBlogPosts)
  const handlesearch=()=>{
const filtered=shoeBlogPosts.filter((blog)=>
    blog.title.toLowerCase().includes(query.toLowerCase())
  )
  setisblogs(filtered)
  }
  const handleinputchange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    setisquery(e.target.value);
  }
    return(
        <section className="flex flex-col items-center md:items-start justify-center px-3 py-3">
          <div className="flex items-center gap-2">
           <div className='flex flex-col md:flex-row items-center gap-3 mr-auto p-2'>
         <h1 className='text-blue-600 font-bold text-2xl md:text-3xl '>Latest Blogs</h1>
        <div className="flex border-2 border-blue-500 overflow-hidden max-w-md mx-auto">
        <input value={query} onChange={handleinputchange}  type="email"  placeholder="Search Something..."
          className="w-full outline-none bg-white text-gray-600 text-sm px-4 py-3" />
        <button onClick={handlesearch}  type='button' className="flex items-center justify-center bg-[#007bff] px-5 text-sm text-white">
          Search
        </button>
      </div>
      </div>
          </div>

    <div className=" mx-auto mt-10 w-full">
      {blogs.length>0?(
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
  {
        blogs.map((blog)=>(
  <div key={blog.id} className="p-4 ">
        <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
          <Image
            className="lg:h-52 md:h-36 w-full object-fill"
            src={blog.image}
            alt="blog"
          />
          <div className="p-6">
           
            <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
              {blog.title}
            </h1>
            <p className="leading-relaxed mb-3">
           {blog.shortdescription}
            </p>
            <div className="flex items-center flex-wrap ">
              <Link href={`/blogs/${blog.slug}`} className="text-indigo-500 inline-flex items-center md:mb-2 lg:mb-0">
                Learn More
                <svg
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </Link>
              <span className="text-gray-400 mr-3 inline-flex items-center lg:ml-auto md:ml-0 ml-auto leading-none text-sm pr-3 py-1 border-r-2 border-gray-200">
                <svg
                  className="w-4 h-4 mr-1"
                  stroke="currentColor"
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx={12} cy={12} r={3} />
                </svg>
               {blog.views}
              </span>
              <span className="text-gray-400 inline-flex items-center leading-none text-sm">
                <svg
                  className="w-4 h-4 mr-1"
                  stroke="currentColor"
                  strokeWidth={2}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                </svg>
                {blog.comments}
              </span>
            </div>
          </div>
        </div>
      </div>
        ))
      }
</div>

      ):(
        <p className="text-xl text-blue-900 font-bold">No Blogs found</p>
      )
      


      }
      
    

  </div>
</section>

    )
}



