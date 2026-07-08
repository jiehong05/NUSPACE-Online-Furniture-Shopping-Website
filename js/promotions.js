const promos = [
    { "id": 1, "name": "Discount Sofa", "price": 1599, "oldPrice": 1899, "img": "images/promotions/discount1.jpg" },
    { "id": 2, "name": "Dining Set", "price": 1699, "oldPrice": 1999, "img": "images/promotions/discount2.webp" },
    { "id": 3, "name": "Storage Cabinet", "price": 2599, "oldPrice": 2999, "img": "images/promotions/discount3.avif" },
    { "id": 4, "name": "Bed Room Set", "price": 6199, "oldPrice": 6999, "img": "images/promotions/discount4.webp" },
    { "id": 5, "name": "Kitchen Set", "price": 7299, "oldPrice": 7999, "img": "images/promotions/discount5.webp" },
    { "id": 6, "name": "Sofa Set", "price": 5199, "oldPrice": 5599, "img": "images/promotions/discount6.jpg" }
];

function productCard(p) {
    return `<div class="col-md-4">
                <div class="card h-100 product-card">
                    <img src="${p.img}" class="card-img-top">
                    <div class="card-body d-flex flex-column">
                        <h5>${p.name}</h5>
                        <p>
                            <span class="text-danger fw-bold">RM${p.price}</span> 
                            <del>RM${p.oldPrice}</del>
                        </p>
                        <div class="mt-auto d-flex justify-content-end">
                            <button class="btn btn-sm btn-outline-dark add-cart" data-id="${p.id}">
                                <i class="bi bi-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
}

function showPromos() {
    $("#promo-list").html(promos.map(productCard).join(''));
}

// Updates Cart Quantity (Count Type of Products)
function updateCartCount() {
    const cart = getCart();
    $("#cart-count").text(cart.length);
}

$(function () {
    showPromos();
    updateCartCount();
});

// Add to Cart (Avoid Duplication)
$(document).on("click", ".add-cart", function () {
    const id = +$(this).data("id");
    let cart = getCart();
    const p = promos.find(x => x.id === id);
    if (p) {
        const exists = cart.find(item => item.id === "promo-" + p.id);
        if (!exists) {
            cart.push({
                id: "promo-" + p.id,
                title: p.name,
                price: p.price,
                qty: 1,
                image: p.img,
                category: "Promotion"
            });
        }
    }
    setCart(cart);
    updateCartCount();
});

