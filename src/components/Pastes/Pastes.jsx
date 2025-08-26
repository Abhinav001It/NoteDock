import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleEdit(pasteId) {
    navigate(`/?pasteId=${pasteId}`);
  }

  function handleView(pasteId) {
    navigate(`/pastes/${pasteId}`);
  }

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  function handleCopy(textToCopy) {
    navigator.clipboard
      .writeText(textToCopy)
      .then(function () {
        toast.success("Text copied to clipboard");
      })
      .catch(function (err) {
        toast.error("Failed to copy text");
        console.error("Failed to copy text:", err);
      });
  }

  function handleShare(pasteId) {
  const link = `${window.location.origin}/#/pastes/${pasteId}`;
  navigator.clipboard
    .writeText(link)
    .then(() => {
      toast.success("Shareable link copied to clipboard!");
    })
    .catch((err) => {
      toast.error("Failed to copy share link");
      console.error("Copy error:", err);
    });
}

  return (
    <>
      <div className="pastes-container ">
        <input
          className="mt-4 p-2 rounded-xl w-[60vw] outline-none paste-input"
          type="text"
          value={searchTerm}
          placeholder="search here"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex flex-col gap-5 mt-4">
          {filteredData.map((paste) => {
            return (
              <div
                className="flex flex-col gap-3 w-[60vw] border border-[#5c5c5c] rounded p-1 paste-div "
                key={paste?._id}
              >
                <div>{paste.title}</div>
                <div className="max-h-[7.5rem] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-300 w-full whitespace-pre-wrap break-words text-sm font-sans text-justify">
                  {paste.value}
                </div>
                <div className="flex flex-row justify-evenly">
                  <button
                    className="paste-btn h-[26px] px-[8px] rounded-[9px] bg-[#1a1a1a]"
                    onClick={() => handleEdit(paste?._id)}
                  >
                    Edit
                    {/* <Link to={`/pasteId=${paste?._id}`}>View</Link> */}
                  </button>
                  <button
                    className="paste-btn h-[26px] px-[8px] rounded-[9px] bg-[#1a1a1a]"
                    onClick={() => handleView(paste?._id)}
                  >
                    View
                    {/* <Link to={`/pastes/${paste?._id}`}>View</Link> */}
                  </button>
                  <button
                    className="paste-btn h-[26px] px-[8px] rounded-[9px] bg-[#1a1a1a]"
                    onClick={() => handleDelete(paste?._id)}
                  >
                    Delete
                  </button>
                  <button
                    className="paste-btn h-[26px] px-[8px] rounded-[9px] bg-[#1a1a1a]"
                    onClick={() => handleCopy(paste.value)}
                  >
                    Copy
                  </button>
                  <button
                    className="paste-btn h-[26px] px-[8px] rounded-[9px] bg-[#1a1a1a]"
                    onClick={()=> handleShare(paste._id)}
                  >
                    Share
                  </button>
                </div>
                <div>{paste.createdAt}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Pastes;
