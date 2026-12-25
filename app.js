'use strict';
(() => {
// Carte Paradise, recopiée du menu publié sur Instagram le 4 décembre 2026.
// [id, nom, prix (ou [petit, grand]), description FR, description EN, sous-groupe]
const CARTE = [
  { id: "entrees", t: "Nos Entrées", en: "Starters", items: [
    ["bourak","Bourak",100,"","Crisp rolled pastry, fried golden, served with lemon"],
    ["hrira","Hrira",150,"","Traditional Algerian soup"],
    ["salade-variee","Salade variée",300,"","Mixed salad"],
    ["salade-thon","Salade thon",450,"","Tuna salad"],
    ["salade-cesar","Salade César",550,"","Caesar salad"] ] },
  { id: "burgers", t: "Nos Burgers", en: "Burgers", items: [
    ["burger-simple","Burger simple",250,"Viande hachée, fromage, salade, tomate, oignon caramélisé, sauce maison.","Minced beef, cheese, lettuce, tomato, caramelised onion, house sauce."],
    ["burger-classique","Classique burger",350,"Viande hachée, fromage, salade, tomate, oignon caramélisé, sauce maison.","Minced beef, cheese, lettuce, tomato, caramelised onion, house sauce."],
    ["burger-chicken","Chicken burger",450,"Poulet crispé, salade, tomate, fromage, oignon caramélisé, sauce maison.","Crispy chicken, lettuce, tomato, cheese, caramelised onion, house sauce."],
    ["burger-double","Double burger",500,"Double viande hachée, double fromage pour les crispy, salade, tomates, oignons caramélisés, sauce maison.","Double minced beef, double cheese, lettuce, tomato, caramelised onions, house sauce."],
    ["burger-mix","Mix burger",600,"Viande hachée, poulet crispé, fromage, tomate, salade, oignon caramélisé, sauce maison.","Minced beef and crispy chicken, cheese, tomato, lettuce, caramelised onion, house sauce."],
    ["burger-philly","Philly steak burger",700,"Philly steak, fromage, oignons caramélisés, sauce maison.","Philly steak, cheese, caramelised onions, house sauce."] ] },
  { id: "tacos", t: "Nos Tacos", en: "French tacos", items: [
    ["tacos-poulet","Tacos poulet",500,"","Grilled wrap with chicken"],
    ["tacos-viande","Tacos viande hachée",600,"","Grilled wrap with minced beef"],
    ["tacos-mix","Tacos mix",650,"","Grilled wrap, mixed meats"],
    ["tacos-crispy","Tacos crispy",700,"","Grilled wrap with crispy chicken"],
    ["tacos-gratines","Tacos gratinés",700,"","Grilled wrap, baked under melted cheese"] ] },
  { id: "pains", t: "Nos Pains Maison", en: "House-baked stuffed bread", items: [
    ["pain-poulet","Poulet (Kebab)",400,"","House bread stuffed with chicken kebab"],
    ["pain-viande","Viande hachée",500,"","House bread stuffed with minced beef"],
    ["pain-3fromages","3 Fromages",500,"","House bread stuffed with three cheeses"],
    ["pain-mix","Mix",600,"","House bread, mixed filling"],
    ["pain-crevettes","Crevettes",700,"","House bread stuffed with prawns"],
    ["pain-paradise","Pain maison Paradise",800,"","The house special stuffed bread"] ] },
  { id: "matlou3", t: "Nos Matlou3", en: "Algerian flatbread sandwiches", items: [
    ["matlou-poulet","Poulet (Kebab)",250,"","Matlou3 flatbread with chicken kebab"],
    ["matlou-viande","Viande hachée",250,"","Matlou3 flatbread with minced beef"],
    ["matlou-mix","Matlou3 mélange",300,"","Matlou3 flatbread, mixed filling"] ] },
  { id: "quesadillas", t: "Nos Quesadillas", en: "Quesadillas", items: [
    ["quesa-poulet","Poulet",600,"","Chicken quesadilla"],
    ["quesa-viande","Viande hachée",700,"","Minced beef quesadilla"],
    ["quesa-mix","Mix",800,"","Mixed quesadilla"] ] },
  { id: "libanais", t: "Nos Libanais", en: "Lebanese wraps", items: [
    ["liban-poulet","Poulet (Kebab)",350,"","Lebanese wrap with chicken kebab"],
    ["liban-viande","Viande hachée",400,"","Lebanese wrap with minced beef"],
    ["liban-mix","Libanais mix",450,"","Lebanese wrap, mixed filling"] ] },
  { id: "fajitas", t: "Nos Fajitas", en: "Fajitas", items: [
    ["fajita-poulet","Poulet",550,"","Chicken fajita"],
    ["fajita-viande","Viande hachée",650,"","Minced beef fajita"],
    ["fajita-mix","Mix",700,"","Mixed fajita"] ] },
  { id: "tenders", t: "Nos Tenders", en: "Chicken tenders", items: [
    ["tenders-5","5 pièces tenders + frites",500,"","5 chicken tenders and fries"],
    ["tenders-11","11 pièces tenders + frites",1000,"","11 chicken tenders and fries"] ] },
  { id: "panini", t: "Nos Panini", en: "Panini", items: [
    ["panini-kebab","Panini kebab",300,"",""],
    ["panini-melange","Panini mélange",350,"","Mixed panini"],
    ["panini-merguez","Panini merguez",350,"","Panini with spiced merguez sausage"],
    ["panini-viande","Panini viande hachée",350,"","Panini with minced beef"],
    ["panini-mix","Panini mix",450,"",""],
    ["panini-crispy","Panini crispy",450,"","Panini with crispy chicken"] ] },
  { id: "box", t: "Nos Box", en: "Boxes", items: [
    ["box-viande","Box viande hachée",600,"","Box with minced beef"],
    ["box-escalope","Box escalope (Shawarma)",700,"","Box with shawarma-style chicken"],
    ["box-crispy","Box crispy",800,"","Box with crispy chicken"],
    ["box-mix","Box mix",800,"","Mixed box"] ] },
  { id: "poutines", t: "Nos Poutines", en: "Loaded fries", items: [
    ["poutine-chicken","Chicken",600,"","Loaded fries with chicken"],
    ["poutine-viande","Viande hachée",700,"","Loaded fries with minced beef"],
    ["poutine-crispy","Crispy",650,"","Loaded fries with crispy chicken"],
    ["poutine-mix","Mix",800,"","Loaded fries, mixed"],
    ["poutine-crevettes","Crevettes",1000,"","Loaded fries with prawns, baked under cheese"] ] },
  { id: "pizzas", t: "Nos Pizzas", en: "Pizzas", items: [
    ["pizza-margherita","Margherita",350,"Sauce tomate, fromage, olives.","Tomato sauce, cheese, olives."],
    ["pizza-viande","Viande",450,"Sauce tomate, viande hachée, fromage, olives.","Tomato sauce, minced beef, cheese, olives."],
    ["pizza-thon","Thon",500,"Sauce tomate, thon, fromage.","Tomato sauce, tuna, cheese."],
    ["pizza-vege","Végétarienne",500,"Sauce tomate, poivron vert, oignons, champignons, olives.","Tomato sauce, green pepper, onions, mushrooms, olives."],
    ["pizza-merguez","Merguez",500,"Sauce tomate, merguez, fromage, olives.","Tomato sauce, merguez, cheese, olives."],
    ["pizza-parisienne","Parisienne",600,"Sauce blanche, poulet, fromage, olives.","White sauce, chicken, cheese, olives."],
    ["pizza-poulet","Poulet",600,"Sauce tomate, poulet, fromage, olives.","Tomato sauce, chicken, cheese, olives."],
    ["pizza-4saisons","4 Saisons",800,"Sauce tomate, viande hachée, poulet, merguez, thon.","Tomato sauce, minced beef, chicken, merguez, tuna."],
    ["pizza-4fromages","4 Fromages",800,"Sauce blanche, cheddar, gruyère, camembert, olives.","White sauce, cheddar, gruyère, camembert, olives."],
    ["pizza-crevettes","Crevettes",900,"Sauce tomate, crevettes, fromage, olives.","Tomato sauce, prawns, cheese, olives."],
    ["pizza-paradise","Paradise",[800,1000],"Choix du chef.","Chef's choice."],
    ["pizza-mega","Paradise Mega",[2000,2500],"Choix du chef.","Chef's choice."] ] },
  { id: "pasta", t: "Nos Pasta", en: "Pasta", items: [
    ["pasta-barcelone","Pasta Barcelone",450,"Au choix : spaghetti ou macaroni. 100 g viande hachée, sauce tomate, basilic.","Spaghetti or macaroni. 100 g minced beef, tomato sauce, basil."],
    ["pasta-escalope","Pasta escalope",600,"Au choix : spaghetti ou macaroni. 100 g escalope, sauce blanche, fromage.","Spaghetti or macaroni. 100 g chicken escalope, white sauce, cheese."],
    ["pasta-alfredo","Pasta Alfredo",700,"Au choix : spaghetti ou macaroni. Tranche d'escalope panée, sauce blanche, champignons.","Spaghetti or macaroni. Breaded escalope, white sauce, mushrooms."],
    ["pasta-crevette","Pasta crevette",800,"Au choix : spaghetti ou macaroni. Crevettes, sauce à votre choix.","Spaghetti or macaroni. Prawns, sauce of your choice."] ] },
  { id: "plats", t: "Nos Plats", en: "Main plates", items: [
    ["plat-viande","Plat viande hachée",650,"","Minced beef plate"],
    ["plat-escalope","Plat escalope",700,"","Grilled chicken escalope plate"],
    ["plat-shawarma-creme","Plat shawarma à la crème",700,"","Creamy shawarma plate"],
    ["plat-melange","Plat de mélange",750,"","Mixed plate"],
    ["plat-mix","Plat mix V.H + escalope",800,"","Minced beef and chicken escalope plate"],
    ["plat-shawarma-fromage","Plat shawarma au fromage",800,"","Shawarma plate with cheese"],
    ["plat-crispy","Plat crispy",800,"","Crispy chicken plate"],
    ["plat-panee","Plat escalope panée",800,"","Breaded escalope plate"],
    ["plat-foie","Plat de foie",850,"","Liver plate"],
    ["plat-cordon","Plat cordon bleu",900,"","Cordon bleu plate"],
    ["plat-paradise","Plat Paradise",1200,"","The house platter"] ] },
  { id: "supplements", t: "Nos Suppléments", en: "Extras", items: [
    ["sup-frites","Frites",150,"","Fries"],
    ["sup-camembert","Camembert",150,"",""],
    ["sup-thon","Thon",150,"","Tuna"],
    ["sup-poulet","Poulet",150,"","Chicken"],
    ["sup-champignons","Champignons",150,"","Mushrooms"],
    ["sup-viande","Viande hachée",150,"","Minced beef"],
    ["sup-fume","Poulet fumé",200,"","Smoked chicken"],
    ["sup-mozzarella","Mozzarella",200,"",""],
    ["sup-gruyere","Gruyère",200,"",""],
    ["sup-gouda","Gouda",200,"",""] ] },
  { id: "boissons", t: "Nos Boissons", en: "Drinks", items: [
    ["gaz-petite","Petite bouteille",50,"Boissons gazeuses","Soft drink, small bottle","Boissons gazeuses"],
    ["gaz-grande","Grande bouteille",150,"Boissons gazeuses","Soft drink, large bottle","Boissons gazeuses"],
    ["jus-petite","Petite bouteille",60,"Jus","Juice, small bottle","Jus"],
    ["jus-grande","Grande bouteille",150,"Jus","Juice, large bottle","Jus"],
    ["jus-canette","Canette",100,"Jus","Can","Jus"] ] },
];
const ITEMS = CARTE.flatMap(c => c.items.map(([id, name, price, fr, en, sub]) => ({ id, name, price, fr, en, sub, cat: c, opts: c.id === 'pasta' ? ['Spaghetti', 'Macaroni'] : null })));
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
// Nom complet lu par le serveur ("Mix" seul ne dit pas de quoi).
const fullName = i => ['pains', 'quesadillas', 'fajitas', 'poutines', 'pizzas', 'supplements', 'matlou3', 'libanais'].includes(i.cat.id) && !/matlou|libanais|pain maison/i.test(i.name)
  ? `${i.cat.t.replace(/^Nos /, '').replace(/^Pains Maison/, 'Pain maison').replace(/([^i])s$/, '$1')} ${i.name}` : i.sub ? `${i.name} (${i.sub.toLowerCase()})` : i.name;
// Les assiettes de la table tournante : photo, plat de la carte, couleur de parapluie, titre.
const TABLE = [
  { p: 'burger', id: 'burger-classique', c: '#c01224' }, { p: 'cesar', id: 'salade-cesar', c: '#b03c05' },
  { p: 'melange', id: 'plat-melange', c: '#0b7a76' }, { p: 'pasta', id: 'pasta-crevette', c: '#0f4fae' },
  { p: 'pizza', id: 'pizza-viande', c: '#47800f' }, { p: 'quesa', id: 'quesa-viande', c: '#a81d63' },
  { p: 'thon', id: 'salade-thon', c: '#0b7a76' }, { p: 'chicken', id: 'burger-chicken', c: '#b03c05' },
  { p: 'matlou', id: 'matlou-poulet', c: '#7a1330' } ];
// Une photo par famille de plats (photos d'illustration, sauf l'enseigne).
const PHOTO = { entrees: 'soupe', burgers: 'burger', tacos: 'wrap', matlou3: 'matlou', quesadillas: 'quesa', libanais: 'libanais', fajitas: 'kebab', tenders: 'tenders', panini: 'panini', box: 'chicken', poutines: 'poutine', pizzas: 'four', pasta: 'pasta', plats: 'melange', boissons: 'jus' };
const EN = { lMenu: 'See the menu', lCall: 'Call the restaurant', lMap: 'Directions', lSite: 'Visit the website', skip: 'Skip to the menu', n1: 'Menu', n2: 'The room', n3: 'Table menu', n4: 'Find us', bag: 'My order', intro: 'A ceiling of umbrellas and one big table, in Saïda, Algeria, facing the Badr bank.', sit: 'Take a seat', read: 'Read the menu', add: 'Add to my table', illus: 'Illustration photo', empty: 'Your table is empty. Tap + to put a dish on it.', compose: 'Set your own table', yours: 'Your table', review: 'Show the waiter', nopay: 'Nothing is paid online.', room: 'Look up', roomP: 'The sky at Paradise is orange, pink, green, blue and red. Below it: velvet booths, black marble and very full plates.', roomN: 'Room: computer images made from the restaurant’s own videos. Dishes: illustration photos.', six: 'Six places to start', qrH: 'One QR code per table', q1: 'Scan', q1p: 'The menu, the phone number, the map and Instagram open on your phone.', q2: 'Choose', q2p: 'Turn the table, add your dishes, the total adds up by itself.', q3: 'Show', q3p: 'Your order fills the screen. The waiter reads it and writes it down.', qrA: 'Open the links', find: 'Look for the lit sign', ad: 'Address', adv: 'Facing the Badr bank, Saïda, Algeria', tel: 'Phone', hr: 'Hours', hrv: 'Call for today’s hours', map: 'Directions', book: 'Book by phone', proto: 'Prototype shown to the restaurant. Dish photos are illustrations, to be replaced by Paradise’s real plates. Dishes and prices: menu published in December 2026.', cr: 'Photo credits', see: 'See my order', where: 'Eat in or take away', in: 'Eat in', out: 'Take away', tableN: 'Table number', name: 'Your name', noteL: 'A word for the kitchen (optional)', show: 'Show the waiter', tell: 'Montrez cet écran au serveur. Show this screen to the waiter.', done: 'It’s ordered', wa: 'Send by WhatsApp', edit: 'Change it' };
const UI = {
  fr: { none: 'Rien pour l’instant. Ajoutez un plat de la carte.', eT: 'Indiquez votre numéro de table.', eN: 'Indiquez votre nom.', e0: 'Ajoutez au moins un plat.', table: 'Table', out: 'À emporter', plus: 'Ajouter', minus: 'Retirer', on: 'est sur votre table', small: 'Petite', big: 'Grande', bye: 'Bon appétit !', copied: 'copié', turn: 'Plat', of: 'sur' },
  en: { none: 'Nothing yet. Add a dish from the menu.', eT: 'Enter your table number.', eN: 'Enter your name.', e0: 'Add at least one dish.', table: 'Table', out: 'Take away', plus: 'Add', minus: 'Remove', on: 'is on your table', small: 'Small', big: 'Large', bye: 'Enjoy your meal!', copied: 'copied', turn: 'Dish', of: 'of' } };
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t), mod = (a, n) => ((a % n) + n) % n;
const asset = k => k, set = (e, p, v) => { const c = e.was || (e.was = {}); if (c[p] !== v) { c[p] = v; e.style[p] = v; } };   // on n'écrit un style que s'il change
const tall = matchMedia('(max-width:860px) and (min-height:521px),(max-aspect-ratio:1/1)'), low = matchMedia('(max-height:520px) and (min-aspect-ratio:1/1)');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// l'adresse publique : celle du site s'il est en ligne, sinon GitHub Pages
const PUBLIC_URL = /^https?:/.test(location.protocol) && !/claude|localhost|127\.0/.test(location.hostname) ? location.origin + location.pathname : 'https://bouazghifawzi-bit.github.io/paradise-restaurant/', WHATSAPP = '213556897277';
const COLORS = ['#c01224', '#c84a08', '#0b7a76', '#0f4fae', '#47800f', '#a81d63', '#7a1330'];
const plateOf = Object.fromEntries(TABLE.map(t => [t.id, t.p]));
const PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', MINUS = '<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>';
const store = { get(k) { try { return localStorage.getItem('paradise.' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('paradise.' + k, v); } catch { /* stockage indisponible */ } } };
let lang = store.get('lang') || (/^fr/i.test(navigator.language) ? 'fr' : 'en');
const u = k => UI[lang][k], da = n => n.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0') + '\u00a0DA';

/* ---------- textes ---------- */
$$('[data-t]').forEach(e => { e.fr = e.textContent; });
function texts() {
  root.lang = lang; $('#lang').textContent = lang === 'fr' ? 'EN' : 'FR'; $('#lang').setAttribute('aria-label', lang === 'fr' ? 'Read in English' : 'Lire en français');
  $$('[data-t]').forEach(e => { e.textContent = lang === 'fr' ? e.fr : EN[e.dataset.t] || e.fr; });
}
$('#lang').onclick = () => { lang = lang === 'fr' ? 'en' : 'fr'; store.set('lang', lang); texts(); drawMenu(); drawCart(); shown = -1; };

/* ---------- commande ---------- */
// une ligne = clé "plat|option"
let badges = [], cart = {}; try { cart = JSON.parse(store.get('cart') || '{}'); } catch { cart = {}; }
for (const k in cart) if (!byId[k.split('|')[0]]) delete cart[k];
const info = key => { const [id, o] = key.split('|'), i = byId[id], two = Array.isArray(i.price); return { i, price: two ? i.price[+o || 0] : i.price, opt: two ? u(+o ? 'big' : 'small') : o || '' }; };
const choice = {}, keyOf = i => i.opts ? `${i.id}|${choice[i.id] || i.opts[0]}` : Array.isArray(i.price) ? `${i.id}|${choice[i.id] || 0}` : i.id;
const total = () => Object.entries(cart).reduce((s, [k, n]) => s + info(k).price * n, 0), count = () => Object.values(cart).reduce((a, b) => a + b, 0);
function change(key, d, from) {
  cart[key] = (cart[key] || 0) + d; if (cart[key] <= 0) delete cart[key];
  store.set('cart', JSON.stringify(cart)); if (d > 0) { fly(byId[key.split('|')[0]], from); toast(`${fullName(byId[key.split('|')[0]])} ${u('on')}`); } drawCart();
}
function face(i) {
  if (plateOf[i.id]) return `<span class="face"><img src="${asset(`p/${plateOf[i.id]}-s.webp`)}" alt="" decoding="async"></span>`;
  const p = PHOTO[i.cat.id]; return p ? `<span class="face dishy"><img src="${asset(`c/${p}.webp`)}" alt="" decoding="async"></span>` : '<span class="face none"></span>';
}
const stepper = (key, n) => { const s = el('div', 'step'), nm = fullName(info(key).i);
  s.innerHTML = (n ? `<button class="m" type="button" aria-label="${u('minus')} : ${nm}">${MINUS}</button><b>${n}</b>` : '') + `<button class="a" type="button" aria-label="${u('plus')} : ${nm}">${PLUS}</button>`;
  s.querySelector('.a').onclick = e => change(key, 1, e.currentTarget); if (n) s.querySelector('.m').onclick = () => change(key, -1); return s; };
const SPOTS = [[], [[50, 50]], [[31, 50], [69, 50]], [[50, 29], [30, 64], [70, 64]], [[32, 32], [68, 32], [32, 68], [68, 68]]];
const spots = n => SPOTS[n] || [[50, 50], ...Array.from({ length: n - 1 }, (_, k) => { const a = k / (n - 1) * 6.283 - 1.57; return [50 + 33 * Math.cos(a), 50 + 33 * Math.sin(a)]; })];
function drawCart() {
  const L = Object.entries(cart), n = count();
  $$('[data-n]').forEach(e => { e.textContent = n; }); $$('[data-total]').forEach(e => { e.textContent = da(total()); });
  $$('[data-lines]').forEach(box => { box.replaceChildren(); if (!L.length) return box.append(el('p', 'none', u('none')));
    for (const [k, q] of L) { const f = info(k), r = el('div', 'ln', `<span>${fullName(f.i)}${f.opt ? ', ' + f.opt.toLowerCase() : ''}</span><em>${da(f.price * q)}</em>`); r.append(stepper(k, q)); box.append(r); } });
  // les assiettes posées sur la table
  const box = $('#placed'), show = L.slice(-8), S = spots(show.length), sz = [0, 54, 38, 38, 35, 31, 30, 29, 28][show.length];
  $('#empty').hidden = !!L.length; const old = new Map([...box.children].map(e => [e.dataset.k, e]));
  show.forEach(([k, q], j) => { let e = old.get(k); old.delete(k); if (!e) { e = el('div', 'pp', face(info(k).i) + '<b></b>'); e.dataset.k = k; box.append(e); }
    e.style.cssText = `--x:${S[j][0]}%;--y:${S[j][1]}%;--s:${sz}%`; const b = e.querySelector('b'); b.textContent = q; b.hidden = q < 2; });
  old.forEach(e => e.remove()); badges = [...box.querySelectorAll('b:not([hidden])')];
  $('#stack').innerHTML = L.slice(-3).map(([k]) => face(info(k).i)).join(''); const d = $('.dock'); d.hidden = !n; d.classList.toggle('on', !!n); $('.pay').hidden = !n;
  $$('.row').forEach(r => { const i = byId[r.dataset.id], k = keyOf(i); r.querySelector('.step').replaceWith(stepper(k, cart[k] || 0)); r.querySelector('.price').textContent = da(info(k).price); });
}
function fly(i, from) {
  if (calm || !from) return; const a = from.getBoundingClientRect(); let t = $('#mine').getBoundingClientRect(); const big = t.width && t.top < innerHeight - 60 && t.bottom > 120;
  if (!big) t = ($('.dock').offsetWidth ? $('.dock') : $('.bag')).getBoundingClientRect(); if (!t.width) return;
  const s = big ? 150 : 90, f = el('div', 'fly', face(i)); f.style.cssText = `width:${s}px;height:${s}px;left:0;top:0`; document.body.append(f);
  const x0 = a.left + a.width / 2 - s / 2, y0 = a.top + a.height / 2 - s / 2, x1 = big ? t.left + t.width / 2 - s / 2 : t.left + 40 - s / 2, y1 = Math.min(t.top + t.height / 2, innerHeight - 40) - s / 2;
  f.animate([{ transform: `translate(${x0}px,${y0}px) scale(.4)`, opacity: .2 }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 70}px) scale(1.1)`, opacity: 1, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(${big ? 1 : .4})`, opacity: big ? 1 : .2 }], { duration: 520, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => f.remove();
}
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 1700); }

