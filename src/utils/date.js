import React from "react";

export function formatDateTime(d) {
  const date = typeof d === "string" ? new Date(d) : d;
  const time = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const day = date.toLocaleDateString([], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  return `${time}, ${day}`;
}

export default formatDateTime;
