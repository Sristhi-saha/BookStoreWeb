import React from 'react'
import { useNavigate } from "react-router-dom";

const Header = () => {
    const navigate = useNavigate();
    const view=()=>{
      const item=  localStorage.getItem("item");
      if(item){
         navigate("/ViewAllBook");
      }else{
        alert("Please login first to view books");
        navigate("/Login");
      }
    }
    return (
        <div>
            <div className="md:flex w-full">
                <div className="md:m-[100px] md:w-1/2 m-10">
                    <h1 class="text-6xl font-serif tracking-wider  ">Unleash Your Imagination</h1>
                    <p class="text-3xl  text-gray-500 pt-4 ">Dive into the pages of adventure, knowledge, and inspiration. Browse our curated collections.</p>
                    <div className='h-1 bg-[#718990] w-2/4 mt-4'></div>
                    <button className='btn mt-6 cursor-pointer p-4 bg-[#96bbca] text-xl rounded-2xl font-semibold tracking-wide'onClick={()=>{view()}}>View More</button>
                </div>
                <div className="md:w-1/2 m-10">
                    <img src="/header.png" alt="" />
                </div>
            </div>
        </div>
    )
}

export default Header