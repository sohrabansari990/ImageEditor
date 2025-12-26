import React, { useContext, useEffect, useRef, useState } from "react";
import logic from "./Logic/Script";
import { AppContext } from "../App";

const Right = () => {
  const [handleChange, setHandleChange] = useState(logic.Filters);
  const [modified, setModified] = useState(false);
  const resetRef = useRef();
  // ===========================================================

  const {
    blur,
    setBlur,
    brightness,
    setBrightness,
    contrast,
    setContrast,
    saturation,
    setSaturation,
    hueRotation,
    setHueRotation,
    grayscale,
    setGrayscale,
    sepia,
    setSepia,
    opacity,
    setOpacity,
    invert,
    setInvert,
  } = useContext(AppContext);

  const setters = {
    blur: (v) => setBlur(`${v}px`),
    brightness: (v) => setBrightness(`${v}`),
    contrast: (v) => setContrast(`${v}`),
    saturation: (v) => setSaturation(`${v}`),
    hueRotation: (v) => setHueRotation(`${v}`),
    grayscale: (v) => setGrayscale(`${v}`),
    sepia: (v) => setSepia(`${v}`),
    opacity: (v) => setOpacity(`${v}`),
    invert: (v) => setInvert(`${v}`),
  };
  // ===========================================================
  // reset button logic
  const resetFilters = () => {
    // reset local slider state
    setHandleChange(() => JSON.parse(JSON.stringify(logic.Filters)));
    // reset context values
    Object.entries(logic.Filters).forEach(([key, cfg]) => {
      setters[key]?.(cfg.value);
    });
  };

  // ==============================================================
  // handling filter inputs change
  const handleFilterChange = (filterName, filterValue) => {
    const v = Number(filterValue);
    setters[filterName]?.(v);

    setHandleChange((prevValue) => ({
      ...prevValue,
      [filterName]: { ...prevValue[filterName], value: v },
    }));
  };

  //  =================================================================
  // enable and disabling reset button logic
  useEffect(() => {
    const isModified = Object.entries(handleChange).some(
      ([key, cfg]) => cfg.value !== logic.Filters[key].value
    );
    if (isModified) {
      setModified(isModified);
      if (isModified) {
        resetRef.current.style.background = "red";
      }
    } else {
      setModified(false);
      resetRef.current.style.background = "rgb(85, 12, 12)";
    }
  }, [handleChange]);
  // ========================================================================
  const Presets = {
    Normal: {
      brightness: 100,
      contrast: 100,
      saturation: 100,
      hueRotation: 0,
      blur: 0,
      grayscale: 0,
      sepia: 0,
      opacity: 100,
      invert: 0,
    },

    Warm: {
      brightness: 105,
      contrast: 110,
      saturation: 120,
      hueRotation: 10,
      blur: 0,
      grayscale: 0,
      sepia: 15,
      opacity: 100,
      invert: 0,
    },

    Cool: {
      brightness: 95,
      contrast: 105,
      saturation: 90,
      hueRotation: -10,
      blur: 0,
      grayscale: 0,
      sepia: 0,
      opacity: 100,
      invert: 0,
    },

    Vintage: {
      brightness: 110,
      contrast: 90,
      saturation: 80,
      hueRotation: 0,
      blur: 1,
      grayscale: 10,
      sepia: 35,
      opacity: 100,
      invert: 0,
    },

    BlackAndWhite: {
      brightness: 105,
      contrast: 120,
      saturation: 0,
      hueRotation: 0,
      blur: 0,
      grayscale: 100,
      sepia: 0,
      opacity: 100,
      invert: 0,
    },

    Fade: {
      brightness: 110,
      contrast: 85,
      saturation: 90,
      hueRotation: 0,
      blur: 0,
      grayscale: 0,
      sepia: 0,
      opacity: 95,
      invert: 0,
    },

    Dramatic: {
      brightness: 95,
      contrast: 140,
      saturation: 130,
      hueRotation: 0,
      blur: 0,
      grayscale: 0,
      sepia: 0,
      opacity: 100,
      invert: 0,
    },

    SoftBlur: {
      brightness: 100,
      contrast: 95,
      saturation: 100,
      hueRotation: 0,
      blur: 3,
      grayscale: 0,
      sepia: 0,
      opacity: 100,
      invert: 0,
    },
  };

  




  return (
    <div className='w-[95%] sm:w-[90%] bg-zinc-900 rounded-xl min-h-[300px] lg:h-full flex justify-center items-center py-4 lg:py-0 pb-4 sm:pb-0'>
      <div className='w-[90%] flex flex-col gap-3 sm:gap-5 h-auto lg:h-[90%] max-h-[600px] lg:max-h-none overflow-y-auto pb-40 sm:pb-32 lg:pb-0'>
        <h1 className="text-lg sm:text-xl lg:text-[1.3vw] font-medium sticky top-0 bg-zinc-900 py-2 z-10">
          Filters
        </h1>

        <div className="filter flex flex-col gap-1">
          {Object.keys(handleChange).map((elem) => (
            <div key={elem}>
              {logic.applyFilters(elem, handleChange[elem], handleFilterChange)}
            </div>
          ))}
        </div>
        <button
          ref={resetRef}
          onClick={resetFilters}
          disabled={!modified}
          className="bg-red-900 cursor-pointer px-4 py-2.5 sm:py-2 rounded-md text-white text-sm sm:text-base mb-4"
        >
          Reset
        </button>
        {/* ========================================================== */}
        {/* Presets Section */}
        <h1 className="text-lg sm:text-xl lg:text-[1.3vw] font-medium  top-0  z-10">
          Presets
        </h1>
        <div className="presets flex items-center justify-center flex-wrap gap-2 sm:gap-4 mt-4 pb-8"> 
          {Object.values(Presets).map((preset, index) => (
            <button
            className="bg-gray-700 w-[30%] md:w-[30%] rounded-md cursor-pointer px-3 py-2 text-sm sm:text-base hover:bg-gray-500 duration-300 ease-in-out transition-all"
              key={index}
              onClick={(e) => {
                  Object.entries(preset).forEach(([key, value]) => {
                    setters[key]?.(value);
                    setHandleChange((prev) => ({
                      ...prev,
                      [key]: { ...prev[key], value: value },
                    }));
                  });   
               } }
            >
              {Object.keys(Presets)[index]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Right;
