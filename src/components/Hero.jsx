import Image from 'next/image'
function Hero() {
  return (
    <div className='hero flex flex-col items-center justify-center mt-25'>
        <div className="ai  bg-cyan-300 px-7 py-2 text-center border-1 border-blue-400  text-blue-600 text-sm font-medium rounded-[20px]">
            <span className='flex gap-2.5'> New : AI feature integrated <Image src="img/star_icon.svg" alt="star" width={13} height={13} /></span>
        </div>
        <div className="content">
            <h2 className='text-6xl font-bold w-200 text-center my-5'>Your own <span className='text-blue-700'>blogging </span>platform.</h2>
            <p className='text-lg w-185 font-semibold text-center text-gray-500 my-10'>This is your space to think out loud, to share what matters, and to write without filters. Whether it's one word or a thousand, your story starts right here.</p>
        </div>

    </div>
  )
}

export default Hero
