// ===== КНИЖКА-АЛЬБОМ (для тетради с кликом по страницам) =====
const book = document.getElementById("book");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (book && prevBtn && nextBtn) {
    const papers = Array.from(document.querySelectorAll(".paper"));
    let currentPage = 0;

    // Функция для расстановки слоёв
    function updateZIndexes() {
        papers.forEach((paper, index) => {
            if (index < currentPage) {
                paper.style.zIndex = index; // перевёрнутые — внизу
            } else {
                paper.style.zIndex = papers.length - index; // неперевёрнутые — сверху
            }
        });
    }

    function updateButtons() {
        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === papers.length;
    }

    // Вперед
    function goNext() {
        if (currentPage < papers.length) {
            if (currentPage === 0) book.classList.add("is-open");
            papers[currentPage].classList.add("turned");
            currentPage++;
            updateZIndexes();
            updateButtons();
        }
    }

    // Назад
    function goPrev() {
        if (currentPage > 0) {
            currentPage--;
            papers[currentPage].classList.remove("turned");
            if (currentPage === 0) book.classList.remove("is-open");
            updateZIndexes();
            updateButtons();
        }
    }

    // Кнопки
    nextBtn.addEventListener("click", goNext);
    prevBtn.addEventListener("click", goPrev);

    // Клик по самой книге (или по правой/левой части)
    book.addEventListener("click", function(e) {
        // Игнорируем клики по кнопкам
        if (e.target.closest('.book-controls')) return;

        // Определяем, куда кликнули: левая половина (назад) или правая (вперед)
        const bookRect = book.getBoundingClientRect();
        const clickX = e.clientX - bookRect.left;
        const isLeftHalf = clickX < bookRect.width / 2;

        // Если книга открыта:
        if (currentPage > 0) {
            if (isLeftHalf) {
                goPrev(); // клик по левой — назад
            } else {
                goNext(); // клик по правой — вперед
            }
        } else {
            // Если закрыта, любой клик открывает
            goNext();
        }
    });

    // Инициализация
    updateZIndexes();
    updateButtons();
}