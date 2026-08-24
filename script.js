// imposter.html සඳහා සිද්ධිය - කාඩ් එක ක්ලික් කිරීමෙන් පමණක් යයි
document.addEventListener('DOMContentLoaded', function () {
    const imposterCard = document.getElementById('imposterCard');

    // කාඩ් එක ක්ලික් කිරීම
    if (imposterCard) {
        imposterCard.addEventListener('click', function () {
            window.location.href = 'imposter.html';
        });
    }

    // වසර ස්වයංක්‍රීයව යාවත්කාලීන කිරීම
    const yearSpans = document.querySelectorAll('#year-display, #copy-year');
    const currentYear = new Date().getFullYear();

    yearSpans.forEach(function (span) {
        if (span) {
            span.textContent = currentYear;
        }
    });
});