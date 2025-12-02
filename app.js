// app.js
import { fetchRandomDog } from "./api.js";
import { getFavorites, addFavorite, updateFavorite, deleteFavorite } from "./storage.js";

/* DOM refs */
const newDogBtn = document.getElementById("newDogBtn");
const saveFavBtn = document.getElementById("saveFavBtn");
const dogImage = document.getElementById("dogImage");
const favoritesGrid = document.getElementById("favoritesGrid");

const loadRandomDog = async () => {
  try {
    dogImage.src = ""; 
    dogImage.alt = "Loading...";
    const url = await fetchRandomDog();
    dogImage.src = url;
    dogImage.alt = "Random dog";
  } catch (err) {
    showMsg(err.message);
    dogImage.alt = "Error loading";
  }
};

const handleSaveFavorite = () => {
  if (!dogImage.src) return;
  addFavorite(dogImage.src);
  renderFavorites();
  showMsg("Saved to favorites");
};

const renderFavorites = () => {
  const favorites = getFavorites();
  favoritesGrid.innerHTML = "";
  if (favorites.length === 0) {
    favoritesGrid.innerHTML = `<div style="color:var(--muted)">No favorites yet!!</div>`;
    return;
  }

  favorites.forEach(item => {
    const card = document.createElement("div");
    card.className = "cardFav";

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.nick || "Favorite Image";

    const actions = document.createElement("div");
    actions.className = "fav-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "small-btn delete";
    deleteBtn.textContent = "🗑 Delete";
    deleteBtn.addEventListener("click", () => {
      deleteFavorite(item.id);
      renderFavorites();
      showMsg("Deleted favorite");
    });

    actions.appendChild(deleteBtn);

    card.appendChild(img);
    card.appendChild(actions);

    favoritesGrid.appendChild(card);
  });
};

newDogBtn.addEventListener("click", loadRandomDog);
saveFavBtn.addEventListener("click", handleSaveFavorite);

(async () => {
  await loadRandomDog();
  renderFavorites();
})();