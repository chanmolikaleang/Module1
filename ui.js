// Render the main random image
export const renderImage = (url) => {
    document.getElementById("image-container").innerHTML = `
        <div class="image-card">
            <img src="${url}" width="400"/>
            <button id="add-favorite" class="fav-btn">Add to Favorites</button>
        </div>
    `;
};

// Render all favorite images
export const renderFavorites = (favorites) => {
    const container = document.getElementById("favorites");

    container.innerHTML = favorites
        .map((url, index) => `
            <div class="fav-item">
                <img src="${url}" width="120">
                <div class="fav-buttons">
                    <button class="update" data-index="${index}">Update</button>
                    <button class="delete" data-index="${index}">Remove</button>
                </div>
            </div>
        `)
        .join("");
};

// Simple function using Arrow Function Syntax
export const showMessage = msg => alert(msg);
