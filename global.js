// 初始化悬浮按钮点击事件
document.addEventListener('DOMContentLoaded', () => {
    // WhatsApp按钮（替换为实际号码）
    const whatsappBtn = document.querySelector('.whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            window.open('https://api.whatsapp.com/send?phone=你的WhatsApp号码', '_blank');
        });
    }

    // 邮箱按钮（替换为实际邮箱）
    const emailBtn = document.querySelector('.email-btn');
    if (emailBtn) {
        emailBtn.addEventListener('click', () => {
            window.open('mailto:你的邮箱地址', '_blank');
        });
    }

    // 初始化下拉框功能
    initDropdownMenus();
});

// 下拉框初始化函数
function initDropdownMenus() {
    // PC端：JavaScript控制，确保稳定的悬停体验
    if (window.innerWidth > 768) {
        initPCDropdowns();
    }
}

// PC端下拉框控制
function initPCDropdowns() {
    document.querySelectorAll('.nav-item').forEach(navItem => {
        const dropdown = navItem.querySelector('.dropdown-content');
        if (!dropdown) return;

        let hoverTimer;
        let isHovering = false;
        let isVisible = false;

        // 显示下拉框
        function showDropdown() {
            if (isVisible) return;
            isVisible = true;
            dropdown.style.opacity = '1';
            dropdown.style.visibility = 'visible';
            dropdown.style.pointerEvents = 'auto';

            // 确保transform保持稳定
            if (window.innerWidth <= 1024) {
                dropdown.style.transform = 'translateX(0)';
                dropdown.style.left = '0';
            } else {
                dropdown.style.transform = 'translateX(-50%)';
                dropdown.style.left = '50%';
            }
        }

        // 隐藏下拉框
        function hideDropdown() {
            if (!isVisible) return;
            isVisible = false;
            dropdown.style.opacity = '0';
            dropdown.style.visibility = 'hidden';
            dropdown.style.pointerEvents = 'none';

            // 保持transform不变，只改变透明度和可见性
        }

        // 鼠标进入导航项
        navItem.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimer);
            isHovering = true;
            showDropdown();
        });

        // 鼠标离开导航项
        navItem.addEventListener('mouseleave', (e) => {
            // 检查鼠标是否移动到下拉框
            const rect = dropdown.getBoundingClientRect();
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            if (mouseX >= rect.left && mouseX <= rect.right &&
                mouseY >= rect.top && mouseY <= rect.bottom) {
                return; // 鼠标在下拉框内，不隐藏
            }

            isHovering = false;
            hoverTimer = setTimeout(() => {
                if (!isHovering) {
                    hideDropdown();
                }
            }, 200);
        });

        // 鼠标进入下拉框
        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimer);
            isHovering = true;
        });

        // 鼠标离开下拉框
        dropdown.addEventListener('mouseleave', () => {
            isHovering = false;
            hoverTimer = setTimeout(() => {
                hideDropdown();
            }, 200);
        });

        // 点击下拉框选项时关闭下拉框
        dropdown.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                hideDropdown();
                isHovering = false;
            }
        });
    });
}

// 汉堡菜单交互
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');

    // 汉堡菜单点击事件
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // 移动端下拉菜单处理
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();

                const parentItem = trigger.closest('.nav-item');
                const dropdown = trigger.nextElementSibling;

                if (!parentItem || !dropdown) return;

                // 关闭其他下拉框
                document.querySelectorAll('.nav-item').forEach(item => {
                    if (item !== parentItem) {
                        item.classList.remove('mobile-dropdown-active');
                    }
                });

                // 切换当前下拉框
                parentItem.classList.toggle('mobile-dropdown-active');
            }
        });
    });

    // 窗口大小变化时的重置
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            // 重置所有移动端下拉框状态
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.remove('mobile-dropdown-active');
            });
            // 重新初始化PC端下拉框
            initPCDropdowns();
        } else {
            // 移动端时重置所有下拉框样式
            document.querySelectorAll('.dropdown-content').forEach(dropdown => {
                dropdown.style.removeProperty('opacity');
                dropdown.style.removeProperty('visibility');
                dropdown.style.removeProperty('pointer-events');
                dropdown.style.removeProperty('transform');
            });
        }
    });

    // 点击外部关闭菜单
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-links') && !e.target.closest('.hamburger-menu')) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            // 关闭所有移动端下拉框
            if (window.innerWidth <= 768) {
                document.querySelectorAll('.nav-item').forEach(item => {
                    item.classList.remove('mobile-dropdown-active');
                });
            }
        }
    });
});

// 滚动时关闭移动端下拉框
window.addEventListener('scroll', () => {
    if (window.innerWidth <= 768) {
        // 关闭所有移动端下拉框
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('mobile-dropdown-active');
        });
    }
});

document.querySelectorAll('.magnifier-container').forEach(container => {
    container.addEventListener('mousemove', (e) => {
        const glass = e.currentTarget.querySelector('.magnifier-glass');
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        glass.style.left = `${x - 100}px`;
        glass.style.top = `${y - 100}px`;
        glass.style.backgroundPosition = `-${x*1.5 - 100}px -${y*1.5 - 100}px`;
    });
});

// 新增画廊交互逻辑
// 优化后的交互逻辑
document.querySelectorAll('.zoom-target').forEach(img => {
    img.addEventListener('click', function() {
        const overlay = document.querySelector('.zoom-overlay');
        const zoomedImg = document.querySelector('.zoomed-image');
        const lens = document.querySelector('.zoom-lens');
        
        overlay.style.display = 'block';
        zoomedImg.src = this.dataset.zoomSrc;

        // 桌面端优化
        if (window.innerWidth > 768) {
            let animationFrame;
            const moveHandler = (e) => {
                cancelAnimationFrame(animationFrame);
                animationFrame = requestAnimationFrame(() => {
                    const imgRect = zoomedImg.getBoundingClientRect();
                    const x = Math.min(Math.max(e.clientX - imgRect.left, 0), imgRect.width);
                    const y = Math.min(Math.max(e.clientY - imgRect.top, 0), imgRect.height);
                    
                    const bgX = -(x * (zoomedImg.naturalWidth / imgRect.width) - 100);
                    const bgY = -(y * (zoomedImg.naturalHeight / imgRect.height) - 100);
                    
                    lens.style.transform = `translate(${x - 100}px, ${y - 100}px)`;
                    lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
                });
            };
            
            zoomedImg.addEventListener('mousemove', moveHandler);
            overlay.addEventListener('mouseleave', () => {
                zoomedImg.removeEventListener('mousemove', moveHandler);
                cancelAnimationFrame(animationFrame);
            });
        }
    });
});

// 关闭功能
document.querySelector('.zoom-close').addEventListener('click', () => {
    document.querySelector('.zoom-overlay').style.display = 'none';
});

// 页眉滚动效果
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});
    