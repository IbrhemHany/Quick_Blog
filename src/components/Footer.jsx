import Image from "next/image"
import Link from "next/link"
function FooterContent() {
  return (
    <div className='flex flex-col items-center justify-center mt-10 py-10 text-center bg-cyan-300'>
        <div className="upper flex items-center gap-5  mb-5 justify-between mr-6">
         <div className="flex-col text-start">
            <div className="logo w-50 my-10">
                <Image src="img/logo.svg" width={200} height={200} alt="logo"/>
           </div>
            <p className='text-gray-500 w-150 mr-20 md:mr-30 lg:mr-40 xl:mr-50 '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae consequuntur velit odit voluptas reprehenderit. Aspernatur!</p>
         </div>
         <div className="flex items-center gap-20 justify-around">
         <div  className=" flex flex-col gap-5">
            <h2 className="font-bold text-xl ">Quick Links</h2>
            <div className="links  flex flex-col gap-5 text-sm text-gray-500 font-medium">
                <Link href="/">Home</Link>
            <Link href="/">Best Sellers</Link>
            <Link href="/">Offers & Deals</Link>
            </div>
         </div>
       
         <div className=" flex flex-col gap-5">
            <h2 className="font-bold text-xl "> Need Help?</h2>
            <div className="links flex flex-col  gap-5 text-sm text-gray-500 font-medium">
                <Link href="/">Delivery Information</Link>
            <Link href="/">Return & Refund Policy</Link>
            <Link href="/">Payment Methods</Link>
            </div>
         </div>
       
         <div className="flex flex-col gap-5">
            <h2 className="font-bold text-xl ">Follow Us</h2>
            <div  className="links flex flex-col gap-5 text-sm text-gray-500 font-medium">
                <Link href="/">Instagram</Link>
            <Link href="/">Twitter</Link>
            <Link href="/">Facebook</Link>
            </div>
         </div>
       
         </div>
        </div>
        <div className="lower mt-5 w-full">
            <hr  />
            <p className="mt-5 text-lg">© 2025 QuickBlog All rights reserved made by <span className='text-blue-600'>Ibrahim Hany</span></p>

        </div>
      
    </div>
  )
}

export default FooterContent
