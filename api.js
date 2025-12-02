// api.js
export const getRandomImage = async () => {
    try {
        const response = await fetch("https://picsum.photos/400"); 
        return response.url; 
    } catch (err) {
        console.error("Fetch failed:", err);
        return null;
    }
};
