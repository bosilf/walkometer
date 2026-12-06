"use client";

import { useEffect, useRef, useState } from "react";

const ITEM_HEIGHT = 46;
export default function TimeWheel({
  count,
  initialValue,
  onChange,
  labelledBy,
  unit,
}: {
  count: number;
  initialValue: number;
  onChange: (value: number) => void;
  labelledBy: string;
  unit?: "hour" | "minute";
}) {
  const wheelRef = useRef<HTMLDivElement>(null);
  const [selectedValue, setSelectedValue] = useState(initialValue);
  const valueText = unit
    ? `${selectedValue} ${unit}${selectedValue === 1 ? "" : "s"}`
    : String(selectedValue);

  function selectValue(value: number) {
    const nextValue = Math.max(0, Math.min(count - 1, value));

    setSelectedValue(nextValue);
    onChange(nextValue);
    if (wheelRef.current) {
      wheelRef.current.scrollTop = nextValue * ITEM_HEIGHT;
    }
  }

  useEffect(() => {
    if (wheelRef.current) {
      wheelRef.current.scrollTop = initialValue * ITEM_HEIGHT;
    }
  }, [initialValue]);
  return (
    <div
      ref={wheelRef}
      role="spinbutton"
      tabIndex={0}
      aria-labelledby={labelledBy}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={selectedValue}
      aria-valuetext={valueText}
      className="scroll-container row-start-2 mx-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      style={{ height: ITEM_HEIGHT * 3, paddingBlock: ITEM_HEIGHT }}
      onKeyDown={(event) => {
        switch (event.key) {
          case "ArrowUp":
            event.preventDefault();
            selectValue(selectedValue + 1);
            break;
          case "ArrowDown":
            event.preventDefault();
            selectValue(selectedValue - 1);
            break;
          case "Home":
            event.preventDefault();
            selectValue(0);
            break;
          case "End":
            event.preventDefault();
            selectValue(count - 1);
            break;
        }
      }}
      onScroll={(event) => {
        const value = Math.round(event.currentTarget.scrollTop / ITEM_HEIGHT);
        const selected = Math.max(0, Math.min(count - 1, value));

        setSelectedValue(selected);
        onChange(selected);
      }}
    >
      {Array.from({ length: count }, (_, value) => (
        <div
          aria-hidden="true"
          className="scroll-item"
          style={{ height: ITEM_HEIGHT }}
          key={value}
        >
          <span
            className={
              value === selectedValue
                ? "text-3xl transition-all drop-shadow-md/30 opacity-100"
                : "text-2xl transition-all drop-shadow-xs/0 opacity-40"
            }
          >
            {String(value).padStart(2, "0")}
          </span>
        </div>
      ))}
    </div>
  );
}
