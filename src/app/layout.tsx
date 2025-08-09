import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Poppins}from "next/font/google"
import Navbar from "./components/header";
import Footer from "./components/footer";
import Subscribe from "./components/Subscribe";

import Chatbot from "./components/chatbot";
import Breadcrumb from "./components/breadcrumb";
import { FaAngleRight } from "react-icons/fa";

const poppins=Poppins({
    subsets:["latin"],
  variable:"--font-geist-poppins",

  weight:["100","200","300","400","500","600","700"]
})
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Shoes",
  description: "Wear The Style",
  openGraph: {
    type: "website",
    title: "Shoes",
    description: "Wear The Style",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shoes",
    description: "Wear The Style",
   
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable}antialiased`}
      >
        <Navbar />
        <Breadcrumb homeLabel="Home" separator=<FaAngleRight/> 
        />
        {children}
        <Subscribe />
         {/* <ScrollToTop/> */}
         <Chatbot/>
        <Footer />
      </body>
    </html>
  );
}
