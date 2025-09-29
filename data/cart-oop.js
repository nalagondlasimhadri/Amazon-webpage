function Cart (localStorageKey) {
 const cart = {
     cartItems : undefined,


       loadFromStorage() {
   this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));

if(!this.cartItems) {
   this.cartItems =  [{
   productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
   quantity:2,
   deliveryOptionId:'1'
},
{
   productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
   quantity:1,
   deliveryOptionId:'2'
}];

    }
   },
   saveTostorage() {
   localStorage.setItem(localStorageKey, JSON.stringify(this.cart.cartItems))
  },

    addToCart(productId) {
    let matchingItem;

      this.cartItems.forEach((cartItem) => {
      if(productId === cartItem.productId) {
      matchingItem = cartItem;
      }
     });
     
        const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
        const quantity = Number(quantitySelector.value);


     if (matchingItem) {
      matchingItem.quantity += quantity;
     }else {
         this.cartItems.push ({
         productId,
          quantity,
          deliveryoptionId:'1'
     });
     }

   this.saveTostorage(); 
},

   removeFromCart(productId) {
   const newCart = [];

   this.cartItems.forEach((cartItem)=> {
      if(cartItem.productId !== productId) {
         newCart.push(cartItem);
      }
   });

   this.cartItems = newCart;

   this.saveTostorage();
},

  calculateCartQuantity() {
   let cartQuantity = 0;

   this.cartItems.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
   });
   return cartQuantity;
},

  updateQuantity(productId, newQuantity) {
   let matchingItem;

   this.cartItems.forEach((cartItem) => {
      if(productId === cartItem.productId) {
         matchingItem = cartItem;
      }
   });
   if (matchingItem) {
      matchingItem.quantity = newQuantity;
      this.saveTostorage();
   }
},

  updateDeliveryOption(productId, deliveryOptionId) {
let matchingItem;

      this.cartItems.forEach((cartItem) => {
      if(productId === cartItem.productId) {
      matchingItem = cartItem;
      }
     });

     matchingItem.deliveryOptionId = deliveryOptionId;

     this.saveTostorage();
},

};

return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');


 

 cart.loadFromStorage(); 
 

 

 businessCart.loadFromStorage();
 
 console.log(cart);
 console.log(businessCart);
  

  