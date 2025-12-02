// storage.js
export const saveFavorites = (favorites) => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
};

export const loadFavorites = () => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
};
