"use client"
import Main from "./components/body";
import SalePopover from "./components/salepopover";
import GenerateBuyers from "./components/buyers";
export default function Home() {
  return (
   <div>
    <SalePopover/>
    <Main/>
    <GenerateBuyers/>
   </div>
  );
}
