
const dropdownMenu = document.querySelector(".dropdown-menu");
dropdownMenu.addEventListener("mouseover", function () {
    dropdownMenu.previousElementSibling.style.color = "#ff6700";
})
dropdownMenu.addEventListener("mouseleave", function () {
    dropdownMenu.previousElementSibling.style.color = "#838383";
})

dropdownMenu.parentElement.addEventListener("mouseover", function () {
    dropdownMenu.className = "dropdown-menu height-transition";
})

dropdownMenu.parentElement.addEventListener("mouseleave", function () {
    dropdownMenu.className = "dropdown-menu";

})



document.addEventListener("DOMContentLoaded", () => {
    const phoneNumber = sessionStorage.getItem("phoneNumber"); // 从 sessionStorage 中读取手机号
    if (phoneNumber) {
        const accountInput = document.querySelector(".my-account input[type='text']"); // 获取登录账号输入框
        if (accountInput) {
            accountInput.style.height = "30px";
            accountInput.previousElementSibling.className = "label-transition";
            accountInput.value = phoneNumber; // 将手机号填充到登录账号输入框
        }
        sessionStorage.removeItem("phoneNumber"); // 清空 sessionStorage 中的手机号
    }
});

// 登录表单的密码显示切换
const passwordToggle = document.querySelector(".my-password i");
const passwordInput = document.querySelector(".login .input-box[type='password']");
let isPasswordVisible = false;

passwordToggle.addEventListener("click", () => {
    isPasswordVisible = !isPasswordVisible;
    passwordToggle.className = isPasswordVisible
        ? "iconfont icon-yanjing"
        : "iconfont icon-icon_yincang";
    passwordInput.type = isPasswordVisible ? "text" : "password";
});


// 登录表单的输入框焦点和验证逻辑
const loginForm = document.querySelector(".login");
const loginInputs = loginForm.querySelectorAll(".input-box");
const loginLabels = loginForm.querySelectorAll("label");
const loginHelpers = loginForm.querySelectorAll(".form-helper-text");
const loginBtn = loginForm.querySelector(".login-btn");
const loginCheckBox = loginForm.querySelector(".checkbox-wrapper input");
const modalRoot = document.querySelector(".miui-modal-root");

loginInputs.forEach((input, index) => {
    const label = loginLabels[index];
    const helper = loginHelpers[index];
    input.addEventListener("focus", () => {
        input.style.height = "30px";
        label.className = "label-transition";
    });

    input.setAttribute("autocomplete", "off");

    input.addEventListener("keyup", function () {
        if (input.value.trim() !== "") {
            helper.style.display = "none";
            input.parentElement.style.backgroundColor = "#f8f8f8";
            input.style.backgroundColor = "#f8f8f8";
            label.style.color = "#959595";
        }

    })


    input.addEventListener("blur", () => {
        if (input.value.trim() === "") {
            input.style.height = "100%";
            label.className = "";
            helper.style.display = "block";
            input.closest(".alert-border").style.backgroundColor = "#fcf2f3";
            input.style.backgroundColor = "#fcf2f3";
            label.style.color = "red";
        } else {
            helper.style.display = "none";
        }
    });


    label.addEventListener("click", () => {
        input.focus();
    });
});



// 登录按钮的点击逻辑
loginBtn.addEventListener("click", () => {
    let isValid = true;

    loginInputs.forEach((input, index) => {
        const helper = loginHelpers[index];
        if (!input.value.trim()) {
            helper.style.display = "block";
            input.closest(".alert-border").style.backgroundColor = "#fcf2f3";
            input.style.backgroundColor = "#fcf2f3";
            loginLabels[index].style.color = "red";
            isValid = false;
        }
    });

    if (isValid) {
        if (loginCheckBox.checked) {
            window.location.href = "../html/index.html";
        } else {
            modalRoot.style.display = "block";
        }
    } else {
        document.querySelector(".login-helper-text").style.display = "block";
    }
});

const modalContent = document.querySelector(".miui-modal-content");


function calculatePosition(formElement) {
    const formRect = formElement.getBoundingClientRect();
    const formLeft = formRect.left;
    modalContent.style.left = `${formLeft - 10}px`;
}

