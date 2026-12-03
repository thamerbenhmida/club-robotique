var searchInput = document.getElementById("search-robots");
var filterSelect = document.getElementById("filter-category");

function recherche() {
    var keyword = searchInput.value.toLowerCase();
    
    var cards = document.querySelectorAll("main section > div:last-of-type > div");

    cards.forEach(function(card) {
        var category = card.getAttribute("data-category");
        var text = card.innerText.toLowerCase();
        
        var matchesSearch = text.includes(keyword);
        var matchesFilter = (filterSelect.value === "all") || (category === filterSelect.value);
        if (matchesSearch && matchesFilter) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
if (filterSelect) {
    filterSelect.addEventListener("change", recherche);
}

var submitBtn = document.getElementById("submit-btn");

function verif(){
    var nameInput = document.getElementById("fullname");
    var emailInput = document.getElementById("email");
    if (nameInput.value === "" || emailInput.value === "") {
        alert("Erreur : Veuillez remplir votre nom et email !");
    } else {
        alert("Succès : Votre candidature a bien été envoyée !");
        nameInput.value = "";
        emailInput.value = "";
    }
}