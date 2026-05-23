import React, { useEffect , useRef , useState } from "react";
import useClickOutside from "../../../../../hooks/useClickOutside"

interface Props {
  items: string[];
  setActive : (value : string | null)=>void;
  label : string;
}

const SpeedOption = () => {
  const [speed, setSpeed] = useState(50);

  return (
    <div className="p-3 flex flex-col gap-2">
      <span>Speed : {speed}</span>

      <input
        type="range"
        min={1}
        max={100}
        value={speed}
        onChange={(e) => setSpeed(Number(e.target.value))}
      />
    </div>
  );
};

const SizeOption = () => {
  const [size, setSize] = useState(25);

  return (
    <div className="p-3 flex flex-col gap-2">
      <span>Size : {size}</span>

      <input
        type="range"
        min={5}
        max={100}
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
      />
    </div>
  );
};

const Options = ({ items , setActive ,label }: Props) => {

    const element = useRef(null);

    useClickOutside({
        ref : element,
        callback : ()=>setActive(null),
        dependency : []
    })

    console.log(label,"label")


  return (
    <div
      ref={element}
      className="w-full flex flex-col p-1  

                text-[length:var(--text-mobile)]

                md:text-[length:var(--text-desktop)]

                text-[color:var(--item-text)]"
    >
      {/* SPEED */}
      {label === "SPEED" && <SpeedOption />}

      {/* SIZE */}
      {label === "SIZE" && <SizeOption />}

      {/* NORMAL LIST */}
      {label !== "SPEED" &&
        label !== "SIZE" &&
        items.map((item, index) => (
          <div
            key={index}
            className="
              p-2
              rounded-md
              cursor-pointer
              transition-all
              duration-200

              hover:bg-white/10
            "
          >
            {item}
          </div>
        ))}
    </div>
  );
};

export default Options;
