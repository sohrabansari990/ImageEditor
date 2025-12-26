import React, { createContext, useState } from 'react'
import Left from './components/Left'
import Right from './components/Right'

export const AppContext = createContext(null);


const App = () => {
  const [blur, setBlur] = useState("0px")
  const [brightness, setBrightness] = useState("100")
  const [contrast, setContrast] = useState("100")
  const [saturation, setSaturation] = useState("100")
  const [hueRotation, setHueRotation] = useState("0")
  const [grayscale, setGrayscale] = useState("0")
  const [sepia, setSepia] = useState("0")
  const [opacity, setOpacity] = useState("100")
  const [invert, setInvert] = useState("0")

  const ctx = {
    blur, setBlur,
    brightness, setBrightness,
    contrast, setContrast,
    saturation, setSaturation,
    hueRotation, setHueRotation,
    grayscale, setGrayscale,
    sepia, setSepia,
    opacity, setOpacity,
    invert, setInvert,
  }


  return (
    <AppContext.Provider value={ctx}>
    <div className='min-h-screen w-full overflow-x-hidden flex'>
      <div className='flex-1 w-full px-2 sm:px-6 md:px-12 flex flex-col lg:flex-row gap-2 sm:gap-4 lg:gap-[2vw] items-center justify-center py-4 pb-8 sm:pb-4 lg:pb-0 lg:py-6'>
        <div className='left w-full lg:w-[70%] h-full lg:h-[92vh] flex flex-col px-2 sm:px-4 lg:px-6'>
          <Left />
        </div>
        <div className="right w-full lg:w-[35%] h-full lg:h-[92vh]  text-white flex items-center justify-center">
          <Right />
        </div>
      </div>
    </div>
    </AppContext.Provider>
  )
}

export default App
