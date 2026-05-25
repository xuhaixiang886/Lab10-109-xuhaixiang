window.onload = function () {
    const STEP = 0.8;
    const INTERVAL = 25;
    const CHANGE_DIR_TIME = 30000;

    let carousels = [
        document.getElementById("carousel1"),
        document.getElementById("carousel2"),
        document.getElementById("carousel3")
    ];

    let items = [];

    carousels.forEach(wrap => {
        items.push({
            wrap: wrap,
            offset: 0,
            dir: 1
        });
    });

    setInterval(() => {
        items.forEach(it => it.dir *= -1);
    }, CHANGE_DIR_TIME);

    setInterval(() => {
        items.forEach(it => {
            it.offset += it.dir * STEP;
            it.wrap.style.transform = `translateX(${-it.offset}px)`;
        });
    }, INTERVAL);
};