import { useContext, useEffect, useRef, useState } from 'react'
import { AppContext } from '../App';

const Left = () => {
    const [fileName, setFileName] = useState("");
    const [ImagesPreview, setImagesPreview] = useState(null)
    
    const name = useRef();
    const canvasRef = useRef();
    const imgRef = useRef(null);


    const { blur, setBlur,
    brightness, setBrightness,
    contrast, setContrast,
    saturation, setSaturation,
    hueRotation, setHueRotation,
    grayscale, setGrayscale,
    sepia, setSepia,
    opacity, setOpacity,
    invert, setInvert,  } = useContext(AppContext);



    useEffect(()=>{
        if(ImagesPreview) {
            const img = new Image();
            img.src = URL.createObjectURL(ImagesPreview);
            img.onload = () =>{
                imgRef.current = img;

                // Draw immediately on load
                if (canvasRef.current) {
                  const canvas = canvasRef.current;
                  const ctx = canvas.getContext("2d");
                  const dpr = window.devicePixelRatio || 1;
                  const w = canvas.clientWidth;
                  const h = canvas.clientHeight;
                  if (w > 0 && h > 0) {
                    canvas.width = Math.floor(w * dpr);
                    canvas.height = Math.floor(h * dpr);
                    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                    ctx.imageSmoothingEnabled = true;
                    ctx.imageSmoothingQuality = "high";

                    ctx.filter  = `blur(${blur}) brightness(${brightness}%)  
                    contrast(${contrast}%) saturate(${saturation}%) 
                    hue-rotate(${hueRotation}deg) grayscale(${grayscale}%) 
                    sepia(${sepia}%) opacity(${opacity}%) invert(${invert}%)`;
                    // ctx.filter += ` `;
                    ctx.drawImage(imgRef.current, 0, 0, w, h);
                  }
                }

                URL.revokeObjectURL(img.src);
            }
        }

    }, [ImagesPreview, blur, brightness, contrast, 
        saturation, hueRotation, grayscale, sepia, 
        opacity, invert]);






    return (
        <div className='flex flex-col gap-2 sm:gap-4 h-full flex-1 items-center w-full pb-4 sm:pb-0'>
                <div className='flex flex-col sm:flex-row gap-2 sm:gap-4 items-center justify-center mt-2 sm:mt-10 mx-2 sm:mx-6 lg:mx-12 bg-zinc-900 rounded-xl w-[95%] sm:w-[90%] p-3 sm:p-4 text-white'>
            <input ref={name} type="file" className='file' hidden onChange={(e)=>{
                setFileName(e.target.files[0].name)
                setImagesPreview(e.target.files[0])

            }}/>
            <button className='bg-gray-200 px-4 sm:px-8 lg:px-20 py-2 sm:py-3 lg:py-4 h-10 w-full sm:w-auto min-w-[120px] lg:w-[10vw] rounded-md cursor-pointer font-medium text-sm sm:text-base text-black hover:bg-gray-800 duration-300 ease-in-out transition-all' onClick={()=> name.current.click()}>Choose Image</button>
            <button onClick={()=>{
                setFileName(null)
                setImagesPreview(null)
                
            }} className='reset bg-red-500 px-4 sm:px-8 lg:px-10 py-2 sm:py-3 lg:py-4 h-10 w-full sm:w-auto min-w-[100px] lg:w-[8vw] rounded-md cursor-pointer font-medium text-sm sm:text-base hover:bg-red-800 duration-300 ease-in-out transition-all'>Delete</button>
            <button className='reset bg-green-500 px-4 sm:px-8 lg:px-10 py-2 sm:py-3 lg:py-4 h-10 w-full sm:w-auto min-w-[100px] lg:w-[8vw] rounded-md cursor-pointer font-medium text-sm sm:text-base hover:bg-green-800 duration-300 ease-in-out transition-all'
            onClick={()=>{
                if(canvasRef.current) {
                  const Link = document.createElement('a');
                  Link.download = "Edited-Image.png"
                  Link.href = canvasRef.current.toDataURL();
                  Link.click();
                }
            }}
            >Download</button>
        </div>

        <div className='w-[95%] sm:w-[90%] max-w-[1200px] text-white flex flex-col items-center justify-center bg-zinc-900 rounded-xl p-2 flex-1 min-h-[400px] sm:min-h-[500px] lg:min-h-[0] lg:h-[90%]'>
            
            {!ImagesPreview ? (
                <div className='flex flex-col items-center justify-center gap-2 sm:gap-4 text-gray-500'>
                    <i class="ri-image-2-line text-5xl sm:text-7xl py-0 text-white"></i>
                    <h1 className='text-sm sm:text-base -mt-4 sm:-mt-8'>No Image is chosen</h1> 
                </div>

            ) : (
                
                <canvas ref={canvasRef} className='w-full h-full max-h-full max-w-full block'>
                </canvas>
            )} 

        </div>
      
    </div>
  )
}

export default Left
