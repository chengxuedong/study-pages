
const boxList = document.querySelectorAll('.left-li')

scrollLoad()

// 滚动执行
window.addEventListener('scroll', scrollLoad)


function scrollLoad() {

    boxList.forEach(box => {
        // 当前盒子距离顶部的Top
        const boxTop = box.getBoundingClientRect().top

        // 触发的条件 , 整体高度的 80%
        const triggerBottom = window.innerHeight * 0.75

        if (boxTop <= triggerBottom) {
            box.classList.add('show')
        } else {
            box.classList.remove('show')
        }
    })
}