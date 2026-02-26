window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

const modal = document.getElementById("contactModal");
const btns = document.querySelectorAll(".btn-contact"); 
const closeBtn = document.querySelector(".close-btn");
const doneBtn = document.querySelector(".btn-done");

btns.forEach(btn => {
    btn.onclick = function(e) {
        e.preventDefault();
        modal.style.display = "block";
    }
});

[closeBtn, doneBtn].forEach(el => {
    el.onclick = function() {
        modal.style.display = "none";
    }
});

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function searchProduct() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    
    let cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        let name = card.querySelector('h3').innerText.toLowerCase();
        
        if (name.includes(input)) {
            card.style.display = ""; 
            card.style.animation = "fadeIn 0.5s";
        } else {
            card.style.display = "none"; 
        }
    });
}

window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        document.getElementById("backToTop").style.display = "block";
    } else {
        document.getElementById("backToTop").style.display = "none";
    }
};
document.getElementById("backToTop").onclick = function() {
    window.scrollTo({top: 0, behavior: 'smooth'});
};

function filterCat(category) {
    let cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

document.getElementById("darkModeBtn").onclick = function() {
    document.body.classList.toggle("dark-mode");
    this.classList.toggle("fa-sun");
};
