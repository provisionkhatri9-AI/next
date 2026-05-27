import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Ham from "./components/ham";
import Image from "next/image";
import "./global.css"
import Link from "next/link";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
     <body>
      <div>
        <div className="flex  justify-center">
          <div className="flex  w-[90vw] justify-between items-center">
            <div>
              <Image src="/arrowlogo.png" alt="newsarrowlogo " width={120} height={120}/>
            </div>
            <div  className="hidden md:block font-bold text-4xl">
              News Arrow
            </div>
            <div className="w-26 hidden md:block">
              <i className="font-bold text-blue-400 text-2xl"><span className="text-sm ">/</span>/Fastest</i> news provider!
            </div>

            <div className="md:hidden sm:block">
               <Ham></Ham>
            </div>
          </div>
        </div>
      <Navbar></Navbar>
      {children}
      <Footer></Footer>
      </div>
     </body>
    </html>
  );
}
