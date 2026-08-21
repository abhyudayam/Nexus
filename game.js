let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

let params = new URLSearchParams(window.location.search);
let game = params.get("game");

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


let games = {

    // TOP NEW RELEASES
    rer: {
        title: "Resident Evil Requiem",
        image: "images/rer.jpg",
        
        video: "https://www.youtube.com/embed/POz1-EmLsTY",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/sc10tnv.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc10tnz.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc10to2.webp"
        ],
        desc: "A survival horror experience filled with intense atmosphere and psychological tension. Explore dark environments, solve puzzles, and face terrifying enemies. Every moment is designed to keep you on edge.",
        price: "$59.99",
        rating: "4.5",
        specs: `
        <b>Minimum:</b><br>
        OS: Windows 10 (64-bit)<br>
        CPU: i5-8500 / Ryzen 5 3500<br>
        RAM: 16 GB<br>
        GPU: GTX 1660 / RX 5500 XT<br>
        Storage: 70 GB SSD<br><br>

        <b>Recommended:</b><br>
        OS: Windows 11 (64-bit)<br>
        CPU: i7-8700 / Ryzen 5 5500<br>
        RAM: 16 GB<br>
        GPU: RTX 2060 / RX 6600<br>
        Storage: SSD Required
        `
    },

    ar: {
        title: "ARC Raiders",
        image: "images/ar.jpg",
        video: "https://www.youtube.com/embed/U0jK145mxec",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/sc11kkc.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc11kka.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc11kki.webp"
        ],
        desc: "A cooperative sci-fi shooter set in a futuristic world under constant alien threat. Team up with players, scavenge resources, and fight massive mechanical enemies. Strategy and teamwork are key to survival.",
        price: "$49.99",
        rating: "4.0",
        specs: `
        <b>Minimum:</b><br>
        OS: Windows 10<br>
        CPU: i5-9600K<br>
        RAM: 16 GB<br>
        GPU: GTX 1660 Super<br>
        Storage: 60 GB SSD<br><br>

        <b>Recommended:</b><br>
        CPU: i7-10700<br>
        GPU: RTX 3060
        `
    },

    jctc: {
        title: "Toxic Commando",
        image: "images/jctc.jpeg",
        video: "https://www.youtube.com/embed/eknbu0SKGzI",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/scmvmr.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scmvmp.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scmvmo.webp"
        ],
        desc: "Dive into chaotic zombie-filled missions packed with explosive action and over-the-top gameplay. Use powerful weapons and vehicles to survive hordes of enemies. Pure adrenaline from start to finish.",
        price: "$44.99",
        rating: "3.5",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-8400<br>
        RAM: 12 GB<br>
        GPU: GTX 1660<br>
        Storage: 50 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-9700<br>
        GPU: RTX 2060
        `
    },

    fc26: {
        title: "FC 26",
        image: "images/fc26.jpg",
        video: "https://www.youtube.com/embed/TSi0iJYSQ24",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/scxztw.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scxztz.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scxztt.webp"
        ],
        desc: "Experience next-gen football simulation with realistic gameplay, improved AI, and immersive stadium environments. Build your team and compete globally. Every match feels dynamic and authentic.",
        price: "$69.99",
        rating: "4.5",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-6600K<br>
        RAM: 8 GB<br>
        GPU: GTX 1050 Ti<br>
        Storage: 100 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-8700<br>
        GPU: RTX 2060
        `
    },

    hol2: {
        title: "High On Life 2",
        image: "images/hol2.jpg",
        video: "https://www.youtube.com/embed/UubdWIkj8Wc",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/scxbet.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scxbex.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scxbew.webp"
        ],
        desc: "A bizarre and hilarious sci-fi adventure filled with talking weapons and absurd worlds. Explore strange planets, fight enemies with unique guns, and enjoy a chaotic narrative. Humor meets action.",
        price: "$39.99",
        rating: "5.0",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-9600K<br>
        RAM: 16 GB<br>
        GPU: GTX 1660<br>
        Storage: 60 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-10700<br>
        GPU: RTX 3060
        `
    },

    reanimal: {
        title: "Reanimal",
        image: "images/reanimal.jpg",
        video: "https://www.youtube.com/embed/mUymvhAXOnM",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/sctoi4.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sctoi8.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sctoid.webp"
        ],
        desc: "A dark co-op horror adventure where players navigate a disturbing world full of eerie creatures. Solve puzzles and survive together in a haunting atmosphere. Emotional storytelling meets horror.",
        price: "$34.99",
        rating: "4.5",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-8400<br>
        RAM: 12 GB<br>
        GPU: GTX 1660<br>
        Storage: 50 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-9700<br>
        GPU: RTX 2070
        `
    },

    jwe3: {
        title: "Jurassic World Evolution 3",
        image: "images/jwe3.jpg",
        video: "https://www.youtube.com/embed/ZjYbWx8Fs3o",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/scx9kh.webp",
            "hhttps://images.igdb.com/igdb/image/upload/t_720p/scx9kg.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scx9ke.webp"
        ],
        desc: "Build and manage your own dinosaur park with advanced simulation mechanics. Create habitats, manage resources, and ensure safety. A perfect blend of creativity and strategy.",
        price: "$59.99",
        rating: "3.5",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-9600<br>
        RAM: 16 GB<br>
        GPU: GTX 1660<br>
        Storage: 80 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-10700<br>
        GPU: RTX 2070
        `
    },

    dl: {
        title: "Dying Light: The Beast",
        image: "images/dl.jpg",
        video: "https://www.youtube.com/embed/qsqBCs7o5go",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/sctohj.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sctohk.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sctohl.webp"
        ],
        desc: "An open-world survival horror game featuring parkour and intense combat. Explore a dangerous world by day and face terrifying threats at night. Survival depends on your skills and strategy.",
        price: "$49.99",
        rating: "4.0",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-8600K<br>
        RAM: 16 GB<br>
        GPU: GTX 1660<br>
        Storage: 60 GB SSD<br><br>

        <b>Recommended:</b><br>
        CPU: i7-10700<br>
        GPU: RTX 3060
        `
    },

    //  FREE GAMES
    al: {
        title: "Apex Legends",
        image: "images/al.jpg",
        video: "https://www.youtube.com/embed/UMJb_mkqynU",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/sc62g1.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc62g3.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc6vb4.webp"
        ],
        desc: "A fast-paced battle royale featuring unique legends with special abilities. Team up, strategize, and dominate the battlefield. Smooth gunplay and constant updates keep it fresh.",
        price: "Free",
        rating: "4.5",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-3570K<br>
        RAM: 8 GB<br>
        GPU: GTX 970<br>
        Storage: 75 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-8700<br>
        GPU: RTX 2060
        `
    },

    fg: {
        title: "Fall Guys",
        image: "images/fg.jpg",
        video: "https://www.youtube.com/embed/FcITAzKW3fY",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/sc8h0z.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc8h0w.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sc8h0y.webp"
        ],
        desc: "A colorful and chaotic obstacle-course battle royale where players compete in fun mini-games. Easy to learn but hard to master. Perfect for casual and competitive fun.",
        price: "Free",
        rating: "4.0",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5<br>
        RAM: 8 GB<br>
        GPU: GTX 660<br>
        Storage: 2 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i5 newer gen<br>
        GPU: GTX 1050
        `
    },

    gi: {
        title: "Genshin Impact",
        image: "images/gi.jpg",
        video: "https://www.youtube.com/embed/TAlKhARUcoY",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/scwl8p.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scwl8z.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/scwl8v.webp"
        ],
        desc: "An open-world action RPG with stunning anime-style visuals and elemental combat. Explore vast lands, uncover secrets, and build your team. Constant updates keep the world evolving.",
        price: "Free",
        rating: "3.0",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5<br>
        RAM: 8 GB<br>
        GPU: GT 1030<br>
        Storage: 50 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7<br>
        GPU: GTX 1060
        `
    },

    lol: {
        title: "League of Legends",
        image: "images/lol.jpg",
        video: "https://www.youtube.com/embed/aR-KAldshAE",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/ar6dj.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/sclnve.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/ar6dk.webp"
        ],
        desc: "A competitive MOBA game where teamwork and strategy are key. Choose from a massive roster of champions and dominate the battlefield. One of the most popular esports titles.",
        price: "Free",
        rating: "4.5",
        specs: `
        <b>Minimum:</b><br>
        CPU: i3<br>
        RAM: 4 GB<br>
        GPU: Integrated<br>
        Storage: 16 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i5<br>
        GPU: GTX 1050
        `
    },

    mr: {
        title: "Marvel Rivals",
        image: "images/mr.jpg",
        video: "https://www.youtube.com/embed/-b0veB7q9P4",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/ar4n3w.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/ar4n3y.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/ar4n3x.webp"
        ],
        desc: "A team-based hero shooter featuring iconic Marvel characters. Use unique abilities and combine strategies with teammates. Fast-paced action meets superhero chaos.",
        price: "Free",
        rating: "4.0",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5-8400<br>
        RAM: 16 GB<br>
        GPU: GTX 1660<br>
        Storage: 50 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7-10700<br>
        GPU: RTX 3060
        `
    },

    rl: {
        title: "Rocket League",
        image: "images/rl.jpg",
        video: "https://www.youtube.com/embed/SgSX3gOrj60",
        gallery: [
            "https://images.igdb.com/igdb/image/upload/t_720p/zrosrzhc8qxivegbqyl6.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/w23nbjchdt6ulfxws9nt.webp",
            "https://images.igdb.com/igdb/image/upload/t_720p/x2ebxdsn5kfjcnjbo7q2.webp"
        ],
        desc: "A unique mix of high-speed cars and football gameplay. Compete in fast-paced matches and perform insane tricks. Easy to pick up, hard to master.",
        price: "Free",
        rating: "4.0",
        specs: `
        <b>Minimum:</b><br>
        CPU: i5<br>
        RAM: 8 GB<br>
        GPU: GTX 760<br>
        Storage: 20 GB<br><br>

        <b>Recommended:</b><br>
        CPU: i7<br>
        GPU: GTX 1060
        `
    }
};


