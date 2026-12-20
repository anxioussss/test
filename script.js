/* ---------- 滚动显现动画 ---------- */
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); // 显现一次后不再观察
        }
    });
}, {
    threshold: 0.1
});
revealElements.forEach(el => {
    observer.observe(el);
});

/* ---------- 数字滚动计数 ---------- */
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10) || 0;
        let current = 0;
        const duration = 1200;
        const step = 16;
        const increment = target / (duration / step);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, step);
        statObserver.unobserve(el);
    });
}, { threshold: 0.6 });
document.querySelectorAll('.stat-num').forEach(el => statObserver.observe(el));

/* ---------- 返回顶部按钮 ---------- */
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 400);
});
toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Hero 轻微鼠标视差 ---------- */
const heroBg = document.querySelector('.hero-bg');
const hero = document.querySelector('.hero');
if (hero && heroBg) {
    hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 16;
        const y = (e.clientY / window.innerHeight - 0.5) * 16;
        heroBg.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
    });
    hero.addEventListener('mouseleave', () => {
        heroBg.style.transform = '';
    });
}
