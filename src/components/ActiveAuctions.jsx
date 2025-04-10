import React, { useEffect, useState } from "react";
import AuctionsItem from "./AuctionsItem";
import AuctionsDataAdd from "./AuctionsDataAdd";
import { FaRegHeart } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';

const ActiveAuctions = () => {
  const [data, setData] = useState([]);
  const [SingleData, setSingleData] = useState([]);
  const totalPrice = SingleData.reduce((acc, item) => acc + parseFloat(item.currentBidPrice), 0);
  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  const handleAddData = (passData) => {
    setSingleData([...SingleData, passData]);
    toast("Item Added to your Favorite Lists")
  };
  const handleDeleteData = (id) => {
    const deleteData = SingleData.filter((remove) => remove.id !== id);
    setSingleData(deleteData);
    toast.warn("Item Removed From Favorite")
  };
  return (
    <section className="bg-[#ebf0f5] py-[132px]">
      <div className="container mx-auto">
        <div className="">
          <h2 className="font-sora font-medium text-[32px]">Active Auctions</h2>
          <p className="font-sora font-normal text-xl pt-5 pb-8">
            Discover and bid on extraordinary items
          </p>
        </div>
        <div className="grid lg:grid-cols-12  gap-6">
          <div className="lg:col-span-8  bg-white rounded-3xl pb-8">
            <div className=" grid grid-cols-2 gap-x-4 border-b-1   border-b-[#DCE5F3] ">
              <div className="p-8">
                <h3 className="font-sora font-normal text-xl ">Items</h3>
              </div>
              <div className="flex items-center justify-between  p-8 pl-0 ">
                <h3 className="font-sora font-normal text-xl ">Current Bid</h3>
                <h3 className="font-sora font-normal text-xl ">Time Left</h3>
                <h3 className="font-sora font-normal text-xl ">Bid Now</h3>
              </div>
            </div>
            {data.map((item) => {
              const favorites = SingleData.some((fav) =>fav.id === item.id)
              return(
                <AuctionsItem
                  handleAddData={handleAddData}
                  data={item}
                  key={item.id}
                  isFavorite={favorites}
                ></AuctionsItem>
              )
              })}
          </div>
          <div className="lg:col-span-4">
            <div className="  bg-white rounded-3xl">
              <div className="flex items-center justify-center border-b-1   border-b-[#DCE5F3] pb-4 gap-x-1.5 p-8 ">
                <FaRegHeart size={30} />
                <h2 className="font-sora font-medium text-[32px]  ">
                  {" "}
                  Favorite Items
                </h2>
              </div>
              {SingleData.length > 0 ? (
                SingleData.map((data) => (
                  <AuctionsDataAdd
                    handleDeleteData={handleDeleteData}
                    key={data.id}
                    data={data}
                  ></AuctionsDataAdd>
                ))
              ) : (
                <div className=" text-center p-12">
                  <h3 className="font-sora font-medium text-[26px] ">No favorites yet</h3>
                  <p className="font-sora font-normal text-lg pt-6 ">Click the heart icon on any item to add it to your favorites</p>
                </div>
              )}
              <div className="flex items-center justify-between border-t-1   border-t-[#DCE5F3] p-8">
                <h3 className="font-sora font-normal text-[26px] ">Total bids Amount</h3>
                <h3 className="font-sora font-medium text-[26px] ">${totalPrice.toFixed(2)}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default ActiveAuctions;