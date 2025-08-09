"use client"
import React from "react"
import { useKeenSlider, KeenSliderPlugin } from "keen-slider/react"
import "keen-slider/keen-slider.min.css"
import Image from "next/image"
import picture from "../images/about page websites.webp"
import { IoIosStar } from "react-icons/io";


const corevalues = [
  {
    id: 0,
    title: "Perfect Fit",
    desc: "Engineered for comfort with adaptive cushioning and perfect arch support — all day, every day."
  },
  {
    id: 1,
    title: "Style & Versatility",
    desc: "From streetwear to formalwear — our shoes complement every look, every lifestyle."
  },
  {
    id: 2,
    title: "Durability Guaranteed",
    desc: "Made with premium, eco-friendly materials that last — we don’t just talk quality, we walk it."
  },
  {
    id: 3,
    title: "Global Shipping",
    desc: "We deliver worldwide with fast, reliable shipping — no matter where you are, style is just a step away."
  },
  {
    id: 4,
    title: "24/7 Customer Support",
    desc: "Have questions or need help? Our support team is always here to assist you, day or night."
  },
  {
    id: 5,
    title: "Easy Returns",
    desc: "Not the right fit? No worries. Enjoy hassle-free returns and exchanges within 30 days."
  }
]
const testimonials = [
  {
    id: 0,
    Name: "Sarah Ahmed",
    testimonial: "These shoes are unbelievably comfortable. I wore them for 10 hours straight and my feet felt amazing. Totally worth every penny!"
  },
  {
    id: 1,
    Name: "Jason Lee",
    testimonial: "Stylish and durable — I’ve had mine for over a year and they still look brand new. Highly recommend!"
  },
  {
    id: 2,
    Name: "Ayesha Khan",
    testimonial: "I love how versatile they are. I can wear them to work, to the gym, or even on a casual night out. Super convenient!"
  },
  {
    id: 3,
    Name: "Mohammad Usman",
    testimonial: "Finally found a pair that fits perfectly and supports my feet all day. No more heel pain!"
  },
  {
    id: 4,
    Name: "Emma Johnson",
    testimonial: "Great customer service! I had to exchange for a different size, and the process was quick and easy."
  },
  {
    id: 5,
    Name: "Daniel Chen",
    testimonial: "I’ve received so many compliments on these shoes. People always ask me where I got them!"
  },
  {
    id: 6,
    Name: "Lina Rodriguez",
    testimonial: "Lightweight, breathable, and chic. My go-to pair for daily wear now!"
  },
  {
    id: 7,
    Name: "Omar Siddiqui",
    testimonial: "They handled my hiking trip like a champ — rugged but still sleek-looking. Impressive build quality."
  },
  {
    id: 8,
    Name: "Hira Malik",
    testimonial: "I appreciate the eco-friendly materials used. It’s good to know I’m making a stylish and sustainable choice."
  },
  {
    id: 9,
    Name: "Zain Ali",
    testimonial: "Best investment this year. My feet thank me every time I put them on!"
  }
]

export default function About() {
  const carousel: KeenSliderPlugin = (slider) => {
    const z = 300
    function rotate() {
      const deg = 360 * slider.track.details.progress
      slider.container.style.transform = `translateZ(-${z}px) rotateY(${-deg}deg)`
    }
    slider.on("created", () => {
      const deg = 360 / slider.slides.length
      slider.slides.forEach((element, idx) => {
        element.style.transform = `rotateY(${deg * idx}deg) translateZ(${z}px)`
      })
      rotate()
    })
    slider.on("detailsChanged", rotate)
  }
  const [sliderRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: true,
      selector: ".carousel__cell",
      renderMode: "custom",
      mode: "free-snap",
    },
    [carousel]
  )
  return (
    <div>
      {/* About Brand Section */}
      <div className="bg-gray-100 px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:max-w-6xl max-w-2xl mx-auto">
          <div className="text-left">
            <h2 className="text-blue-900 text-3xl font-bold mb-6">
              Step into Comfort and Style
            </h2>
            <p className="mb-4 text-lg text-slate-500 leading-relaxed">
              At [Shoes.com], we believe your shoes should take you places — in comfort, in confidence, and in style. Our collection blends modern trends with timeless design to bring you footwear that matches your every step.
            </p>
            <p className="mb-4 text-lg text-slate-500 leading-relaxed">
              Whether you&apos;re hitting the gym, the office, or a night out, our shoes are built for performance, durability, and everyday elegance. Designed for real life, by people who understand what feet go through every day.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              Each pair goes through a rigorous quality check process and uses sustainably sourced materials, so you can walk confidently knowing you’re making a lgart choice for your feet — and the planet.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              Join thousands of happy customers who trust us to deliver comfort, durability, and unmatched style in every step.
            </p>
          </div>
          <div>
            <Image
              src={picture}
              alt="Shoe collection"
              className="rounded-lg object-contain w-full h-full"
              width={600}
              height={100}
            />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-[#03346E] py-12 px-4">
        <div className="max-w-screen-xl mx-auto">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-white text-3xl lg:text-4xl font-bold text-center mb-4 leading-relaxed">
              Why Shop With Us?
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Discover how our premium footwear gives you the edge — in style, performance, and comfort. Step up your game with features that matter.
            </p>
          </div>

          {/* You can reuse your feature icons here – updated the texts */}
          <div className="grid lg:grid-cols-3 md:grid-cols-2 mx-auto gap-6">
            {/* Feature Card Example */}
            {
              corevalues.map((core) => (
                <div key={core.id} className="rounded-xl group p-8 text-center hover:bg-white text-white hover:text-blue-800 hover:shadow-xl transition duration-300">
                  <svg className="w-8 mb-6 inline-block" fill="currentColor" viewBox="0 0 100 100">
                    <path d="..." />
                  </svg>
                  <h3 className="text-lg font-semibold mb-3">{core.title}</h3>
                  <p className="text-slate-300 group-hover:text-slate-600 text-lg leading-relaxed">
                    {core.desc}
                  </p>
                </div>
              ))
            }





          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="p-4 max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 !leading-tight">
            What Our Customers Say
          </h2>
          <p className="text-[15px] mt-6 leading-relaxed text-slate-600">
            Hear from real customers who love the way our shoes feel, perform, and look. Your satisfaction is our biggest flex.
          </p>

        </div>
        <div className="wrapper space-x-4 gap-2 mt-10">
          <div className="scene">
            <div className="carousel keen-slider " ref={sliderRef}>
              {
                testimonials.map((test) => (
                  <div key={test.id} className="carousel__cell number-slide1 rounded-md ">

                    <h1 className="text-xl font-bold text-white">{test.Name}</h1>
                    <p className="text-xs text-center text-balance font-normal">{test.testimonial}</p>
                    <span className="flex flex-row items-center gap-1">
                      {
                        [1, 2, 3, 4, 5].map((index) => (
                          <i key={index} className=""><IoIosStar className="fill-yellow-500 w-6 h-6" /></i>
                        ))
                      }
                    </span>

                  </div>
                ))
              }


            </div>
          </div>
        </div>
        <div>

        </div>
      </div>
    </div>
  )
}
