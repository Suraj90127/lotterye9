import React from "react";

const Slider = ({ data }) => {
  const loopData = [...data, ...data];

  // split into 2 rows
  const half = Math.ceil(loopData.length / 2);
  const firstHalf = loopData.slice(0, half);
  const secondHalf = loopData.slice(half);

  // double each row for infinite scroll effect
  const row1 = [...firstHalf, ...firstHalf];
  const row2 = [...secondHalf, ...secondHalf];

  return (
    <div className="w-full overflow-hidden">
      {/* Row 1 */}
      <div className="whitespace-nowrap flex animate-scroll-slow gap-3 mb-3">
        {row1.map((item, index) => (
          <div
            key={index}
            className="min-w-[200px] red-linear2 text-white p-3 rounded-lg flex-col flex gap-2"
          >
            <div className="flex">
              <img src={item.image} className="w-6 h-6 rounded-full" />
              <p className="text-xs pl-2">{item.text}</p>
            </div>

            <div className="flex">
              <img src={item.img} className="w-10 h-10" />
              <div>
                <p className="font-bold text-sm pl-2">Receive `${item.number}</p>
                <p className="text-sm text-gray-300 pl-2">Winning amount</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2 (reverse direction for style) */}
      <div className="whitespace-nowrap flex animate-scroll-fast gap-3">
        {row2.map((item, index) => (
          <div
            key={index}
            className="min-w-[200px] red-linear2 text-white p-3 rounded-xl flex-col flex gap-2"
          >
            <div className="flex">
              <img src={item.image} className="w-6 h-6 rounded-full" />
              <p className="text-xs pl-2">{item.text}</p>
            </div>

            <div className="flex">
              <img src={item.img} className="w-10 h-10" />
              <div>
                <p className="font-bold text-sm pl-2">Receive ${item.number}</p>
                <p className="text-sm text-gray-300 pl-2">Winning amount</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
