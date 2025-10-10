
var goBack = document.querySelector('.go-top');
document.addEventListener('scroll', () => {
    goBack.style.display = window.scrollY >= window.innerHeight ? "block" : "none";
});

var center_box = document.querySelector(".center-item");
var left_box = center_box.querySelector('.left-item');
var right_box = center_box.querySelector('.right-item');
// 节流确保一段时间内只执行一次,减少滚动事件触发频率
function throttle(func, limit) {
    let lastExec = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastExec >= limit) {
            lastExec = now;
            func.apply(this, args);
        }
    };
}

// 统一计算fixedLeft的函数
function calculateFixedLeft() {
    var leftBoxRect = left_box.getBoundingClientRect();
    return leftBoxRect.width + leftBoxRect.left;
}

// 初始化right_box位置
function updateRightBoxPosition() {
    var fixedLeft = calculateFixedLeft();
    right_box.style.left = fixedLeft + 'px';
}

// 使用节流优化滚动处理函数，100ms执行一次
const throttledHandleScroll = throttle(function () {
    
    // 显示/隐藏返回顶部按钮
    goBack.style.display = window.scrollY >= window.innerHeight ? "block" : "none";
    // 触发 left_box 和 right_box 动画
    animatione(left_box);
    if (right_box) {
        animatione(right_box);
        // 更新 right_box 位置
        updateRightBoxPosition();
    }
}, 100); // 100ms的间隔，平衡性能和响应性

document.addEventListener('scroll', throttledHandleScroll);
// 修改 animatione 函数，添加动画结束后更新位置的逻辑
function animatione(element) {
    var bannerTop = element.offsetTop;
    var scrollPosition = window.scrollY;
    var isEntering = scrollPosition >= bannerTop - window.innerHeight;

    if (isEntering && !element.classList.contains('show')) {
        element.classList.add('show');
        // 监听动画结束，确保位置计算准确
        element.addEventListener('animationend', function onAnimationEnd() {
            updateRightBoxPosition(); // 统一更新位置的函数
            element.removeEventListener('animationend', onAnimationEnd);
        }, { once: true });
    }
}

// 修改 fixFunction，移除内部的 window.addEventListener('scroll', ...)
function fixFunction() {
    var fixedPosition = null;

    // 仅保留位置计算逻辑，滚动事件在外部统一注册
    function checkFixedPosition() {
        var rightBoxBottom = right_box.offsetTop + right_box.offsetHeight;
        var viewportBottom = window.innerHeight + window.scrollY;

        if (fixedPosition === null && viewportBottom >= rightBoxBottom &&
            left_box.getBoundingClientRect().left !== right_box.getBoundingClientRect().left &&
            viewportBottom < document.documentElement.scrollHeight) {
            fixedPosition = window.scrollY;
            right_box.classList.add('position-fixed');
            right_box.style.bottom = '0';
            right_box.style.left = calculateFixedLeft() + 'px';
        } else if (fixedPosition !== null && window.scrollY < fixedPosition) {
            fixedPosition = null;
            right_box.classList.remove('position-fixed');
            updateRightBoxPosition();
        }
    }

    // 将滚动检查逻辑添加到统一的滚动事件中
    document.addEventListener('scroll', checkFixedPosition);
}

window.addEventListener("resize", () => {
    updateRightBoxPosition();
    var isFlex = window.getComputedStyle(center_box).display === "flex";

    if (!isFlex) {
        right_box.classList.remove('position-fixed');
        right_box.style.left = 'auto'; // 恢复默认流布局
    } else {
        // 仅在 flex 布局下应用固定定位逻辑
        var rightBoxBottom = right_box.offsetTop + right_box.offsetHeight;
        var viewportBottom = window.innerHeight + window.scrollY;
        if (viewportBottom >= rightBoxBottom) {
            right_box.classList.add('position-fixed');
            right_box.style.left = calculateFixedLeft() + 'px';
        }
    }
});

if(right_box)
document.addEventListener('DOMContentLoaded', function () {
    fixFunction(right_box);
});


