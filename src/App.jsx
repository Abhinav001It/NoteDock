import { createHashRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Pastes from "./components/Pastes/Pastes";
import ViewPastes from "./components/ViewPastes/ViewPastes";

const router = createHashRouter ([
  {
    path: "/",
    element:
      <div>
        <Navbar />
        <Home />
      </div>,
  },
  {
    path: "/pastes",
    element: (
      <div>
        <Navbar />
        <Pastes />
      </div>
    ),
  },
  {
    path: "/pastes/:id",
    element: (
      <div>
        <Navbar />
        <ViewPastes />
      </div>
    ),
  },
]);

function App() {
  return (
    <>
      <div>
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
