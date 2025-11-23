// Article slideshow logic
const articleSlides = document.querySelectorAll('.article-slide');
const articlePrev = document.querySelector('.article-prev');
const articleNext = document.querySelector('.article-next');
let articleCurrent = 0;

function showArticleSlide(idx) {
    articleSlides.forEach((slide, i) => slide.classList.toggle('active', i === idx));
    articleCurrent = idx;
}

articlePrev.addEventListener('click', () => {
    showArticleSlide((articleCurrent - 1 + articleSlides.length) % articleSlides.length);
});
articleNext.addEventListener('click', () => {
    showArticleSlide((articleCurrent + 1) % articleSlides.length);
});
showArticleSlide(0);

// CTA button redirects to register
document.querySelector('.cta-btn').onclick = () => {
    window.location.href = "register.html";
};
