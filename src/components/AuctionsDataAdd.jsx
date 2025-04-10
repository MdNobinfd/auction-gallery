import React from "react";
import { ImCross } from "react-icons/im";


const AuctionsDataAdd = ({ data,handleDeleteData }) => {
  return (
    <div className="flex p-6 border-b-1   border-b-[#DCE5F3]">
      <div className="w-[20%]">
      <img className="w-[96px] h-[96px]" src={data.image} alt="data image" />
      </div>
      <div className="w-[72%] pl-6">
      <h3 className="font-sora font-normal text-base text-[#0E2954]  ">{data.title}</h3>
      <div className="flex items-center gap-x-6 pt-2">
      <h3 className="font-sora font-normal text-base text-[#0E2954]  ">${data.currentBidPrice}</h3>
      <h3 className="font-sora font-normal text-base text-[#0E2954]  ">
       Bids:  {data.bidsCount}</h3>

      </div>
      </div>
      <div className="w-[8%] pl-2">
      <button className="cursor-pointer" onClick={()=>handleDeleteData(data.id)}><ImCross /></button>
      </div>
    </div>
  );
};

export default AuctionsDataAdd;

