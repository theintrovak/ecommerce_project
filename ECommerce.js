document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: 1, name: "Product 1", price: 10.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 29.99 },
       
    ]
   const cart = JSON.parse(localStorage.getItem("cart")) ||[]
   
    const productsList = document.getElementById("products-list")
    const cartItems = document.getElementById("cart-items")
    const emptyCartmessage = document.getElementById("empty-cart")
    const totalPrice = document.getElementById("total-price")
    const checkout = document.getElementById("checkout")
    const  cartTotalmessage = document.getElementById("Cart-TOtal")
    products.forEach(product => {
        const productdiv = document.createElement("div")
        productdiv.classList.add("product");
        productdiv.innerHTML = `<span>${product.name}-- $${product.price} </span>
        <button data-id ="${product.id}">Add to Cart</button>`
        productsList.appendChild(productdiv)
    });
productsList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        const data =parseInt(e.target.getAttribute("data-id"));
        const product = products.find((ele) => ele.id  ===data);
        addtocart(product)  
        rendercart(); 
    }
})
function addtocart(i) {
    cart.push(i);
    saveCart();
     
}
function rendercart() {
    cartItems.innerHTML = "";
    let totalPrize = 0;
    if (cart.length>0) {
        cartTotalmessage.classList.remove("hidden")
        cartTotalmessage.classList.add("hidden")
        cart.forEach((elem) => {
            totalPrize  +=elem.price;
            const productDiv =document.createElement("div");
            productDiv.innerHTML = `<span>${elem.name} , $${elem.price} </span>
            <button class = "btn" data-id ="${elem.id}"> Remove </button> `
            cartItems.appendChild(productDiv);
           cartTotalmessage.classList.remove("hidden")
            totalPrice.textContent = `Total: $${totalPrize.toFixed(2)}`
            saveCart();

        })
    } else {
        emptyCartmessage.classList.remove("hidden");
        cartTotalmessage.classList.add("hidden");
        
    }  
}
cartItems.addEventListener("click", (e) =>{
    if (e.target.tagName === "BUTTON") {
        const data1 = parseInt(e.target.getAttribute("data-id"));   
       const product = cart.filter((ele) => ele.id  === data1);
       cart.splice(cart.indexOf(product[0]),1);
       rendercart();
       saveCart();
        
         
    }
})
function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart))
}

checkout.addEventListener("click", () => {
    alert("Checkout successful");
    totalPrice.innerText = "$0.00";
    cartItems.innerHTML = "";
    cart.length = 0;
    emptyCartmessage.classList.remove("hidden");
    cartTotalmessage.classList.add("hidden");
    

})
rendercart();
})
