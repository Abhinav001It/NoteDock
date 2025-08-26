import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import "../../../src/index.css"

const ViewPastes = () => {
  const { id } = useParams();

  // console.log("URL ID:", id);

  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p?._id === id);
  // console.log("PAstes = ", allPastes);
  // allPastes.forEach((p) =>
  //   console.log("PasteId = ", p._id, "match ", p._id === id)
  // );

  if (!id) return <p>no id in url</p>;
  if (!allPastes || allPastes.length === 0) return <p>Loading Pastes...</p>;
  if (!paste) return <p>Paste not found for ID: {id}</p>;

  return (
    <>
      <div className="">
        <div className="flex flex-row items-center justify-evenly mt-2">
          <input
            className="home-input p-2 bg-[#1a1a1a] rounded-xl outline-none w-[69%] h-33px"
            type="text"
            placeholder="Enter Title here"
            value={paste.title}
            disabled
          />
        </div>
        <div className="mt-5 ">
          <textarea
            className="bg-black text-white min-w-[60vw] p-2 rounded-xl outline-none view-pastes-textarea"
            placeholder="Enter your content here"
            value={paste.value}
            disabled
            rows={20}
          />
        </div>
      </div>
    </>
  );
};

export default ViewPastes;
