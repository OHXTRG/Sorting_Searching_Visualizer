import React, { useState } from "react";
import {
  ArrowDownUp,
  Search,
  RulerDimensionLine,
  Gauge,
  Eye,
} from "lucide-react";

import Options from "./components/Options/Options";

function getIcon(Icon: React.ElementType) {
  return <Icon className="h-full w-full" />;
}

const options = [
  {
    name: "sorting",
    label: "SORTING ALGOS",
    icon: ArrowDownUp,
    items: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Counting Sort",
      "Merge Sort",
      "Quick Sort",
    ],
  },

  {
    name: "searching",
    label: "SEARCHING ALGOS",
    icon: Search,
    items: [
      "Linear Search",
      "Binary Search",
      "Jump Search",
      "Interpolation Search",
    ],
  },

  {
    name: "size",
    label: "SIZE",
    icon: RulerDimensionLine,
    items : [
      'Size'
    ]
  },

  {
    name: "speed",
    label: "SPEED",
    icon: Gauge,
    items :[
      'Speed'
    ]
  },

  {
    name: "visualize",
    label: "VISUALIZE",
    icon: Eye,
  },
];

const Header = () => {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const handleTabClick = (name: string) => {
    setActiveTab((prev) => (prev === name ? null : name));
  };

  return (
    <div
      className="
        w-full
        mt-[50px]
        bg-[var(--header-bg)]
        border
        border-[var(--header-border)]
        rounded-[var(--header-radius)]
        
        backdrop-blur-xl  
        shadow-2xl
      "
    >
      <div className="flex flex-col md:flex-row w-full">
        {options.map((ele: any, index: number) => (
          <div key={index} className="relative flex-1">
            <div
              onClick={() => handleTabClick(ele.name)}
              className="
                flex
                h-full 
                w-full
                items-center
                justify-start
                md:justify-center
                gap-2

                px-[var(--item-padding-x)]
                py-[var(--item-padding-y)]

                text-[length:var(--text-mobile)]
                md:text-[length:var(--text-desktop)]

                text-[color:var(--item-text)]

                font-medium
                tracking-wide

                cursor-pointer
                transition-all
                duration-300

                border-b
                md:border-b-0
                md:border-r

                border-[var(--item-border)]

                last:border-b-0
                last:md:border-r-0

                hover:bg-[var(--item-hover-bg)]
                hover:text-[color:var(--item-hover-text)]
              "
            >
              <span
                className="
                  w-[var(--icon-size)]
                  h-[var(--icon-size)]
                  shrink-0
                "
              >
                {getIcon(ele.icon)}
              </span>

              <span>{ele.label}</span>
            </div>

            {/* DROPDOWN */}
            {activeTab === ele.name && ele.items && (
              <div
                className="
                  absolute
                  top-full
                  left-0
                  w-full
                  z-50

                  bg-[#111]
                  border
                  border-white/10
                  rounded-b-xl

                  shadow-2xl
                "
              >
                <Options items={ele.items} setActive={setActiveTab} label={ele.label} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Header;
