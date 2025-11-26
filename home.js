// Product list
const products = [
 { id: 1, name: "BM Album", price: 45 },
 { id: 2, name: "Laufey Album A matter of Time", price: 45 },
 { id: 3, name: "Maroon 5 Album", price: 45},
 { id: 4, name: "Rose Album Rosie", price: 45 },
 { id: 5, name: "Yung Kai Album Blue" , price: 45},
 { id: 6, name: "TS Album Taylor's Version" , price: 45},

 { id: 7, name: "Jennie Album JENNIE" , price: 45},
                    
 { id: 8, name: "Jisoo album" , price: 45},

];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}    
