"use client"
import { useState } from "react";
import { sendEmail } from "../lib/resend";
export default function Subscribe(){
   const [status, setStatus] = useState<{
      isSubmitted: boolean;
      isSuccess: boolean;
      message: string;
    }>({
      isSubmitted: false,
      isSuccess: false,
      message: "",
    });
  
    const handlesubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);

      const email = formData.get("email") as string;
    
      try {
        const result = await sendEmail("NewsLetter Subscription", email, "You have got a new newsletter subscription");
        if (result.success) {
          setStatus({
            isSubmitted: true,
            isSuccess: true,
            message: "Message sent successfully!",
          });
          // Reset form
          (event.target as HTMLFormElement).reset();
        } else {
          setStatus({
            isSubmitted: true,
            isSuccess: false,
            message: "Failed to send message. Please try again.",
          });
        }
      } catch (error) {
        setStatus({
          isSubmitted: true,
          isSuccess: false,
          message: "An error occurred. Please try again later.",
        });
        console.error("Message not sent",error)
      }
    };
    return(
        <div className="bg-gradient-to-b from-blue-800 to-blue-900 py-16 px-6 sm:px-12">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-white md:text-5xl text-4xl font-semibold mb-6 !leading-tight">
      Join Our Exclusive Newsletter
    </h2>
    <p className="text-xl text-gray-300 leading-relaxed">
      Be part of our elite community. Get VIP access to curated content, early
      product releases, and special promotions.
    </p>
    <form onSubmit={handlesubmit} className="bg-white shadow-lg rounded-lg px-4 py-7 mt-14 flex flex-col md:flex-row items-center justify-center">
      <input
        type="email"
        placeholder="Enter your email"
        name="email"
        id="email"
        className="w-full md:w-96 bg-transparent border-b-2 border-[#a91079] py-3 px-4 text-[#2e0249] text-base focus:outline-0 placeholder-[#a91079] placeholder-opacity-70"
      />
      <button type="submit" className="max-md:mt-6 md:ml-4 bg-[#a91079] hover:bg-[#680871] text-white font-medium py-3 px-6 rounded-sm hover:shadow-md hover:transform hover:scale-105 focus:outline-0 cursor-pointer">
        Get Started
      </button>
      {status.isSubmitted && (
            <div className={`mb-4 p-3 rounded-md ${
              status.isSuccess ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}>
              {status.message}
            </div>
          )}
    </form>
  </div>
</div>
    )
}