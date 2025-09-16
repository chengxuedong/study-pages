window.addEventListener('scroll', function () {
    var lis = document.querySelectorAll('.left-li');

    lis.forEach((element, index) => {
        var bannerTop = element.offsetTop; // 获取 .left-li 的顶部位置
        var scrollPosition = window.scrollY; // 当前滚动位置
        var halfScreenHeight = window.innerHeight / 3; // 屏幕高度的一半

        if (scrollPosition >= bannerTop + 100 && scrollPosition < bannerTop + element.offsetHeight) {
            // 当滚动到 .left-li 顶部到达屏幕高度一半且未完全离开屏幕高度一半时
            element.classList.add('show');
        } else {
            // 当滚动过 .left-li 或未到达时
            element.classList.remove('show');
        }
    });
});

// var right_box = center_box.querySelector('.right-item');

