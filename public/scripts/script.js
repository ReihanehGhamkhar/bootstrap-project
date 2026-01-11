const dots = document.getElementById("dots");
const moreText = document.getElementById("more");
const btn = document.getElementById("seeMoreBtn");

btn.addEventListener("click", function () {
    const isHidden = moreText.classList.contains("d-none");

    if (isHidden) {
        // نمایش متن کامل
        dots.style.display = "none";
        moreText.classList.remove("d-none");
        btn.textContent = "SEE LESS";
    } else {
        // مخفی کردن متن
        dots.style.display = "inline";
        moreText.classList.add("d-none");
        btn.textContent = "SEE MORE";
    }
});

