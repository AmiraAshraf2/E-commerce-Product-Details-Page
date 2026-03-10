const colorsOption = document.querySelectorAll('.color-option');
const colors = document.querySelectorAll('.color');

const sizes = document.querySelectorAll('.product-size');

const productNum = document.getElementById('product-numer');
const increaseBtn = document.getElementById('up');
const decreaseBtn = document.getElementById('down');

colors.forEach(color => {
    color.addEventListener('click', () => {

        colorsOption.forEach(c => c.classList.remove('selected-color-div'));
        colors.forEach(c => c.classList.remove('selected-color'));

        color.classList.add('selected-color');

        color.parentElement.classList.add('selected-color-div');
    });
});

sizes.forEach(size => {
    size.addEventListener('click', () => {

        sizes.forEach(c => c.classList.remove('selected-product-size'));

        size.classList.add('selected-product-size');
    });
});

increaseBtn.addEventListener('click', () => {
    productNum.innerHTML = Number(productNum.innerHTML) + 1;
});


decreaseBtn.addEventListener('click', () => {
    let current = Number(productNum.innerHTML);

    if (current > 0) {
        productNum.innerHTML = current - 1;
    }
});