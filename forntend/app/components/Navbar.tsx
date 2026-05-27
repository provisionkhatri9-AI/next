
import Link from "next/link"

export default function Navbar(){
    return(
        <div className="hidden md:flex justify-center bg-blue-200 h-[90px] items-center">
            <div className="flex gap-5">
                <Link href="/home" className="font-semi-bold flex items-center  leading-loose tracking-wide h-10 p-3 rounded-xl hover:bg-white duration-300 hover:-translate-y-1 duration-20 hover:scale-105 duration-100 hover:text-blue-800 duration-200"  > Home</Link >
                <Link href="/about" className="font-semi-bold flex items-center  leading-loose tracking-wide h-10 p-3 rounded-xl hover:bg-white duration-300 hover:-translate-y-1 duration-20 hover:scale-105 duration-100 hover:text-blue-800 duration-200">About</Link>
                <Link href="/contact" className="font-semi-bold flex items-center  leading-loose tracking-wide h-10 p-3 rounded-xl hover:bg-white duration-300 hover:-translate-y-1 duration-20 hover:scale-105 duration-100 hover:text-blue-800 duration-200">Contact US</Link>
                <Link href="/latestnews" className="font-semi-bold flex items-center  leading-loose tracking-wide h-10 p-3 rounded-xl hover:bg-white duration-300 hover:-translate-y-1 duration-20 hover:scale-105 duration-100 hover:text-blue-800 duration-200">Latest News</Link>
                <Link href="/trendingnews" className="font-semi-bold flex items-center  leading-loose tracking-wide h-10 p-3 rounded-xl hover:bg-white duration-300 hover:-translate-y-1 duration-20 hover:scale-105 duration-100 hover:text-blue-800 duration-200">Trending News</Link>
            </div>
        </div>
    )
}