// Слайдер
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelector('.slides');
    const dots = document.querySelectorAll('.slider-dot');
    let currentIndex = 0;
    
    function showSlide(index) {
        slides.style.transform = `translateX(-${index * 100}%)`;
        
        // Обновляем активную точку
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // Обработчики для точек
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            showSlide(index);
        });
    });
    
    // Автопереключение слайдов
    setInterval(() => {
        let nextIndex = (currentIndex + 1) % dots.length;
        showSlide(nextIndex);
    }, 5000);
});