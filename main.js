// main.js
import { getRandomImage } from "./api.js";
import { saveFavorites, loadFavorites } from "./storage.js";
import { renderImage, renderFavorites } from "./ui.js";

// Load favorites
let favorites = loadFavorites();

// Render favorites on page load
renderFavorites(favorites);

// Load random image
document.getElementById("btn-random").addEventListener("click", async () => {
    const imgUrl = await getRandomImage();
    renderImage(imgUrl);

    // Add click event to save to favorites
    document.addEventListener("click", (e) => {
        if (e.target.id === "add-favorite") {
            favorites = [...favorites, imgUrl]; 
            saveFavorites(favorites);
            renderFavorites(favorites);
        }
    });
});

document.getElementById("favorites").addEventListener("click", async (e) => {
    const index = e.target.dataset.index;

    // Update image (replace with a new random one)
    if (e.target.classList.contains("update")) {
        const newImg = await getRandomImage();
        favorites[index] = newImg;
        saveFavorites(favorites);
        renderFavorites(favorites);
    }

    // Remove image
    if (e.target.classList.contains("delete")) {
        favorites.splice(index, 1);
        saveFavorites(favorites);
        renderFavorites(favorites);
    }
});

