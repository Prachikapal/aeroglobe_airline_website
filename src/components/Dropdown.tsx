import { useState } from "react";

const Dropdown = ({defaultValue}:{defaultValue:string}) => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(defaultValue);

  const handleDropdownChange = (value:string) => {
    setInputValue(value);
    setOpen(false)
  }
  
  return (
    <div className="relative ">
        <span className="input-container bg-white" onClick={() => setOpen(!open)}>
            <input type="text" value={inputValue} className="outline-0"/>
            <img src="src\assets\down-arrow.png" alt="down arrow" className="absolute right-1 bottom-1/2 translate-y-1/2 w-2.5"/>
        </span>
      
      {open && (
        <div className="absolute top-full w-full rounded-lg shadow-2xl bg-white pt-2 z-10">
          <p className="hover:bg-secondary p-2 cursor-pointer" onClick = {() => handleDropdownChange("Paris")}>Paris</p>
          <p className="hover:bg-secondary p-2 cursor-pointer" onClick = {() => handleDropdownChange("Amsterdam")}>Amsterdam</p>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
