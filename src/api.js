const baseUrl = "http://localhost:3000/api"

async function fetchApi(url, method = 'GET', requestBody = {}) {
  try {
    const respons = await fetch(url);
    console.log(respons.status);
    if (!respons.ok) {
      const problem = await respons.json();
      throw new Error(problem.message)
    }
    const data = await respons.json();
    return data
  } catch (error) {
    Swal.fire({
      title: 'oops',
      text: 'Somthing is wrong',
      icon: 'error',
      confirmButtonText: 'Ok'
    })
  }
}

async function initApp() {
  const products = await fetchApi(baseUrl + '/products');
  displayProductes(products);
  const categories = await fetchApi(baseUrl + '/categories');
  getCategreisByName(categories);
  searchForProductsByName();
  filterByCategorye();
  filterByMaxPrice();
} 