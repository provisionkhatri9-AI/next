"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Newscurd(){

    const router = useRouter();

    type newsdetail = {
        image : File | null;
        heading: string;
        detail : string
    }

    const [newNews, setNewNews] = useState<newsdetail>(
        {
            image: null,
            heading:"",
            detail:""
        }
    )
    async function uploadImage(file:File) {

        const formData = new FormData();
        formData.append("image",file);

        const res = await fetch ("http://localhost:3003/upload",{
            method: "POST",
            body : formData
        })

        const data = await res.json();

        return data.url

        
    }


    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        let imageUrl =""

        if(newNews.image){
            imageUrl = await uploadImage(newNews.image)
        }

        const res = await fetch ("http://localhost:3003/postnews",{
            method: "POST",
            headers: {
                "content-type" : "application/json",
            },
            body : JSON.stringify({
                image : imageUrl,
                heading : newNews.heading,
                detail : newNews.detail
            })
        })

        const data = await res.json()
        router.push(`/admin/check?id=${data.id}`)
        
    }

    return(
        <div  className="flex justify-center mt-3 ">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 border-2 p-2 rounded-xl">
                <h1 className="text-xl">Image</h1>
                <input type="file" className="border-2 " onChange={(e)=>{
                const file = e.target.files?.[0] || null
                setNewNews({
                    ...newNews,
                    image: file
                }
                )
                
            }} />

            <h1 className="text-xl">Heading</h1>
            <input type="text" className="border-2 focus:outline-none p-1" value={newNews.heading}
            onChange={(e)=>{
                setNewNews({
                    ...newNews,
                    heading : e.target.value
                }
                )
            }}/>

            <h1 className="text-xl">News Detail</h1>
            <input type="text"  className="border-2 focus:outline-none p-1" value={newNews.detail} onChange={(e)=>{
                setNewNews({
                    ...newNews,
                    detail : e.target.value
                })
            }}/>

              <div className="flex justify-center">
                <button type="submit" className="border-2 p-2 rounded-xl">Check</button>
            </div>
            </form>
            
          
        </div>
    )
}