document.addEventListener("DOMContentLoaded", function(){

    let data = games[game];

    if (data) {
        document.getElementById("game-title").innerHTML = data.title;
        document.getElementById("game-image").src = data.image;
        document.getElementById("game-desc").innerHTML = data.desc;
        document.getElementById("game-price").innerHTML = data.price;
        document.getElementById("game-rating").innerHTML = generateStars(data.rating);
        document.getElementById("game-specs").innerHTML = data.specs;

        if(data.video){
            document.getElementById("game-video").src = data.video;
        }

        let gallery = document.querySelector(".image-gallery");
        gallery.innerHTML = "";

        if(data.gallery){
            data.gallery.forEach(function(img){
                let image = document.createElement("img");
                image.src = img;

                image.addEventListener("click", function () {
    let overlay = document.getElementById("preview");
    let img = document.getElementById("preview-img");

    img.src = this.src;
    overlay.classList.add("show");
});

                gallery.appendChild(image);
            });
        }
    } else {
        document.getElementById("game-title").innerHTML = "Game not found";
    }

    let btn = document.querySelector(".add-cart");

    if(btn){
        btn.addEventListener("click", function(e){
            e.preventDefault();

            if(data){
                cart.push({
                    title: data.title,
                    price: data.price
                });

                sessionStorage.setItem("cart", JSON.stringify(cart));
                updateCartUI();
            }
        });
    }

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

    let overlay = document.getElementById("preview");

if (overlay) {
    overlay.addEventListener("click", function () {
        overlay.classList.remove("show");
    });
}

    updateCartUI();
});

function generateStars(rating){
    let stars = "";
    let fullStars = Math.floor(rating);
    let halfStar = rating % 1 !== 0;

    for(let i = 0; i < fullStars; i++){
        stars += "★";
    }

    if(halfStar){
        stars += "⯪";
    }

    while(stars.length < 5){
        stars += "☆";
    }

    return stars;
}