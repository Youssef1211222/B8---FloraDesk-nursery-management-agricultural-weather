let plants = [];

function deletePlant(id) {
    plants = plants.filter(p => p.id !== id);
    updateDashboard(plants);
    filterPlants();
}

let plantToEdit = null;

getPlants().then(data => {
    plants = data
    console.log(plants)
    displayPlants(plants);
    updateDashboard(plants);
});


const ouvrirModal = document.getElementById("ouvrir-modal")

const plantModal = document.getElementById("plant-modal")

const fermerModal = document.getElementById("fermer-modal")

const annulerModal = document.getElementById("annuler-modal")

const formPlante = document.getElementById("form-plante")

ouvrirModal.addEventListener("click", () => {
    plantModal.showModal()
})

fermerModal.addEventListener("click", () => {
    plantModal.close()
})

annulerModal.addEventListener("click" , () => {
    const confirme = document.createElement("dialog")
    const confirmeDiv = document.createElement("div")
    const annulerConfirme = document.createElement("button")
    const continueConfirme = document.createElement("button")
    const question = document.createElement("p");

    question.textContent = "Voulez-vous annuler la saisie ?";

    confirme.id = "confirme"

    annulerConfirme.textContent = "Oui"

    continueConfirme.textContent = "Non"
    
    confirmeDiv.append(question, annulerConfirme, continueConfirme);
    confirme.appendChild(confirmeDiv)
    document.body.appendChild(confirme)

    confirme.showModal()

    continueConfirme.addEventListener("click", () => {
    confirme.close();
    confirme.remove();
    })

    annulerConfirme.addEventListener("click", () => {
    formPlante.reset();
    confirme.close();
    plantModal.close();
    confirme.remove();
    })

})


formPlante.addEventListener("submit", (event) => {
    event.preventDefault();

    const validName = validateName(nomPlante.value);
    const validPrice = validatePrice(prixPlante.value);
    const validQuantity = validateQuantity(quantitePlante.value);
    const validImage = validateImage(imagePlante.value);

    const validCategory = categoriePlante.value !== "";
    const validExposure = expositionPlante.value !== "";

    if (!validName || !validPrice || !validQuantity ||
        !validImage || !validCategory || !validExposure) {
            erreurNom.textContent = validName ? "" : "Nom invalide";
            erreurPrix.textContent = validPrice ? "" : "Prix invalide";
            erreurQuantite.textContent = validQuantity ? "" : "Quantité invalide";
            erreurImage.textContent = validImage ? "" : "URL invalide";

            erreurCategorie.textContent = validCategory ? "" : "Choisissez une catégorie";
            erreurExposition.textContent = validExposure ? "" : "Choisissez une exposition";
        return;
    }

const newPlant = {
    id: plantToEdit ? plantToEdit.id : crypto.randomUUID(), 
    name: nomPlante.value.trim(),
    scientificName: document.getElementById("nomScientifique").value.trim(),
    category: categoriePlante.value,
    exposition: expositionPlante.value,
    quantity: Number(quantitePlante.value),
    price: Number(prixPlante.value),
    image: imagePlante.value.trim()
};

if (plantToEdit) {
    const index = plants.findIndex(plant => plant.id === plantToEdit.id);
    plants[index] = newPlant;
    plantToEdit = null;
} else {
    plants.unshift(newPlant);
}

updateDashboard(plants);

filterPlants();

formPlante.reset();
plantModal.close();
});

async function searchWeather(city) {
    const coordinates = await getCityCoordinates(city)

    if (!coordinates) {
    return null;
    }

    const coordinatesN = await getWeather(coordinates.latitude , coordinates.longitude)
    return coordinatesN;
}



const formMeteo = document.getElementById("form-meteo");
const ville = document.getElementById("ville");
const chargementMeteo = document.getElementById("chargement-meteo");
const erreurMeteo = document.getElementById("erreur-meteo");
const resultatMeteo = document.getElementById("resultat-meteo");

const nomVille = document.getElementById("nom-ville");
const temperature = document.getElementById("temperature");
const vent = document.getElementById("vent");
const precipitations = document.getElementById("precipitations");
const conseilArrosage = document.getElementById("conseil-arrosage");

formMeteo.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = ville.value.trim();
    chargementMeteo.hidden = false
    erreurMeteo.hidden = true
    resultatMeteo.hidden = true
    let weather = null
    try {
        weather = await searchWeather(city);
    
    if (!weather) {
    erreurMeteo.textContent = "Ville introuvable";
    erreurMeteo.hidden = false;
    resultatMeteo.hidden = true
    return;
    }
    nomVille.textContent = city;
temperature.textContent = weather.current.temperature_2m + " °C";
vent.textContent = weather.current.wind_speed_10m + " km/h";
precipitations.textContent = weather.current.precipitation + " mm";

if (weather.current.precipitation > 0) {
    conseilArrosage.textContent = "Pas besoin d'arroser pour le moment, des précipitations sont prévues.";
} else {
    conseilArrosage.textContent = "Pensez à arroser vos plantes, aucune précipitation actuellement.";
}

resultatMeteo.hidden = false
}catch(error) {
    erreurMeteo.textContent = "Erreur de connexion. Veuillez réessayer."
    erreurMeteo.hidden = false
}finally {
    chargementMeteo.hidden = true
}

});