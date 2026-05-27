"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"


type newsall ={
    id: string;
    date:string;
    image: string;
    heading : string;
    detail : string;
}


export default function Page(){

    const [news, setnews] = useState<newsall[]>([])

    useEffect (()=>{
        async function getNews(){
            const res = await fetch("http://localhost:3003/latestnews")
            const data = await res.json()

            setnews(data)
            console.log(data)
        }
        getNews()
    },[])



    return(
        <div className="flex flex-col gap-3 items-center ">
            <div className="w-[90vw]">
                <div className="font-bold h-15 text-2xl mb-3 flex justify-center items-center">
                    Latest News
                </div>

                <div className="overflow-x-auto border-2 w-full">
                    <div className=" flex gap-5 w-max p-3 ">
                    {
                        news.map((items)=>(
                            <Link href={`/latestnews/newsdetail/${items.id}`} key={items.id} className="w-90 border-2 cursor-pointer rounded-lg group hover:-translate-y-2 duration-300 hover:bg-blue-100 duration-400 overflow-hidden">
                        <div className="h-45">
                            <Image src={items.image} alt="" width={400} height={500} className=" w-full h-full object-fit group-hover:scale-105 duration-400" unoptimized/>
                        </div>
                        <div className="flex items-start">
                            <h1 className="font-bold text-2xl break-all flex justify-center pl-3 pr-2 pt-1">{items.heading}</h1>
                        </div>
                        <div>
                            <p className="text-sm pl-3 pr-2 pt-1 break-all line-clamp-5">{items.detail}</p>
                            <Link href={`/latestnews/newsdetail/${items.id}`} className=" inline-block text-blue-800  ml-3 mt-[10px]" >See More...</Link>
                        </div>
                    </Link>
                        ))
                    }
                </div>
                </div>
            </div>

             <div>
                <div className="font-bold h-15 text-xl flex justify-center items-center">
                    Trending News
                </div>

                <div className="w-70 border-2 p-4 rounded-lg group hover:-translate-y-2 duration-200 transition-all cursor-pointer">
                    <div>
                        <Image src="/arrowlogo.png" alt="" width={300} height={300} className="transition-all group-hover:scale-105 duration-200"/>
                    </div>
                    <div>
                        <h1 className="font-bold text-xl flex justify-center">The News OF the gTime</h1>
                    </div>
                    <div>
                        <p className="text-sm">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Mollitia consectetur ipsa numquam a doloremque tenetur dolorum quidem perspiciatis! Reprehenderit, illum quisquam! Repellendus voluptatem illo minima quod necessitatibus! Qui, sed distinctio.</p>
                        <Link href="/about" className="text-blue-800" >See More...</Link>
                    </div>
                </div>
            </div>

            
            
        </div>
    )
}