import axios from "axios";
import Button from "./Button";
import Dropdown from "./Dropdown";
import PassengerCountDropdown from "./PassengerCountDropdown";
import { useEffect, useState } from "react";

const Banner = ({ imgSrc, text }: { imgSrc: string; text: string }) => {

  const [locations, setLocations] = useState([]);

  const fetchLocations = async () => {
    const res = await axios.get("http://localhost:3000/locations");
    console.log(res.data);
    setLocations(res.data);
  }

  useEffect(() => {
    fetchLocations();
  },[])

  return (
    <section className="relative">
      <img src={imgSrc} alt="Banner Image" />
      <h2 className="banner-head">{text}</h2>
      <div className="absolute left-1/2 -translate-x-1/2 w-[90%] top-1/2 bg-white rounded-2xl p-5 flex flex-wrap justify-center md:gap-8 gap-5">
        <Dropdown locations = {locations} />
        <Dropdown locations = {locations} />
        <div className="relative">
          <span className="input-container bg-white">
            <input type="date" className="outline-0" />
          </span>
        </div>
        <div className="relative ">
          <span className="input-container bg-white">
            <input type="date" className="outline-0 " />
          </span>
        </div>
        <PassengerCountDropdown/>
        <Button text="Search Flights" />
      </div>
    </section>
  );
};

export default Banner;
