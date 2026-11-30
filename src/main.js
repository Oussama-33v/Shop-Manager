const productsSection = document.querySelector('#products');
const searchBlock = document.getElementById('search-for-product');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('maxPrice');
const cartProducts = document.querySelector('#product-card');






initApp()

function getStockStatus(stock) {
    if (stock > 0) {
        return 'Available'
    }
    else {
        return 'Sold out'
    }
}

function searchForProductsByName() {
    searchBlock.addEventListener('input', async e => {
        let searchedValue = searchBlock.value.trim()
        const searchedProducts = await fetchApi(`${baseUrl}/products?search=${searchedValue}`);
        console.log(searchedProducts);
        displayProductes(searchedProducts)
    })

}

function filterByCategorye() {
    categoryInput.addEventListener('change', async () => {
        let selectedCategory = categoryInput.value
        let products = await fetchApi(`${baseUrl}/products?categoryId=${selectedCategory}`)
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
        let products = await fetchApi(`${baseUrl}/products?maxPrice=${maxPrice}`);
        displayProductes(products)
    })
}





productsSection.addEventListener('click', (e) => {
    if (e.target.classList.contains("add-to-cart-btn")) {
        const productId = e.target.dataset.id;
        seccussfullAddToCart();
        addProductToCart(productId);
        let cartItems = readCartFromLS()
        calculatePriceTotal(cartItems);
    }
    return;
});

async function addProductToCart(productId) {
    const products = await fetchApi(baseUrl + '/products');
    let product = products.find(product => { return product.id == productId });
    let cartItems = readCartFromLS();
    let existenProducts = cartItems.find(order => order.id == productId)
    if (existenProducts) {
        existenProducts.quantity++;
    }
    else {
        product.quantity = 1;
        cartItems.push(product)
        saveCartToLS(cartItems);
    }
}


function seccussfullAddToCart() {
    Swal.fire({
        title: "Added",
        text: "Product added to cart with succass",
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