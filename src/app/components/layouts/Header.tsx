"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

export default function Header(){
    const [open ,setOpen]=useState(false)
    return(
        <header className="flex justify-between w-full mt-1">
            <div className="md:w-100 md:h-20 w-60 h-20">
                <Link href="/">
                <Image src="/VK-LOGO.png" width={500} height={100} alt="Logo"/>
                </Link>
            </div>
            <div className="md:w-150">
                <ul className="hidden  md:flex justify-around h-14 items-center font-bold">
                    <li>
                     Home
                    </li>
                    <li>
                     Courses 
                    </li>
                    <li>
                     About us 
                    </li>
                    <li>
                      Video lectures  
                    </li>
                    <li>
                        FEE structure
                        
                    </li>
                    <li>
                        Contact us
                    </li>
                </ul>
            </div>

            <button className="md:hidden text-3xl flex justify start mt-2 mr-4" onClick={()=>setOpen(true)}>☰</button>
            
           {open && 
           <div className="fixed inset-0 bg-black z-50">

            <button className="text-3xl w-full flex justify-end pr-4 pt-4 text-white" onClick={()=>{setOpen(false)}}>X</button>
             <div className="w-full h-full ">
                <ul className="h-full flex flex-col gap-10 items-center text-white">
                    <li>
                     Home
                    </li>
                    <li>
                     Courses 
                    </li>
                    <li>
                     About us 
                    </li>
                    <li>
                      Video lectures  
                    </li>
                    <li>
                        FEE structure
                        
                    </li>
                    <li>
                        Contact us
                    </li>
                </ul>
            </div>
            
           </div>} 
           


        </header>
    )
}