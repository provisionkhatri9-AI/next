"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login(){

    const router = useRouter()

    const [loginForm,setLoginForm] = useState({
        username: "",
        password: ""
    })

    async function handleSubmit(e: React.FormEvent){

        e.preventDefault();
        console.log(loginForm)

        const res = await fetch("http://localhost:3000/login",{

            method: "POST",
            headers: {
                "content-type" : "application/json"
            },
            body : JSON.stringify(loginForm)
        })

        if(res.ok){
            router.push("/home")
        }

    }


    return(

        <div className="flex justify-center">
            <div className="border-2 mt-10 p-2 rounded-xl">
                <div className="flex justify-center font-bold text-xl"><h1>Log In</h1></div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 border-2 rounded-xl p-2 mt-4">
                    <h1>Username</h1>
                    <input className="focus:outline-none border-2 p-2 rounded-xl" type="text" onChange={(e)=>{
                        setLoginForm({...loginForm,
                        username : e.target.value})
                    }} />

                    <h1>Password</h1>
                    <input className="focus:outline-none border-2 p-2 rounded-xl" type="text" name="" id="" onChange={(e)=>{
                        setLoginForm({...loginForm,
                            password : e.target.value
                        })
                    }} />

                    <div className="flex justify-center mt-3">
                    <button type="submit" className="border-2 rounded-xl w-20 p-2 hover:bg-blue-400 duration-300 hover:text-white duration-300 hover:border-blue-400 duration-300 cursor-pointer">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}