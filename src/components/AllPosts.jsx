"use client";
import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(storedPosts);
  }, []);

  const handleClearAll = () => {
    if (confirm("Are you sure you want to remove all posts?")) {
      localStorage.removeItem("posts");
      setPosts([]);
    }
  };

  return (
    <div className="allPosts ">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handleClearAll}
          className="bg-red-500 text-white p-2 rounded"
        >
          Remove All
        </button>
      </div>

      {posts.length === 0 ? (
        <p className="text-white text-xl text-center bg-amber-800">There are no posts</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 mt-10">
          {posts.map(({ id, type, title, describtion, img }) => (
            <BlogCard
              key={id}
              type={type}
              title={title}
              describtion={describtion}
              img={img}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default AllPosts;
