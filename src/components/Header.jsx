import { useEffect } from "react";

export const Header = ({ onNavigate }) => {

    const navigate = (page) => {
        if (onNavigate) {
            onNavigate(page);
        } else {
            window.location.hash = page === 'home' ? '' : `#/${page}`;
        }
    };

    useEffect(() => {
        const header = document.querySelector('header');
        const logo = document.querySelector(".logo img");

        const minLogo = 4;
        const maxLogo = 15;
        const initialTranslate = 10;
        const scrollTranslate = 0;
        const SCROLL_RANGE = 300;

        let ticking = false;

        function updateStyles() {
            if (!header || !logo) return;
            if (window.scrollY > 150) {
                header.classList.add("scrolled")
                header.style.boxShadow = "1px 1px 1px var(--color-base-700)"
            } else {
                header.classList.remove("scrolled")
                header.style.boxShadow = "0 0 0 transparent";
            }

            const scrollProgress = Math.min(window.scrollY / SCROLL_RANGE, 1);
            const logoHeight = maxLogo - (maxLogo - minLogo) * scrollProgress;
            const translate = initialTranslate - (initialTranslate - scrollTranslate) * scrollProgress;

            logo.style.height = `${logoHeight}rem`;
            logo.style.transform = `translateY(${translate}rem)`;
            
            ticking = false;
        }

        function handleScroll() {
            if (!ticking) {
                window.requestAnimationFrame(updateStyles);
                ticking = true;
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })

        updateStyles();

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <header className="w-full max-h-[8vh] p-2 bg-white text-black dark:bg-black dark:text-white fixed inset-0 z-10000">
            <div className="container mx-auto flex justify-between items-start">
                <div className="logo cursor-pointer" onClick={() => navigate('home')}>
                    <img src="/images/sites/logo.png" alt="Klyvora" className="h-[15rem]" />
                </div>
                <div className="signup-btns p-2 flex gap-4 items-center">
                    <button 
                        type="button" 
                        onClick={() => navigate('login')} 
                        className="bg-brand-500 hover:bg-brand-600 transition-colors cursor-pointer py-2 px-6 sm:px-8 rounded-full text-base sm:text-lg font-bold text-white shadow-sm hover:shadow"
                    >
                        Signin
                    </button>
                    <button 
                        type="button" 
                        onClick={() => navigate('register')} 
                        className="bg-action-500 hover:bg-action-600 transition-colors cursor-pointer py-2 px-6 sm:px-8 rounded-full text-base sm:text-lg font-bold text-base-950 shadow-sm hover:shadow"
                    >
                        Signup
                    </button>
                </div>
            </div>
        </header>
    );
};
