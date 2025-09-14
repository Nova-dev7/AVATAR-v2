(() => {
    const btn = document.querySelector("[data-menu-btn]");
    const menu = document.querySelector("[data-menu]");
    const cursor = document.querySelector('.cursor');
    const buttons = document.querySelectorAll('.magnet-btn');
    const myMenu = document.getElementById('myMenu');

    if (!btn || !menu) return;

    let isOpen = false;
    let currentAnim = null;
    let customMenuActive = false;

    menu.style.display = "none";
    menu.style.transformOrigin = "top center";
    menu.setAttribute("aria-hidden", "true");

    window.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        let onButton = false;

        for (const b of buttons) {
            const rect = b.getBoundingClientRect();
            if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                const size = Math.max(rect.width, rect.height) + 20;

                cursor.style.setProperty('--size', size + 'px');

                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                cursor.style.transform = `translate(${centerX}px, ${centerY}px) translate(-50%, -50%)`;
                onButton = true;
                break;
            }
        }

        if (!onButton) {
            cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        }

        cursor.classList.toggle('on-button', onButton);

    });
    document.addEventListener('contextmenu', (e) => {
        if (!customMenuActive) {
            e.preventDefault();
            showMenu(e.clientX, e.clientY);
            customMenuActive = true;
        } else {
            hideMenu();
            customMenuActive = false;
        }
    });
    document.addEventListener('click', hideMenu);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideMenu();
    });

    function showMenu(x, y) {
        myMenu.style.left = x + 'px';
        myMenu.style.top = y + 'px';
        myMenu.style.display = 'block';
    }

    function hideMenu() {
        myMenu.style.display = 'none';
        customMenuActive = false;
    }

    function disableScroll() {
        document.body.style.overflow = "hidden";
        document.addEventListener("touchmove", preventScroll, { passive: false });
    }

    function enableScroll() {
        document.body.style.overflow = "";
        document.removeEventListener("touchmove", preventScroll, { passive: false });
    }

    function preventScroll(e) {
        e.preventDefault();
    }

    function animateOpen() {
        currentAnim?.cancel();
        menu.style.display = "flex";
        currentAnim = menu.animate(
            [
                { opacity: 0, transform: "translateY(-12px)" },
                { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 200, easing: "cubic-bezier(.22,.61,.36,1)" }
        );
        currentAnim.onfinish = () => {
            currentAnim = null;
            menu.style.opacity = "1";
            menu.style.transform = "translateY(0)";
        };
    }

    function animateClose() {
        currentAnim?.cancel();
        currentAnim = menu.animate(
            [
                { opacity: 1, transform: "translateY(0)" },
                { opacity: 0, transform: "translateY(-12px)" }
            ],
            { duration: 160, easing: "cubic-bezier(.22,.61,.36,1)" }
        );
        currentAnim.onfinish = () => {
            currentAnim = null;
            menu.style.display = "none";
            menu.style.opacity = "0";
            menu.style.transform = "translateY(-12px)";
        };
    }

    function openMenu() {
        if (isOpen) return;
        isOpen = true;
        btn.setAttribute("aria-expanded", "true");
        menu.setAttribute("aria-hidden", "false");
        animateOpen();
        document.addEventListener("click", handleClickOutside);
        document.addEventListener("keydown", handleEsc);
    }

    function closeMenu() {
        if (!isOpen) return;
        isOpen = false;
        btn.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-hidden", "true");
        animateClose();
        document.removeEventListener("click", handleClickOutside);
        document.removeEventListener("keydown", handleEsc);
    }

    function toggleMenu() {
        isOpen ? closeMenu() : openMenu();
    }

    function handleClickOutside(e) {
        const clickedInside = menu.contains(e.target) || btn.contains(e.target);
        if (!clickedInside) closeMenu();
    }

    function handleEsc(e) {
        if (e.key === "Escape") closeMenu();
    }

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    menu.addEventListener("click", (e) => {
        const item = e.target.closest("[data-menu-item]");
        if (item) closeMenu();
    });
})();
