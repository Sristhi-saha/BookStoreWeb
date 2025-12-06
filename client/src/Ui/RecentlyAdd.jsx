import React, { useEffect, useState } from 'react';

const RecentAdd = () => {
  const [data, setData] = useState([]);

  const getAdd = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/books/recent');

      if (!res.ok) throw new Error(`Error: ${res.status}`);

      const json = await res.json();
      console.log("Fetched data:", json);

      setData(json.data || []); // fallback if `data` doesn't exist
    } catch (error) {
      console.log("Fetch error:", error);
    }
  };

  useEffect(() => {
    getAdd();
  }, []);

  // track updated state
  useEffect(() => {
    console.log("Updated data state:", data);
  }, [data]);

  return (
    <div className="pt-12">
      <h1 className="text-4xl font-serif tracking-wider text-center">
        Recently Added
      </h1>

      <div className="text-center flex justify-center items-center">
        <div className="h-1 bg-[#718990] w-1/5 mt-4"></div>
      </div>

      <div className="pt-8 p-4">
        <div className="flex flex-wrap justify-center gap-4">

          {data.length === 0 && (
            <p className="text-center text-gray-500">No recent books found.</p>
          )}

          {data.map(item => (
            <div
              key={item._id}
              className="item-single h-[400px] w-[300px] bg-[#5e6b708f] m-auto mt-4"
            >
              <img
                src={item.url}
                alt={item.title}
                className="img-item w-full h-[250px] object-cover p-4"
              />

              <h3 className="p-4 text-[18px]">
                <span className="font-semibold text-[20px]">Book Title: </span>
                {item.title}
              </h3>

              <p className="pl-4 pt-2 text-[18px]">
                <span className="font-semibold text-[20px]">Author Name: </span>
                {item.author}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default RecentAdd;
