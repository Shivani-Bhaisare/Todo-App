import React from "react";
import { SiReact, SiRedux, SiFramer } from 'react-icons/si'

const Header = () => {
  return (
    <header className="pt-10 pb-6">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-7xl font-bold tracking-wider text-[#7581bb]">
          TODO APP
        </h1>
        <div className="mt-6 flex items-center justify-center gap-6">
          <div className="w-16 h-16 rounded-xl bg-[#182322]  grid place-items-center">
            <SiReact className="text-5xl text-[#24d3ea]" />
          </div>
          <div className="w-16 h-16 rounded-xl bg-white text-[#977cbd]  border grid place-items-center">
            <SiRedux className="text-5xl " />
          </div>
          <div className="w-16 h-16 rounded-xl bg-[#977cbd] text-white grid place-items-center">
            <SiFramer className="text-5xl " />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
