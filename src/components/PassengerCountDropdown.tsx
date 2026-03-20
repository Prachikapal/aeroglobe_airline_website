import { useState } from "react";

const PassengerCountDropdown = () => {
  const [passengerCount, setPassengerCount] = useState(1);
  const [errorMsg, setErrorMsg] = useState(false);
  const [cabin, setCabin] = useState("Economy");
  const [open, setOpen] = useState(false);

  const increasePassengerCount = () => {
    if (passengerCount >= 9) {
      setErrorMsg(true);
    } else {
      setPassengerCount(passengerCount + 1);
    }
  };

  const decreasePassengerCount = () => {
    setErrorMsg(false);
    if (passengerCount > 1) {
      setPassengerCount(passengerCount - 1);
    }
  };

  const handleCabinClass = (e: React.MouseEvent<HTMLInputElement>) => {
    setCabin(e.currentTarget.value);
  };
  return (
    <div className="relative">
      <span className="input-container bg-white">
        <input
          type="text"
          value={`${passengerCount} Passengers, ${cabin}`}
          className="outline-0"
          onClick={() => setOpen(!open)}
        />
        <img
          src="src\assets\down-arrow.png"
          alt="down arrow"
          className="absolute right-1 bottom-1/2 translate-y-1/2 w-2.5"
        />
      </span>

      {open && (
        <div className="absolute top-full w-full rounded-lg shadow-2xl bg-white pt-2 z-10">
          <div className="p-2 flex justify-between">
            <span>Passenger</span>
            <button
              className="px-3 rounded-sm bg-secondary cursor-pointer font-bold"
              onClick={decreasePassengerCount}
            >
              -
            </button>
            {passengerCount}
            <button
              className="px-3 rounded-sm bg-secondary cursor-pointer font-bold"
              onClick={increasePassengerCount}
            >
              +
            </button>
          </div>
          <div className="p-2 flex flex-col">
            <p className="font-semibold mb-2">Cabin Class</p>
            <label>
              <input
                checked={cabin == "Economy"}
                type="radio"
                name="cabin"
                value="Economy"
                className="mr-2"
                onClick={handleCabinClass}
              />
              Economy
            </label>
            <label>
              {" "}
              <input
                type="radio"
                name="cabin"
                value="Business"
                className="mr-2"
                onClick={handleCabinClass}
              />
              Business
            </label>
          </div>
          {errorMsg && (
            <p className="text-red-500 text-sm p-2">
              You can book online for a maximum of 9 passengers.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default PassengerCountDropdown;
