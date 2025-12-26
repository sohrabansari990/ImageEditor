# Image Editor

A modern, responsive web-based image editor with real-time filter adjustments and preset effects.

## Screenshot


<img width="1893" height="933" alt="image" src="https://github.com/user-attachments/assets/1f97e9d8-6779-4d0a-8210-4fd63fdfb1ce" />


## Features

- **Real-time Filters**: Adjust brightness, contrast, saturation, blur, hue rotation, grayscale, sepia, opacity, and invert
- **Filter Presets**: Quick preset options (Normal, Warm, Cool, Vintage, SoftBlur)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Download Edited Images**: Export your edited images as PNG
- **Reset Functionality**: Quickly reset all filters to default values

## Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Canvas API** - Image rendering and filtering
- **Context API** - State management

## Installation

```bash
npm install
npm run dev
```

## Usage

1. Click "Choose Image" to upload an image
2. Use the filter sliders to adjust the image
3. Select a preset for quick effects
4. Click "Download" to save your edited image
5. Click "Delete" to clear the image and reset filters

## Responsive Design

- **Mobile** (< 640px): Vertical stacked layout with optimized touch targets
- **Tablet** (640px - 1024px): Intermediate layout with proper spacing
- **Desktop** (> 1024px): Side-by-side layout with full-height canvas

## Highlights

 Touch-friendly interface
 Mobile-optimized scrollable filter panel
 Live preview of all adjustments
 Fast and smooth performance
