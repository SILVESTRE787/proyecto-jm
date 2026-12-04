
// ===== Constants =====
const STORAGE_KEY = "jm-products";

const DEFAULT_PRODUCTS = [
    {
        id: 1,
        name: "Clásica",
        ingredients: "Carne, queso, tomate y lechuga",
        price: 6.50
    },
    {
        id: 2,
        name: "Doble queso",
        ingredients: "Doble carne y doble queso",
        price: 8.90
    },
    {
        id: 3,
        name: "Bacon barbacoa",
        ingredients: "Carne, bacon, cebolla y salsa barbacoa",
        price: 8.50
    },
    {
        id: 4,
        name: "Pollo crujiente",
        ingredients: "Pollo empanado, queso y lechuga",
        price: 7.50
    },
    {
        id: 5,
        name: "Vegetariana",
        ingredients: "Burger vegetal, tomate y cebolla",
        price: 7.90
    }
];

// ===== Variables =====
let products = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_PRODUCTS;
let editingId = null;

const app = document.getElementById("product-app");

// ===== Save products =====
function saveProducts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// ===== Create interface =====
app.innerHTML = `
    <h2 class="section-title">Gestionar <span class="highlight">carta</span></h2>

    <p class="section-subtitle">
        Añade, modifica o elimina productos de nuestra carta.
    </p>

    <form id="product-form">
        <label for="product-name">Nombre del producto</label>
        <input
            type="text"
            id="product-name"
            required
            maxlength="50"
            placeholder="Ej. Hamburguesa especial"
        >

        <label for="product-ingredients">Ingredientes</label>
        <input
            type="text"
            id="product-ingredients"
            required
            maxlength="150"
            placeholder="Ej. Carne, queso y bacon"
        >

        <label for="product-price">Precio (€)</label>
        <input
            type="number"
            id="product-price"
            required
            min="0.01"
            max="9999"
            step="0.01"
            placeholder="Ej. 8.50"
        >

        <button type="submit" class="button" id="submit-button">
            Añadir producto
        </button>

        <button type="button" class="button button-outline" id="cancel-button" hidden>
            Cancelar edición
        </button>
    </form>

    <div class="table-wrapper">
        <table class="menu-table">
            <thead>
                <tr>
                    <th>Producto</th>
                    <th>Ingredientes</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="product-list"></tbody>
        </table>
    </div>
`;

// ===== Get elements =====
const form = document.getElementById("product-form");
const productName = document.getElementById("product-name");
const productIngredients = document.getElementById("product-ingredients");
const productPrice = document.getElementById("product-price");
const productList = document.getElementById("product-list");
const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-button");

// ===== Read products =====
function renderProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = product.name;

        const ingredientsCell = document.createElement("td");
        ingredientsCell.textContent = product.ingredients;

        const priceCell = document.createElement("td");
        priceCell.textContent = product.price.toFixed(2) + " €";

        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Editar";
        editButton.className = "button";
        editButton.addEventListener("click", () => editProduct(product.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Eliminar";
        deleteButton.className = "button button-outline";
        deleteButton.addEventListener("click", () => deleteProduct(product.id));

        actionsCell.append(editButton, deleteButton);
        row.append(nameCell, ingredientsCell, priceCell, actionsCell);

        productList.appendChild(row);
    });
}

// ===== Create and Update products =====
form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = productName.value.trim();
    const ingredients = productIngredients.value.trim();
    const price = Number(productPrice.value);

    if (!name || !ingredients || !Number.isFinite(price) || price <= 0) {
        alert("Introduce datos válidos en todos los campos.");
        return;
    }

    if (editingId !== null) {
        const product = products.find(item => item.id === editingId);

        product.name = name;
        product.ingredients = ingredients;
        product.price = price;
    } else {
        const newProduct = {
            id: Date.now(),
            name,
            ingredients,
            price
        };

        products.push(newProduct);
    }

    saveProducts();
    renderProducts();
    resetForm();
});

// ===== Edit product =====
function editProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    editingId = id;

    productName.value = product.name;
    productIngredients.value = product.ingredients;
    productPrice.value = product.price;

    submitButton.textContent = "Guardar cambios";
    cancelButton.hidden = false;

    form.scrollIntoView({ behavior: "smooth" });
}

// ===== Delete product =====
function deleteProduct(id) {
    const confirmed = confirm("¿Seguro que quieres eliminar este producto?");

    if (!confirmed) return;

    products = products.filter(product => product.id !== id);

    saveProducts();

    if (editingId === id) {
        resetForm();
    }

    renderProducts();
}

