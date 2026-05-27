"use client"

import Image from "next/image"
import Link from "next/link"

import type { news } from "../type/type"

import { useEffect,useState } from "react"

export default function page(){

    const[allLatestNews, setAllLatestNews] = useState<news[]>([])

    useEffect(()=>{
        async function getLatest() {

            const res = await fetch("http//:localhost:3003/allnews")

            const data = await res.json()
            
        }
    })




    return(
        <div className="flex items-center justify-center">
            <Link href="/latestnews/newsdetail" className="flex flex-col justify-center w-[90vw]">
                <div className="font-bold h-18 flex items-center  text-2xl  ">
                Latest News
            </div>

            <div>
                <div className="flex flex-col sm:flex-row border-2 items-center">
                    <div className="flex-shrink-0 ">
                        <Image alt="" src="/tax.png" width={300} height={200}/>
                    </div>
                    <div className="pl-3 ">
                        <h1 className="font-bold text-lg">Nepal’s working class is heavily taxed, but poorly served</h1>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab ratione alLorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur dolor, provident temporibus nisi culpa quo, soluta libero ut beatae accusamus ab, incidunt totam
                              maiores eaque nesciunt. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate, dolorem quam, nulla amet ipsam quo molestias veritatis vero beatae dolores veni
                              am eos? Sit fugit tempore eos ratione, aliquid et soluta!</p>
                    </div>
                </div>
            </div>
            
            </Link>
        </div>
    )
}