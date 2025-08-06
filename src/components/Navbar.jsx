import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
function Navbar() {
  return (
   <div className="navbar flex items-center justify-between my-5 mx-4 md:mx-8 lg:mx-16 xl:mx-32 ">
    <div className="logo w-50">
        <Image src="img/logo.svg" width={200} height={200} alt="logo"/>
    </div>
    <div className="button">
       <Link href="/LoginPage" className="flex items-center gap-2.5 bg-blue-600 text-white py-2 px-5 rounded-[20px] hover:bg-blue-500 cursor-pointer">Login <FaArrowRight/></Link>
    </div>
   </div>
  )
}

export default Navbar
