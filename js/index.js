const app = document.getElementById("app")

fetch("https://dummyjson.com/carts")

.then(res => res.json())

.then(data => {

    data.carts.forEach(cart => {

        const cartDiv = document.createElement("div")
        cartDiv.className = "cart"

        cartDiv.innerHTML = `
            <h3>Jami mahsulotlar: ${cart.totalProducts}</h3>
            <p>Jami narx: ${cart.total}$</p>
        `

        const productsDiv = document.createElement("div")
        productsDiv.className = "products"

        cart.products.forEach(product => {

            const productDiv = document.createElement("div")
            productDiv.className = "product"

            productDiv.innerHTML = `
                <img src="${product.thumbnail}">
                <h4>${product.title}</h4>
                <p>${product.price}$</p>
            `

            productsDiv.appendChild(productDiv)
        })

        cartDiv.appendChild(productsDiv)

        app.appendChild(cartDiv)
    })
})

.catch(err => console.error("Xatolik:", err))
