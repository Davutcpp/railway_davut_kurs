
const slides = document.querySelectorAll('.slide');
let current = 0;

setInterval(()=>{
slides[current].classList.remove('active');
current = (current + 1) % slides.length;
slides[current].classList.add('active');
},4000);

const dropdownBtn = document.querySelector('.dropdown-btn');
const dropdownMenu = document.querySelector('.dropdown-menu');

dropdownBtn.addEventListener('click',()=>{
dropdownMenu.classList.toggle('show');
});

const translations = {
ru:{
home:'Главная',
schedule:'Расписание',
payment:'Оплата',
contacts:'Контакты',
cart:'Корзина',
total:'Итого',
checkout:'Перейти к оплате',
heroTitle:'Современная система вокзалов',
heroText:'Онлайн покупка билетов, расписание поездов, корзина, оплата картой и управление поездками.',
buyNow:'Купить билет',
watchSchedule:'Посмотреть расписание',
scheduleTitle:'Расписание поездов',
scheduleDesc:'Популярные направления',
paymentTitle:'Оплата картой',
paymentDesc:'Безопасная онлайн оплата билетов',
payNow:'Оплатить',
footerText:'Современная система вокзалов нового поколения.',
socials:'Соцсети'
},
en:{
home:'Home',
schedule:'Schedule',
payment:'Payment',
contacts:'Contacts',
cart:'Cart',
total:'Total',
checkout:'Checkout',
heroTitle:'Modern railway station system',
heroText:'Online ticket booking, train schedules, cart, card payment and trip management.',
buyNow:'Buy Ticket',
watchSchedule:'View Schedule',
scheduleTitle:'Train Schedule',
scheduleDesc:'Popular destinations',
paymentTitle:'Card Payment',
paymentDesc:'Secure online ticket payment',
payNow:'Pay Now',
footerText:'Modern next-generation railway station system.',
socials:'Socials'
},
az:{
home:'Ana səhifə',
schedule:'Cədvəl',
payment:'Ödəniş',
contacts:'Əlaqə',
cart:'Səbət',
total:'Yekun',
checkout:'Ödənişə keç',
heroTitle:'Müasir vağzal sistemi',
heroText:'Onlayn bilet alma, qatar cədvəli, səbət, kartla ödəniş və səyahət idarəetməsi.',
buyNow:'Bilet al',
watchSchedule:'Cədvələ bax',
scheduleTitle:'Qatar cədvəli',
scheduleDesc:'Populyar istiqamətlər',
paymentTitle:'Kart ilə ödəniş',
paymentDesc:'Təhlükəsiz onlayn ödəniş',
payNow:'Ödə',
footerText:'Yeni nəsil müasir vağzal sistemi.',
socials:'Sosial şəbəkələr'
}
};

document.querySelectorAll('.lang-btn').forEach(btn=>{
btn.addEventListener('click',()=>{
const lang = btn.dataset.lang;

localStorage.setItem('lang',lang);

document.querySelectorAll('[data-i18n]').forEach(el=>{
const key = el.dataset.i18n;

if(translations[lang][key]){
el.textContent = translations[lang][key];
}
});

dropdownMenu.classList.remove('show');
});
});

document.querySelector(`.lang-btn[data-lang="${localStorage.getItem('lang') || 'ru'}"]`).click();

function applyTheme(theme){
if(theme === 'light'){
document.body.classList.add('light');
}else{
document.body.classList.remove('light');
}
localStorage.setItem('theme',theme);
}

applyTheme(localStorage.getItem('theme') || 'dark');

document.getElementById('themeToggle').addEventListener('click',()=>{
const isLight = document.body.classList.contains('light');
applyTheme(isLight ? 'dark' : 'light');
});

let total = 0;

document.querySelectorAll('.add-cart').forEach(btn=>{
btn.addEventListener('click',()=>{

const name = btn.dataset.name;
const price = Number(btn.dataset.price);

const item = document.createElement('div');
item.className = 'cart-item';
item.innerHTML = `🎫 ${name} — ${price} AZN`;

document.getElementById('cartItems').appendChild(item);

total += price;

document.getElementById('total').textContent = total + ' AZN';

});
});

document.getElementById('payBtn').addEventListener('click',()=>{

if(total === 0){
alert('Корзина пуста');
return;
}

alert('Оплата успешно выполнена!');

document.getElementById('cartItems').innerHTML = '';
document.getElementById('total').textContent = '0 AZN';

total = 0;

});
