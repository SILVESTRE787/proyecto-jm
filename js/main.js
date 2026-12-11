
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

// https://github.com/dartaxc-ux/ExamenJsCssHtml1 https://github.com/dartaxc-ux/ExamenJsCssHtml2