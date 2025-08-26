import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
const initialState = {
  pastes: localStorage.getItem("Notes")
    ? JSON.parse(localStorage.getItem("Notes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "Notes",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;
      // Add a check for if the page is already exists
      state.pastes.push(paste);
      localStorage.setItem("Notes", JSON.stringify(state.pastes));
      toast("Note Created successfully");
    },
    updateToPastes: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);
      if (index >= 0) {
        state.pastes[index] = paste;
        localStorage.setItem("Notes", JSON.stringify(state.pastes));
        toast.success("Notes updated successfully");
      }
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem("Notes");
      toast("All Notes reset successfully");
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;
      state.pastes = state.pastes.filter((item) => item._id !== pasteId);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Note removed successfully");
    },
  },
});

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
