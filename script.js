// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化主题
    initTheme();
    // 初始化导航栏滚动效果
    initNavbarScroll();
    // 初始化汉堡菜单
    initHamburger();
    // 初始化主题切换按钮
    initThemeToggle();
    // 初始化图片懒加载
    initLazyLoad();
    // 初始化技能进度条动画
    initSkillBars();
    // 初始化表单验证
    initFormValidation();
    // 初始化作品集筛选
    initPortfolioFilter();
    // 初始化作品集弹窗
    initPortfolioModal();
    // 初始化报价展开功能
    initPricingToggle();
});

// 初始化主题（在DOM加载前执行以避免闪烁）
(function initThemeEarly() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
})();

// 初始化主题
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    updateThemeIcon(theme);
}

// 初始化导航栏滚动效果
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// 初始化汉堡菜单
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // 点击导航链接后关闭菜单
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// 初始化主题切换按钮
function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

// 更新主题图标
function updateThemeIcon(theme) {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    
    if (theme === 'dark') {
        toggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
    } else {
        toggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
}

// 初始化图片懒加载
function initLazyLoad() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// 初始化技能进度条动画
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const barObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.dataset.width;
                bar.style.width = width;
                observer.unobserve(bar);
            }
        });
    }, {
        threshold: 0.3
    });

    skillBars.forEach(bar => {
        barObserver.observe(bar);
    });
}

// 初始化表单验证
function initFormValidation() {
    const form = document.querySelector('form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            const errorElement = field.nextElementSibling;
            
            if (!field.value.trim()) {
                isValid = false;
                if (errorElement && errorElement.classList.contains('form-error')) {
                    errorElement.style.display = 'block';
                }
            } else {
                if (errorElement && errorElement.classList.contains('form-error')) {
                    errorElement.style.display = 'none';
                }
            }
            
            // 邮箱验证
            if (field.type === 'email' && field.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value)) {
                    isValid = false;
                    if (errorElement && errorElement.classList.contains('form-error')) {
                        errorElement.textContent = '请输入有效的邮箱地址';
                        errorElement.style.display = 'block';
                    }
                }
            }
        });
        
        if (isValid) {
            showSuccessModal();
            form.reset();
        }
    });
}

// 显示成功提示弹窗
function showSuccessModal() {
    const successModal = document.querySelector('.success-modal');
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay active';
    document.body.appendChild(overlay);
    
    if (successModal) {
        successModal.classList.add('active');
        
        setTimeout(() => {
            successModal.classList.remove('active');
            overlay.remove();
        }, 3000);
    }
}

// 初始化作品集筛选
function initPortfolioFilter() {
    const filters = document.querySelectorAll('.filter-btn');
    const works = document.querySelectorAll('.work-item');
    
    if (!filters.length || !works.length) return;

    filters.forEach(filter => {
        filter.addEventListener('click', function() {
            // 移除所有按钮的active类
            filters.forEach(f => f.classList.remove('active'));
            // 添加当前按钮的active类
            this.classList.add('active');
            
            const category = this.dataset.category;
            
            works.forEach(work => {
                if (category === 'all' || work.dataset.category === category) {
                    work.style.display = 'block';
                    setTimeout(() => {
                        work.style.opacity = '1';
                    }, 50);
                } else {
                    work.style.opacity = '0';
                    setTimeout(() => {
                        work.style.display = 'none';
                    }, 400);
                }
            });
        });
    });
}

