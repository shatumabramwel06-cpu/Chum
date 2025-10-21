document.querySelectorAll('[data-link]').forEach(link=>{
  link.addEventListener('click',()=>{
    const target=link.getAttribute('data-link');
    document.querySelectorAll('main section').forEach(sec=>sec.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    document.querySelectorAll('nav a').forEach(a=>a.classList.remove('active'));
    link.classList.add('active');
  });
});
const products=[
  {name:'Cement (50kg)',price:'KSh 700'},
  {name:'Hammer (Steel)',price:'KSh 650'},
  {name:'PVC Pipe (3m)',price:'KSh 900'},
  {name:'Light Bulb (LED)',price:'KSh 300'}
];
const grid=document.getElementById('productsGrid');
products.forEach(p=>{
  const div=document.createElement('div');
  div.style.background='rgba(255,255,255,0.1)';
  div.style.padding='10px';
  div.style.margin='5px';
  div.style.borderRadius='8px';
  div.innerHTML=`<strong>${p.name}</strong><br>${p.price}<br><button onclick="order('${p.name}')">Order on WhatsApp</button>`;
  grid.appendChild(div);
});
function order(item){
  const num='254708895688';
  const text=encodeURIComponent('Hello Chuma Hardware, I want to order: '+item);
  window.open('https://wa.me/'+num+'?text='+text,'_blank');
}