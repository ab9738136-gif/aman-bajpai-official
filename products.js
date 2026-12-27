/* APNE ASLI PRODUCTS YAHAN JODEIN. Har product ek line. Photo assets/products/ folder me rakhein.
   Example (aage ke // hata kar apni jaankari likhein):
   {name:'Black Hoodie', price:799, photo:'assets/products/hoodie.jpg', info:'Size M, L, XL'},
*/
const PRODUCTS=[
];
(function(){const box=document.getElementById('myProducts');if(!box||!PRODUCTS.length)return;
const grid=box.querySelector('.my-grid');
PRODUCTS.forEach(p=>{const c=document.createElement('article');c.className='my-card';
const add=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;c.appendChild(e);return e;};
const img=add('img','');img.src=p.photo;img.alt=p.name;img.loading='lazy';add('h3',p.name);add('b','₹'+p.price);if(p.info)add('p',p.info);
const a=add('a','Order karein ↗');a.className='btn primary';a.href='mailto:ab9738136@gmail.com?subject='+encodeURIComponent('Order: '+p.name)+'&body='+encodeURIComponent('Product: '+p.name+'\nPrice: ₹'+p.price+'\nQuantity: \nSize: \nName: \nAddress: ');
grid.appendChild(c);});box.hidden=false;})();
