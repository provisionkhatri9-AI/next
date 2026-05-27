"use client"

import Image from "next/image"

import { useParams } from "next/navigation"
import { useState, useEffect } from "react"
import type { news } from "@/app/type/type"

export default function page(){

    const [newsDetails, setNewsDetails] = useState<news|null>(null)

    const params = useParams()

    const id = params.id

    useEffect(()=>{

        async function newsDetail(){
            const res = await fetch(`http://localhost:3003/news/${id}`)
            const data = await res.json();

            console.log("this is" +data)

            setNewsDetails(data)

        }
        if(id){
            newsDetail()
        }

    },[id])



    return(
        <div className="flex items-center justify-between flex-col gap-15 md:flex-row md:items-start mt-13">
            <div className="flex items-start flex-col items-center md:border-r-2 sm:w-[300px] md:w-[30vw] order-2 md:order-1">
                <h1 className="font-bold text-2xl">Latest News</h1>

                <div className="mt-4 border-1 md:border-t-1 md:border-b-1 w-full flex justify-center overflow-hidden group hover:bg-blue-200 duration-300  ">
                    <div className="w-[290px] m-2">
                        <Image src="/tax.png" alt="" width={290} height={290} className="mb-2 mr-[7px] rounded-xl group-hover:scale-107 duration-400"/>
                        <h1 className="font-bold text-lg">Hello World</h1>
                        <p className="text-sm">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Culpa provident laboriosam quibusdam voluptas minus repellendus dolor minima est distinctio voluptatem?</p>
                        <p>See More...</p>
                    </div>
                </div>
            </div>
            {
                newsDetails &&
                <div key={newsDetails.id} className="w-[85vw] order-1 md:order-2">
                <Image src={newsDetails.image} alt="" width={250} height={250} className="w-[60vw] rounded-xl w-full" unoptimized/>
                <h1 className="font-bold text-2xl mt-3" >{newsDetails.heading}</h1>
                <p><i className="font-bold text-[13px] text-gray-500">November 1, 2000</i></p>
                <p className="mt-2">{newsDetails.detail} </p >
                    </div >
            }
            <div className="flex justify-center border-2 w-[300px] md:w-[30vw] order-3 md:order-3">
                Latest News
            </div>
        </div>
    )
}