function lihatProyek() {
    document.getElementById("project").scrollIntoView({
        behavior: "smooth"
    });
}

// Efek navbar saat scroll
window.addEventListener("scroll", function () {

const navbar = document.querySelector("nav");

if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
}
else{
    navbar.style.boxShadow = "none";
}

});