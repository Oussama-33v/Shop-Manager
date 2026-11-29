const productsSection = document.querySelector('#products');
const searchBlock = document.getElementById('search-for-product');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('maxPrice');
const cartProducts = document.querySelector('#product-card');





const myCart = [];

functionsManager()

function displayProductes(data) {
    if (data.length === 0) {
        productsSection.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center min-h-[60vh] text-center">
                <p class="text-xl font-semibold text-slate-800">Product not found</p>
                <p class="mt-1 text-sm text-slate-500">Try adjusting your search or category filter.</p>
            </div>        
        `
        return;
    }
    else {
        productsSection.innerHTML = '';
        data.forEach(product => {
            productsSection.innerHTML += `
                <li id="card"
                    class="w-full flex flex-col bg-gradient-to-r from-[#EAE7DF] to-[#C6DCF2 ] gap-4 rounded-xl p-1 outline-none ring-2 ring-blue-300 hover:drop-shadow-xl transition">
                    <img id="product-image" src="http://localhost:3000${product.image}" alt="${product.name}" class="rounded-xl">
                    <hr class="color-[#2475AF]-700">
                    <article style="height: 50%; width: 100%;" class="flex flex-col gap-4 overflow-hidden">
                        <div class="flex justify-between items-center">
                            <div class = "grid">
                                <h2 id="product-name" class="font-bold text-3xl text-[#2475AF] ">${product.name}</h2>
                                <span id="category" class="mt-2 font-bold p-2 bg-white rounded-2xl text-[#2475AF]">${product.categoryName}</span>
                            </div>
                            <span id="price" class="font-bold text-3xl text-[#FED109] ">${product.price}$</span>
                        </div>
                        <div>
                            <p class="p-2 bg-blue-50 rounded-2xl ">${product.description}</p>
                        </div>
                        <div class="flex flex-col gap-3">
                            <span id="stock-Statu" class="flex text-green-400 rounded-2xl font-bold pl-10">${getStockStatus(product.stock)}</span>
                            <button class="add-to-cart-btn w-full flex gap-3 p-3 bg-[#2475AF] hover:bg-cyan-500 rounded-3xl text-[#EAE7DF] items-center"  data-id = "${product.id}"><ion-icon name="card-outline"  style="height: 30px; width: 30px;"></ion-icon> Add to cart</button>
                        </div>
                    </article>
                </li>
            `
        });
    };
}

function getStockStatus(stock) {
    if (stock > 0) {
        return 'Available'
    }
    else {
        return 'Sold out'
    }
}

function getCategreisByName(data) {
    data.forEach(categ => {
        categoryInput.innerHTML += `
            <option value="${categ.id}">${categ.name}</option>
        `
    })
}

function searchForProductsByName() {
    searchBlock.addEventListener('input', async e => {
        let searchedValue = searchBlock.value.trim()
        const searchedProducts = await fetchApi(`${baseUrl}api/products?search=${searchedValue}`);
        console.log(searchedProducts);
        displayProductes(searchedProducts)
    })

}

function filterByCategorye() {
    categoryInput.addEventListener('change', async (event) => {
        let selectedCategory = categoryInput.value
        let products = await fetchApi(`${baseUrl}api/products?categoryId=${selectedCategory}`)
        displayProductes(products)
    })
}

function filterByMaxPrice() {
    priceInput.addEventListener('input', async (e) => {
        let maxPrice = priceInput.value.trim()
        if (maxPrice === "") {
            priceInput.value = '';
            return;
        }
        let products = await fetchApi(`${baseUrl}api/products?maxPrice=${maxPrice}`);
        displayProductes(products)
    })
}





productsSection.addEventListener('click', (e) => {
    if (e.target.classList.contains("add-to-cart-btn")) {
        const productId = e.target.dataset.id;
        seccussfullAddToCart();
        addProductToCart(productId);
        calculatePriceTotal(myCart);
    }
    return;
});

async function addProductToCart(productId) {
    const products = await fetchApi(baseUrl + 'api/products');
    let product = products.find(product => { return product.id == productId });
    let existenProducts = myCart.find(order => order.id == productId)
    if (existenProducts) {
        existenProducts.quantity++;
    }
    else {
        product.quantity = 1;
        myCart.push(product)
    }
    displayMyCart(myCart);

}

function displayMyCart(data) {
    if (data.length == 0) {
        cartProducts.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center min-h-[60vh] text-center">
                <p class="text-xl font-semibold text-slate-800">Empty cart</p>
                <p class="mt-1 text-sm text-slate-500">L'ets make some reservations.</p>
            </div>        
        `
        return;
    }
    cartProducts.innerHTML = ''
    data.forEach(product => {
        cartProducts.innerHTML += `
            <li
                class="flex p-3 h-80 gap-8 text-[#2475AF] bg-gradient-to-r from-[#EAE7DF] to-[#C6DCF2] rounded-2xl" data-id = "${product.id}">
                <img src="http://localhost:3000${product.image}" alt="${product.name}" class="flex rounded-2xl" style="width: 50% ">
                <article style="width: 50%; height: auto" class="flex flex-col justify-between w-full p-5 bg-[#EAE7DF] rounded-2xl">
                    <div class="w-full flex justify-between items-center">
                        <h2 id="product-title" class="text-4xl font-bold">${product.name}</h2>
                        <span class="font-bold text-3xl text-[#FED109]">${product.price}</span>
                    </div>
                    <div>
                        <p>•${product.description}
                        </p>
                    </div>
                    <div class = "flex justify-between items-center">
                        <div class="flex flex-col gap-3">
                            <label for="quantity" class="font-bold ">Quantity</label>
                            <div class="flex items-center gap-4">
                                <button class="p-3 bg-white rounded-full"><ion-icon name="remove-outline"
                                        style="width: 15px; height: 15px"></ion-icon></button>
                                <span class="text-2xl font-bold">${product.quantity}</span>
                                <button class="p-3 bg-white rounded-full"><ion-icon name="add-outline"
                                        style="width: px; height: 15px"></ion-icon></button>
                            </div>
                        </div>
                        <span class = "font-bold text-xl texte text-[#FED109] p-2 bg-[#2475AF] rounded-3xl">Total : ${calculatePriceTotal(product.quantity, product.price)} $</span>
                    </div>
                    
                </article>
            </li>
        `
    })
}

function seccussfullAddToCart() {
    Swal.fire({
        title: "Added",
        text: "Product added to cart succass",
        icon: "success"
    });
}

function calculatePriceTotal(quantity, price) {
    let total = 1;
    if (quantity > 1) {
        total = price * quantity;
    } else {
        total = price
    }
    return total
}

function checkInputsValidaion(input) {
    let validInput = input.value.trim()
    if (validInput == '') {
        input.value = '';
        return;
    }
    return validInput;
}


const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const phoneNumberInput = document.getElementById('phone-number');
const clientLocationInput = document.getElementById('client-location');
const clientCityInput = document.getElementById('client-city');
const codePostalInput = document.getElementById('code-postal');
const formValidationBtn = document.getElementById('reservation-validation-btn');



function makeReservation() {
    let fullName = checkInputsValidaion(fullNameInput);
    let email = checkInputsValidaion(emailInput);
    let phone = checkInputsValidaion(phoneNumberInput);
    let location = checkInputsValidaion(clientLocationInput);
    let city = checkInputsValidaion(clientCityInput);
    let codePost = checkInputsValidaion(codePostalInput);

    


}