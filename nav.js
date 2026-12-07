(() => {
    const d = document.querySelector(".dock"); if (!d) return;
    const links = [...d.querySelectorAll("a")], act = d.querySelector("a.hi"), s = document.createElement("span"); s.className = "slide"; d.prepend(s);
    function go(a) {
        links.forEach(l => l.classList.toggle("on", l === a)); if (!a) { s.style.opacity = 0; return }
        s.style.opacity = 1; s.style.left = a.offsetLeft + "px"; s.style.width = a.offsetWidth + "px"; s.style.background = a === act ? "var(--peach)" : "var(--yellow)"
    }
    links.forEach(l => { l.addEventListener("mouseenter", () => go(l)); l.addEventListener("focus", () => go(l)) });
    d.addEventListener("mouseleave", () => go(act)); d.addEventListener("focusout", () => go(act));
    addEventListener("resize", () => go(act));
    s.style.transition = "none"; go(act); requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transition = "" }));
    if (document.fonts) document.fonts.ready.then(() => { s.style.transition = "none"; go(act); requestAnimationFrame(() => { s.style.transition = "" }) });
})();
