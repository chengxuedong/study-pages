const shopCar = document.querySelector(".shop-car");
const shopCarText = shopCar.children[1];

shopCar.addEventListener("mouseover", () => {
    shopCarText.style.color = "#ff6700";
});

shopCar.addEventListener("mouseleave", () => {
    shopCarText.style.color = "#B0B0B0";
});

//导航栏
// 全局变量，用于记录是否已经触发过过渡
var hasTransitioned = false;
const navLeft = document.querySelector(".ul-left");
const navItems = navLeft.querySelectorAll(".nav-item");

// 鼠标离开 header-bottom 时隐藏所有下拉菜单
navLeft.addEventListener("mouseleave", () => {
    navItems.forEach(item => {
        const dropdown = item.querySelector(".nav-item-child");
        dropdown.style.transition = "height 0.5s ease"; // 确保有过渡效果
        dropdown.style.height = "0"; // 高度变为0
    });
    hasTransitioned = false;
});

navItems.forEach(navItem => {
    const dropdown = navItem.querySelector(".nav-item-child");

    navItem.addEventListener("mouseover", () => {
        if (!hasTransitioned) {
            // 第一次鼠标经过时，设置过渡效果
            dropdown.style.transition = "height 0.5s ease";
            dropdown.style.height = "230px";
            hasTransitioned = true; // 标记已触发过渡
        } else {
            // 后续切换时不重新设置过渡效果
            dropdown.style.transition = "none"; // 移除过渡效果
            dropdown.style.height = "230px";
        }
    });

    navItem.addEventListener("mouseleave", () => {
        // 鼠标离开时，隐藏下拉菜单，但不设置过渡效果
        dropdown.style.transition = "none"; // 移除过渡效果
        dropdown.style.height = "0";
    });
});
//搜索框
const searchInput = document.querySelector(".search-item").children[0];
const searchBtn = searchInput.nextElementSibling;
const searchRemark = searchBtn.nextElementSibling;

searchInput.addEventListener("focus", () => {
    searchInput.style.borderColor = "#ff6700";
    searchBtn.style.borderColor = "#ff6700";
    searchRemark.style.display = "block";
});

searchInput.addEventListener("blur", () => {
    searchInput.style.borderColor = "#e0e0e0";
    searchBtn.style.borderColor = "#e0e0e0";
    searchRemark.style.display = "none";
});
//侧边栏部分
const siteCategory = document.querySelector(".site-category");
const categoryItems = document.querySelectorAll(".category-item");

// 鼠标离开 header-bottom 时重置全局变量
siteCategory.addEventListener("mouseleave", () => {
    // 隐藏所有下拉菜单，并确保有过渡效果
    categoryItems.forEach(item => {
        const dropright = item.querySelector(".category-item-child");
        dropright.style.display = "none"; // 确保有过渡效果
    });
});
categoryItems.forEach(categoryItem => {
    const dropright = categoryItem.querySelector(".category-item-child");
    categoryItem.addEventListener("mouseover", () => {
        dropright.style.display = "block";
        categoryItem.children[0].style.backgroundColor = "#ff6700";
    });

    categoryItem.addEventListener("mouseleave", () => {
        dropright.style.display = "none";
        categoryItem.children[0].style.backgroundColor = "unset";
    });
});
//right nav
const rightNavItems = document.querySelector(".goods-right-nav").querySelectorAll("li");
const rightBoxes = document.querySelector(".goods-last").querySelectorAll(".right-img");
let activeIndex = 0;

rightNavItems.forEach((item, index) => {
    item.addEventListener("mouseover", () => {
        rightNavItems[activeIndex].children[0].className = "";
        rightBoxes[activeIndex].className = "right-img d-flex d-none";
        item.children[0].className = "right-nav-active";
        rightBoxes[index].className = "right-img d-flex d-block";
        activeIndex = index;
    });
});

//返回顶部
//1. 获取元素
const sliderBar = document.querySelector('.slider-tool-bar');
const banner = document.querySelector('.goods');
const bannerTop = banner.offsetTop;
const goBack = document.querySelector('.go-top');

document.addEventListener('scroll', () => {
    goBack.style.display = window.scrollY >= bannerTop ? "block" : "none";
});

//footer
const footerImgs = document.querySelector(".footer-bottom").querySelector(".active").querySelectorAll("img");
let currentImgIndex = 0;

function autoSwitch() {
    setInterval(() => {
        footerImgs[currentImgIndex].style.display = "none";
        currentImgIndex = (currentImgIndex + 1) % footerImgs.length;
        footerImgs[currentImgIndex].style.display = "block";
    }, 3000);
}

autoSwitch();


