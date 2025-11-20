let cartButton = document.querySelectorAll('.img-cart button');
let cartBox = document.querySelector('#cart-box');
let yourCart = document.querySelector('h4');
console.log(cartButton);
cart = {};

//For transition and loading of card using IntersectionObserver
const cards = document.querySelectorAll('.card');
const observer1 = new IntersectionObserver((entries) => {
   console.log(entries)
   const entry = entries[0]; //IntersectionObserverEntry{..}
   // console.log(entry.target)// div card[0]
   entries.forEach(entry => {
      entry.target.classList.toggle('show-card', entry.isIntersecting)
   })

}, {
   threshold: 0.3 //to fade
})

//to observe all card
cards.forEach(card => {
   observer1.observe(card);
})

function attachAddToCartEvents() {
   let cartButton = document.querySelectorAll('.img-cart button');
   cartButton.forEach(cartItem => {
      cartItem.addEventListener('click', (event) => {

         //prevent + / - clicks from triggering Add to Cart
         event.stopImmediatePropagation();  //perfect for cases where nested buttons shouldn’t trigger their parent’s event.

         let parentCard = event.currentTarget.closest('.card');
         let breif = parentCard.querySelector('.dessert-breif').innerText;
         const price = parseFloat(parentCard.querySelector('.price').innerText.replace('$', '').trim());
         let image = parentCard.querySelector('.dessert-img').src;
         console.log(image)
         //change desktop image to thumbnail image
         let thumbnail = image.replace('-desktop', '-thumbnail');
         console.log(parentCard)

         cart[breif] ? cart[breif].qty++ : cart[breif] = { price, qty: 1, image: thumbnail };
         // Animation: card moves up when added
         parentCard.classList.add("in-cart");

         //adding increment decrement image in add to cart button
         /*<div class="img-cart">
            <button><img src="assets/images/icon-add-to-cart.svg" alt="cart">Add to Cart</button>
           </div> */
         const quantitySelector = parentCard.querySelector('.img-cart');
         console.log(quantitySelector);
         quantitySelector.innerHTML = `
      <button class='update-cart-btn'>
        <img src="assets/images/icon-decrement-quantity.svg" class='decrement' alt="decrement">
        <span class='quantity-change'>${cart[breif].qty}</span>
        <img src="assets/images/icon-increment-quantity.svg" class='increment' alt="increment">
        </button>`

         //Add EventListener for +/-
         const quantityDisplay = quantitySelector.querySelector('.quantity-change');
         quantitySelector.querySelector('.decrement').addEventListener('click', () => {
            if (cart[breif].qty > 0) cart[breif].qty--;

            //remove item when 0 /Decrement going to 0 but button not resetting
            if (cart[breif].qty === 0) {
               delete cart[breif];

               // remove animation
               parentCard.classList.remove("in-cart");

               resetSingleAddToCart(parentCard);
               renderCart(); //If no items are left → shows the “Your cart is empty” illustration.
               return;   // Because without return, the function continues running and overwrites everything.
            }

            quantityDisplay.textContent = cart[breif].qty;  //(Only runs if qty > 0)
            renderCart()
         })

         quantitySelector.querySelector('.increment').addEventListener('click', () => {
            cart[breif].qty++;
            quantityDisplay.textContent = cart[breif].qty;
            renderCart();
         })
         renderCart();
      });
   });
}

//reset only single button to old btn when it is become 0
function resetSingleAddToCart(card) {
   const button = card.querySelector('.img-cart');
   button.innerHTML = `
        <button>
            <img src="assets/images/icon-add-to-cart.svg" alt="add to cart">
            Add to Cart
        </button>`;
   attachAddToCartEvents(); // reattach listeners only for new button
}

//remove translate after confirming order
function removeTranslateAfterConfirmOrder() {
   const card = document.querySelectorAll('.card');
   card.forEach((card) => {
      card.classList.remove("in-cart");
   })
}


//reset Add to cart button
function resetAllAddToCart() {
   const allCartDiv = document.querySelectorAll('.img-cart');
   allCartDiv.forEach(div => {
      div.innerHTML = `
         <button><img src="assets/images/icon-add-to-cart.svg" alt="cart">Add to Cart</button>
        `
   })
   cartButton = document.querySelectorAll('.img-cart button');  //When resetting, also refresh button selection
   attachAddToCartEvents()
}

