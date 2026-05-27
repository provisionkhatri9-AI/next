"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

import { useSearchParams } from "next/navigation"
import type{ news } from "@/app/type/type"

export default function check(){

    const searchedParams = useSearchParams();

    const id = searchedParams.get("id")

    

    const [news, setNews] = useState<news|null>(null)

    useEffect(()=>{

        async function fetchNews(){
            const res = await fetch(`http://localhost:3003/news/${id}`)

            const data = await res.json();
            setNews(data);
            console.log(data)
        }

        if(id){
            fetchNews();
        }

    },[id])


    return (
        news &&
        <div className="">
            <Image src={news.image} alt="hello" width={200} height={200} unoptimized></Image>
            <h1 className="break-word">{news.heading}</h1>
            <p className="break-word">{news.detail}</p>
        </div>
    )
}