import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Обязательный шаг: регистрируем плагин для скролла
gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. АНИМАЦИЯ ПОЯВЛЕНИЯ ТЕКСТА (ГЛАВНЫЙ ЭКРАН)
    // ==========================================
    gsap.from('.word', {
      duration: 1.2,
      y: 50,
      opacity: 0,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.2
    });

    // ==========================================
    // 2. АНИМАЦИЯ ДЕКОРАЦИЙ (ЗЕРНА И КОФЕ)
    // ==========================================
    let mm = gsap.matchMedia();

    // ЛОГИКА ДЛЯ ПК (Наведение мыши)
    mm.add("(min-width: 769px)", () => {
      gsap.set('.bean-1', { x: -300, y: -300 });
      gsap.set('.bean-2', { y: -300 });
      gsap.set('.bean-3', { x: -300, y: 400 });
      gsap.set('.bean-4', { y: 350 });
      gsap.set('.latte', { x: 500, opacity: 0 });

      const hoverTl = gsap.timeline({ paused: true });
      hoverTl.to('.bean-1', { x: 0, y: 0, rotation: 360, duration: 0.8, ease: 'back.out(1.2)' }, 0)
             .to('.bean-2', { x: 0, y: 0, rotation: -180, duration: 0.8, ease: 'back.out(1.2)' }, 0.1)
             .to('.bean-3', { x: 0, y: 0, rotation: 180, duration: 0.8, ease: 'back.out(1.2)' }, 0.2)
             .to('.bean-4', { x: 0, y: 0, rotation: -360, duration: 0.8, ease: 'back.out(1.2)' }, 0.3)
             .to('.latte', { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0);

      const title = document.querySelector('.hero__title');
      const playHover = () => hoverTl.play();
      const reverseHover = () => hoverTl.reverse();

      if (title) {
        title.addEventListener('mouseenter', playHover);
        title.addEventListener('mouseleave', reverseHover);
      }

      return () => {
        if (title) {
          title.removeEventListener('mouseenter', playHover);
          title.removeEventListener('mouseleave', reverseHover);
        }
      };
    });

    // ЛОГИКА ДЛЯ МОБАЙЛ (Автоматический вылет)
    mm.add("(max-width: 768px)", () => {
      gsap.set('.bean-1', { x: -100, y: -100 });
      gsap.set('.bean-2', { y: -100 });
      gsap.set('.bean-3', { x: -100, y: 100 });
      gsap.set('.bean-4', { y: 100 });
      gsap.set('.latte', { x: 200, opacity: 0 });

      const mobileTl = gsap.timeline({ delay: 1.5 });
      mobileTl.to('.bean-1', { x: 0, y: 0, rotation: 360, duration: 0.8, ease: 'back.out(1.2)' }, 0)
              .to('.bean-2', { x: 0, y: 0, rotation: -180, duration: 0.8, ease: 'back.out(1.2)' }, 0.1)
              .to('.bean-3', { x: 0, y: 0, rotation: 180, duration: 0.8, ease: 'back.out(1.2)' }, 0.2)
              .to('.bean-4', { x: 0, y: 0, rotation: -360, duration: 0.8, ease: 'back.out(1.2)' }, 0.3)
              .to('.latte', { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0);
    });

    // ==========================================
    // 3. АНИМАЦИЯ МЕНЮ ПРИ СКРОЛЛЕ
    // ==========================================
    
    // Анимация заголовка и разделительной линии
    gsap.from('.menu__title, .menu__divider', {
      scrollTrigger: {
        trigger: '.menu',
        start: 'top 80%', // Срабатывает, когда верх блока меню доходит до 80% высоты экрана
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.2
    });

    // Анимация самих карточек
    gsap.from('.menu__item', {
      scrollTrigger: {
        trigger: '.menu__grid',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      scale: 0.95,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.15
    });

  });
}