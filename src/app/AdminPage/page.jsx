"use client";
import { FaArrowRight } from "react-icons/fa";
import Link from 'next/link'
import Image from 'next/image';
import  { useState } from 'react'
import dynamic from "next/dynamic";
const AllPosts = dynamic(() => import('@/components/AllPosts'), { ssr: false })
const AddPost = dynamic(() => import('@/components/AddPost'), { ssr: false })
const EditPost = dynamic(() => import('@/components/EditPost'), { ssr: false })
function AdminPage() {
  const [type, setType] = useState("");
  return (
    <div className="adminpage">
      <div className="navbar flex items-center justify-between my-5 mx-4 md:mx-8 lg:mx-16 xl:mx-32 ">
          <Image src="img/logo.svg" width={180} height={180} alt="logo"/>
          <div className="button">
       <Link href="/" className="flex items-center gap-2.5 bg-blue-600 text-white py-2 px-5 rounded-[20px] hover:bg-blue-500 cursor-pointer">Logout <FaArrowRight/></Link>
    </div>
        </div>
    <div className='dashboard flex '>
      <div className="menu flex flex-col h-screen w-60 pl-5 text-2xl font-semibold pt-10 bg-cyan-300 gap-20">
        <div className="links flex flex-col gap-5">
          <Link onClick={() =>setType("All Posts")} href="/AdminPage"> All Posts</Link>
          <Link onClick={() =>setType("Add Post")} href="/AdminPage">Add Post</Link>
          <Link onClick={() =>setType("Edit Post")} href="/AdminPage">Edit Post</Link>
        </div>

      </div>
      <div className="flex flex-col items-start justify-start gap-10 pt-10 px-10  w-full ">
          <h1 className="text-6xl font-bold text-blue-700 my-5 text-center uppercase">
            {type}
          </h1>
          {type === "All Posts" && <AllPosts/>}
          {type === "Add Post" && <AddPost/>}
          {type === "Edit Post" && <EditPost/>}

      </div>
    </div>
    </div>
  )
}

export default AdminPage