// 初始化弹窗位置
calculatePosition(loginForm);

// 弹窗关闭按钮逻辑
const closeBtn = modalRoot.querySelector("svg");
closeBtn.addEventListener("click", () => {
    modalRoot.style.display = "none";
});

// 不支持按钮逻辑
const nsupportBtn = document.querySelector(".nsupport");
nsupportBtn.addEventListener("click", () => {
    modalRoot.style.display = "none";
});

// 支持按钮逻辑
const supportBtn = document.querySelector(".support");
supportBtn.addEventListener("click", () => {
    const isFormVisible = loginForm.style.display === "";
    location.href = isFormVisible ? "../html/index.html" : "../html/login.html";
});

// 国家选择下拉菜单逻辑
const myCountry = document.querySelector(".my-country");
const popCountry = document.querySelector(".pop-country");
const dropdownItems = myCountry.querySelectorAll(".dropdown-item");
const alertBox = myCountry.querySelector(".nav-link");

dropdownItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        dropdownItems.forEach(el => el.classList.remove("active"));
        item.classList.add("active");
        alertBox.innerText = item.innerText;
    });
});

myCountry.addEventListener("click", () => {
    popCountry.style.height = "280px";
    popCountry.style.transition = "height .2s";
});

document.addEventListener("click", (event) => {
    if (!myCountry.contains(event.target) && !popCountry.contains(event.target)) {
        popCountry.style.height = "0";
    }
});

// 注册表单的输入框焦点和验证逻辑
const registForm = document.querySelector(".regist");
const registInputs = registForm.querySelectorAll(".input-box");
const registLabels = registForm.querySelectorAll("label");
const registHelpers = registForm.querySelectorAll(".form-helper-text");
const registBtn = registForm.querySelector(".regist-btn");
const registCheckBox = registForm.querySelector(".checkbox-wrapper input");

registInputs.forEach((input, index) => {
    const label = registLabels[index];
    const helper = registHelpers[index];
    input.setAttribute("autocomplete", "off");

    input.addEventListener("focus", () => {
        input.style.height = "30px";
        label.className = "label-transition";
    });

    input.addEventListener("blur", () => {
        if (input.value.trim() === "") {
            input.style.height = "100%";
            label.className = "";
            helper.style.display = "block";
            input.closest(".alert-border").style.backgroundColor = "#fcf2f3";
            input.style.backgroundColor = "#fcf2f3";
            label.style.color = "red";
        } else {
            helper.style.display = "none";
        }
    });

    input.addEventListener("input", () => {
        if (input.value.trim() !== "") {
            helper.style.display = "none";
            input.closest(".alert-border").style.backgroundColor = "#f8f8f8";
            input.style.backgroundColor = "#f8f8f8";
            label.style.color = "#959595";
        }

        if (index === 0) { // 手机号码输入框的特殊验证
            const telHelper = document.querySelector(".tel-helper-text");
            telHelper.style.display = input.value.trim().length === 11 ? "none" : "block";
        }
    });

    label.addEventListener("click", () => {
        input.focus();
    });
});


registBtn.addEventListener("click", () => {
    let isValid = true; // 用于标记表单是否有效

    // 遍历所有输入框，验证输入内容
    registInputs.forEach((input, index) => {
        const helperText = registHelpers[index]; // 当前输入框对应的提示文本
        const alertBorder = input.closest(".alert-border"); // 当前输入框的父容器
        const label = registLabels[index]; // 当前输入框对应的标签

        // 清空之前的错误提示
        helperText.style.display = "none";
        alertBorder.style.backgroundColor = "#f8f8f8";
        input.style.backgroundColor = "#f8f8f8";
        label.style.color = "#959595";

        // 验证输入内容
        if (!input.value.trim()) {
            // 如果输入为空，显示错误提示
            helperText.style.display = "block";
            alertBorder.style.backgroundColor = "#fcf2f3";
            input.style.backgroundColor = "#fcf2f3";
            label.style.color = "red";
            isValid = false;
        } else if (index === 0 && input.value.length !== 11) {
            // 如果是手机号输入框且长度不为11，显示错误提示
            document.querySelector(".tel-helper-text").style.display = "block";
            alertBorder.style.backgroundColor = "#fcf2f3";
            input.style.backgroundColor = "#fcf2f3";
            label.style.color = "red";
            isValid = false;
        }
    });

    // 根据验证结果处理后续逻辑
    if (isValid) {
        // 如果表单验证通过 
        const phoneNumber = registInputs[0].value.trim(); // 获取注册表单中的手机号
        sessionStorage.setItem("phoneNumber", phoneNumber); // 保存
        if (registCheckBox.checked) {
            // 如果勾选了“记住我”，跳转到登录页面

            window.location.href = "../html/login.html";
        } else {
            // 如果未勾选“记住我”，显示模态框
            modalRoot.style.display = "block";
        }

    } else {
        // 如果表单验证失败，显示全局错误提示
        document.querySelector(".regist-helper-text").style.display = "block";
    }
});


