import ImageCard from "./ImageCard";

// Array  of Objects


const images = [
    
  { id: 1, url: "https://picsum.photos/300/200?1", title: "Nature", description: "Beautiful nature view" },
  { id: 2, url: "https://picsum.photos/300/200?2", title: "Mountain", description: "Snow mountain image" },
  { id: 3, url: "https://picsum.photos/300/200?3", title: "Forest", description: "Green forest image" },
  { id: 4, url: "https://picsum.photos/300/200?4", title: "River", description: "River side view" },
  { id: 5, url: "https://picsum.photos/300/200?5", title: "Beach", description: "Peaceful beach image" },
  { id: 6, url: "https://picsum.photos/300/200?6", title: "City", description: "Modern city life" },
  { id: 7, url: "https://picsum.photos/300/200?7", title: "Sunset", description: "Sunset evening view" },
  { id: 8, url: "https://picsum.photos/300/200?8", title: "Road", description: "Long highway road" },
  { id: 9, url: "https://picsum.photos/300/200?9", title: "Flowers", description: "Colorful flowers" },
  { id: 10, url: "https://picsum.photos/300/200?10", title: "Lake", description: "Silent lake view" },
  { id: 11, url: "https://picsum.photos/300/200?11", title: "Desert", description: "Hot desert sand" },
  { id: 12, url: "https://picsum.photos/300/200?12", title: "Bridge", description: "Beautiful bridge view" },
  { id: 13, url: "https://picsum.photos/300/200?13", title: "Sky", description: "Blue open sky" },
  { id: 14, url: "https://picsum.photos/300/200?14", title: "Rain", description: "Rainy day mood" },
  { id: 15, url: "https://picsum.photos/300/200?15", title: "Night City", description: "City at night" },
  { id: 16, url: "https://picsum.photos/300/200?16", title: "Waterfall", description: "Waterfall beauty" },
  { id: 17, url: "https://picsum.photos/300/200?17", title: "Village", description: "Peaceful village" },
  { id: 18, url: "https://picsum.photos/300/200?18", title: "Temple", description: "Spiritual place" },
  { id: 19, url: "https://picsum.photos/300/200?19", title: "Park", description: "Green park area" },
  { id: 20, url: "https://picsum.photos/300/200?20", title: "Clouds", description: "Cloudy sky" }
];


function Gallery() {
  return (
    <>
      <h2>Image Gallery</h2>

      <div className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            image={img}
          />
        ))}
      </div>
    </>
  );
}

export default Gallery;
