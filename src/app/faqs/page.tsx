"use client"
import { useState } from "react"
const Faq = [
  {
    id: 0,
    question: "What sizes are available for your shoes?",
    answer: "We offer a wide range of sizes from US 6 to US 13, including half sizes for most styles. Size availability is listed on each product page."
  },
  {
    id: 1,
    question: "How can I find the right shoe size for me?",
    answer: "Please refer to our Size Guide on the product page. It includes measurements and tips to help you choose the best fit."
  },
  {
    id: 2,
    question: "What is your return and exchange policy?",
    answer: "We accept returns and exchanges within 14 days of delivery. Shoes must be unworn and in their original packaging. Visit our Returns page for more details."
  },
  {
    id: 3,
    question: "Do you offer free shipping?",
    answer: "Yes, we offer free standard shipping on all orders above Rs. 5000. Express shipping is also available at an additional cost."
  },
  {
    id: 4,
    question: "Are your shoes authentic and original?",
    answer: "Absolutely. We only sell 100% authentic and original branded shoes sourced directly from manufacturers and authorized distributors."
  },
  {
    id: 5,
    question: "How do I track my order?",
    answer: "Once your order is shipped, we’ll email you a tracking link. You can also track your order through your account on our website."
  },
  {
    id: 6,
    question: "Can I cancel or modify my order after placing it?",
    answer: "Orders can be canceled or modified within 1 hour of placement. Please contact our support team immediately for assistance."
  },
  {
    id: 7,
    question: "Do you restock sold-out shoe styles?",
    answer: "Yes, we frequently restock popular items. You can sign up for restock notifications on the product page."
  },
  {
    id: 8,
    question: "Do you offer any discounts or promo codes?",
    answer: "Yes, we often run promotions and discounts. Subscribe to our newsletter to receive updates and exclusive deals."
  },
  {
    id: 9,
    question: "Are your shoes covered by warranty?",
    answer: "Yes, most of our shoes come with a 6-month manufacturing warranty. Please check the product details for specific warranty information."
  }
];

const Faqs=()=>{
  const [activeindex,setisactiveindex]=useState<number|null>()
  const ToggleFaq=(index:number)=>{
    setisactiveindex(activeindex===index?null:index)
  }
    return (
        <div className="w-full mx-auto px-4">
  <div className="mb-4 border-b border-gray-200 pb-4">
    <h2 className="text-2xl font-bold text-slate-900">
      Frequently asked questions
    </h2>
  </div>

  <div className="divide-y divide-gray-200">
    {
      Faq.map((faq)=>(
 <div key={faq.id} className="accordion" role="accordion" onClick={()=>ToggleFaq(faq.id)}>
      <button
        type="button"
        className="toggle-button cursor-pointer w-full text-base outline-none text-left font-semibold py-6 text-blue-600 hover:text-blue-600 flex items-center"
      >
        <span className="mr-4">
          {faq.question}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 42 42"
          className="w-3 fill-current ml-auto shrink-0"
        >
          <path
            className="plus hidden"
            d="M37.059 16H26V4.941C26 2.224 23.718 0 21 0s-5 2.224-5 4.941V16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5H16v11.059C16 39.776 18.282 42 21 42s5-2.224 5-4.941V26h11.059C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z"
          />
          <path d="M37.059 16H4.941C2.224 16 0 18.282 0 21s2.224 5 4.941 5h32.118C39.776 26 42 23.718 42 21s-2.224-5-4.941-5z" />
        </svg>
      </button>
      {
        activeindex===faq.id && (
<div className="content pb-6 max-h-[1000px] overflow-hidden transition-all duration-300">
        <p className="text-sm text-slate-600 leading-relaxed">
          {faq.answer}
        </p>
      </div>
        )
      }
      

    </div>
      ))
    }
   
    
   
  </div>
</div>

    )
}

export default Faqs