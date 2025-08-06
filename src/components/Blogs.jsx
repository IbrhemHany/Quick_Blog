'use client';
import { useState } from 'react';
import BlogCard from "./BlogCard"
import Search_area from './Search_area';
import { BlogData } from "../data"   
function Blogs() {
    const [searchTerm, setSearchTerm] = useState('');
      const filteredItems = BlogData.filter(item =>
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );     
  return (
   <div className="blogs items-center justify-center flex flex-col">
      <Search_area searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {filteredItems.map((item) => {
          const {id,type,title,describtion,img} = item
           return <BlogCard key={id} type={type} title={title} describtion={describtion} img={img}  />
        })}
      </div>
    </div>

  )
}

export default Blogs
