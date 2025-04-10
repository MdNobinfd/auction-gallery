import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";

const AuctionsItem = ({data,handleAddData,isFavorite}) => {

  return (
    <div className=" grid grid-cols-2 gap-x-4 items-center p-8 border-b-1   border-b-[#DCE5F3] ">
    <div className="flex gap-x-6">
      <div className="w-1/4">
        <img className='w-full h-[96px]' src={data.image} alt="" />
      </div>
      <div className="w-3/4">
        <h4 className='font-sora font-normal text-lg text-[#0E2954]'>{data.title} </h4>
      </div>
    </div>
    <div className="flex items-center justify-between">
      <h4 className='font-sora font-normal text-lg text-[#0E2954]'>${data.currentBidPrice}</h4>
      <h4 className='font-sora font-normal text-lg text-[#0E2954]'>{data.timeLeft}</h4>
      <button onClick={()=>handleAddData(data)}  disabled={isFavorite}>
        {isFavorite ? <FaHeart className='font-extrabold text-red-600 text-3xl cursor-not-allowed' /> :<FaRegHeart className='font-extrabold text-3xl cursor-pointer' /> }
      </button>
    </div>
  </div>
  )
}

export default AuctionsItem