import "./Home.css";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      setTitle(paste.title);
      setValue(paste.value);
    }
  }, [pasteId]);

  function createPaste() {
    const paste = {
      title: title,
      value: value,
      _id: pasteId || Date.now().toString(33),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
    } else {
      //create
      dispatch(addToPastes(paste));
    }
    //after creation or updation
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <>
      <div className="flex flex-row gap-5 items-center justify-evenly mt-2">
        <input
          className="home-input p-2 bg-[#1a1a1a] rounded-xl outline-none w-[69%] h-33px"
          type="text"
          placeholder="Enter Title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          onClick={createPaste}
          className="home-btn rounded-xl outline-none min-w-[160px]"
        >
          {pasteId ? "Update my Note" : "Create Note"}
        </button>
      </div>
      <div className="mt-5">
        <textarea
          className="bg-black text-white p-2 rounded-xl min-w-[60vw] outline-none home-textarea"
          placeholder="Enter your content here"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        />
      </div>
    </>
  );
};

export default Home;
