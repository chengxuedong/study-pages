
//login文件已经在前面引入了，已经定义过的文件不需要再次定义，可以直接使用
// 初始化显示状态
activeIndex = 1; // 默认显示第二个表单
bottomLine.style.left = `${positions[activeIndex]}px`;
bottomLine.style.transition = "left .3s";
displayBoxes[0].parentElement.style.display = "none";
displayBoxes[1].parentElement.style.display = "block";



// 初始化弹出框位置
calculatePosition(displayBoxes[activeIndex]);

// 监听窗口大小变化，动态调整弹出框位置
window.addEventListener("resize", () => {
    calculatePosition(displayBoxes[activeIndex]);
});

