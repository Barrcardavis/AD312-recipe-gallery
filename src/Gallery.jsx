import { useState } from "react";

export const images = [
  {
    id: 1,
    url: "https://picsum.photos/id/1080/600/400",
    description: "Strawberries"
  },
  {
    id: 2,
    url: "https://picsum.photos/id/1084/600/400",
    description: "Walrus"
  },
  {
    id: 3,
    url: "https://picsum.photos/id/1067/600/400",
    description: "City Skyline"
  },
  {
    id: 4,
    url: "https://picsum.photos/id/1059/600/400",
    description: "The Wall"
  },
  {
    id: 5,
    url: "https://picsum.photos/id/1025/600/400",
    description: "Dog in a Blanket"
  }
];

export default function Gallery() {
  const [index, setIndex] = useState(0);

  const current = images[index];

  return (
    <div>
      <h2>Recipe Gallery</h2>

      <img
  key={current.id}
  src={current.url}
  alt={current.description}
  className="fade"
  style={{ width: "400px", borderRadius: "8px" }}
/>


      <p>{current.description}</p>

      <button
  onClick={() => setIndex((index + images.length - 1) % images.length)}
>
  Previous
</button>

<button
  onClick={() => setIndex((index + 1) % images.length)}
>
  Next
</button>

    </div>
  );
}
