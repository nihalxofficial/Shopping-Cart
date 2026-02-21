let wishlist = [];
let cart = [];

const parentContainer = document.querySelector(".cart-items");
const wishParentContainer = document.querySelector(".wishlist-items")

function calculateCount() {
    let wishCount = document.getElementById("wishlist-count");
    let cartCount = document.getElementById("cart-count");    

    wishCount.innerText = wishlist.length;
    cartCount.innerText = cart.length;    

}


const cartBtns = document.getElementsByClassName("cart-btn");
for(const btn of cartBtns){
    btn.addEventListener("click", function(event){
        const parentNode = event.target.parentElement.parentElement.parentElement;
        const productName = parentNode.querySelector(".product-name").innerText;
        const productPrice = parentNode.querySelector(".product-price").innerText;
        let productQuantity = 1;

        const product = {
            productName,
            productPrice,
            productQuantity
        }

        addToCart(product);
        calculateCount();
        
    })
}

function addToCart(product){
    const productExist = cart.find(item => item.productName == product.productName);
        if(productExist){
            productExist.productQuantity++;
        }else{
            cart.push(product)
        }

        updateCart(cart);
    
}

function updateCart(cart){
    parentContainer.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.className = "flex flex-col sm:flex-row sm:items-center justify-between py-2 border-b border-slate-100 gap-2";
        li.innerHTML = `
            <div class="flex items-center gap-2">
                <i class="fa-regular fa-rectangle-list text-sky-400 text-xs"></i>
                <span class="product-name font-medium">${item.productName}</span>
                <span class="text-xs text-slate-400 ml-1">$ ${item.productPrice}</span>
            </div>
            <div class="flex items-center gap-1 self-end sm:self-auto">
                <button class="decrement btn btn-xs btn-square bg-pink-50 hover:bg-pink-100 cursor-pointer border-pink-200 text-pink-600">−</button>
                <span class="count w-6 text-center font-semibold">${item.productQuantity}</span>
                <button class="increment btn btn-xs btn-square bg-sky-50 hover:bg-sky-100 border-sky-200 cursor-pointer text-sky-600">+</button>
                <button class="delete-cart-item btn btn-xs btn-circle bg-sky-50 hover:bg-sky-100 border-sky-200 text-sky-600 ml-1">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
        parentContainer.appendChild(li);
    });
}

parentContainer.addEventListener("click", deleteCartItem)

function deleteCartItem(event){

    let counter = 1;
    let count = event.target.parentElement.querySelector(".count").innerText;
    
    // Check if the clicked element is the delete button OR if it's inside the delete button
    if(event.target.classList.contains("delete-cart-item") || event.target.closest(".delete-cart-item")){
        const cartItem = event.target.closest("li"); 
        
        const productName = cartItem.querySelector(".product-name").innerText;        
        cart = cart.filter(item => item.productName !== productName);
        
        // Fix: Remove the cartItem directly
        cartItem.remove(); // This works because cartItem is the li we want to remove
        calculateCount();
        

    }
}



const wishBtns = document.getElementsByClassName("wishlist-btn");
for(const btn of wishBtns){
    btn.addEventListener("click", function(event){
        const parentNode = event.target.parentElement.parentElement.parentElement;
        const productName = parentNode.querySelector(".product-name").innerText;
        const productPrice = parentNode.querySelector(".product-price").innerText;
        let productQuantity = 1;

        const product = {
            productName,
            productPrice,
            productQuantity
        }

        addToWishList(product);
        calculateCount();
        
    })
}

function addToWishList(product){
    const productExist = wishlist.find(item => item.productName == product.productName);
        if(productExist){
            productExist.productQuantity++;
        }else{
            wishlist.push(product)
        }

        updateWishlist(wishlist);
    
}

function updateWishlist(wishlist){
    wishParentContainer.innerHTML = "";
    wishlist.forEach(item => {
        const li = document.createElement("li");
        li.className = "flex items-center justify-between py-1 border-b border-slate-100";
        li.innerHTML = `
            <span class="product-name flex items-center gap-2">
                <i class="fa-regular fa-heart text-pink-400 text-xs"></i> ${item.productName}
            </span>
            <button class="wish-delete-btn btn btn-xs btn-circle bg-pink-50 hover:bg-pink-100 border-pink-200 text-pink-600 ml-1">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        wishParentContainer.appendChild(li);
    });
}

wishParentContainer.addEventListener("click", function(event){
    // Check if the clicked element is the delete button OR if it's inside the delete button
    if(event.target.classList.contains("wish-delete-btn") || event.target.closest(".wish-delete-btn")){
        const wishItem = event.target.closest("li");
        
        const productName = wishItem.querySelector(".product-name").innerText;
        
        wishlist = wishlist.filter(item => item.productName !== productName);
        
        // Fix: Remove the wishItem directly
        wishItem.remove(); // This works because wishItem is the li we want to remove
        calculateCount();

    }
})