/* ---------- la carte : un livre, une famille par page ---------- */
const book = $('#book'), PAGE = { L: $('#book .L'), R: $('#book .R') };
let qrm = false, pages = [], pg = 0, single = false, flip = null, spin = 0, spinTo = 0;
const catName = c => lang === 'fr' ? c.t : c.en, short = c => catName(c).replace(/^Nos /, ''), colorOf = c => COLORS[CARTE.indexOf(c) % 7];
// on remplit chaque page selon la place, le reste passe à la page suivante
function paginate() {
  const w = book.clientWidth, hgt = book.clientHeight; single = getComputedStyle(PAGE.L).display === 'none'; const was = pages[pg]?.c; pages = [];
  const lo = low.matches, room = hgt - (single ? Math.min(210, hgt * .3) + 26 : lo ? 20 : 64), chars = ((single ? w : w / 2) - 190) / 7.2;
  for (const c of CARTE) { let cur = null, left = 0, sub;
    for (const i of ITEMS.filter(i => i.cat === c)) { const need = (lo ? 47 : 59) + (i.name.length > 20 ? 14 : 0) + (i[lang] ? Math.min(3, Math.ceil(i[lang].length / chars)) * 20 : 0) + (i.opts || Array.isArray(i.price) ? 50 : 0) + (i.sub && i.sub !== sub ? 34 : 0); sub = i.sub;
      if (!cur || need > left) { cur = { c, items: [], part: cur ? cur.part + 1 : 0 }; pages.push(cur); left = room; } cur.items.push(i); left -= need; } }
  pg = Math.max(0, pages.findIndex(p => p.c === was));
}
function photo(p) {
  const f = PHOTO[p.c.id], e = el('div', 'ph' + (f ? '' : ' no'), (f ? `<img src="${asset(`c/${f}.webp`)}" alt="" draggable="false">` : `<i class="bigumb"></i>`) + `<h3>${short(p.c)}</h3>`); e.style.setProperty('--c', colorOf(p.c)); if (p.part) e.classList.add('alt'); return e;
}
function list(p) {
  const s = el('div', 'items'); s.style.setProperty('--c', colorOf(p.c)); let sub;
  for (const i of p.items) {
    if (i.sub && i.sub !== sub) { sub = i.sub; s.append(el('p', 'sub', lang === 'fr' ? sub : { 'Boissons gazeuses': 'Soft drinks', Jus: 'Juices' }[sub] || sub)); }
    const pl = plateOf[i.id], r = el('div', 'row' + (pl ? '' : ' nf'), (pl ? face(i) : '') + `<h4>${i.name}</h4><i class="dotl"></i><span class="price"></span><div class="step"></div>${i[lang] ? `<p>${i[lang]}</p>` : ''}`); r.dataset.id = i.id;
    const O = i.opts || (Array.isArray(i.price) ? [u('small'), u('big')] : null);
    if (O) { const o = el('div', 'opt'); O.forEach((t, j) => { const v = i.opts ? t : j, x = el('button', (choice[i.id] || (i.opts ? O[0] : 0)) === v ? 'on' : '', i.opts ? t : `${t} ${da(i.price[j])}`); x.type = 'button'; x.onclick = () => { choice[i.id] = v; [...o.children].forEach(y => y.classList.toggle('on', y === x)); drawCart(); }; o.append(x); }); r.append(o); }
    s.append(r);
  }
  return s;
}
const whole = p => { const w = el('div', 'whole'); w.append(photo(p), list(p)); return w; };
function setPages(l, r) { if (single) PAGE.R.replaceChildren(whole(pages[r])); else { PAGE.L.replaceChildren(photo(pages[l])); PAGE.R.replaceChildren(list(pages[r])); } }
function drawMenu() {
  if (flip) flip.finish(); paginate(); const tabs = $('#tabs'); tabs.replaceChildren();
  CARTE.forEach(c => { const b = el('button', '', short(c)); b.type = 'button'; b.dataset.c = c.id; b.onclick = () => turn(pages.findIndex(p => p.c === c)); tabs.append(b); });
  setPages(pg, pg); mark(true);
}
function mark(now) {
  const c = pages[pg].c; $('#carte').style.setProperty('--c', colorOf(c));
  $$('#tabs button').forEach(b => { const on = b.dataset.c === c.id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (on) { const t = $('#tabs'); t.scrollTo({ left: b.offsetLeft - t.clientWidth / 2 + b.offsetWidth / 2, behavior: now ? 'auto' : 'smooth' }); } });
}
function turn(n, wrapDir) {
  n = mod(n, pages.length); if (n === pg) return; if (flip) flip.finish(); const old = pg, fwd = wrapDir ? wrapDir > 0 : n > pg; pg = n; spinTo += fwd ? -80 : 80; mark();
  if (calm) { setPages(n, n); return drawCart(); }
  const leaf = el('div', 'leaf ' + (fwd ? 'fwd' : 'back') + (single ? ' one' : '')), f = el('div', 'fa'), b = el('div', 'fb'); leaf.inert = true; leaf.append(f, b);
  if (single) { f.append(whole(pages[fwd ? old : n])); if (fwd) setPages(n, n); }
  else if (fwd) { f.append(list(pages[old])); b.append(photo(pages[n])); setPages(old, n); }
  else { f.append(photo(pages[old])); b.append(list(pages[n])); setPages(n, old); }
  book.append(leaf); drawCart();
  const K = single ? (fwd ? [0, -112] : [-112, 0]) : fwd ? [0, -180] : [0, 180];
  flip = leaf.animate([{ transform: `rotateY(${K[0]}deg)` }, { transform: `rotateY(${K[1]}deg)` }], { duration: single ? 520 : 760, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'forwards' });
  flip.onfinish = () => { flip = null; leaf.remove(); setPages(n, n); drawCart(); };
}
$('#bPrev').onclick = () => turn(pg - 1, -1); $('#bNext').onclick = () => turn(pg + 1, 1);
// on glisse la page du doigt
let sw = null; book.addEventListener('pointerdown', e => { sw = [e.clientX, e.clientY]; });
addEventListener('pointerup', e => { if (!sw) return; const x = e.clientX - sw[0], y = e.clientY - sw[1]; sw = null; if (Math.abs(x) > 46 && Math.abs(x) > Math.abs(y) * 1.4) x < 0 ? turn(pg + 1, 1) : turn(pg - 1, -1); }); addEventListener('pointercancel', () => { sw = null; });

