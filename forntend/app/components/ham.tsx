"use client"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

export default function Ham(){

    const [toggleHam,setToggleHam] = useState<boolean>(false)
    return(
        <div  className="relative">
            <Image src="/image.png" alt="" width={25} height={25} onClick={()=>{setToggleHam(!toggleHam)}}></Image>
                <div className={`fixed inset-0 transition-opacity duration-600 ${toggleHam ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
                    <div className={`fixed transform transition-transform duration-600 ${toggleHam ? "translate-x-0" : "-translate-x-full"}`}>

                        <div className={` flex flex-col items-center  bg-white  absolute border-1  h-screen w-[50vw] transition-all duration-400 `}>
                            <Link onClick={() => setToggleHam(false)} href="/home" className="border-b-1 w-full flex justify-center h-20 text-xl items-center hover:bg-blue-300 duration-300 hover:text-white duration-100 transition-all">Home</Link>
                            <Link onClick={() => setToggleHam(false)} href="/about"  className="border-b-1 w-full flex justify-center  h-20 text-xl items-center">About</Link>
                            <Link onClick={() => setToggleHam(false)} href="/contact"  className="border-b-1 w-full flex justify-center  h-20 text-xl items-center">Contact Us</Link>
                            <Link onClick={() => setToggleHam(false)} href="/latestnews"  className="border-b-1 w-full flex justify-center  h-20 text-xl items-center">Latest News</Link>
                            <Link onClick={() => setToggleHam(false)} href="/trendingnews"  className="border-b-1 w-full flex justify-center  h-20 text-xl items-center">Trending News</Link>
                        </div>
                        {
                            toggleHam && 
                            <div>
                                hello
                            </div>
                        }
                    </div>
                </div>
        </div>
    )
}