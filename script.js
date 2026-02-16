const images = [
    // Nature (3)
    { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", category: "Nature", name: "Forest Nature" },
    { url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", category: "Nature", name: "Green Landscape" },
    { url: "https://images.unsplash.com/photo-1493244040629-496f6d136cc3", category: "Nature", name: "Nature Sunset" },

    // City (3)
    { url: "https://images.unsplash.com/photo-1494526585095-c41746248156", category: "City", name: "City Skyline" },
    { url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df", category: "City", name: "City Night Lights" },
    { url: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b", category: "City", name: "Urban Buildings" },

    // Waterfall (2)
    { url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9", category: "Waterfall", name: "Waterfall River" },
    { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", category: "Waterfall", name: "Big Waterfall" },

    // Mountains (3)
    { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", category: "Mountains", name: "Mountain View" },
    { url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429", category: "Mountains", name: "Snow Mountains" },
    { url: "https://images.unsplash.com/photo-1443890923422-7819ed4101c0", category: "Mountains", name: "Mountain Lake" },

    // Flowers (2)
    { url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946", category: "Flowers", name: "Pink Flowers" },
    { url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", category: "Flowers", name: "Yellow Flowers" }
];

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

let currentCategory = "All";

function displayImages() {
    gallery.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filtered = images.filter(img => {
        const matchesCategory = currentCategory === "All" || img.category === currentCategory;
        const matchesSearch = img.name.toLowerCase().includes(searchText);
        return matchesCategory && matchesSearch;
    });

    filtered.forEach(img => {
        const imageElement = document.createElement("img");
        imageElement.src = img.url + "?w=600&h=400&fit=crop";
        imageElement.alt = img.name;

        imageElement.addEventListener("click", () => {
            modal.style.display = "flex";
            modalImg.src = img.url;
        });

        gallery.appendChild(imageElement);
    });
}

function filterImages(category) {
    currentCategory = category;
    displayImages();
}

searchInput.addEventListener("input", displayImages);

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

displayImages();
