import { useEffect, useState } from "react";

function EditPost() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(storedPosts);
  }, []);

  const handleChange = (index, field, value) => {
    const updatedPosts = [...posts];
    updatedPosts[index][field] = value;
    setPosts(updatedPosts);
  };

  const handleSave = () => {
    localStorage.setItem("posts", JSON.stringify(posts));
    alert("تم حفظ التعديلات");
  };

  const handleDelete = (index) => {
    const updatedPosts = posts.filter((_, i) => i !== index);
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  return (
     <>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded mt-4"
        onClick={handleSave}
      >
        حفظ التعديلات
      </button>
    <div className="editPost grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  px-3 gap-6 w-full">
      {posts.map((post, index) => (
        <div key={post.id} className="post flex flex-col bg-cyan-300  gap-2  rounded-[10px] pb-3 mb-4 shadow-xl shadow-cyan-500 w-[350px]">
          {post.img && (
            <img
              src={post.img}
              alt="Post Image"
              className="w-[350px] h-50 mt-2 rounded-t-[10px] "
            />
          )}
          <label className="text-blue-700 font-semibold inline-block">
            {" "}
            Type:
          </label>
          <input
            type="text"
            className="block mb-2 w-full p-2 border-2 border-cyan-400 shadow-2xl shadow-cyan-500 rounded-[10px] focus:outline-none"
            value={post.type}
            onChange={(e) => handleChange(index, "type", e.target.value)}
          />
          <label className="text-blue-700 font-semibold inline-block">
            {" "}
            Title:
          </label>

          <input
            type="text"
           className="block mb-2 w-full p-2 border-2 border-cyan-400 shadow-2xl shadow-cyan-500 rounded-[10px] focus:outline-none"
            value={post.title}
            onChange={(e) => handleChange(index, "title", e.target.value)}
          />
          <label className="text-blue-700 font-semibold inline-block">
            {" "}
            Describtion:
          </label>

          <textarea
            className="block mb-2 w-full p-2 border-2 border-cyan-400 shadow-2xl shadow-cyan-500 rounded-[10px] focus:outline-none"
            value={post.describtion}
            onChange={(e) => handleChange(index, "describtion", e.target.value)}
          ></textarea>

          <button
            className="bg-red-500 text-white px-3 py-1 rounded mt-2"
            onClick={() => handleDelete(index)}
          >
            remove post
          </button>
        </div>
      ))}

    
    </div>
     </>
  );
}

export default EditPost;
