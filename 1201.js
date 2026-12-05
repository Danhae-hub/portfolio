const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

hamburgerBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});



const tabButtons = document.querySelectorAll(".kind-btn");
const tabContents = document.querySelectorAll(".kind-content");


tabButtons.forEach(function (button) {

    button.addEventListener("click", function () {

       
        tabButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

       
        tabContents.forEach(function (content) {
            content.classList.remove("active");
        });

    
        button.classList.add("active");

  
        const target = button.getAttribute("data-kind");

        document.getElementById(target).classList.add("active");

    });

});


AOS.init({
    duration: 800,
    once: true,
});
