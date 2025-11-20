window.setupMenuCollapse = function () {
    document.querySelectorAll(".toggle-button").forEach(button => {
        button.addEventListener("click", function (e) {
            e.stopPropagation(); // ป้องกันไม่ให้ document click ทำงาน

            const currentMenu = this.closest(".menu-section").querySelector(".menu-items");
            const isOpen = currentMenu.classList.contains("expanded");

            // ซ่อนเมนูทั้งหมดก่อน
            document.querySelectorAll(".menu-items").forEach(menu => {
                menu.classList.remove("expanded");
            });

            // เปิดเมนูที่คลิกถ้ายังไม่เปิด
            if (!isOpen) {
                currentMenu.classList.add("expanded");
            }
        });
    });

    document.addEventListener("click", function () {
        document.querySelectorAll(".menu-items").forEach(menu => {
            menu.classList.remove("expanded");
        });
    });
};


window.registerClickOutside = (menuId, dotNetHelper) => {
    const handler = (event) => {
        const menu = document.getElementById(menuId);
        if (menu && !menu.contains(event.target)) {
            dotNetHelper.invokeMethodAsync('CloseMenu');
        }
    };
    document.addEventListener('click', handler);

    return {
        dispose: () => {
            document.removeEventListener('click', handler);
        }
    };
};
