document.addEventListener("DOMContentLoaded", () => {
    // 1. වත්මන් වසර automatically update කිරීම (2026 -> 2027...)
    const currentYear = new Date().getFullYear();
    const yearDisplay = document.getElementById("year-display");
    const copyYear = document.getElementById("copy-year");

    if (yearDisplay) yearDisplay.textContent = currentYear;
    if (copyYear) copyYear.textContent = currentYear;

    // 2. Cards / Pages ලැයිස්තුව
    const items = [
        { cardId: "imposterCard", page: "imposter.html" },
        { cardId: "qrcodeCard", page: "qrcode.html" }
    ];

    // 3. Click event එකෙන් අදාළ HTML page එකට යොමු කිරීම
    items.forEach(({ cardId, page }) => {
        const card = document.getElementById(cardId);
        if (card) {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                window.location.href = page;
            });
        }
    });
});
