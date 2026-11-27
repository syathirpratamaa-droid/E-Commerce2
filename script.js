
let menus = document.getElementById('menus');
let responseStatus = document.getElementById('responseStatus');
let searchInput = document.getElementById('searchInput');

let cart = [];
let products = [];


async function fetchData() {
    try {

        responseStatus.innerHTML = 'Loading...';

        let result = await fetch('https://dummyjson.com/products');

        if (!result.ok) {
            throw new Error('Gagal mengambil data');
        }

        let data = await result.json();

        products = data.products;

        displayProducts(products);

        responseStatus.innerHTML = 'Data berhasil diambil!';

    } catch (error) {

        console.error(error);

        responseStatus.innerHTML = 'Data gagal dimuat!';

    }
}


function displayProducts(data) {

    menus.innerHTML = '';

    if (data.length === 0) {
        menus.innerHTML = '<p>Product not found!</p>';
        return;
    }

    data.forEach((item) => {

        menus.innerHTML += `
            <div class="product-card">

                <img src="${item.thumbnail}" alt="${item.title}">

                <h3>${item.title}</h3>

                <p class="description">
                    ${item.description}
                </p>

                <p class="price">$${item.price}</p>

                <button onclick="addToCart(${item.id})">
                    Masukkan Keranjang
                </button>

                <button class="order-btn"
                    onclick="orderNow(${item.id})">
                    Pesan Sekarang
                </button>

            </div>
        `;

    });

}


searchInput.addEventListener('input', function() {

    let keyword = searchInput.value.toLowerCase();

    let filteredProducts = products.filter((item) => {

        return item.title.toLowerCase().includes(keyword) ||
               item.description.toLowerCase().includes(keyword) ||
               item.category.toLowerCase().includes(keyword);

    });

    displayProducts(filteredProducts);

});


fetchData();
