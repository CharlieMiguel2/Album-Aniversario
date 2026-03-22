document.addEventListener("DOMContentLoaded", () => {
    const audios = document.querySelectorAll(".lazy-audio");

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const audio = entry.target;
                const source = audio.querySelector("source[data-src]");

                if (source) {
                    source.src = source.dataset.src;
                    source.removeAttribute("data-src");
                    audio.load(); // empieza la descarga
                }

                obs.unobserve(audio);
            }
        });
    }, { threshold: 0.1 });

    audios.forEach(audio => observer.observe(audio));
});
