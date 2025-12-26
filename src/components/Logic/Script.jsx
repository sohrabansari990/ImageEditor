import React from 'react'

const Filters = {
    brightness: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    contrast: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    saturation: {
        min: 0,
        max: 200,
        value: 100,
        unit: "%",
    },
    hueRotation: {
        min: 0,
        max: 360,
        value: 0,
        unit: "deg",
    },
    blur: {
        min: 0,
        max: 20,
        value: 0,
        unit: "px",
    },
    grayscale: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
    sepia: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
    opacity: {
        min: 0,
        max: 100,
        value: 100,
        unit: "%",
    },
    invert: {
        min: 0,
        max: 100,
        value: 0,
        unit: "%",
    },
}

function applyFilters(name, Filters, onFilterChange) {
    

    


    // console.log(Filters.max)
    return (
        <div className='filter select-none w-full flex flex-col mb-2'>
            <label htmlFor={name} className='text-sm sm:text-base capitalize mb-1'>{name}</label>
            <input 
                type="range" 
                min={Filters.min} 
                max={Filters.max} 
                value={Filters.value} 
                onChange={(e)=> onFilterChange(name, e.target.value)}
                id={name}
                className='w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer'
            />
            <span className='flex justify-end text-xs sm:text-sm text-gray-400 mt-1'>{Filters.value}{Filters.unit}</span>
        </div>
    );
}

export default {applyFilters, Filters};
