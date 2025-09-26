// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM已加载完成 - 个人作品集网站');
    
    // 初始化所有功能
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initFormValidation();
});

// 移动端菜单切换功能
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 汉堡菜单点击事件
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            console.log('移动端菜单状态切换');
        });
    }

    // 导航链接点击事件 - 关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            console.log('导航链接被点击，关闭移动端菜单');
        });
    });
}

// 平滑滚动功能
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // 考虑导航栏高度
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                console.log(`平滑滚动到: ${targetId}`);
            }
        });
    });
}

// 滚动动画效果
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                console.log(`元素进入视口: ${entry.target.tagName}`);
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    const animateElements = document.querySelectorAll('.project-card, .about-content, .contact-content');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// 表单验证和提交处理
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');
        
        // 为每个输入添加实时验证
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
}

// 验证单个字段
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // 清除之前的错误状态
    clearFieldError(field);

    // 获取当前语言
    const currentLang = localStorage.getItem('language') || 'zh';
    
    // 错误消息
    const errorMessages = {
        'zh': {
            'required': (label) => `${label}不能为空`,
            'email': '请输入有效的邮箱地址',
            'nameMin': '姓名至少需要2个字符',
            'messageMin': '留言至少需要10个字符'
        },
        'en': {
            'required': (label) => `${label} is required`,
            'email': 'Please enter a valid email address',
            'nameMin': 'Name must be at least 2 characters',
            'messageMin': 'Message must be at least 10 characters'
        }
    };

    // 必填字段验证
    if (value === '') {
        isValid = false;
        errorMessage = errorMessages[currentLang].required(getFieldLabel(fieldName));
    }
    
    // 邮箱格式验证
    if (fieldName === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = errorMessages[currentLang].email;
        }
    }
    
    // 姓名长度验证
    if (fieldName === 'name' && value !== '') {
        if (value.length < 2) {
            isValid = false;
            errorMessage = errorMessages[currentLang].nameMin;
        }
    }
    
    // 留言长度验证
    if (fieldName === 'message' && value !== '') {
        if (value.length < 10) {
            isValid = false;
            errorMessage = errorMessages[currentLang].messageMin;
        }
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
        console.log(`字段验证失败: ${fieldName} - ${errorMessage}`);
    }

    return isValid;
}

// 显示字段错误
function showFieldError(field, message) {
    field.classList.add('error');
    
    // 创建错误提示元素
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '0.25rem';
    errorElement.style.display = 'block';
    
    // 添加到字段后
    field.parentNode.appendChild(errorElement);
}

// 清除字段错误
function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// 获取字段标签
function getFieldLabel(fieldName) {
    const currentLang = localStorage.getItem('language') || 'zh';
    const labels = {
        'zh': {
            'name': '姓名',
            'email': '邮箱',
            'message': '留言'
        },
        'en': {
            'name': 'Name',
            'email': 'Email',
            'message': 'Message'
        }
    };
    return labels[currentLang][fieldName] || fieldName;
}

// 处理表单提交
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('.submit-button');
    
    // 验证所有字段
    const inputs = form.querySelectorAll('input, textarea');
    let isFormValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        console.log('表单验证失败');
        return;
    }
    
    // 显示加载状态
    const currentLang = localStorage.getItem('language') || 'zh';
    const loadingText = currentLang === 'zh' ? '发送中...' : 'Sending...';
    submitButton.textContent = loadingText;
    submitButton.disabled = true;
    
    // 模拟提交过程
    setTimeout(() => {
        // 显示成功消息
        const successMessage = currentLang === 'zh' 
            ? '消息发送成功！我会尽快回复您。' 
            : 'Message sent successfully! I will reply to you as soon as possible.';
        showNotification(successMessage, 'success');
        
        // 重置表单
        form.reset();
        
        // 恢复按钮状态
        const submitText = currentLang === 'zh' ? '发送消息' : 'Send Message';
        submitButton.textContent = submitText;
        submitButton.disabled = false;
        
        console.log('表单提交成功', Object.fromEntries(formData));
    }, 2000);
}

// 显示通知消息
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 设置样式
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// 辅助函数：平滑滚动到指定部分
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        console.log(`滚动到部分: ${sectionId}`);
    }
}

// 监听窗口大小变化
window.addEventListener('resize', function() {
    // 如果窗口大小超过768px，确保移动端菜单是关闭状态
    if (window.innerWidth > 768) {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// 监听滚动事件 - 添加导航栏阴影效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
    }
});

// 添加CSS动画类
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out;
    }
    
    .error {
        border-color: #e74c3c !important;
    }
    
    .notification {
        font-family: 'Arial', 'Microsoft YaHei', sans-serif;
        font-size: 0.9rem;
    }
`;
document.head.appendChild(style);

console.log('个人作品集网站JavaScript初始化完成');