// 获取所有 .alert-border 元素
const alertBorders = document.querySelectorAll(".alert-border");

// 初始化所有 .alert-border 的样式
alertBorders.forEach(box => {
    box.style.border = "1px solid transparent";
    box.addEventListener("click", () => {
        // 点击时添加边框和阴影
        box.style.border = "1px solid #ff6700";
        box.style.boxShadow = "0 0 8px 0 rgb(242, 213, 192)";
        box.style.transition = "border .3s, box-shadow .3s";
    });
});

// 为整个文档添加点击事件，用于处理点击外部区域时的逻辑
document.addEventListener("click", (event) => {
    alertBorders.forEach(box => {
        // 如果点击的目标不在当前 box 内部，则移除边框和阴影
        if (!box.contains(event.target)) {
            box.style.border = "unset";
            box.style.boxShadow = "unset";
            box.style.transition = "border .3s, box-shadow .3s";
        }
    });
});
// 顶部导航栏切换逻辑
const topNavItems = document.querySelector(".top-nav").querySelectorAll("li");
const displayBoxes = document.querySelectorAll("form");
const bottomLine = document.querySelector(".bottom-line");
const positions = [0, 65]; // 每个导航项对应的底部线条位置
let activeIndex = 0; // 当前激活的导航项索引

topNavItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        bottomLine.style.left = `${positions[index]}px`;
        bottomLine.style.transition = "left .2s";

        // 隐藏当前显示的表单，显示新表单
        displayBoxes[activeIndex].parentElement.style.display = "none";
        displayBoxes[index].parentElement.style.display = "block";

        activeIndex = index; // 更新当前激活的索引

        // 监听窗口大小变化，动态调整弹窗位置
        window.addEventListener("resize", () => {
            calculatePosition(displayBoxes[index]);
        });
    });
});

const left_box = document.querySelector('.tel-left');

// 监听鼠标移动事件
left_box.addEventListener('mouseenter', function (e) {
    // 获取盒子的边界信息
    const boxRect = this.getBoundingClientRect();

    // 计算鼠标进入盒子时的位置
    const offsetX = e.clientX - boxRect.left; // 鼠标相对于盒子左边界的水平距离
    const offsetY = e.clientY - boxRect.top; // 鼠标相对于盒子上边界的垂直距离

    // 创建波纹元素
    const ripple = document.createElement('div');
    ripple.className = 'ripple'; // 添加波纹的样式类

    // 计算波纹的初始位置和大小
    const diagonal = Math.sqrt(boxRect.width ** 2 + boxRect.height ** 2) + 300; // 盒子对角线长度

    ripple.style.left = `${offsetX}px`; // 设置波纹的水平位置
    ripple.style.top = `${offsetY}px`; // 设置波纹的垂直位置
    ripple.style.width = `${diagonal}px`; // 设置波纹的宽度为盒子对角线长度
    ripple.style.height = `${diagonal}px`; // 设置波纹的高度为盒子对角线长度
    ripple.style.borderRadius = `${diagonal / 2}px`; // 设置波纹为圆形
    ripple.style.transform = `translate(-50%, -50%)`; // 将波纹的中心点设置为鼠标位置

    // 将波纹元素添加到盒子中
    this.appendChild(ripple);

    // 动画结束后移除波纹元素
    setTimeout(() => {
        ripple.remove();
    }, 600); // 动画时长为 0.6s，因此 600ms 后移除
});

