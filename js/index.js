var projectsUrl = "projects.html";

window.onscroll = function() {
    var nav = document.getElementById('mainNav');
    var hero = document.querySelector('.hero-header');
    
    if (hero) { 
        var heroHeight = hero.offsetHeight;
        if (window.pageYOffset >= heroHeight - 80) {
            nav.classList.add("navbar-scrolled");
        } else {
            nav.classList.remove("navbar-scrolled");
        }
    }
};

function projelereGit() {
    window.location.href = projectsUrl;
}