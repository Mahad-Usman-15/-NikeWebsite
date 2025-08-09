"use client"
import { usePathname } from 'next/navigation'

import { ReactNode } from 'react';

import React from 'react';
import Link from 'next/link';
type TBreadCrumbProps={
  homeLabel: ReactNode,
    separator: ReactNode,
    containerClasses?: string,
    listClasses?: string,
    activeClasses?: string,
    capitalizeLinks?: boolean
}
// export default function Breadcrumb(){
//       const pathname = usePathname()
//     const slug=useParams<{slug:string}>()
      

  
//     return (
//       <div className='items-start'>
//  <ul className="flex items-center justify-center space-x-4 mt-4">
//   <li className="text-slate-500 font-medium text-base cursor-pointer">Home</li>





// {
//   pathname!=="/" && (
//     <>
//     <FaAngleRight />
//     <li className="text-slate-500 font-medium text-base cursor-pointer">
//       {(pathname.replace("/","")).charAt(0).toUpperCase()+pathname.slice(2)}
    
//   </li>
// <FaAngleRight />
//     </>

//   )
// }
  

  
// </ul>
//       </div>


//     )
   
// }

const Breadcrumb=({homeLabel,separator,containerClasses,listClasses,activeClasses,capitalizeLinks}:TBreadCrumbProps)=>{
const paths=usePathname() ?? ''
const pathname=usePathname()
const pathNames=paths.split("/").filter(path=>path)
return(
  <>
  
  {
    (pathname!=="/" && pathname!=="/shop" ) && (
<div className='p-2'>
    <ul className={`${containerClasses} flex gap-2 text-lg text-gray-500 items-center`}>
      <li className={listClasses}><Link href="/">{homeLabel}</Link></li>
      {
        pathNames.length>0 && separator
      }
      {
        pathNames.map((link,index)=>{
          const   href=`/${pathNames.slice(0, index + 1).join('/')}`
          const itemClasses=paths===href? `${listClasses} ${activeClasses}` : listClasses
          const itemlink=capitalizeLinks ? link[0].toUpperCase()+link.slice(1,link.length):link
          return(
            <React.Fragment key={index}>
<li className={`${itemClasses} text-blue-600 text-sm`}>
  <Link href={href}>{itemlink}</Link>
</li>
{pathNames.length !== index + 1 && separator}
            </React.Fragment>
          )
        })
      }
    </ul>
  </div>
    )
    
  }
  </>
)
}

export default Breadcrumb