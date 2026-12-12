
       
const pets = [
    {
        name: "EARL",
        title: "The Hungry One",
        emoji: "🐈‍⬛",
        treats: 0
    },
    {
        name: "CARL",
        title: "Destroyer of Snacks",
        emoji: "🐕",
        treats: 0
    },
    {
        name: "ICHIGO",
        title: "The Treat Overlord",
        emoji: "🐈",
        treats: 0
    }
];

let total = 0;

const messages = [
    "EARL DEMANDS MORE SACRIFICES!",
    "CARL IS NOT SATISFIED.",
    "ICHIGO HAS ACCEPTED YOUR OFFERING.",
    "EARL IS JUDGING YOU.",
    "CARL DEMANDS TREATS IMMEDIATELY!",
    "ICHIGO GROWS STRONGER.",
    "THE THREE HAVE BEEN PLEASED.",
    "YOUR OFFERING WAS ACCEPTABLE, MORTAL.",
    "EARL WANTS ANOTHER ONE.",
    "CARL AND ICHIGO ARE WATCHING YOU."
];

// ==========================================
// GENERATE PETS
// ==========================================

function generatePets() {
    const container = document.getElementById("pets");

    if (!container) {
        console.error("Missing HTML element with id='pets'.");
        return;
    }

    container.innerHTML = "";

    pets.forEach((pet, index) => {
        const petCard = document.createElement("div");

        petCard.className = "pet-card";

        petCard.innerHTML = `
            <h2>${pet.emoji} ${pet.name}</h2>
            <p>${pet.title}</p>
            <p id="count${index}">
                Offerings: ${pet.treats}
            </p>
        `;

        container.appendChild(petCard);
    });
}

// ==========================================
// SACRIFICE FUNCTION
// ==========================================

function sacrifice() {
    const chosen = Math.floor(Math.random() * pets.length);

    pets[chosen].treats++;

    total++;

    const totalDisplay = document.getElementById("total");
    const messageDisplay = document.getElementById("message");
    const petCount = document.getElementById("count" + chosen);

    if (totalDisplay) {
        totalDisplay.innerText = total;
    }

    if (petCount) {
        petCount.innerText = "Offerings: " + pets[chosen].treats;
    }

    if (messageDisplay) {
        messageDisplay.innerText =
            messages[Math.floor(Math.random() * messages.length)];
    }

    createTreat();

    if (total === 10) {
        alert("THE GODS HAVE RECEIVED 10 OFFERINGS!");
    }

    if (total === 50) {
        alert("YOU ARE NOW THE OFFICIAL TREAT SERVANT.");
    }

    if (total === 100) {
        alert("THE THREE GODS HAVE ASCENDED.");
    }
}

// ==========================================
// TREAT ANIMATION
// ==========================================

function createTreat() {
    const treat = document.createElement("div");

    treat.className = "floating";
    treat.innerText = "🍖";

    treat.style.left = Math.random() * 80 + 10 + "vw";
    treat.style.top = "65vh";

    document.body.appendChild(treat);

    setTimeout(() => {
        treat.remove();
    }, 1500);
}

// ==========================================
// PROPHECY
// ==========================================

function prophecy() {
    const note = document.getElementById("note");

    if (!note) {
        console.error("Missing HTML element with id='note'.");
        return;
    }

    note.style.display =
        note.style.display === "block" ? "none" : "block";
}

// ==========================================
// START
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    generatePets();

    console.log("THE THREE GODS HAVE AWAKENED.");

    const totalDisplay = document.getElementById("total");

    if (totalDisplay) {
        totalDisplay.innerText = total;
    }
});