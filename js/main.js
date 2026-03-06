document.addEventListener('DOMContentLoaded', function() {
    // Выбор модификаций
    document.querySelectorAll('.card__mod-list').forEach(function(list) {
        list.addEventListener('click', function(e) {
            const targetItem = e.target.closest('.card__mod-item');
            if (!targetItem) return;

            list.querySelectorAll('.card__mod-item').forEach(function(item) {
                item.classList.remove('card__mod-item--active');
            });

            targetItem.classList.add('card__mod-item--active');

            const price = targetItem.dataset.price;
            const priceMeter = targetItem.dataset.priceMeter;

            if (price && priceMeter) {
                const card = targetItem.closest('.card');
                if (card) {
                    const priceEl = card.querySelector('.card__price');
                    const perMeterEl = card.querySelector('.card__price-per-meter');
                    if (priceEl) priceEl.textContent = formatPrice(price) + '\u00A0₽';
                    if (perMeterEl) perMeterEl.textContent = formatPrice(priceMeter) + '\u00A0₽';
                }
            }
        });
    });

    // Кнопка лайк
    document.querySelectorAll('.card__like').forEach(function(likeButton) {
        likeButton.addEventListener('click', function(e) {
            e.stopPropagation();

            const countSpan = likeButton.querySelector('.card__like-count');
            if (!countSpan) return;

            let currentCount = parseInt(countSpan.textContent, 10);
            if (isNaN(currentCount)) currentCount = 0;

            if (likeButton.classList.contains('card__like--liked')) {
                likeButton.classList.remove('card__like--liked');
                countSpan.textContent = currentCount - 1;
            } else {
                likeButton.classList.add('card__like--liked');
                countSpan.textContent = currentCount + 1;
            }
        });
    });

    // Клик по карточке
    document.querySelectorAll('.card').forEach(function(card) {
        card.addEventListener('click', function(e) {
            const interactiveSelectors = [
                '.card__slider-prev-button',
                '.card__slider-next-button',
                '.card__zoom-button',
                '.card__mod-item',
                '.card__like',
                '.card__button',
                '.card__cta',
                '.card__slider-pagination',
            ].join(',');

            if (e.target.closest(interactiveSelectors)) return;

            window.open('/card', '_blank');
        });
    });

    // форматирование цены
    function formatPrice(value) {
        return String(value).replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    }
});