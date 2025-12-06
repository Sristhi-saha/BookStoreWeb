import React, { useEffect, useState } from 'react';
import Navbar from '../Ui/Navbar';
import Footer from "../Ui/Footer";
import Popup from '../Ui/Popup';

const ViewBook = () => {
  const [data, setData] = useState([]);
  const [show, setShow] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState(null);
  console.log(selectedBookId)

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("item");
      const response = await fetch(`http://localhost:4000/api/books/delete/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        }
      });

      if (response.ok) {
        getBooks();
      } else {
        alert("Failed to delete the book.");
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const updteBook = async (id) => {
    setPopupOpen(true);   // OPEN POPUP

    // Optional: remove if not updating yet
    console.log("Update book with ID:", id);
  };

  const getBooks = async () => {
    try {
      const token = localStorage.getItem("item");

      const response = await fetch("http://localhost:4000/api/books/get", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        }
      });

      const dataIn = await response.json();
      console.log("Fetched books data:", dataIn);

      if (!response.ok) {
        alert("Please login again.");
        window.location.href = "/login";
      }

      setData(dataIn || []);
      setShow(true);

    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  return (
    <div className='bg-[#6699a572] w-full h-screen'>
      <div className="pt-5">
        <Navbar />
      </div>

      <h1 className='text-center text-4xl pt-8 font-serif tracking-wide'>
        Browse All Books
      </h1>

      <div className="text-center flex justify-center items-center">
        <div className="h-1 bg-[#718990] w-1/7 mt-4"></div>
      </div>

      <div className="pt-8 p-4">
        <div className="md:flex gap-5 justify-center w-full flex-wrap">

          {data ? data.map((item) => (
            <div
              key={item._id}
              className="item-single h-[400px] w-[300px] bg-[#5e6b708f] m-auto mt-5 p-2"
            >
              <img
                src={item.url}
                alt="Book"
                className="w-full h-[250px] object-cover p-2"
              />

              <h3 className="text-[18px]">
                <span className="font-semibold text-[20px]">Book Title:</span> {item.title}
              </h3>

              <p className="text-[18px]">
                <span className="font-semibold text-[20px]">Author Name: </span>{item.author}
              </p>

              <div className="pb-2 pt-4 flex justify-between">
                <button
                  className="bg-red-800 text-white px-4 py-2 rounded"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>

                <button
                  className="bg-blue-800 text-white px-4 py-2 rounded"
                  onClick={() => {setSelectedBookId(item._id); updteBook(item._id);}}
                >
                  Update
                </button>
              </div>
            </div>
          )) : "data not found"}

        </div>
      </div>

      {/* POPUP */}
     {popupOpen && <Popup   id={selectedBookId}  closePopup={() => {
    setPopupOpen(false);
    getBooks();
  

}} />}


      {show && <Footer />}
    </div>
  );
};

export default ViewBook;
