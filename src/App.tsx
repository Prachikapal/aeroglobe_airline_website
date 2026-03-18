import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import MyTrips from "./Pages/MyTrips";
import CheckIn from "./Pages/CheckIn";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/check-in" element={<CheckIn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
