// 获取轮播图相关元素
const carouselContent = document.querySelector(".carousel-content");
const carouselImgs = document.querySelectorAll(".carousel-content img");
const circlesBox = document.querySelector(".carousel-circles");
const controlLeft = document.querySelector(".carousel-button-prev");
const controlRight = document.querySelector(".carousel-button-next");
const moveArea = document.querySelector(".carousel-content");

let index = 0; // 当前显示的图片索引
let timer = null; // 用于控制自动切换的定时器

// 动态生成轮播图的圆点按钮
function autoAddCircles() {
    carouselImgs.forEach((_, i) => {
        const button = document.createElement("button");
        button.setAttribute("data-index", i);
        circlesBox.appendChild(button);
    });
    circlesBox.children[0].classList.add("active");
}

autoAddCircles();

// 实现自动切换图片
function autoSwitch() {
    clearInterval(timer); // 清除之前的定时器
    timer = setInterval(() => {
        const nextIndex = (index + 1) % carouselImgs.length;
        changeImage(nextIndex);
    }, 5000);
}

autoSwitch();

// 切换图片的逻辑
function changeImage(newIndex) {
    carouselImgs[index].style.opacity = "0";
    circlesBox.children[index].classList.remove("active");
    index = newIndex;
    carouselImgs[index].style.opacity = "1";
    circlesBox.children[index].classList.add("active");
}

// 左按钮切换
controlLeft.addEventListener("click", () => {
    const prevIndex = index === 0 ? carouselImgs.length - 1 : index - 1;
    changeImage(prevIndex);
});

// 右按钮切换
controlRight.addEventListener("click", () => {
    const nextIndex = (index + 1) % carouselImgs.length;
    changeImage(nextIndex);
});

// 鼠标移动到轮播图上时停止自动切换，离开时恢复自动切换
moveArea.addEventListener("mousemove", () => {
    clearInterval(timer);
});

moveArea.addEventListener("mouseleave", () => {
    autoSwitch();
});

// 圆点按钮切换图片
const circleBtns = circlesBox.querySelectorAll("button");
circleBtns.forEach((button, buttonIndex) => {
    button.addEventListener("click", () => {
        changeImage(buttonIndex);
    });
});