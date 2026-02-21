const characterData = {
    cumotaze: {
        name: "CUMOTAZE",
        title: "QUEEN OF NIGHT",
        img: "./photos/cumotaze.png",
        color: "#ff0055"
    },
    fentazeBeyp: {
        name: "FENTAZEBEYP",
        title: "CYBER ANGEL",
        img: "./photos/fentazebeyp.png",
        color: "#00d4ff"
    },
    cendelove: {
        name: "CENDE LOVE",
        title: "SWEET VENUS",
        img: "./photos/cende_love.png",
        color: "#ff00d4"
    }
};

function showCharacter(key) {
    const displayArea = document.getElementById('display-area');
    const char = characterData[key];

    displayArea.innerHTML = `
        <div class="character-reveal" style="border-color: ${char.color}; box-shadow: 0 0 40px ${char.color}88">
            <img src="${char.img}" class="char-img" alt="${char.name}">
            <div class="info-overlay">
                <h2 style="color: ${char.color}">${char.name}</h2>
                <p>${char.title}</p>
            </div>
        </div>
    `;
}