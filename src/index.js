// index.js
import "./styles.css";
import { onHomeBtnClick } from "./home"

document.addEventListener('DOMContentLoaded', () => {
    onHomeBtnClick();
    // 1) Reveal on scroll
    const toReveal = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target); // reveal once
            }
        });
    }, { root: null, threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    toReveal.forEach(el => io.observe(el));

    // 2) Header lift shadow on scroll
    const header = document.querySelector('header');
    const setLift = () => header.classList.toggle('elevated', window.scrollY > 4);
    setLift();
    window.addEventListener('scroll', setLift, { passive: true });
});
