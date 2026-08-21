document.addEventListener("DOMContentLoaded", function(){

  
    document.querySelectorAll(".title-card, .free-card").forEach(function(card){
        card.addEventListener("click", function(){
            let game = this.getAttribute("data-game");
            window.location.href = "game.html?game=" + game;
        });
    });

   
    function updateCartUI(){
        let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
        let count = cart.length;

        document.querySelectorAll("#cart-count").forEach(el=>{
            el.innerHTML = count;
        });

        sessionStorage.setItem("cartCount", count);
    }

    
    function loadCartItems(){
        let cart = JSON.parse(sessionStorage.getItem("cart")) || [];
        let cartList = document.getElementById("cart-items");

        if(!cartList) return;

        cartList.innerHTML = "";
        let total = 0;

        cart.forEach(function(item, index){

            let price = item.price === "Free" ? 0 : parseFloat(item.price.replace("$",""));
            total += price;

            let li = document.createElement("li");

            li.innerHTML = `
                ${item.title} - ${item.price}
                <button class="remove-item" data-index="${index}">❌</button>
            `;

            cartList.appendChild(li);
        });

        
        let totalBox = document.getElementById("cart-total");
        if(totalBox){
            totalBox.innerHTML = "Total: $" + total.toFixed(2);
        }

        
        document.querySelectorAll(".remove-item").forEach(btn=>{
            btn.addEventListener("click", function(){
                let index = this.getAttribute("data-index");

                cart.splice(index, 1);
                sessionStorage.setItem("cart", JSON.stringify(cart));

                updateCartUI();
                loadCartItems();
            });
        });
    }

    
    updateCartUI();

  
    let cartIcon = document.getElementById("cart-icon");
    let cartModal = document.getElementById("cart-modal");

    if(cartIcon){
        cartIcon.addEventListener("click", function(e){
            e.preventDefault();
            cartModal.style.display = "block";
            loadCartItems();
        });
    }

  
    let closeBtn = document.getElementById("close-cart");
    if(closeBtn){
        closeBtn.addEventListener("click", function(){
            cartModal.style.display = "none";
        });
    }


    window.addEventListener("click", function(e){
        if(e.target === cartModal){
            cartModal.style.display = "none";
        }
    });

    
    let checkoutBtn = document.getElementById("checkout-btn");

    if(checkoutBtn){
        checkoutBtn.addEventListener("click", function(){

            let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

            if(cart.length === 0){
                alert("Cart is empty!");
                return;
            }

            alert("Proceeding to checkout 🛒");

            
            sessionStorage.removeItem("cart");
            sessionStorage.setItem("cartCount", 0);

            updateCartUI();
            loadCartItems();
        });
    }

});