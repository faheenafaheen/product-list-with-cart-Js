# Frontend Mentor - Product List with Cart Solution

This is my solution to the **Product List with Cart** challenge on Frontend Mentor.  
This project helped me learn and practice dynamic UI updates, DOM manipulation, lazy loading, and smooth animations using CSS and JavaScript.

---

## 📌 Table of Contents
- [Overview](#overview)
- [The Challenge](#the-challenge)
- [Screenshot](#screenshot)
- [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
- [Author](#author)

---

## 📖 Overview

A responsive dessert product list interface where users can add items to the cart, update quantities, and confirm their order.  
I also implemented **lazy loading with IntersectionObserver** and **smooth translateY animations** when an item is added to the cart.

---

## ✅ The Challenge

Users should be able to:

- Add items to the cart  
- Increase/decrease item quantity  
- Remove items from the cart  
- See the cart update dynamically  
- View an order confirmation modal  
- Reset the order with a single click  
- Experience smooth animations (fade-in, slide-up)  
- See a responsive layout on all devices  
- Enjoy lazy-loaded item cards using IntersectionObserver  

---

## 🖼 Screenshot

### Mobile view
![alt text](image-3.png)
![alt text](image-4.png)

### Desktop View
![alt text](image-7.png)
![alt text](image-5.png)

### Order Confirmation Modal
![alt text](image-6.png)

---

## 🔗 Links

- **Solution URL:** https://github.com/faheenafaheen/product-list-with-cart.git
- **Live Site URL:** (add your deployed site link here)

---

## 🛠 My Process

### 🚀 Built With

- Semantic HTML5  
- CSS (Flexbox & Grid)  
- CSS transitions & animations  
- JavaScript (DOM manipulation)  
- IntersectionObserver API  
- Bootstrap grid system  
- Mobile-first responsive workflow  

---

## 📚 What I Learned

This project helped me learn several new concepts and improve my JavaScript skills significantly.

### ✔ **1. IntersectionObserver API (first time using it!)**

I used it to fade in each product card when it enters the viewport:

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.toggle('show-card', entry.isIntersecting);
  });
}, { threshold: 0.3 });

cards.forEach(card => observer.observe(card));



## I Learned

How to detect when an element enters or leaves the viewport
How to animate elements lazily
Why it's better than scroll events for performance

### ✔ **2. translateY animation when item is added to cart
Whenever a user clicks Add to Cart, the selected card slides up:

css
.card.in-cart {
  transform: translateY(-15px);
  transition: transform 0.3s ease;
}

And in JS:
parentCard.classList.add("in-cart");
When item removed:

parentCard.classList.remove("in-cart");
This animation made the project more lively and interactive.

### ✔ **3. Dynamic Cart Rendering
I learned how to store items in an object, update quantities, and re-render the entire cart UI using JavaScript.

### ✔ **4. Resetting UI When Starting a New Order
Clearing cart + resetting all buttons + removing animations was a fun logic challenge.

### ✔ **5. How to structure a real-world project
Breaking code into functions
Keeping UI in sync with JS state
Using Bootstrap grid effectively


## 🔄 Continued Development

I want to continue improving:
Clean code structure (modules / components)
Accessibility best practices
Animations (spring animations, stagger effects)
Lazy loading images using loading="lazy" + blur effects
Working with React for future challenges


## 📘 Useful Resources

MDN Web Docs – IntersectionObserver
MDN – CSS Transitions & Transforms
Bootstrap Grid Documentation
YouTube tutorials for DOM manipulation
These resources helped me understand lazy loading and animations better.


## 👤 Author

Frontend Mentor – @yourusername
GitHub – [your GitHub link]
LinkedIn (optional) – [your LinkedIn link]


## Acknowledgments

Thanks to the Frontend Mentor community for feedback and inspiration.
This project increased my curiosity to learn even more — especially animations and modern UI interactions!


Your HTML structure looks like this:
<!-- div.card
  div.card-container
    div.img-btn
      div.img-cart
        button ← currentTarget -->


So DOM tree from the button upward:

<!-- <button> ← event.currentTarget
  ↑
<div class="img-cart">
  ↑
<div class="img-btn">
  ↑
<div class="card-container">
  ↑
<div class="card"> ← this matches .card -->


So the .closest('.card') finds this:
<!-- <div class="card"> ... </div> -->

