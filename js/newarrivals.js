const data = {
    "products": [
        { "id": 1, "name": "Cloud Sofa", "category": "Sofa", "price": 3999, "img": "images/newarrivals/sofa1.webp", "isNew": true },
        { "id": 2, "name": "Modern Sofa", "category": "Sofa", "price": 1800, "img": "images/newarrivals/sofa2.jpg", "isNew": true },
        { "id": 3, "name": "Palo Modular Sofa", "category": "Sofa", "price": 2999, "img": "images/newarrivals/sofa3.webp", "isNew": true },
        { "id": 4, "name": "Oak Desk", "category": "Table", "price": 749, "img": "images/newarrivals/table1.jpg", "isNew": true },
        { "id": 5, "name": "Glass Coffee Table", "category": "Table", "price": 590, "img": "images/newarrivals/table2.jpg", "isNew": true },
        { "id": 6, "name": "Luna Chair", "category": "Chair", "price": 359, "img": "images/newarrivals/chair1.jpg", "isNew": true },
        { "id": 7, "name": "Comfort Chair", "category": "Chair", "price": 499, "img": "images/newarrivals/chair2.avif", "isNew": true },
        { "id": 8, "name": "Wooden Cabinet", "category": "Storage", "price": 699, "img": "images/newarrivals/storage1.avif", "isNew": true },
        { "id": 9, "name": "Bookshelf", "category": "Storage", "price": 899, "img": "images/newarrivals/storage2.webp", "isNew": true },
        { "id": 10, "name": "Fabric Sofa", "category": "Sofa", "price": 1699, "img": "images/newarrivals/sofa4.jpg", "isNew": true },
        { "id": 11, "name": "Study Table", "category": "Table", "price": 799, "img": "images/newarrivals/table3.webp", "isNew": true },
        { "id": 12, "name": "Office Table", "category": "Table", "price": 999, "img": "images/newarrivals/table4.webp", "isNew": true },
        { "id": 13, "name": "Gaming Chair", "category": "Chair", "price": 999, "img": "images/newarrivals/chair3.avif", "isNew": true },
        { "id": 14, "name": "Rocking Chair", "category": "Chair", "price": 1199, "img": "images/newarrivals/chair4.avif", "isNew": true },
        { "id": 15, "name": "Kids Storage Cabinet", "category": "Storage", "price": 699, "img": "images/newarrivals/storage3.jpg", "isNew": true },
        { "id": 16, "name": "Office Storage Cabinet", "category": "Storage", "price": 1699, "img": "images/newarrivals/storage4.webp", "isNew": true }
    ]
};

function productCard(p) {
    return `<div class="col-sm-6 col-lg-4"><div class="card h-100 product-card">
                <img src="${p.img}" class="card-img-top">
                <div class="card-body d-flex flex-column">
                    <h6>${p.name} ${p.isNew ? '<span class="badge bg-primary ms-2">New</span>' : ''}</h6>
                    <p class="small text-secondary">${p.category}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <div class="price">RM${p.price}</div>
                        <button class="btn btn-sm btn-outline-dark add-cart" data-id="${p.id}">
                            <i class="bi bi-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div></div>`;
}

function renderArrivals(list) {
    $("#arrivals-grid").html(list.map(productCard).join(''));
}

// Update Cart Quantity (Counts Only Items)
function updateCartCount() {
    const cart = getCart();
    $("#cart-count").text(cart.length);
}

$(function () {
    renderArrivals(data.products);
    updateCartCount();

    $(".filter-pill").on("click", function () {
        $(".filter-pill").removeClass("active");
        $(this).addClass("active");

        const category = $(this).data("filter");
        if (category === "All") {
            renderArrivals(data.products);
        } else {
            const filtered = data.products.filter(p => p.category === category);
            renderArrivals(filtered);
        }
    });
});

// Add to Cart (Avoids duplicates; counts only by type)
$(document).on("click", ".add-cart", function () {
    const id = +$(this).data("id");
    let cart = getCart();
    const p = data.products.find(x => x.id === id);
    if (p) {
        // Check if it already exists
        const exists = cart.find(item => item.id === "prod-" + p.id);
        if (!exists) {
            cart.push({
                id: "prod-" + p.id,
                title: p.name,
                price: p.price,
                qty: 1,
                image: p.img,
                category: p.category
            });
        }
    }
    setCart(cart);
    updateCartCount();
});

