const guidePages={"Couture Brooch": "couture-brooch.html", "grove": "grove.html", "index": "index-jp.html", "ITS'DEMO": "itsdemo.html", "OPAQUE.CLIP": "opaque-clip.html", "SHOO・LA・RUE": "shoo-la-rue.html", "one'sterrace": "ones-terrace.html", "LIZ LISA": "liz-lisa.html", "axes femme": "axes-femme.html", "MAJESTIC LEGON": "majestic-legon.html", "SNIDEL": "snidel.html", "Honey Cinnamon": "honey-cinnamon.html", "31 Sons de mode": "31-sons-de-mode.html", "MISCH MASCH": "misch-masch.html", "gelato pique": "gelato-pique.html", "LILY BROWN": "lily-brown.html", "Maison de FLEUR": "maison-de-fleur.html", "Samantha Thavasa": "samantha-thavasa.html", "SAMANTHAVEGA": "samanthavega.html", "Samantha Thavasa Petit Choice": "samantha-petit-choice.html", "COCO DEAL": "coco-deal.html", "LILLIAN CARAT": "lillian-carat.html"};
const $=s=>document.querySelector(s),video=$('video'),play=$('#play'),search=$('#search');
function playback(){play.textContent=video.paused?'▷':'Ⅱ';play.setAttribute('aria-label',video.paused?'播放影片':'暫停影片')}
video.onplay=video.onpause=playback;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause()}
playback();play.onclick=()=>video.paused?video.play().catch(playback):video.pause();
const cats=['All',...Object.keys(BRAND_DATA)],names=['全部','上衣','洋裝','外套','裙子','褲子','包包','小物','鞋履','居家服','睡衣套裝','內著'],brands=new Map();
for(const [cat,items] of Object.entries(BRAND_DATA))for(const item of items){if(!brands.has(item.name))brands.set(item.name,{});brands.get(item.name)[cat]=item.url}
const routes={
'MAJESTIC LEGON':[['官方穿搭誌','https://www.majesticlegon.jp/'],['Rakuten Fashion','https://brandavenue.rakuten.co.jp/ba/shop-majesticlegon/']],
'COCO DEAL':[['官方系列穿搭','https://cocodeal.jp/collection'],['樂天選品店','https://item.rakuten.co.jp/real-co/c/0000000109/'],['WEAR 穿搭','https://wear.jp/brand/cocodeal/']],
'LILLIAN CARAT':[['品牌形象官網','https://lillian-carat.jp/'],['官方 Instagram','https://www.instagram.com/lilliancarat_official/']]
};
brands.set('COCO DEAL',{All:'https://petal-online.com/brand/cocodeal'});
brands.set('LILLIAN CARAT',{All:'https://petal-online.com/brand/lc'});
function external(text,url){const a=node('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function guide(name){const a=node('a','品牌介紹');a.href=guidePages[name];a.setAttribute('aria-label',name+' 品牌介紹');a.style.color='#89505e';return a}
function alternatives(name,urls){
 const d=node('details',''); d.className='options';d.dataset.brand=name;
 const title=node('summary',name);title.append(node('span','購物站需 VPN'));d.append(title);
 const area=node('section','');area.append(node('p','品牌穿搭免 VPN，可截圖傳給闆娘詢價。'));
 const links=node('div','');links.append(guide(name));links.append(external(...routes[name][0]));
 links.append(askButton(name));
 area.append(links);const more=node('div','');for(const r of routes[name].slice(1))more.append(external(...r));area.append(more);const orig=node('div','');orig.className='orig';orig.append(node('strong','需 VPN'));
 if(urls.All)orig.append(external('PETAL ONLINE 購物站',urls.All));
 else {orig.append(node('span','CITYHILL 購物站'));for(const [cat,url] of Object.entries(urls))if(current==='All'||current===cat)orig.append(link(name,cat,url,false))}
 area.append(orig);d.append(area);return d
}
let current='All';
function node(tag,t){const el=document.createElement(tag);el.textContent=t;return el}
function link(name,cat,url,full){const el=node('a',full?name:names[cats.indexOf(cat)]);el.href=url;el.target='_blank';el.rel='noopener';el.setAttribute('aria-label',name+' '+names[cats.indexOf(cat)]+'（新分頁）');return el}
function render(){
const list=$('#list');list.replaceChildren();let total=0;
[...$('#categories').children].forEach((b,i)=>b.setAttribute('aria-pressed',current===cats[i]));
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9一-龥ぁ-ヿ]/g,'');
for(const [name,urls] of [...brands].sort(([a],[b])=>a.localeCompare(b,'en'))){
const aliases={'Maison de FLEUR':'masion de fleur メゾンドフルール','31 Sons de mode':'トランテアンソンドゥモード','MISCH MASCH':'ミッシュマッシュ','gelato pique':'ジェラートピケ GP','LILY BROWN':'リリーブラウン','MAJESTIC LEGON':'MJ Majestic Legion マジェスティックレゴン','COCO DEAL':'ココディール','LILLIAN CARAT':'リリアンカラット'};
if(!norm(name+' '+(aliases[name]||'')).includes(norm(search.value))||current!=='All'&&!urls[current]&&!(urls.All&&['Tops','One-piece','Outer','Skirt','Pants'].includes(current)))continue;
total++;
if(routes[name]){const d=alternatives(name,urls);d.open=!!search.value.trim()||current!=='All';list.append(d);continue}
const d=node('details','');d.dataset.brand=name;d.append(node('summary',name));
const group=node('div','');group.append(guide(name));
for(const [cat,url] of Object.entries(urls)){
 if(current!=='All'&&cat!==current)continue;
 const named=typeof url==="object"&&!Array.isArray(url);
 const labels=named?Object.keys(url):Array.isArray(url)?cat==='Goods'?['襪子','髮飾','毛毯']:['針織衫','開襟衫','襯衫','棉質上衣']:[name==='gelato pique'&&cat==='Shoes'?'室內拖鞋':names[cats.indexOf(cat)]];
 (named?Object.values(url):[url].flat()).forEach((href,i)=>{
 const a=link(name,cat,href,false);a.textContent=labels[i];a.setAttribute('aria-label',name+' '+labels[i]+'（新分頁）');group.append(a)
 });
}
group.append(askButton(name));d.append(group);
d.open=!!search.value.trim()||current!=='All';list.append(d)
}
$('#status').textContent=total?total+' 個品牌　／　'+(current==='All'?'點選品牌展開品類，選擇看款方式':'點選品類看商品，或請闆娘找款'):'找不到符合的品牌，請改用其他關鍵字或分類。'
}
for(const name of Object.keys(routes)){const btn=node('button',name);btn.onclick=()=>{search.value=name;current='All';render();$('#quick').scrollIntoView({block:'start'})};$('#quick').append(btn)}
const reset=node('button','顯示全部');reset.onclick=()=>{search.value='';current='All';render()};document.getElementById("quick").append(reset);
cats.forEach((cat,i)=>{const b=node('button',names[i]);b.append(node('small',cat==='One-piece'?'Dress':cat));b.onclick=()=>{if(current===cat)return;current=cat;render();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#list').animate?.([{opacity:.36,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'})};$('#categories').append(b)});
search.oninput=render;
function jump(){let id=location.hash.slice(1);if(id==='Accessories')id='Goods';if(id==='catalog')id='All';if(cats.includes(id)){current=id;search.value='';render();$('#shop').scrollIntoView()}else if(id==='how')$('#services').scrollIntoView()}
window.onhashchange=jump;render();jump();
function scrollState(){document.body.classList.toggle('scrolled',scrollY>40)}
window.addEventListener('scroll',scrollState,{passive:true});scrollState();
function askButton(name){
 const button=node('button','請闆娘找款');
 button.className='inlineask';
 button.onclick=()=>contact(name);
 return button;
}
function contact(name=null){
 const finding=name!==null;
 const item=finding?[name,current==='All'?'':names[cats.indexOf(current)]].filter(Boolean).join(' '):'';
 $('#ct').textContent=finding?'請闆娘找款':'LINE 詢價';
 $('#instructions').textContent=finding?(item?item+'｜':'')+'在 LINE 告訴闆娘你想找的款式、顏色或尺寸，有照片也可以直接傳。':'傳商品截圖、網址或品番給闆娘，附上想要的顏色和尺寸。';
 const message='闆娘您好，想請您幫忙找'+(item?'「'+item+'」':'一款商品')+'，謝謝！';
 $('#chat').href='https://line.me/R/oaMessage/%40391ncepy'+(finding?'/?'+encodeURIComponent(message):'');
 $('#contact').showModal();
}
$('#alt').onclick=()=>{const list=$('#list');contact(list.children.length===1?(list.firstElementChild.dataset.brand||$('#list summary,#list>a').textContent):search.value.trim().slice(0,80))};
document.querySelectorAll('.ask').forEach(b=>b.onclick=()=>contact());
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const box=d.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)d.close()}}});

if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const reveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   e.target.classList.add('arrive');reveal.unobserve(e.target)
  }
 },{threshold:0.06});
 document.querySelectorAll('#services h2, article, #shop h2, #about>img, #about>div').forEach(el=>reveal.observe(el))
}
