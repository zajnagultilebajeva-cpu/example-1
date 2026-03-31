
// function ProductDetails(item) {
//     document.getElementById("overlay").style.display = "block"
//     const detailsDiv = document.getElementById("details")
//     detailsDiv.style.display = "block"
//     let image = document.getElementById("image").src = item.image
//     let title = document.querySelector(".title").textContent = item.title
//     let description = document.getElementById("description").textContent = item.description
//     let category = document.getElementById("category").textContent = "Category: " + item.category
//     let rate = document.getElementById("rate").textContent = "Rating: " + item.rating.rate
//     let price = document.querySelector(".price").textContent = "$" + item.price
// }

// axios.get("https://fakestoreapi.com/products")
// .then((products) => {
//     console.log(products)
//     const allProducts = products.data
//     let product = document.getElementById("product")
//     const search = document.getElementById("search")

//     product.innerHTML = products.data
//      .map(item => `
//         <div class="products">
//             <img src="${item.image}">
//             <h1 class="title-card">${item.title}</h1>
//             <p class="price-card">$${item.price}</p>
//             <button class="details-btn">
//                 Подробнее...
//             </button>
//         </div>
//     `).join("")

//     // search.filter(product => product.title.includes(search))
//     // console.log()

//     const cards = document.querySelectorAll(".products")

//     cards.forEach((card, i) => {
//         const item = products.data[i]

//         if (item.price > 50) {
//             let scitka = document.createElement("p")
//             scitka.textContent = "20% скидка"
//             scitka.style.color = "red"

//             card.appendChild(scitka)
//         }
//     })

//     const buttons = document.querySelectorAll(".details-btn");
//     buttons.forEach((button, index) => {
//         button.addEventListener("click", () => ProductDetails(products.data[index]))
//     })

//     const filtered = products.data.filter(item => item.title.toLowerCase().includes(value))
//     console.log(filtered)
// //     search.addEventListener("input", () => {
// //         const value = search.value.toLowerCase()
// //         const filtered = allProducts.filter(item => item.title.toLowerCase().includes(value))
// //         renderItems(filtered)
// //     })

// })
// function details() {
//     document.getElementById("details").style.display = "block"
// }

// function closeDetails() {
//     document.getElementById("details").style.display = "none"
//     document.getElementById("overlay").style.display = "none"
// }



// 2-
function ProductDetails(item) {
    document.getElementById("overlay").style.display = "block"
    const detailsDiv = document.getElementById("details")
    detailsDiv.style.display = "block"

    document.getElementById("image").src = item.image
    document.querySelector(".title").textContent = item.title
    document.getElementById("description").textContent = item.description
    document.getElementById("category").textContent = "Category: " + item.category
    document.getElementById("rate").textContent = "Rating: " + item.rating.rate
    document.querySelector(".price").textContent = "$" + item.price
}

function closeDetails() {
    document.getElementById("details").style.display = "none"
    document.getElementById("overlay").style.display = "none"
}

axios.get("https://fakestoreapi.com/products")
.then((products) => {
    const productContainer = document.getElementById("product")
    const search = document.getElementById("search")
    const allProducts = products.data  

    function renderItems(items) {
        productContainer.innerHTML = items.map(item => `
            <div class="products">
                <img src="${item.image}">
                <h1 class="title-card">${item.title}</h1>
                <p class="price-card">$${item.price}</p>
                ${item.price > 50 ? '<p class="sale-badge">20% скидка</p>' : ''}
                <button class="details-btn">Подробнее...</button>
            </div>
        `).join("")

        const buttons = document.querySelectorAll(".details-btn")
        buttons.forEach((button, index) => {
            button.addEventListener("click", () => ProductDetails(items[index]))
        })
    }

    renderItems(allProducts)
    search.addEventListener("input", () => {
        const value = search.value.toLowerCase()
        const filtered = allProducts.filter(item => item.title.toLowerCase().includes(value))
        renderItems(filtered)
    })
})
.catch(err => console.error(err))