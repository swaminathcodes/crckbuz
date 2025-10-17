let bar = document.querySelector('#thumburger');

let sidemenu = document.querySelector('.container header nav>ul .item-2');


let close = document.querySelector('.fa-xmark');

bar.addEventListener('click', () => {

    document.body.classList.add('no-scroll');

    sidemenu.classList.add('active');
})

close.addEventListener('click', () => {
    sidemenu.classList.remove('active')
    document.body.classList.remove('no-scroll');

})