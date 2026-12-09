// Единый набор данных каталога VIOÉ (цены — числа)
var products = [
{id:1,title:'Свитшот Soft',category:'clothes',price:3500,isAvailable:true,description:'Мягкий розовый свитшот свободного кроя для уютных повседневных образов.',image:'sweatshirt',position:'0% 0%'},
{id:2,title:'Куртка',category:'clothes',price:7000,isAvailable:true,description:'Светлая утеплённая куртка для прохладной погоды и городских прогулок.',image:'jacket',position:'25% 0%'},
{id:3,title:'Свитер Cozy',category:'clothes',price:4000,isAvailable:true,description:'Чёрный базовый свитер с лаконичным силуэтом — универсальная вещь на каждый день.',image:'sprite',position:'50% 0%'},
{id:4,title:'Топ Ivory',category:'clothes',price:3200,isAvailable:true,description:'Нежный топ на тонких бретелях для лёгких многослойных образов.',image:'sprite',position:'75% 0%'},
{id:5,title:'Худи',category:'clothes',price:7600,isAvailable:true,description:'Розовое худи на молнии с капюшоном — комфортная модель для повседневного гардероба.',image:'hoodie',position:'100% 0%'},
{id:6,title:'Брюки Soft',category:'clothes',price:4200,isAvailable:true,description:'Мягкие серые спортивные брюки для расслабленных комплектов и отдыха.',image:'sprite',position:'0% 50%'},
{id:7,title:'Юбка Pleated',category:'clothes',price:3900,isAvailable:true,description:'Светлая плиссированная юбка, которая легко сочетается с базовым верхом.',image:'sprite',position:'25% 50%'},
{id:8,title:'Сумка Everyday',category:'accessories',price:5100,isAvailable:true,description:'Чёрная сумка на плечо с лаконичным дизайном для необходимых мелочей.',image:'sprite',position:'50% 50%'},
{id:9,title:'Шарф Cozy',category:'accessories',price:3600,isAvailable:true,description:'Мягкий светлый шарф — уютный аксессуар для прохладных дней.',image:'sprite',position:'75% 50%'},
{id:10,title:'Наушники',category:'accessories',price:4500,isAvailable:true,description:'Нежные накладные наушники в кремовом оттенке для музыки и учёбы.',image:'sprite',position:'100% 50%'},
{id:11,title:'Рюкзак',category:'accessories',price:8900,isAvailable:true,description:'Чёрный городской рюкзак для учёбы, работы и повседневных поездок.',image:'backpack',position:'0% 100%'},
{id:12,title:'Кепка Pink',category:'accessories',price:3300,isAvailable:false,description:'Розовая кепка с лаконичным дизайном для повседневных образов.',image:'sprite',position:'25% 100%'}
];

// Явно публикуем каталог товаров для остальных скриптов сайта.
window.products = products;
