import { useState } from "react";

type locationType = {
  code: string;
  city: string;
  country: string;
  id: string;
}

type DropdownProp = {
  locations: locationType[]
}

const Dropdown = ({ locations }:DropdownProp) => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleDropdownChange = (city: string, country: string) => {
    setInputValue(`${city}, ${country}`);
    setOpen(false);
  };

  return (
    <div className="relative ">
      <span className="input-container bg-white" onClick={() => setOpen(!open)}>
        <input type="text" value={inputValue} className="outline-0" placeholder="select location" />
        <img
          src="src\assets\down-arrow.png"
          alt="down arrow"
          className="absolute right-1 bottom-1/2 translate-y-1/2 w-2.5"
        />
      </span>

      {open && (
        <div className="absolute top-full w-full rounded-lg shadow-2xl bg-white pt-2 z-10 max-h-52 overflow-y-scroll">
          {locations.map((location:locationType) => {
            return (
              <div className="hover:bg-secondary p-2 cursor-pointer">
                <p
                  className="font-semibold"
                  key={location.code}
                  onClick={() => handleDropdownChange(location.city, location.country)}
                >
                  {location.city}
                </p>
                <p className="text-sm font-i">{location.country}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
