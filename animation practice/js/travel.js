function animationTop() {
    var bannerTop = document.querySelector('.banner-top').getBoundingClientRect().top + 100;
    const title = document.querySelector('.banner-bottom .title');
    const images = document.querySelectorAll('.banner-bottom li');

    if (bannerTop <= 0) { // 当滚动超过banner-top
        title.style.transform = 'translateY(20px)'; // title向上移动
        title.style.opacity = 1; // title向上移动
        images.forEach((img, index) => {
            img.style.transform = "translateY(40px)"; // 使图片等高
        });
    } else { // 当滚动小于banner-top
        title.style.transform = 'translateY(70px)'; // title恢复原位
        title.style.opacity = 0; // title向上移动
        images.forEach((img, index) => {
            img.style.transform = `translateY(${40 + (100 * index)}px)`; // 图片恢复原始位置
        });
    }
}

window.addEventListener('scroll', animationTop );
//如果点击刷新按钮,位置足够也触发动画
window.addEventListener('load', animationTop)