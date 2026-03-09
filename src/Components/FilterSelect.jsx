import React from "react";

const FilterSelect = ({ value, onChange }) => {
  return (
    <select 
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className=" bg-[#646eed] border-none border-slate-200 py-3 px-4 rounded-lg text-white text-lg font-medium"
    >
      <option value="all">All</option>
      <option value="active">Active</option>
      <option value="completed">Completed</option>
    </select>
  );
};

export default FilterSelect;
