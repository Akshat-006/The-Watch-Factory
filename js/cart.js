document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".add-to-cart");
  
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = {
          id: btn.dataset.id,
          title: btn.dataset.title,
          price: parseFloat(btn.dataset.price),
          image: btn.dataset.image,
          qty: 1,
        };
  
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push(product);
        }
  
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.href = "cart.html";
      });
    });
  });
  