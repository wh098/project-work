// 中国剑术介绍页面脚本
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动效果
    const links = document.querySelectorAll('nav a');
    
    for (const link of links) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // 考虑固定导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // 图片悬停效果
    const swordImages = document.querySelectorAll('.sword-item img');
    
    swordImages.forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // 页面滚动时的标题效果
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // 添加剑术名言轮播功能
    const quotes = [
        "剑术之道，在于修身养性。",
        "剑即是心，心即是剑。",
        "以静制动，以柔克刚。",
        "剑术无他，唯手熟尔。",
        "习剑先修德，德高剑自威。"
    ];
    
    let currentQuoteIndex = 0;
    
    function showNextQuote() {
        // 为标题区域添加引言效果
        const introTitle = document.querySelector('#introduction h2');
        if (introTitle) {
            introTitle.textContent = `中国剑术概述 - "${quotes[currentQuoteIndex]}"`;
            currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        }
    }
    
    // 每隔10秒切换一次引言
    setInterval(showNextQuote, 10000);
    
    // 初始显示第一个引言
    if (document.querySelector('#introduction h2')) {
        document.querySelector('#introduction h2').textContent = `中国剑术概述 - "${quotes[currentQuoteIndex]}"`;
    }
    
    // 添加剑术技法说明弹窗功能
    const techniqueItems = document.querySelectorAll('#techniques li');
    
    techniqueItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const technique = this.querySelector('strong').textContent;
            const description = this.textContent.substring(technique.length + 2);
            alert(`技法名称: ${technique}\n详细说明: ${description}`);
        });
    });
});