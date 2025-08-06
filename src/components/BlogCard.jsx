
function BlogCard({type,title,describtion,img}) {
  return (
    <div className="blogCard w-[300px] h-[440px] flex flex-col rounded-[10px] bg-white mb-5 relative">
      <img src={img} alt={type}  className=" w-[300px] rounded-t-[10px] h-50" />
      <h1 className="text-lg font-semibold bg-cyan-300 px-5 py-0.5 w-fit text-blue-600 rounded-[15px] mt-3 ml-3">{type}</h1>
      <h1 className="text-xl font-semibold mt-3 ml-3">{title}</h1>
      <p className="text-sm text-gray-500 my-3 ml-3">{describtion}</p>
      <button className=" absolute flex gap-2.5 items-center bg-blue-700 text-white py-2 px-5 rounded-[20px] top-[395px] left-[100px] hover:bg-blue-500 cursor-pointer">Read More</button>
    </div>
  )
}

export default BlogCard
