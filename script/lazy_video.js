document.addEventListener("DOMContentLoaded", () => {
    const videos = document.querySelectorAll(".lazy-video");

    const cargarVideo = (video) => {
        const source = video.querySelector("source");

        if (source && source.dataset.src) {
            source.src = source.dataset.src;
            source.removeAttribute("data-src");
            video.load(); // inicia la descarga del video
        }
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                cargarVideo(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.25
    });

    videos.forEach(video => observer.observe(video));
});