//Render the cart
function renderCart() {
   /*append content inside cartbox using for-in */

   cartBox.innerHTML = '';
   cartBox.classList.remove('item-cart')
   let total = 0, count = 0;
   for (let name in cart) {
      let item = cart[name];
      let totalItem = item.price * item.qty;
      total += totalItem;
      count += item.qty;
      cartBox.innerHTML += `
  <div class="cart-box-item">
    <div class="item-left">
      <p class="item-title mb-0 fw-semibold">${name}</p>

      <div class="price-qty">
        <span class="qty">${item.qty}x</span>
        <span class="unit">@$${item.price.toFixed(2)}</span>
        <span class="total">$${totalItem.toFixed(2)}</span>
      </div>
    </div>
   
    <button class="remove-btn" data-name="${name}" aria-label="Remove ${name}">
      <img src="assets/images/icon-remove-item.svg" alt="remove">
    </button>
  </div>`;
   }

   /*adding overall total,Button, and carbon-copy card inside cartBox*/
   if (count > 0) {
      cartBox.innerHTML += `<div class='overall-total'>
    <p>Order Total</p>
    <h2>$${total.toFixed(2)}</h2>
    </div>
    <div class='carbon-card rounded'>
  <img src="assets/images/icon-carbon-neutral.svg" class='carbon-img' alt='carbon-neutral'>
  <p>This is a <span class='carbon-span'>carbon-neutral</span> delivery</p>
  </div>
  <div class='confirm-button text-center pt-3'>
    <button class='rounded-pill w-100 p-2'>Confirm Order</button>
    </div>`;
   }

   //Dynamically adjust height
   const cartContainer = document.querySelector('.cart-container');
   if (count === 0) {
      cartContainer.style.height = "250px"
   }
   else {
      cartContainer.style.height = "auto"
   }

   // Dynamically update yourCart text
   if (count === 0) {
      cartBox.innerHTML = `
              <div class="item-cart">
              <img src="assets/images/illustration-empty-cart.svg" alt="empty">
              <p>Your added items will appear here</p>
            </div>`
      yourCart.textContent = `Your Cart (0)`;
   } else {
      yourCart.textContent = `Your Cart (${count})`;
   }

}


/*adding eventListener for remove button*/
cartBox.addEventListener('click', (e) => {
   const btn = e.target.closest('.remove-btn'); //target=> <img src="assets/images/icon-remove-item.svg" alt="remove">

   //If user clicked anywhere else (like cart background), btn will be null → so stop the function.This prevents errors.
   if (!btn) return;

   /* eg => name = "Vanilla Bean Crème Brûlée"
   Because your cart DATA is stored like this:
   cart = {
   "Vanilla Bean Crème Brûlée": { price: 7, qty: 1 }} */
   const name = btn.dataset.name; // btn.dataset.name => data-name="${name}"

   /*After delete: cart = {} */
   if (!name) return;
   delete cart[name];

   // find matching card
   const card = [...document.querySelectorAll('.card')].find(c =>  //The spread [...] converts the NodeList into a real Array so we can use array methods like .find().
      c.querySelector('.dessert-breif').innerText === name
   );

   // reset only that button
   resetSingleAddToCart(card);

   // remove translate animation
   card.classList.remove("in-cart");
   renderCart();
})
attachAddToCartEvents();


let yourOrderContainer = document.querySelector('#your-order-container');
function showOrder() {
   let orderSummary = document.querySelector('#order-summary');
   console.log(orderSummary)
   total = 0;
   orderSummary.innerHTML = '';
   for (let name in cart) {
      let item = cart[name];
      let totalItem = item.price * item.qty;
      total += totalItem;
      orderSummary.innerHTML += `
      <div class="summary-item">
      <div class='image-name-price'>
       <div class='thumbnail-image'>
       <img src="${item.image}" alt="thumbnail-image">
      </div>
        <div>
          <strong class='order-name'>${name}</strong>
          <div><span class='order-qty'>${item.qty}x</span> <span class='order-price'>@ $${item.price.toFixed(2)}</span></div>
        </div>
        </div>
        <strong class='order-total-item'>$${totalItem.toFixed(2)}</strong>
      </div>`;
   }

   orderSummary.innerHTML += `
    <div class="summary-item" style="font-size: 18px;">
      <strong>Order Total</strong>
      <strong>$${total.toFixed(2)}</strong>
    </div>`;
   yourOrderContainer.classList.remove('hidden')

}//end of render function

//confirm button
document.addEventListener('click', (e) => {
   console.log(e.target)
   const newOrderBtn = document.querySelector('.new-order-btn');
   if (e.target.closest('.confirm-button button')) {
      showOrder();
   }
})


//New order button
document.querySelector('.new-order-btn').addEventListener('click', () => {
   cart = {};       // Clear your cart object
   renderCart();    // Refresh your UI
   yourOrderContainer.classList.add('hidden')
   resetAllAddToCart()
   removeTranslateAfterConfirmOrder()
})
