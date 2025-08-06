import { useState } from 'react';
function AddPost() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [type, setType] = useState("");
  const [title, setTitle] = useState("");
  const [describtion, setDescribtion] = useState("");

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = () => {
    const formData = new FormData();
    formData.append('file', selectedFile);

    fetch('/api/upload', {
      method: 'POST',
      body: formData
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setImageUrl(data.url);

        
        localStorage.setItem("uploadedImage", data.url);
      })
      .catch((err) => console.error(err));
  };

  const handleAddPost = () => {
    const savedImage = localStorage.getItem("uploadedImage");

    const newPost = {
      id: Date.now(),
      type,
      title,
      describtion,
      img: savedImage
    };

    const existingPosts = JSON.parse(localStorage.getItem("posts")) || [];
    existingPosts.push(newPost);
    localStorage.setItem("posts", JSON.stringify(existingPosts));

    setType("");
    setTitle("");
    setDescribtion("");
    setImageUrl("");
    setSelectedFile(null);
    localStorage.removeItem("uploadedImage");
    alert("Post added successfully!");
  };
  return (
    <div className='addPost flex  items-start justify-start flex-col gap-10 py-5 px-10 border-2 border-cyan-400 shadow-2xl shadow-cyan-700 rounded-[20px] mb-10'>    
       <div className='flex flex-col gap-4'>
     <div className="flex flex-col items-start gap-2">
      
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        required
      />

      <label
        htmlFor="file-upload"
        className="bg-blue-600 text-white py-2 px-4 rounded cursor-pointer hover:bg-blue-500"
      >
        Choose Image
      </label>

       {imageUrl && (
        <div>
          <p>Uploaded Image:</p>
          <img src={imageUrl} alt="Uploaded" className="w-60 mt-2" />
        </div>
      )}
    
    </div>
      <button onClick={handleUpload} className='bg-blue-400 text-white  p-2 rounded'>Send</button>
       </div>
      <input
        type="text"
        placeholder="Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border-1 border-cyan-600 shadow-xl shadow-cyan-400 focus:outline-none p-3 rounded-[10px] w-100 text-blue-800 font-semibold text-xl"
        
      />

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border-1 border-cyan-600 shadow-xl shadow-cyan-400 focus:outline-none p-3 rounded-[10px] w-100  text-blue-800 font-semibold text-xl"
        
      />
      <textarea
        placeholder="Description"
        value={describtion}
        onChange={(e) => setDescribtion(e.target.value)}
        className="border-1 border-cyan-600 shadow-xl shadow-cyan-400 focus:outline-none p-3 rounded-[10px] w-100  text-blue-800 font-semibold text-xl"
        
      />
      <button onClick={handleAddPost} className="bg-blue-500 text-white p-2 rounded">
        Add Post
      </button>
    </div>
  );
}

export default AddPost;
