Recipe Gallery — React Interactive Project
This project is an interactive recipe image gallery built with React, created for the AD312 assignment “Building an Interactive Recipe Gallery with React.”  
The gallery allows users to navigate through a set of images using Next and Previous buttons, with smooth fade transitions and looping navigation.

📸 Features
✔ Image Gallery Component
Displays one image at a time

Shows a description for each image

Uses a clean, centered layout with custom CSS

✔ Navigation
Next and Previous buttons

Looping behavior (wraps from last → first and first → last)

Smooth fade‑in animation on every image change

✔ Styling
Custom CSS for layout, buttons, shadows, and animations

Fade transitions using CSS keyframes

Responsive and visually clean

🧩 Components
Gallery.jsx
Holds the image array

Manages the index state with useState

Implements looping navigation using modulo

Applies fade animation using a CSS class and React key

App.jsx
Imports and renders the Gallery component

Imports global CSS

🖼 Image Data Structure
Each image is stored as an object:
{
  id: 1,
  url: "https://picsum.photos/id/1080/600/400",
  description: "Updated description that matches the image"
}
The gallery uses an array of 5 images.

🔄 Navigation Logic (Looping)
The gallery loops infinitely using modulo arithmetic:

js
// Next
setIndex((index + 1) % images.length);

// Previous
setIndex((index + images.length - 1) % images.length);
This ensures:

Clicking Next on the last image → goes to the first

Clicking Previous on the first image → goes to the last

✨ Fade Animation
The fade effect is handled entirely in CSS:
.fade {
  animation: fadeIn 0.9s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
React triggers the animation by giving each image a unique key:
<img key={current.id} className="fade" ... />

🧪 Test Cases
Normal Test Cases
1. Initial Load
Action: Open the app

Expected: First image and description display with fade animation

2. Navigate Forward Once
Action: Click Next

Expected: Second image and description display

3. Navigate Forward Multiple Times
Action: Click Next three times

Expected: Fourth image displays with correct description

Edge Test Cases
1. Wrap From Last to First
Action: On last image, click Next

Expected: Gallery loops to first image

2. Wrap From First to Last
Action: On first image, click Previous

Expected: Gallery loops to last image

3. Rapid Navigation
Action: Click Next 10–15 times quickly

Expected: Smooth cycling, no errors, fade animation continues

▶️ How to Run the Project
npm install
npm run dev

Then open the local server URL shown in the terminal (usually http://localhost:5173).

🎥 Video Demonstration
The video will include:

Overview of the project

Explanation of component structure

Explanation of inline vs. named functions

Demonstration of all 3 normal and 3 edge test cases

Final wrap‑up

📁 Project Structure
recipe-gallery/
  README.md
  index.html
  package.json
  vite.config.js
  src/
    App.jsx
    App.css
    Gallery.jsx
    main.jsx
