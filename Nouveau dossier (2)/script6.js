let stars = document .getElementById('stars');
let moon = document .getElementById('moon');
let mountains3 = document .getElementById('mountain3');
let mountains4 = document .getElementById('mountain4');
let river5 = document .getElementById('river');
let boat6 = document .getElementById('boat');
let benbakir = document .querySelector('.nouvil');
window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 3 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.2 + 'px';
    moon.style.top = value * 3 + 'px';
    river5.style.top = value * 3 + 'px';
    boat6.style.top = value  + 'px';
    boat6.style.left = value * 3 + 'px';
    nouvil.style.fontsize = value * 3 + 'px';
    if(scrollY>=67){null.style.fontsize = 67 + 'px'; nouvil.style.fontsize='fixed'                          }

}
