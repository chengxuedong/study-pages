
var goBack = document.querySelector('.go-top');
document.addEventListener('scroll', () => {
    goBack.style.display = window.scrollY >= window.innerHeight ? "block" : "none";
});

var center_box = document.querySelector(".center-item");
var left_box = center_box.querySelector('.left-item');


document.addEventListener('scroll', () => {
    animatione(left_box);
    var leftBoxRect = left_box.getBoundingClientRect();
    var fixedLeft = leftBoxRect.width + leftBoxRect.left;
    // 监听滚动事件，动态调整固定定位
    right_box.style.left = fixedLeft + 'px'; // 固定在 left_box 的右边


});



function animatione(element) {
    var bannerTop = element.offsetTop; // 获取 .center-item 的顶部位置
    var bannerBottom = bannerTop + element.offsetHeight; // 获取 .center-item 的底部位置
    var scrollPosition = window.scrollY; // 当前滚动位置
    var isEntering = scrollPosition >= bannerTop - window.innerHeight; // 判断是否进入 .center-item 的视口范围
    var isLeaving = scrollPosition <= bannerTop; // 判断是否离开 .center-item 的视口范围

    if (isEntering) {
        // 当滚动到 .center-item 时，触发动画
        element.classList.add('show');
    }

}


function fixFunction(element) {
    // 记录 right_box 刚好滑完时的滚动位置

    var fixedPosition = null;
    var leftBoxRect = left_box.getBoundingClientRect();
    var fixedLeft = leftBoxRect.width + leftBoxRect.left;
    // 监听滚动事件，动态调整固定定位
    right_box.style.left = fixedLeft + 'px'; // 固定在 left_box 的右边
    window.addEventListener('scroll', function () {
        // 计算 right_box 的底部位置
        // if (window.getComputedStyle(center_box).display != "flex")
        //     return;
        var rightBoxBottom = right_box.offsetTop + right_box.offsetHeight;
        // 计算浏览器视口的底部位置
        var viewportBottom = window.innerHeight + window.scrollY;

        if (fixedPosition === null && viewportBottom >= rightBoxBottom && left_box.getBoundingClientRect().left != right_box.getBoundingClientRect().left && viewportBottom < document.documentElement.scrollHeight) {
            // 当视口底部刚好等于 right_box 底部时，记录滚动位置
            fixedPosition = window.scrollY;

            // 获取 left_box 的宽度和左边距

            right_box.classList.add('position-fixed');
            right_box.style.bottom = '0'; // 固定在视口底部
            right_box.style.left = fixedLeft + 'px'; // 固定在 left_box 的右边
        } else if (fixedPosition !== null && window.scrollY < fixedPosition) {
            // 当滚动回到记录的位置之前时，取消固定定位
            fixedPosition = null;
            right_box.classList.remove('position-fixed');
        }
    });
}


window.addEventListener("resize", () => {
    fixFunction(right_box);

    var rightBoxBottom = right_box.offsetTop + right_box.offsetHeight;
    // 计算浏览器视口的底部位置
    var leftBoxRect = left_box.getBoundingClientRect();
    var viewportBottom = window.innerHeight + window.scrollY;
    var fixedPosition = window.scrollY;
    var fixedLeft = leftBoxRect.width + leftBoxRect.left;

    if (window.getComputedStyle(center_box).display != "flex")
        right_box.classList.remove('position-fixed');
    else if (viewportBottom >= rightBoxBottom) {
        right_box.classList.add('position-fixed');
        right_box.style.bottom = '0'; // 固定在视口底部
        right_box.style.left = fixedLeft + 'px'; // 固定在 left_box 的右边
    }
});
document.addEventListener('DOMContentLoaded', function () {
    fixFunction(right_box);
});
// right_box.style.top = right_box.getBoundingClientRect().top + scrollPosition + "px";
// right_box.style.left = right_box.getBoundingClientRect().left + scrollPosition + "px";
// else if (isLeaving) {
//     // 当滚动过 .center-item 时，触发动画离开
//     element.classList.add('hide');
//     element.classList.remove('show');
// }