// 初始化作品集弹窗
function initPortfolioModal() {
    const workCards = document.querySelectorAll('.work-card');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modal = document.querySelector('.modal');
    
    if (!workCards.length || !modalOverlay || !modal) return;

    workCards.forEach(card => {
        card.addEventListener('click', function() {
            const workId = this.dataset.workId;
            const workData = getWorkData(workId);
            
            if (workData) {
                modal.querySelector('.modal-image').src = workData.image;
                modal.querySelector('.modal h3').textContent = workData.title;
                modal.querySelector('.modal .category').textContent = workData.category;
                modal.querySelector('.modal .description').innerHTML = workData.description;
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // 关闭弹窗
    const closeBtn = document.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeModal);
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // ESC键关闭弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}

// 关闭弹窗
function closeModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// 作品数据
function getWorkData(id) {
    const works = {
        'work1': {
            title: '品牌视觉识别系统',
            category: '品牌视觉设计',
            image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=modern%20minimalist%20brand%20identity%20design%20mockup%20with%20business%20cards%20letterhead%20and%20logo%20on%20clean%20background&image_size=landscape_16_9',
            description: '<strong>创作时间：</strong>2024年3月<br><br><strong>项目背景：</strong>为一家科技初创公司打造完整的品牌视觉识别系统，包括品牌标志、标准色、字体规范及各类应用物料设计。<br><br><strong>设计思路：</strong>以科技感与简约美学为核心，采用渐变蓝色为主色调，传达专业、创新的品牌形象。标志设计融合了字母与几何图形，形成独特的视觉记忆点。<br><br><strong>使用工具：</strong>Adobe Illustrator、Adobe Photoshop、Figma'
        },
        'work2': {
            title: '产品发布会海报',
            category: '商业海报设计',
            image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=creative%20product%20launch%20event%20poster%20design%20with%20modern%20typography%20and%20abstract%20shapes&image_size=landscape_16_9',
            description: '<strong>创作时间：</strong>2024年5月<br><br><strong>项目背景：</strong>为某电子产品发布会设计系列宣传海报，需突出产品特点与活动氛围。<br><br><strong>设计思路：</strong>采用深色背景配合霓虹光效，营造科技感与未来感。通过动态的线条和几何图形表现产品的创新特性，整体视觉冲击力强。<br><br><strong>使用工具：</strong>Adobe Photoshop、Adobe Illustrator'
        },
        'work3': {
            title: '电商App界面设计',
            category: 'UI界面设计',
            image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=modern%20e-commerce%20mobile%20app%20UI%20design%20with%20clean%20interface%20and%20shopping%20features&image_size=landscape_16_9',
            description: '<strong>创作时间：</strong>2024年6月<br><br><strong>项目背景：</strong>为电商平台设计全新的移动端应用界面，提升用户购物体验。<br><br><strong>设计思路：</strong>采用卡片式布局，注重留白与视觉层次。主色调选用温暖的橙色，增强购物的愉悦感。交互设计简洁直观，提升用户操作效率。<br><br><strong>使用工具：</strong>Figma、Adobe XD'
        },
        'work4': {
            title: '自然风景插画',
            category: '手绘插画设计',
            image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=beautiful%20hand%20drawn%20landscape%20illustration%20with%20mountains%20forest%20and%20river%20in%20soft%20pastel%20colors&image_size=landscape_16_9',
            description: '<strong>创作时间：</strong>2024年4月<br><br><strong>项目背景：</strong>为旅游品牌设计系列风景插画，用于品牌宣传与产品包装。<br><br><strong>设计思路：</strong>采用手绘风格，色彩柔和自然，展现大自然的宁静与美好。画面层次丰富，从前景到背景逐步递进，营造沉浸式视觉体验。<br><br><strong>使用工具：</strong>Procreate、Adobe Photoshop'
        },
        'work5': {
            title: '企业画册设计',
            category: '品牌视觉设计',
            image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=professional%20corporate%20brochure%20design%20layout%20with%20clean%20typography%20and%20modern%20grid&image_size=landscape_16_9',
            description: '<strong>创作时间：</strong>2024年2月<br><br><strong>项目背景：</strong>为金融企业设计年度宣传画册，展示企业实力与服务内容。<br><br><strong>设计思路：</strong>采用极简风格，大量留白突出内容重点。使用蓝灰色调传达专业、可信赖的企业形象。版式设计严谨有序，信息层级清晰。<br><br><strong>使用工具：</strong>Adobe InDesign、Adobe Photoshop'
        },
        'work6': {
            title: '音乐节主题海报',
            category: '商业海报设计',
            image: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=vibrant%20music%20festival%20poster%20design%20with%20dynamic%20colors%20and%20creative%20typography&image_size=landscape_16_9',
            description: '<strong>创作时间：</strong>2024年7月<br><br><strong>项目背景：</strong>为夏季音乐节设计主题海报，吸引年轻受众参与。<br><br><strong>设计思路：</strong>采用大胆的撞色搭配，结合流动的曲线与几何图形，表现音乐的动感与活力。文字设计富有节奏感，与整体视觉风格相呼应。<br><br><strong>使用工具：</strong>Adobe Illustrator、Adobe Photoshop'
        }
    };
    
    return works[id];
}

// 初始化报价展开功能
function initPricingToggle() {
    const toggleBtn = document.querySelector('.pricing-toggle');
    const pricingContent = document.querySelector('.pricing-content');
    
    if (!toggleBtn || !pricingContent) return;

    toggleBtn.addEventListener('click', function() {
        pricingContent.classList.toggle('expanded');
        const icon = this.querySelector('.toggle-icon');
        if (pricingContent.classList.contains('expanded')) {
            icon.innerHTML = '−';
        } else {
            icon.innerHTML = '+';
        }
    });
}

// 添加渐显动画
document.addEventListener('DOMContentLoaded', function() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    fadeElements.forEach(el => {
        fadeObserver.observe(el);
    });
});

// 云朵悬停分裂和聚合效果（悬停2秒后分裂）
document.addEventListener('DOMContentLoaded', function() {
    const clouds = document.querySelectorAll('.cloud');
    let hoverTimer = null;
    
    clouds.forEach(cloud => {
        cloud.addEventListener('mouseenter', function() {
            // 如果正在分裂或聚合中，忽略
            if (this.classList.contains('splitting') || this.classList.contains('merging')) {
                return;
            }
            
            // 2秒后分裂
            hoverTimer = setTimeout(() => {
                const parts = this.querySelectorAll('.cloud-part');
                
                // 为每个部分设置随机分裂方向
                parts.forEach((part, index) => {
                    const angle = (index * 72) * (Math.PI / 180); // 每个部分间隔72度
                    const distance = 60 + Math.random() * 40; // 随机分裂距离
                    const splitX = Math.cos(angle) * distance;
                    const splitY = Math.sin(angle) * distance;
                    
                    // 设置CSS变量
                    part.style.setProperty('--split-x', `${splitX}px`);
                    part.style.setProperty('--split-y', `${splitY}px`);
                });
                
                // 添加分裂类
                this.classList.add('splitting');
                
                // 3秒后开始聚合
                setTimeout(() => {
                    // 移除分裂类
                    this.classList.remove('splitting');
                    
                    // 添加聚合类
                    this.classList.add('merging');
                    
                    // 聚合完成后移除聚合类
                    setTimeout(() => {
                        this.classList.remove('merging');
                        
                        // 重置CSS变量
                        const parts = this.querySelectorAll('.cloud-part');
                        parts.forEach(part => {
                            part.style.removeProperty('--split-x');
                            part.style.removeProperty('--split-y');
                        });
                    }, 1000); // 聚合动画持续1秒
                }, 3000); // 分裂状态持续3秒
                
                hoverTimer = null;
            }, 2000); // 悬停2秒后分裂
        });
        
        cloud.addEventListener('mouseleave', function() {
            // 如果还没触发分裂，清除定时器
            if (hoverTimer) {
                clearTimeout(hoverTimer);
                hoverTimer = null;
            }
        });
    });
});

// 星星鼠标悬停躲避效果
document.addEventListener('DOMContentLoaded', function() {
    const stars = document.querySelectorAll('.star');
    const heroBg = document.querySelector('.hero-bg-container');
    
    if (!heroBg) return;
    
    heroBg.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        stars.forEach(star => {
            const starRect = star.getBoundingClientRect();
            const starCenterX = starRect.left + starRect.width / 2;
            const starCenterY = starRect.top + starRect.height / 2;
            
            // 计算星星到鼠标的距离
            const distance = Math.sqrt(
                Math.pow(mouseX - starCenterX, 2) + 
                Math.pow(mouseY - starCenterY, 2)
            );
            
            // 如果鼠标靠近星星（200px范围内），让星星躲开
            if (distance < 200) {
                // 计算躲避方向（远离鼠标）
                const angle = Math.atan2(starCenterY - mouseY, starCenterX - mouseX);
                const escapeDistance = (200 - distance) / 5; // 根据距离计算躲避程度
                
                // 保存原始位置
                if (!star.dataset.originalX) {
                    star.dataset.originalX = '0';
                    star.dataset.originalY = '0';
                }
                
                const escapeX = Math.cos(angle) * escapeDistance;
                const escapeY = Math.sin(angle) * escapeDistance;
                
                star.classList.add('avoiding');
                star.style.transform = `translate(${escapeX}px, ${escapeY}px)`;
            } else {
                // 恢复原始位置
                star.classList.remove('avoiding');
                star.style.transform = '';
            }
        });
    });
    
    // 鼠标离开时恢复所有星星位置
    heroBg.addEventListener('mouseleave', function() {
        stars.forEach(star => {
            star.classList.remove('avoiding');
            star.style.transform = '';
        });
    });
});