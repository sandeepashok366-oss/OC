import React, { useEffect, useState } from "react";
import "./ProductVarientSelector.css";
import { FaCaretUp } from "react-icons/fa";
const variantData = {
  shoes: {
    label: "Select Shoe Size",
    options: ["6", "7", "8", "9", "10", "11","12","13","14"],
    chartTitle: "Shoe Size Chart",
    chart: [
      ["UK Size", "Foot Length (cm)"],
      ["6", "24.5"],
      ["7", "25.4"],
      ["8", "26.2"],
      ["9", "27.1"],
      ["10", "27.9"],
      ["11", "28.8"],
    ],
  },
  clothing: {
    label: "Select Clothing Size",
    options: ["XS", "S", "M", "L", "XL", "XXL"],
    chartTitle: "Clothing Size Chart",
    chart: [
      ["Size", "Chest (inches)", "Waist (inches)"],
      ["XS", "34", "28"],
      ["S", "36", "30"],
      ["M", "38", "32"],
      ["L", "40", "34"],
      ["XL", "42", "36"],
      ["XXL", "44", "38"],
    ],
  },
  books: {
    label: "Select Book Format",
    options: ["Paperback", "Hardcover", "Kindle"],
  },
  mobile: {
    label: "Compatible Phone Model",
    options: [
      "iPhone 13", "iPhone 13 Pro", "iPhone 14", "iPhone 14 Pro",
      "iPhone 15", "iPhone 15 Pro", "Samsung S23", "Samsung S24",
      "OnePlus 12", "OnePlus 13",
    ],
  },
  watches: {
    label: "Select Watch Size",
    options: ["40mm", "42mm", "44mm", "46mm"],
  },
  home: {
    label: "Select Size",
    options: ["Small", "Medium", "Large", "King", "Queen"],
  },
  laptop: {
    label: "Select Laptop Size",
    options: ['13"', '14"', '15.6"', '16"', '17"'],
  },
};

function ProductVariantSelector({
  category,
  onVariantChange,
  initialValue = "",
  availableOptions,
}) {
  const config = variantData[category];
  const [chartOpen, setChartOpen] = useState(false); 
  const [selected, setSelected] = useState(initialValue);

  const options = availableOptions || config?.options || [];

  useEffect(() => {
    setSelected(initialValue);
    setChartOpen(false);
  }, [category, initialValue]);

  // close on ESC
  useEffect(() => {
    if (!chartOpen) return;
    const onKey = (e) => e.key === "Escape" && setChartOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [chartOpen]);

  if (!config) return null;

  const handleSelect = (option) => {
    setSelected(option);
    onVariantChange?.(option);
    setChartOpen(false); 
  };

  return (
    <div className="pvs-container">
      <div className="pvs-heading">
        <span>{config.label}</span>
        {selected && (
          <span className="pvs-selected">Selected: {selected}</span>
        )}
      </div>

      <div className="pvs-options">
        {options.map((option) => (
          <button
            type="button"
            key={option}
            className={`pvs-option ${selected === option ? "active" : ""}`}
            onClick={() => handleSelect(option)}
            aria-pressed={selected === option}
          >
            {option}
          </button>
        ))}
      </div>

      {config.chart && (
        <>
          <button
            type="button"
            className="pvs-chart-btn"
            onClick={() => setChartOpen(true)}
          >
            <span className="view-chart-heading">View Size Chart</span>
            <span className="up-heading"><FaCaretUp  /></span>
          </button>

          {/* ✅ POPUP / MODAL */}
          {chartOpen && (
            <div
              className="pvs-modal-overlay"
              onClick={() => setChartOpen(false)}
            >
              <div
                className="pvs-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="pvs-modal-header">
                  <h4>{config.chartTitle}</h4>
                  <button
                    type="button"
                    className="pvs-modal-close"
                    onClick={() => setChartOpen(false)}
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>

                {/* */}
                <div className="pvs-modal-options">
                  {options.map((option) => (
                    <button
                      type="button"
                      key={option}
                      className={`pvs-option ${
                        selected === option ? "active" : ""
                      }`}
                      onClick={() => handleSelect(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <div className="pvs-chart">
                  <table>
                    <tbody>
                      {config.chart.map((row, index) => (
                        <tr
                          key={index}
                          className={index === 0 ? "chart-header" : ""}
                        >
                          {row.map((cell, i) =>
                            index === 0 ? (
                              <th key={i}>{cell}</th>
                            ) : (
                              <td key={i}>{cell}</td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ProductVariantSelector;