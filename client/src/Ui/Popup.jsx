import axios from "axios";
import React from "react";

const Popup = ({ closePopup, id }) => {
  const [title, setTitle] = React.useState("");
  const [author, setAuthor] = React.useState("");
  const [url, setUrl] = React.useState("");

  const handleClick = () => {
    console.log("Updating book with ID:", id);

    if(!title || !author || !url) {
      alert("All fields are required!");
      return;
    }

    axios.put(`http://localhost:4000/api/books/update/${id}`, {
      title,
      author,
      url
    })
    .then(response => {
      closePopup();
      console.log("Book updated successfully:", response.data); 
    })
    .catch(error => {
      console.error("There was an error updating the book!", error);
    });
  };

  return (
    <div className="fixed inset-0 bg-[#0000004e] bg-opacity-50 flex justify-center items-center z-40">
      <div className="bg-[#e5e57f] border-2 border-black shadow-lg p-4 h-[400px] w-[300px] z-50 rounded">

        <h1 className='text-center font-mono text-[20px] p-4'>
          Update Book Info
        </h1>

        <label className='text-[18px]'>Enter Title:</label>
        <input 
          type="text"
          className='border-2 border-gray-400 rounded p-2 w-full mb-4'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className='text-[18px]'>Enter Author:</label>
        <input
          type="text"
          className='border-2 border-gray-400 rounded p-2 w-full mb-4'
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <label className='text-[18px]'>Enter URL:</label>
        <input
          type="text"
          className='border-2 border-gray-400 rounded p-2 w-full mb-4'
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          className='bg-[#b47777] p-3 rounded text-white w-full cursor-pointer'
          onClick={handleClick}
        >
          Update
        </button>

      </div>
    </div>
  );
};

export default Popup;
