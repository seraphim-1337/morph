const img = document.querySelector('.left img');
const modelButtons = document.querySelectorAll('.model-btn');
const colorButtons = document.querySelectorAll('.color-btn');


modelButtons.forEach(btn => {
    btn.onclick = () => {
        modelButtons.forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
        
        img.src = btn.dataset.img;
    }
});

colorButtons.forEach(btn => {
    btn.onclick = () => {
        colorButtons.forEach(el => el.classList.remove("active"));
        btn.classList.add("active");

        img.src = btn.dataset.img;
    }
});