/* ---------- parapluies qui tombent (images rendues, 24 poses par couleur) ---------- */
const ATLAS = [0, 1, 2, 3, 4, 5].map(i => { const o = { im: new Image() }; const n = o.im; n.src = asset(`u/${i}.webp`); n.decode().then(() => self.createImageBitmap ? createImageBitmap(n) : n).then(b => { o.bm = b; }).catch(() => { n.onload = () => { o.bm = n; }; if (n.complete && n.naturalWidth) o.bm = n; }); return o; });
function rain(cv, n, sizes) {
  const g = cv.getContext('2d'); let w = 0, h = 0, D = 1; const P = Array.from({ length: n }, (_, i) => ({ z: (i + .5) / n, x: (i * .618 + .13) % 1, y: Math.random() * 1.5 - .3, c: i % 6, f: Math.random() * 24, s: Math.random() * 6.28, d: i % 2 ? 1 : -1 }));
  const fit = () => { w = cv.clientWidth; h = cv.clientHeight; D = Math.min(w > 860 ? 1 : 1.5, devicePixelRatio || 1); cv.width = w * D; cv.height = h * D; };
  return { fit, cv, draw(dt, t, rush, alpha) {
    set(cv, 'visibility', alpha > 0 ? 'visible' : 'hidden'); if (alpha <= 0) return; if (!w) fit(); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, w, h); const m = Math.min(1, w / 900);
    for (const p of P) { const S = (sizes[0] + (sizes[1] - sizes[0]) * p.z ** 1.6) * (.55 + .45 * m), v = (.055 + .085 * p.z) * (1 + rush * 5);
      p.y += v * dt; p.f = mod(p.f + dt * (4.5 + 5 * (1 - p.z)) * p.d * (1 + rush), 24); if (p.y * h > h + S) { p.y = -S / h - Math.random() * .25; p.x = Math.random(); p.c = (p.c + 1 + (Math.random() * 4 | 0)) % 6; }
      const im = ATLAS[p.c].bm; if (!im) continue; const F = im.width / 6, k = p.f | 0, x = p.x * w + Math.sin(t * .9 + p.s) * S * .35, r = Math.sin(t * .7 + p.s) * .28;
      g.globalAlpha = alpha; g.translate(x, p.y * h); g.rotate(r); g.drawImage(im, k % 6 * F, (k / 6 | 0) * F, F, F, -S / 2, -S / 2, S, S); g.setTransform(D, 0, 0, D, 0, 0); }
    g.globalAlpha = 1; } };
}
const rain1 = rain($('#rain1'), 20, [95, 280]), rain2 = rain($('#rain2'), 13, [80, 260]), rain3 = rain($('#rain3'), 11, [80, 230]);
// les baleines du parapluie vues d'en haut, dessinées une fois puis seulement tournées
[['#ribs', 9, .24], ['#ribs2', 8, .26]].forEach(([id, n, a]) => { const v = el('canvas'), x = (v.width = v.height = 1100, v.getContext('2d')), R = v.width / 2, W = 6.28319 / n; for (let i = 0; i < n; i++) for (let j = 0; j < 60; j++) { const s = i * W + j * W / 60; x.fillStyle = `rgba(0,0,0,${a * (1 - j / 60)})`; x.beginPath(); x.moveTo(R, R); x.arc(R, R, R, s, s + W / 60 + (j < 59 ? .0004 : 0)); x.fill(); } v.toBlob(b => { $(id).src = URL.createObjectURL(b); }); });
// positions des sections, mesurées seulement quand la page change de taille
const geo = {}; let stale = true, sy = 0; const at = id => { const g = geo[id]; return { top: g.t - sy, bottom: g.t - sy + g.h, height: g.h }; };
function survey() { stale = false; for (const id of ['top', 'carte', 'salle', 'reel', 'table', 'venir']) { const r = $('#' + id).getBoundingClientRect(); geo[id] = { t: r.top + scrollY, h: r.height }; } geo.cards = $('#cards').scrollWidth; }
if (self.ResizeObserver) { const ro = new ResizeObserver(() => { stale = true; }); [document.body, ...['top', 'carte', 'salle', 'reel', 'table', 'venir', 'cards'].map(i => $('#' + i))].forEach(e => ro.observe(e)); } else setInterval(() => { stale = true; }, 400);
const spinner = $('#spin'), ribs2 = $('#ribs2'); let lastY = scrollY, rush = 0;
function weather(dt, t) {
  const d = Math.abs(sy - lastY) / innerHeight / dt; lastY = sy; rush += (Math.min(1, d * .5) - rush) * Math.min(1, dt * 5); if (calm) dt = 0;
  if (document.body.classList.contains('lnk')) return rain3.draw(dt, t, 0, 1);
  const a = at('top'), b = at('carte'), see = b.bottom > 0 && b.top < innerHeight; if (a.bottom <= 0) set(rain1.cv, 'visibility', 'hidden'); set(rain2.cv, 'visibility', see ? 'visible' : 'hidden'); set(ribs2, 'visibility', see ? 'visible' : 'hidden');
  if (a.bottom > 0) rain1.draw(dt, t, rush, qrm ? 1 : clamp(1 - (fp - .5) / .14) + clamp((land - .3) / .4));   // on les arrête quand la caméra passe à la verticale de la table
  if (see) { rain2.draw(dt, t, rush, 1); spinTo += dt * 5; spin += (spinTo - spin) * (calm ? 1 : Math.min(1, dt * 3.2)); spinner.style.transform = `rotate(${spin}deg)`; for (const x of badges) x.style.transform = `rotate(${-spin}deg)`; ribs2.style.transform = `rotate(${spin}deg)`; }
}