// ===== Reset form =====
function resetForm() {
    form.reset();

    editingId = null;

    submitButton.textContent = "Añadir producto";
    cancelButton.hidden = true;
}

// ===== Cancel editing =====
cancelButton.addEventListener("click", resetForm);

// ===== Initialize =====
saveProducts();
renderProducts();

/* function listenOnGreenButton(){
    const greenButton = document.getElementById("green-button");
    greenButton.addEventListener("click", changeColorToGreen);
}

function changeColorToGreen(){
    console.log("Se pulsó el botón Verde");
    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "green";
}

function listenOnBlueButton(){
    const blueButton = document.getElementById("blue-button");
    blueButton.addEventListener("click", changeColorToBlue);
}

function changeColorToBlue(){
    console.log("Se pulsó el botón Azul");
    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "blue";
}

function listenOnRedButton(){
    const redButton = document.getElementById("red-button");
    redButton.addEventListener("click", changeColorToRed);
}

function changeColorToRed(){
    console.log("Se pulsó el botón Rojo");
    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "red";
}

listenOnGreenButton();
listenOnBlueButton();
listenOnRedButton(); */












// Array inicial de objetos bicicleta 
/* let phrases = [
    { phrase: "Más vale pájaro en mano que ciento volando", likes: 1 },
    { phrase: "Más vale prevenir que curar", likes: 2 },
    { phrase: "Es más sabio el diablo por viejo que por sabio", likes: 3 },
];

function showPhrases() {
    const phraseListContainer = document.getElementById("phrase-list-container");

    let allPhrases = "";

    for (let i = 0; i < phrases.length; i++) {
        allPhrases += `
            <div class="phrase-list-card">
                <p>${phrases[i].phrase}</p>
                <p>(${phrases[i].likes} likes)</p>
                <button onclick="addLikeToPhrase(${i})">+</button>
                <button onclick="removeLikeFromPhrase(${i})">-</button>
            </div>
        `;
    }

    phraseListContainer.innerHTML = allPhrases;
}

function removeLikeFromPhrase(id) {
    console.log(`Se pulsó el botón - de la frase ${id}`);

    if(phrases[id].likes == 0) return;

    phrases[id].likes--;

    showPhrases();
}

function addLikeToPhrase(id) {
    console.log(`Se pulsó el botón + de la frase ${id}`);

    phrases[id].likes++;

    showPhrases();
}

showPhrases(); */



















/* // Array inicial de objetos bicicleta 
let teams = [
    { team: "UD Las Palmas", points: 30 },
    { team: "Real Madrid", points: 25 },
    { team: "Barcelona", points: 20 },
];

function listenOnTeamFormSubmit() {
    const teamForm = document.getElementById("team-form");
    teamForm.addEventListener("submit", addTeam);
}

function addTeam(event) {
    event.preventDefault();
    const team = event.target.team.value;
    const points = event.target.points.value;

    if(!team || !points){
        console.log("Faltan datos.");
        return;
    }

    const newTeam = {
        team: team, points: points
    };

    teams.push(newTeam);

    console.log(`Se ha añadido el equipo ${team}`);

    showTeams();
}

function showTeams() {
    const teamListContainer = document.getElementById("team-list-container");

    let allTeams = "";

    for (let i = 0; i < teams.length; i++) {
        allTeams += `
            <div class="team-list-card">
                <p>${teams[i].team}</p>
                <p>(${teams[i].points} puntos)</p>
            </div>
        `;
    }

    teamListContainer.innerHTML = allTeams;
}



showTeams();
listenOnTeamFormSubmit(); */

/* let boxColor = "green";

function listenOnChangeButton() {
    const changeButton = document.getElementById("change-button");
    changeButton.addEventListener("click", changeColors);
}

function changeColors() {
    console.log(`Se pulsó el botón para cambiar el color del fondo a ${boxColor}`);
    const colorBox = document.getElementById("color-box");
    const colorBoxes = document.getElementById("color-boxes");

    if (boxColor == "green") {
        boxColor = "white";
        colorBox.style.backgroundColor = "green";
        colorBoxes.style.backgroundColor = "white";
        return;
    }

    boxColor = "green";
    colorBox.style.backgroundColor = "white";
    colorBoxes.style.backgroundColor = "green";
}

listenOnChangeButton();*/