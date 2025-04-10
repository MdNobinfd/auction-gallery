import React from "react";
import { ImCross } from "react-icons/im";


const AuctionsDataAdd = ({ data,handleDeleteData }) => {
  return (
    <div>
      <div key={data.id}>
        <h2>{data.title}</h2>
        <img src={data.image} alt="" />
      </div>
      <button className="cursor-pointer" onClick={()=>handleDeleteData(data.id)}><ImCross /></button>
    </div>
  );
};

export default AuctionsDataAdd;

