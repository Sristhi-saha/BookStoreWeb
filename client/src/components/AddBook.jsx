import React, { useState } from 'react';
import Navbar from '../Ui/Navbar';
import Footer from '../Ui/Footer';
import axios from "axios";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page refresh on form submit

      if (title === "" || author === "" || url === "") {
      alert("Please provide all details.");
      return;  
    }

    axios.post("http://localhost:4000/api/books/add", { title, author, url })
      .then(res => {
        console.log("Response:", res.data);
        alert("Book Saved");

       
        setTitle("");
        setAuthor("");
        setUrl("");
      })
      .catch(err => {
        console.log(err);
        alert("Failed to save book.");
      });
  };

  return (
    <div>
      <div className="bg-[#6699a572] w-full relative h-screen">
        <div className="pt-5 ">
          <Navbar />
        </div>
        <h1 className="text-center text-4xl pt-8 font-serif tracking-wide">Add New Book</h1>
        <div className="text-center flex justify-center items-center">
          <div className="h-1 bg-[#718990] w-1/7 mt-4 "></div>
        </div>
        <div className="w-full flex items-center justify-center p-4">
          <form
            className="bg-[#6983bc82] w-[500px] h-[450px] rounded-2xl from p-6 pt-8"
            onSubmit={handleSubmit}
          >
            <label className="text-[18px] font-semibold">Title Of The Book:</label>
            <br />
            <input
              type="text"
              placeholder="Enter the Title"
              onChange={(e) => setTitle(e.target.value.trim())}
              value={title}  // Bind input value to state
              className="border-[#6b6ba4] border-2 p-2 w-full mt-2 focus:outline-none mb-8"
            />
            <label className="text-[18px] font-semibold mt-8">Author:</label>
            <br />
            <input
              type="text"
              placeholder="Enter the Name Of The Author"
              onChange={(e) => setAuthor(e.target.value.trim())}
              value={author}  // Bind input value to state
              className="border-[#6b6ba4] border-2 p-2 w-full mt-2 focus:outline-none mb-8"
            />
            <label className="text-[18px] font-semibold mt-8">Url:</label>
            <br />
            <input
              type="text"
              placeholder="Enter the URL"
              onChange={(e) => setUrl(e.target.value.trim())}
              value={url}  // Bind input value to state
              className="border-[#6b6ba4] border-2 p-2 w-full mt-2 focus:outline-none mb-8"
            />
            <button className="p-4 bg-[#5171a1] rounded-xl text-[white] w-full text-[18px] font-semibold">
              SUBMIT
            </button>
          </form>
        </div>
      </div>
      <div className="">
        <Footer />
      </div>
    </div>
  );
};

export default AddBook;
