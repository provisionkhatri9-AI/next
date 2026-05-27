"use client"

import { use, useState } from "react";

type Form ={
    username : string;
    address : string;
    email : string;
    password : string;
    
}


export default function Signup(){



    const [form , setForm] = useState<Form>({
        username : "",
        address : "",
        email : "",
        password : "",
        
    }) 

    const[conformPassword, setConformPassword]  = useState("")





async function handleSubmit(e: React.FormEvent){

    e.preventDefault();

    if(form.password != conformPassword){
        alert("password didnt match")
        return
    }

    const response = await fetch("http://localhost:3000/signup",{
        method:"POST",
        headers:{
            "content-type": "application/json",
        },
        body: JSON.stringify(form)
    })
    const data = await response.json()


    console.log(data);
}


    return(
        <div className="flex justify-center mt-10">
            <div className="border-2 rounded-xl width-[70vw] ">
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-3">
                    <div className="font-bold text-xl text-center">Sign up</div>
                <div className="border-2 p-2 rounded-xl">
                    <h1 className=" text-lg">Full Name</h1>
                <input className="border-2 p-1" type="text" value={form.username} onChange={(e)=>{
                    setForm({...form, username:e.target.value})
                }} />

                <h1 className=" text-lg">Address</h1>
                <input className="border-2 p-1" type="text" value={form.address} onChange={(e)=>{
                    setForm({...form,
                         address: e.target.value})
                }} />

                <h1 className=" text-lg">Email</h1>
                <input className="border-2 p-1" type="text" value={form.email} onChange={(e)=>{
                    setForm({...form, email: e.target.value})
                }} />

                <h1 className=" text-lg">Password</h1>
                <input className="border-2 p-1" type="text" value={form.password} onChange={(e)=>{
                    setForm({...form, password: e.target.value})
                }} />

                <h1 className=" text-lg">Conform Password</h1>
                <input className="border-2 p-1" value={conformPassword} type="text" onChange={(e)=>{
                    setConformPassword(e.target.value)
                }}/>

                <div className="flex justify-center mt-3">
                    <button type="submit" className="border-2 rounded-xl w-20 p-2 hover:bg-blue-400 duration-300 hover:text-white duration-300 hover:border-blue-400 duration-300">Submit</button>
                </div>
                </div>
                
            </form>
            </div>
        </div>
    )
}