/* ---------- film et table tournante ---------- */
const N = TABLE.length, NF = 57, FILM = 215, LAND = 45, STEP = 33; // hauteurs en % d'écran
const stage = $('#stage'), cv = $('#film'), cx2 = cv.getContext('2d'), wheel = $('#wheel'), disc = $('#top3'), ribs = $('#ribs');
let W = 0, H = 0, port = false, G = {}, k = 0, kt = 0, fp = 0, land = 0, shown = -1, drag = null, painted = '', drawn = '';
const frames = { d: [], m: [] }, plates = TABLE.map((t, i) => { const b = el('button', 'pl', `<img src="${asset(`p/${t.p}.webp`)}" alt="${fullName(byId[t.id])}" draggable="false">`); b.type = 'button'; b.onclick = () => { if (!moved) go(i); }; b.onfocus = () => { if (b.matches(':focus-visible')) go(i); }; $('#plates').append(b); b.img = b.firstChild; return b; });
TABLE.forEach(() => $('#dots').append(el('i')));
// le film arrive en un seul fichier : une image sur seize d'abord, puis les images entre elles
async function reelOf(c, put) {
  const rd = (await fetch(`film-${c}.bin`)).body.getReader(); let buf = new Uint8Array(0), n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) return; const b = new Uint8Array(buf.length - n + value.length); b.set(buf.subarray(n)); b.set(value, buf.length - n); buf = b; n = 0;
    for (;;) { if (buf.length - n < 8) break; const v = new DataView(buf.buffer, n), len = v.getUint32(4); if (buf.length - n < 8 + len) break; put(v.getUint32(0), new Blob([buf.slice(n + 8, n + 8 + len)], { type: 'image/webp' })); n += 8 + len; } }
}
function load(c) { if (frames[c].asked || qrm || document.body.classList.contains('lnk')) return; frames[c].asked = 1; reelOf(c, (i, b) => { frames[c][i] = b; }).catch(() => { frames[c].asked = 0; }); }
function measure() {
  W = stage.clientWidth; H = stage.clientHeight; port = tall.matches; const a = port ? 608 / 1080 : 16 / 9, rh = Math.max(H, W / a), rw = rh * a;
  if (port) G = { x: W / 2, y: H / 2 + .69 * rh, R: .75 * rh, ring: .52 * rh, d: .40 * rh, base: -90 };
  else G = { x: W / 2 + .48 * rw, y: H / 2, R: .95 * rh, ring: .655 * rh, d: .445 * rh, base: 180 };
  if (port && qrm) { const R = Math.min(Math.max(W * 1.1, 400), 620); G = { x: W / 2, y: H * .5 + R, R, ring: R * .69, d: Math.min(R * .56, H * .36), base: -90 }; }
  G.rw = rw; G.rh = rh; stage.style.setProperty('--cx', G.x + 'px'); stage.style.setProperty('--cy', G.y + 'px'); stage.style.setProperty('--R', G.R + 'px');
  const D = port ? Math.min(1.5, devicePixelRatio || 1) : Math.min(devicePixelRatio || 1, Math.max(.75, 1400 / W)); stage.style.setProperty('--rb', 2.1 * Math.hypot(Math.max(G.x, W - G.x), Math.max(G.y, H - G.y)) + 'px'); cv.width = W * D; cv.height = H * D; drawn = ''; load(port ? 'm' : 'd'); const S = G.d * 1.16; plates.forEach(p => { p.style.width = p.style.height = S + 'px'; p.style.margin = `${-S / 2}px 0 0 ${-S / 2}px`; }); shown = -1;
}
const ready = new Map(), asked = new Set(); let filmDir = 1, lastWant = 0;   // images décodées d'avance autour de la position
const decode = b => self.createImageBitmap ? createImageBitmap(b) : new Promise((y, n) => { const m = new Image(); m.onload = () => y(m); m.onerror = n; m.src = URL.createObjectURL(b); });
function drawFilm() {
  const c = port ? 'm' : 'd', F = frames[c], want = Math.round(fp * (NF - 1)); if (want !== lastWant) { filmDir = want > lastWant ? 1 : -1; lastWant = want; }
  const near = i => i % 14 === 0 || i >= want - (filmDir > 0 ? 3 : 9) && i <= want + (filmDir > 0 ? 9 : 3);
  for (const [k, b] of ready) if (k[0] !== c || !near(+k.slice(1))) { b.close?.(); ready.delete(k); }
  const get = i => { const k = c + i; if (asked.size > 3 || !F[i] || !near(i) || ready.has(k) || asked.has(k)) return; asked.add(k); decode(F[i]).then(b => { ready.set(k, b); }).catch(() => {}).finally(() => asked.delete(k)); };
  for (let d = 0; d < 10; d++) get(want + d * filmDir); for (let i = 0; i < NF; i += 14) get(i);
  let im, key; for (let d = 0; d < NF && !im; d++) for (const i of [want - d, want + d]) if (ready.has(c + i)) { im = ready.get(key = c + i); break; }
  if (!im || drawn === key) return; drawn = key; const D = cv.width / W; cx2.imageSmoothingQuality = 'high'; cx2.drawImage(im, (W - G.rw) / 2 * D, (H - G.rh) / 2 * D, G.rw * D, G.rh * D); set(cv, 'opacity', '1');
}
function paint(c, first) {
  const A = $('#paintA'), B = $('#paintB'); if (first || calm) { A.style.background = c; B.style.background = 'none'; painted = c; return; } if (c === painted) return; const was = painted; painted = c; A.style.background = was; B.style.background = c;
  B.getAnimations().forEach(a => a.cancel()); const at = `at ${G.x}px ${G.y}px`; B.style.visibility = 'visible'; B.animate([{ clipPath: `circle(${G.R * .96}px ${at})` }, { clipPath: `circle(${Math.hypot(W, H) * 1.25 + G.R}px ${at})` }], { duration: 800, easing: 'cubic-bezier(.3,.1,.2,1)' }).onfinish = () => { A.style.background = c; B.style.visibility = 'hidden'; };
}
function tell(i) {
  const t = TABLE[i], it = byId[t.id], first = shown < 0; shown = i; let w = fullName(it).replace(/ \(.*\)/, '').split(' '); if (w.length > 3) w = [w.slice(0, -2).join(' '), ...w.slice(-2)]; w = w.reduce((a, x) => { if (a.length && a.at(-1).length < 4) a[a.length - 1] += ' ' + x; else a.push(x); return a; }, []);
  const h = $('#dName'); h.setAttribute('aria-label', fullName(it)); h.innerHTML = w.map((x, j) => `<span><i style="animation-delay:${j * 60}ms">${x}</i></span>`).join('');
  const long = Math.max(...w.map(x => x.length)), col = port ? W - 48 : W * .37; h.style.fontSize = (port ? Math.min(H * .29 / w.length / 1.35, 74, col / (long * .47)) : Math.min(H * .47 / w.length, H * .2, col / (long * .465))) + 'px';
  $('#dDesc').textContent = it[lang] || ''; if (!port) { const D = $('#dish'), pad = parseFloat(getComputedStyle(D).paddingTop) || 0, bar = $('.bar').offsetHeight + 24, rest = [...D.children].slice(1).reduce((a, e) => a + (e.offsetHeight ? e.offsetHeight + parseFloat(getComputedStyle(e).marginTop) : 0), 0), max = (H - pad - 2 * Math.max(0, bar - pad) - rest) / w.length / 1.06; if (rest && parseFloat(h.style.fontSize) > max) h.style.fontSize = Math.max(26, max) + 'px'; } $('#dPrice').textContent = da(it.price); [...$('#dots').children].forEach((d, j) => d.classList.toggle('on', j === i));
  $('#prev').disabled = !qrm && i === 0; $('#next').disabled = !qrm && i === N - 1; paint(t.c, first);
}
const yOf = i => $('#top').offsetTop + (FILM + LAND + STEP * i) / 100 * H + 2;
function go(i) { if (qrm) { const d = mod(i - kt + N / 2, N) - N / 2; kt += d; } else jump(yOf(clamp(i, 0, N - 1))); }
let lenis; const jump = (y, now) => { if (lenis) lenis.scrollTo(y, now ? { immediate: true, force: true } : { duration: .9 }); else scrollTo({ top: y, behavior: now || calm ? 'auto' : 'smooth' }); };
$('#prev').onclick = () => go(shown - 1); $('#next').onclick = () => go(shown + 1); $('#sit').onclick = () => { if (lenis) lenis.scrollTo(yOf(0), { duration: 5, easing: t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2 }); else jump(yOf(0)); };
$('#dAdd').onclick = e => change(keyOf(byId[TABLE[mod(shown, N)].id]), 1, plates[mod(shown, N)]);
addEventListener('keydown', e => { if (document.querySelector('dialog[open]') || /INPUT|TEXTAREA/.test(e.target.tagName) || land < .9) return; if (stage.getBoundingClientRect().bottom < H * .5) { const b = $('#carte').getBoundingClientRect(); if (b.top < innerHeight * .5 && b.bottom > innerHeight * .5) { if (e.key === 'ArrowRight') turn(pg + 1, 1); if (e.key === 'ArrowLeft') turn(pg - 1, -1); } return; } if (e.key === 'ArrowRight') go(shown + 1); if (e.key === 'ArrowLeft') go(shown - 1); });
// on attrape la table et on la tourne
let moved = false; const ang = e => { const r = stage.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - G.y, e.clientX - r.left - G.x) * 57.2958; };
[wheel, $('#plates')].forEach(t => t.addEventListener('pointerdown', e => { if (land < .9 || e.button) return; moved = false; drag = { a: ang(e), k, x: e.clientX, y: e.clientY }; }));
addEventListener('pointermove', e => { if (!drag) return; if (!moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return; moved = true; wheel.classList.add('drag'); let d = mod(ang(e) - drag.a + 180, 360) - 180; drag.now = drag.k - d / 40; if (!qrm) drag.now = clamp(drag.now, -.3, N - .7); });
const drop = () => { if (!drag) return; const n = drag.now; drag = null; wheel.classList.remove('drag'); if (n == null) return; const v = Math.round(n); if (qrm) kt = v; else { jump(yOf(clamp(v, 0, N - 1)), 1); } setTimeout(() => { moved = false; }, 60); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop); addEventListener('dragstart', e => e.preventDefault());

const io = $('#intro'), dish = $('#dish'), paintA = $('#paintA'); let last = 0, wasLand = 1;
function tick(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (lenis) lenis.raf(t); requestAnimationFrame(tick); if (stale) survey(); sy = scrollY; weather(dt, t / 1000);
  if (document.body.classList.contains('lnk')) return; const r = at('top'); reel(); if (r.bottom < -50) { set(cv, 'visibility', 'hidden'); set(ribs, 'visibility', 'hidden'); return; }
  if (qrm) land = clamp(land + dt * 1.1); else {
    const y = -r.top / H * 100, w = clamp(y / FILM), ld = clamp((y - FILM) / LAND), s = clamp((y - FILM - LAND) / STEP, 0, N - 1), f = s % 1;
    const q = calm ? 1 : 1 - Math.exp(-dt * 11); fp += (w - fp) * q; land += (ld - land) * q; if (Math.abs(ld - land) < .002) land = ld; if (Math.abs(w - fp) < .0008) fp = w; if (!drag) kt = Math.floor(s) + ease(clamp((f - .22) / .56));
    drawFilm(); const o = 1 - clamp(fp / .13); set(io, 'opacity', o); set(io, 'visibility', o < .02 ? 'hidden' : 'visible'); set(io, 'transform', `translateY(${(1 - o) * -40}px)`);
  }
  const aim = drag && drag.now != null ? drag.now : kt; k += (aim - k) * (calm ? 1 : 1 - Math.exp(-dt * (drag ? 26 : 8))); if (Math.abs(aim - k) < .0004) k = aim;
  if (!land) set(cv, 'visibility', 'visible'); if (!land && !wasLand) return; wasLand = land;
  // la couleur s'ouvre comme un parapluie vu d'en haut, la table en est le centre
  const op = clamp(land / .3), g = ease(clamp((land - .08) / .6)), A = paintA;
  set(wheel, 'opacity', op); set(wheel, 'visibility', op ? 'visible' : 'hidden'); set(ribs, 'opacity', g); set(ribs, 'visibility', g ? 'visible' : 'hidden'); set(A, 'clipPath', land >= 1 ? 'none' : `circle(${g ? G.R * .9 + g * (Math.hypot(W, H) + G.R) : 0}px at ${G.x}px ${G.y}px)`); set(cv, 'visibility', land >= 1 ? 'hidden' : 'visible');
  set(disc, 'transform', `rotate(${-k * 40}deg)`); set(ribs, 'transform', `rotate(${-k * 40 + 12}deg)`);
  plates.forEach((p, i) => { let d = mod(i - k + N / 2, N) - N / 2; const a = (G.base + d * 40) * .0174533, e = clamp((land - .34 - Math.abs(d) * .05) / .36), z = 1 - (1 - e) ** 3, sc = (.8 + .26 * Math.max(0, 1 - Math.abs(d))) * (1 + (1 - z) * .55);
    const x = G.x + G.ring * Math.cos(a), y = G.y + G.ring * Math.sin(a), off = x < -G.d || y > H + G.d || y < -G.d || x > W + G.d || !e; set(p, 'visibility', off ? 'hidden' : 'visible'); if (off) return;
    set(p, 'opacity', clamp(e * 7)); set(p, 'transform', `translate(${x}px,${y}px) scale(${sc})`); set(p.img, 'transform', `rotate(${d * 40}deg)`); });
  const D = dish, on = land > .62; if (D.hidden === on) { D.hidden = !on; if (on) shown = -1; } if (land > .02) { const i = mod(Math.round(k), N); if (i !== shown && (on || shown < 0)) tell(i); }
}

/* ---------- salle, cartes, QR ---------- */
[['f/d0.webp', 'La salle', 'The room'], ['f/d20.webp', 'Les parapluies', 'The umbrellas'], ['c/four.webp', 'Le four', 'The oven'], ['c/melange.webp', 'Les grillades', 'The grill'], ['c/libanais.webp', 'Les libanais', 'Lebanese wraps'], ['c/burger.webp', 'Les burgers', 'Burgers'], ['c/pasta.webp', 'Les pâtes', 'Pasta'], ['c/enseigne.webp', 'L’enseigne', 'The sign']].forEach(([s, fr, en], i) => {
  const b = el('button', i ? '' : 'on', `<img src="${asset(s)}" alt="" loading="lazy" decoding="async"><span data-t="st${i}">${fr}</span>`); b.type = 'button'; EN['st' + i] = en; b.lastChild.fr = fr; const f = () => $$('.strips button').forEach(x => x.classList.toggle('on', x === b)); b.onclick = f; b.onpointerenter = e => { if (e.pointerType === 'mouse') f(); }; $('#strips').append(b); });
[['hrira', 'soupe'], ['liban-poulet', 'libanais'], ['tenders-5', 'tenders'], ['pizza-margherita', 'four'], ['poutine-viande', 'poutine'], ['panini-kebab', 'panini']].forEach(([id, p]) => { const i = byId[id], c = el('article', 'card', `<img src="${asset(`c/${p}.webp`)}" alt="" loading="lazy" decoding="async"><div><h3>${fullName(i).replace(/ \(.*\)/, '').replace('5 pièces tenders + frites', '5 tenders + frites')}</h3><p>${da(i.price)}</p><button type="button" aria-label="Ajouter : ${fullName(i)}">${PLUS}</button></div>`); c.querySelector('button').onclick = e => change(id, 1, e.currentTarget); $('#cards').append(c); });
$('#rbt').textContent = Array(3).fill(CARTE.map(c => c.t.replace(/^Nos /, '')).slice(0, 15).join('   ✦   ')).join('   ✦   ');
const ribbon = $('#rbt'), cards = $('#cards'); let reelAt = null;
function reel() {
  if (qrm) return; const r = at('reel'); if (r.bottom < 0 || r.top > innerHeight || r.top === reelAt) return; reelAt = r.top; ribbon.setAttribute('startOffset', -900 + (r.top - innerHeight) * .45);
  set(cards, 'transform', !tall.matches ? `translateX(${-clamp(-r.top / (r.height - innerHeight)) * Math.max(0, geo.cards - innerWidth)}px)` : '');
}
let place; addEventListener('scroll', () => {
  if (!qrm && geo.top) { const y = scrollY, now = ['carte', 'salle', 'table', 'venir'].filter(i => geo[i].t - y < innerHeight * .45).at(-1); if (now === place) return; place = now; $$('.bar nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + now)); }
}, { passive: true });

/* ---------- vérifier, puis montrer au serveur ---------- */
const P = $('#panier'), B = $('#bon'); $$('[data-open]').forEach(b => { b.onclick = () => { $('#err').textContent = ''; P.showModal(); if (lenis) lenis.stop(); }; });
[P, B].forEach(d => { d.addEventListener('close', () => { if (lenis && !P.open && !B.open) lenis.start(); }); }); P.onclick = e => { if (e.target === P) P.close(); };
const out = () => $('#how input[value=out]').checked; $('#how').onchange = () => { $('#fT').hidden = out(); $('#fN').hidden = !out(); $('#err').textContent = ''; };
$('#tNum').oninput = e => { e.target.value = e.target.value.replace(/\D/g, ''); store.set('table', e.target.value); }; $('#tNum').value = store.get('table') || ''; $('#pf').onsubmit = e => { if (e.submitter?.value !== 'close') { e.preventDefault(); $('#show').click(); } };
$('#show').onclick = () => {
  const n = $('#tNum').value.trim(), who = $('#tName').value.trim(), err = !count() ? 'e0' : out() ? (who ? '' : 'eN') : n ? '' : 'eT'; $('#err').textContent = err ? u(err) : ''; if (err) { if (err !== 'e0') (out() ? $('#tName') : $('#tNum')).focus(); return; }
  // le bon est lu par le serveur : il reste en français
  const head = out() ? `${UI.fr.out} : ${who}` : `Table ${n}`, note = $('#tNote').value.trim(), fr = key => { const [id, o] = key.split('|'), i = byId[id]; return fullName(i) + (Array.isArray(i.price) ? (+o ? ', grande' : ', petite') : o ? ', ' + o.toLowerCase() : ''); };
  $('#bT').textContent = head; $('#bT').style.fontSize = head.length > 9 ? 'clamp(34px,9vw,48px)' : ''; $('#bN').textContent = note;
  $('#bL').replaceChildren(...Object.entries(cart).map(([key, q]) => { const l = el('li', '', `<b>${q}</b><span></span><span>${da(info(key).price * q)}</span>`); l.children[1].textContent = fr(key); return l; }));
  $('#wa').href = `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent([`Commande Paradise`, head, '', ...Object.entries(cart).map(([key, q]) => `${q} x ${fr(key)} : ${da(info(key).price * q)}`), '', `Total : ${da(total())}`, note].join('\n').trim());
  P.close(); B.showModal(); B.scrollTop = 0; if (lenis) lenis.stop();
};
$('#edit').onclick = () => { B.close(); P.showModal(); if (lenis) lenis.stop(); };
$('#done').onclick = () => { cart = {}; store.set('cart', '{}'); $('#tNote').value = ''; B.close(); drawCart(); toast(u('bye')); };

// sur ordinateur, on ne peut pas toujours appeler : le numéro est aussi copié
document.addEventListener('click', e => { if (!e.target.closest('a[href^="tel:"]') || !matchMedia('(pointer:fine)').matches) return; navigator.clipboard?.writeText('0556897277').then(() => toast(`05 56 89 72 77 ${u('copied')}`)).catch(() => {}); });

/* ---------- site, menu de table (#menu, #menu-5) ou page de liens (#liens, #liens-5) ---------- */
const tno = el('span', 'tno'); $('.lang').before(tno);
function route(first) {
  const lk = location.hash.match(/^#liens(?:-(\d{1,3}))?$/); const lwas = document.body.classList.contains('lnk'); document.body.classList.toggle('lnk', !!lk); if (lk) { $('#lkMenu').href = '#menu' + (lk[1] ? '-' + lk[1] : ''); rain3.fit(); scrollTo(0, 0); }
  const m = location.hash.match(/^#menu(?:-(\d{1,3}))?$/), was = qrm; qrm = !!m; document.body.classList.toggle('qrm', qrm);
  if (m && m[1]) { $('#tNum').value = m[1]; store.set('table', m[1]); } tno.classList.toggle('on', !!(m && m[1])); if (m && m[1]) tno.textContent = 'Table ' + m[1];
  stale = true; if (was !== qrm || first || lwas && !lk) { land = 0; k = kt = 0; measure(); drawMenu(); drawCart(); if (was !== qrm && !first) scrollTo(0, 0); }
}
addEventListener('hashchange', () => route()); let rw = 0, rz = 0; const touch = matchMedia('(pointer:coarse)').matches; addEventListener('resize', () => { stale = true; if (innerWidth === rw && (port || touch)) return; rw = innerWidth; cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { measure(); rain1.fit(); rain2.fit(); rain3.fit(); reelAt = null; drawMenu(); drawCart(); }); });
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || /^#(menu|liens)/.test(a.hash)) return; const t = $(a.hash); if (qrm && t) return; if (document.body.classList.contains('lnk')) { history.replaceState(null, '', location.pathname + location.search); location.hash = 'top'; return; } if (t) { e.preventDefault(); jump(a.hash === '#top' ? 0 : t.getBoundingClientRect().top + scrollY - (a.hash === '#carte' ? 0 : 80)); t.tabIndex = -1; t.focus({ preventScroll: true }); } });
texts(); rw = innerWidth; route(true); requestAnimationFrame(tick);
import('https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.mjs').then(m => { const q = (m.default || m)(0, 'M'); q.addData(PUBLIC_URL + '#liens'); q.make(); $('#qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }).catch(() => { $('#qr').remove(); });
if (!calm && matchMedia('(pointer:fine)').matches) import('https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.mjs').then(m => { lenis = new m.default({ lerp: .11 }); if (P.open || B.open) lenis.stop(); }).catch(() => {});
// une fois la page prête, on prépare les photos du menu pour que les pages tournent sans attendre
addEventListener('load', () => setTimeout(() => { if (!document.body.classList.contains('lnk')) [...new Set(Object.values(PHOTO))].forEach(f => { const m = new Image(); m.decoding = 'async'; m.src = asset(`c/${f}.webp`); }); }, 1200));
})();
