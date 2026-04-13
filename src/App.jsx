import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1)

  const getUserData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`);
    console.log(response.data);
    setUserData(response.data);
  };

  useEffect(function() {
    getUserData()
  },[index])

  let currData = <h3 className="absolute top-1/2 left-1/2 font-bold text-gray-500">Loading...</h3>

  if (userData.length > 0) {
    currData = userData.map(function (elem, idx) {
      return (
        <Card elem={elem} key={elem.idx}/>
      );
    });
  }

  return (
    <div className="bg-black min-h-screen flex flex-col gap-8 py-15 text-white items-center ">
      <div className="h-[85%] flex flex-wrap  gap-5 pl-15 pr-15">
        {currData}
      </div>
      <div className="flex justify-center gap-10 text-black font-semibold">
        <button
        style={{opacity : index==1 ? 0.5 : 1}}
        onClick={()=> {
            
            if(index>1) {
              setIndex(index-1)
              setUserData([])
            }
        }} 
        className="bg-amber-400 px-5 py-2 rounded active:scale-95 cursor-pointer">Prev</button>
        <button className="font-light text-gray-300 text-sm px-5 py-2">Page {index}</button>
        <button 
        onClick={()=> {
            setUserData([])
            setIndex(index+1)
        }}
        className="bg-amber-400 px-5 py-2 rounded active:scale-95 cursor-pointer">Next</button>
      </div>
    </div>
  );
};

export default App;
