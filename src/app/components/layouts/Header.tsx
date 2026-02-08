import Link from "next/link"
import Image from "next/image"

export default function Header(){
    return(
        <header className="flex justify-between w-full mt-1
        
        ">
            <div className="w-100 h-20">
                <Link href="/">
                <Image src="/VK-LOGO.png" width={500} height={100} alt="Logo"/>
                </Link>
            </div>
            <div className=" w-150 ">
                <ul className="flex justify-around h-14 items-center font-bold">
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

        </header>
    )
}