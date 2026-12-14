/* Língua da página: "pt" (por defeito) ou "en" */
const EN=document.documentElement.lang==="en";
/* De mãos dadas pelo Martim: comportamento partilhado por todas as páginas */
/* ---------- copiar (IBAN, link) ---------- */
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
  const lbl=b.dataset.label||(b.dataset.label=b.textContent);
  try{await navigator.clipboard.writeText(b.dataset.copy)}catch(e){}
  b.textContent=EN?'Copied':'Copiado';b.classList.add('done');setTimeout(()=>{b.textContent=lbl;b.classList.remove('done')},2200);
}));


/* ---------- cover picker (visitor feature, remembered per browser) ---------- */
const PALETTES={
 menta:{n:'Menta e tangerina',cover:'#BFE6D6',on:'#173A2E',hl:'#FFB066',pen:'#1F4A3E',act:'#B3471A',ai:'#fff',caps:['#FF8A3D','#F27BA5','#4FA8D8','#2FA36B']},
 ceu:{n:'Céu e marinho',cover:'#C3DFF4',on:'#14304A',hl:'#FFD27A',pen:'#1B3F66',act:'#1C4F80',ai:'#fff',caps:['#F29A4A','#EE8AB0','#1C4F80','#5DBB8A']},
 pessego:{n:'Pêssego e azul',cover:'#FFD4BC',on:'#3A1F12',hl:'#9FD4F2',pen:'#264466',act:'#1F5E8C',ai:'#fff',caps:['#F07F45','#E97BA3','#4B9ED6','#6DBB7C']},
 limao:{n:'Limão e grafite',cover:'#F3E98F',on:'#22221E',hl:'#A3E2C9',pen:'#2F3440',act:'#2B2D33',ai:'#fff',caps:['#FF8A3D','#EE7FA8','#4FA8D8','#2FA36B']},
 rosa:{n:'Rosa e verde',cover:'#F6C7D4',on:'#3A1623',hl:'#BFE8A9',pen:'#2E4A3A',act:'#2F7A4F',ai:'#fff',caps:['#F28A3B','#D94F84','#5FAEDB','#3E9E5E']},
 noite:{n:'Azul-noite e tampinhas',cover:'#1E2B45',on:'#F4F1EA',hl:'#FFB86B',pen:'#1E2B45',act:'#F2784B',ai:'#1B1D2A',hoc:'#FFB86B',caps:['#FF9A4D','#F28AB3','#6EC1EA','#79C98A']},
 oceano:{n:'Oceano e areia',cover:'#226873',on:'#FFFFFF',hl:'#F5D7A6',pen:'#1D4F57',act:'#E3703F',ai:'#1B1D2A',hoc:'#F5D7A6',caps:['#F5A25D','#F29BB8','#BFE6F0','#F5D7A6']},
 alperce:{n:'Alperce e ameixa',cover:'#F7B774',on:'#2D1A2E',hl:'#D8C6F1',pen:'#4A2C5E',act:'#6A3B8C',ai:'#fff',caps:['#E0602A','#D96A9A','#5A8FD0','#7A5AA6']},
 algodao:{n:'Algodão-doce',cover:'#CFE3F7',on:'#1E2F45',hl:'#FFC4E1',pen:'#2B3F66',act:'#B8336F',ai:'#fff',caps:['#FF9C6B','#F07AB2','#6BA7E8','#8AD1B0']},
 reciclado:{n:'Papel reciclado e laranja',cover:'#D8D5CE',on:'#262626',hl:'#FFA25F',pen:'#2F3A45',act:'#B24612',ai:'#fff',caps:['#FF8A3D','#EE7FA8','#4FA8D8','#2FA36B']},
 festa:{n:'Festa das tampinhas',cover:'#FFF3D6',on:'#1B1D2A',hl:'#FFD166',pen:'#1A3E5C',act:'#C02A55',ai:'#fff',caps:['#EF476F','#FFD166','#06D6A0','#118AB2']},
 lavanda:{n:'Lavanda e lima',cover:'#D8CCF2',on:'#241A40',hl:'#D4EE6A',pen:'#34295E',act:'#5B3DA6',ai:'#fff',caps:['#FF8A3D','#F27BA5','#4FA8D8','#2FA36B']}
};
const NAMES_EN={menta:'Mint and tangerine',ceu:'Sky and navy',pessego:'Peach and blue',limao:'Lemon and graphite',rosa:'Pink and green',noite:'Midnight and caps',oceano:'Ocean and sand',alperce:'Apricot and plum',algodao:'Candyfloss',reciclado:'Recycled paper and orange',festa:'Bottle-cap party',lavanda:'Lavender and lime'};
function palName(id){return EN?(NAMES_EN[id]||PALETTES[id].n):PALETTES[id].n}
let PICKER=['menta','ceu','pessego','limao','rosa','noite','oceano','alperce','algodao','reciclado','festa','lavanda'];
const root=document.documentElement;
const FAV="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 121.37 121.37\"><circle fill=\"{bg}\" cx=\"60.68\" cy=\"60.68\" r=\"60.68\"/><path fill=\"{b}\" d=\"M72.25,73.72c-.21,3.27-.42,6.44-.63,9.49-.11,1.31-.21,2.66-.31,4.05-.11,1.39-.22,2.75-.35,4.07-.13,1.32-.25,2.59-.35,3.8-.1,1.21-.21,2.28-.31,3.21l-17.17.86c.03-.25-1.53-1.53-1.53-1.53l1.72-.09c.33-2.94.61-5.55.83-7.85.26-2.71.46-5.04.59-6.99.13-1.95.22-3.58.27-4.89.05-1.31.06-2.36.04-3.15-.03-.79-.05-1.38-.08-1.76-.03-.38-.04-.63-.04-.74,0-1.53-.12-2.77-.35-3.72-.24-.95-.56-1.7-.98-2.25-.42-.54-.93-.91-1.53-1.1-.6-.19-1.27-.29-2-.29-.94,0-1.89.09-2.86.27-.97.18-1.83.53-2.59,1.06-.38.27-3.65.09-3.65.09,0,0,2.05,1.69,1.81,2.18-.47.98-.71,2.29-.71,3.93,0,3.11.01,6.14.04,9.1.03,2.96.09,5.62.2,8,.05,2.75.13,5.39.24,7.89l-18.66.9c.03-.2-1.53-1.53-1.53-1.53l1.75-.08c.3-2.33.5-4.61.6-6.85.13-2.75.2-5.23.2-7.44,0-4.14-.17-8.25-.51-12.33-.34-4.08-.93-8.31-1.76-12.7,3.34-.05,6.09-.12,8.23-.2,2.14-.08,3.84-.18,5.1-.29,1.46-.11,2.59-.23,3.37-.37l.16,4.95c1.1-.93,2.31-1.8,3.65-2.62,1.33-.82,2.73-1.52,4.19-2.11,1.46-.59,2.99-1.05,4.59-1.39,1.59-.34,3.23-.51,4.9-.51,1.88,0,3.54.08,4.98.22,1.44.15,2.69.44,3.76.86,1.07.42,1.97,1.01,2.7,1.76.73.75,1.36,1.71,1.88,2.88.94-.76,1.97-1.49,3.1-2.19,1.12-.7,2.35-1.31,3.68-1.84,1.33-.53,2.76-.95,4.27-1.25,1.51-.3,3.19-.45,5.02-.45,2.87,0,5.3.18,7.29.53,1.99.35,3.59,1.07,4.82,2.15,1.23,1.08,2.12,2.6,2.67,4.58.55,1.98.82,4.59.82,7.83,0,4.66-.21,9.33-.63,14.01-.42,4.68-.86,9.5-1.33,14.46l-17.17.86c.03-.21-1.53-1.53-1.53-1.53l1.73-.08c.52-4.31.89-7.99,1.09-11.04.24-3.42.38-6.18.43-8.28.05-2.1.05-3.62,0-4.56-.05-.94-.08-1.47-.08-1.57,0-1.5-.14-2.73-.43-3.68-.29-.95-.68-1.7-1.18-2.23-.5-.53-1.07-.89-1.72-1.08-.65-.19-1.37-.29-2.16-.29-.47,0-.99.02-1.57.06-.58.04-1.18.18-1.8.41-.63.23-1.24.59-1.84,1.08-.3.25-3.48.08-3.48.08,0,0,1.52,1.32,1.8,1.96.32.76.25,2.32.27,3.27.03.95.04,1.62.04,2Z\"/><path fill=\"{b}\" d=\"M101.26,34.37c0,1.29-.21,2.49-.63,3.6s-1.04,2.07-1.88,2.88-1.89,1.45-3.16,1.91-2.77.69-4.48.69c-1.88,0-3.45-.23-4.73-.69s-2.32-1.1-3.13-1.91-1.4-1.77-1.75-2.88-.53-2.31-.53-3.6.19-2.43.56-3.54c.38-1.11.97-2.08,1.78-2.91s1.87-1.49,3.16-1.97,2.84-.72,4.63-.72,3.33.24,4.6.72,2.32,1.14,3.13,1.97,1.42,1.81,1.82,2.91.59,2.29.59,3.54Z\"/><path fill=\"{b}\" d=\"M67.84,34.37c0,1.29-.21,2.49-.63,3.6-.42,1.11-1.04,2.07-1.88,2.88s-1.89,1.45-3.16,1.91-2.77.69-4.48.69c-1.88,0-3.45-.23-4.73-.69s-2.32-1.1-3.13-1.91-1.4-1.77-1.75-2.88-.53-2.31-.53-3.6.19-2.43.56-3.54c.38-1.11.97-2.08,1.78-2.91s1.87-1.49,3.16-1.97,2.84-.72,4.63-.72,3.33.24,4.6.72,2.32,1.14,3.13,1.97,1.42,1.81,1.82,2.91.59,2.29.59,3.54Z\"/><path fill=\"{c}\" d=\"M70.72,72.19c-.21,3.27-.42,6.44-.63,9.49-.11,1.31-.21,2.66-.31,4.05-.11,1.39-.22,2.75-.35,4.07-.13,1.32-.25,2.59-.35,3.8-.1,1.21-.21,2.28-.31,3.21l-15.45.77-1.72.09c.02-.17-1.53-1.53-1.53-1.53l1.73-.09c.34-2.97.6-5.53.83-7.85.26-2.71.46-5.04.59-6.99.13-1.95.22-3.58.27-4.89.05-1.31.06-2.36.04-3.15-.03-.79-.05-1.38-.08-1.76-.03-.38-.04-.63-.04-.74,0-1.53-.12-2.77-.35-3.72-.24-.95-.56-1.7-.98-2.25-.42-.54-.93-.91-1.53-1.1-.6-.19-1.27-.29-2-.29-.94,0-1.89.09-2.86.27-.97.18-1.83.53-2.59,1.06-.38.27-3.57.31-3.57.31,0,0,1.96,1.47,1.73,1.96-.47.98-.71,2.29-.71,3.93,0,3.11.01,6.14.04,9.1.03,2.96.09,5.62.2,8,.05,2.75.13,5.39.24,7.89l-16.91.82-.98.05-.77.04c.03-.24-1.53-1.53-1.53-1.53l1.75-.09c.3-2.33.5-4.61.6-6.84.13-2.75.2-5.23.2-7.44,0-4.14-.17-8.25-.51-12.33-.34-4.08-.93-8.31-1.76-12.7,3.34-.05,6.09-.12,8.23-.2,2.14-.08,3.84-.18,5.1-.29,1.46-.11,2.59-.23,3.37-.37l.16,4.95c1.1-.93,2.31-1.8,3.65-2.62,1.33-.82,2.73-1.52,4.19-2.11,1.46-.59,2.99-1.05,4.59-1.39,1.59-.34,3.23-.51,4.9-.51,1.88,0,3.54.08,4.98.22,1.44.15,2.69.44,3.76.86,1.07.42,1.97,1.01,2.7,1.76.73.75,1.36,1.71,1.88,2.88.94-.76,1.97-1.49,3.1-2.19,1.12-.7,2.35-1.31,3.68-1.84,1.33-.53,2.76-.95,4.27-1.25,1.51-.3,3.19-.45,5.02-.45,2.87,0,5.3.18,7.29.53,1.99.35,3.59,1.07,4.82,2.15,1.23,1.08,2.12,2.6,2.67,4.58.55,1.98.82,4.59.82,7.83,0,4.66-.21,9.33-.63,14.01-.42,4.68-.86,9.5-1.33,14.46l-15.45.77-1.71.09c.02-.17-1.53-1.53-1.53-1.53l1.75-.09c.53-4.35.86-7.97,1.07-11.04.24-3.42.38-6.18.43-8.28.05-2.1.05-3.62,0-4.56-.05-.94-.08-1.47-.08-1.57,0-1.5-.14-2.73-.43-3.68-.29-.95-.68-1.7-1.18-2.23-.5-.53-1.07-.89-1.72-1.08-.65-.19-1.37-.29-2.16-.29-.47,0-.99.02-1.57.06-.58.04-1.18.18-1.8.41-.63.23-1.24.59-1.84,1.08-.3.25-3.48.11-3.48.11,0,0,1.52,1.3,1.8,1.93.32.76.25,2.32.27,3.27.03.95.04,1.62.04,2Z\"/><path fill=\"{c}\" d=\"M99.73,32.84c0,1.29-.21,2.49-.63,3.6s-1.04,2.07-1.88,2.88-1.89,1.45-3.16,1.91-2.77.69-4.48.69c-1.88,0-3.45-.23-4.73-.69s-2.32-1.1-3.13-1.91-1.4-1.77-1.75-2.88c-.35-1.11-.53-2.31-.53-3.6s.19-2.43.56-3.54.97-2.08,1.78-2.91c.81-.83,1.87-1.49,3.16-1.97s2.84-.72,4.63-.72,3.33.24,4.6.72,2.32,1.14,3.13,1.97,1.42,1.81,1.82,2.91.59,2.29.59,3.54Z\"/><path fill=\"{c}\" d=\"M66.31,32.84c0,1.29-.21,2.49-.63,3.6s-1.04,2.07-1.88,2.88-1.89,1.45-3.16,1.91-2.77.69-4.48.69c-1.88,0-3.45-.23-4.73-.69s-2.32-1.1-3.13-1.91c-.81-.81-1.4-1.77-1.75-2.88s-.53-2.31-.53-3.6.19-2.43.56-3.54c.38-1.11.97-2.08,1.78-2.91s1.87-1.49,3.16-1.97,2.84-.72,4.63-.72,3.33.24,4.6.72,2.32,1.14,3.13,1.97,1.42,1.81,1.82,2.91.59,2.29.59,3.54Z\"/><path fill=\"{d}\" d=\"M69.19,70.66c-.21,3.27-.42,6.44-.63,9.49-.11,1.31-.21,2.66-.31,4.05-.11,1.39-.22,2.75-.35,4.07-.13,1.32-.25,2.59-.35,3.8-.1,1.21-.21,2.28-.31,3.21l-17.17.86c.42-3.6.76-6.75,1.02-9.47.26-2.71.46-5.04.59-6.99.13-1.95.22-3.58.27-4.89.05-1.31.06-2.36.04-3.15-.03-.79-.05-1.38-.08-1.76-.03-.38-.04-.63-.04-.74,0-1.53-.12-2.77-.35-3.72-.24-.95-.56-1.7-.98-2.25-.42-.54-.93-.91-1.53-1.1-.6-.19-1.27-.29-2-.29-.94,0-1.89.09-2.86.27-.97.18-1.83.53-2.59,1.06-.38.27-3.72.84-3.72.84,0,0,2.11.94,1.88,1.43-.47.98-.71,2.29-.71,3.93,0,3.11.01,6.14.04,9.1.03,2.96.09,5.62.2,8,.05,2.75.13,5.39.24,7.89l-18.66.9c.42-2.89.69-5.71.82-8.47.13-2.75.2-5.23.2-7.44,0-4.14-.17-8.25-.51-12.33-.34-4.08-.93-8.31-1.76-12.7,3.34-.05,6.09-.12,8.23-.2,2.14-.08,3.84-.18,5.1-.29,1.46-.11,2.59-.23,3.37-.37l.16,4.95c1.1-.93,2.31-1.8,3.65-2.62,1.33-.82,2.73-1.52,4.19-2.11,1.46-.59,2.99-1.05,4.59-1.39,1.59-.34,3.23-.51,4.9-.51,1.88,0,3.54.08,4.98.22,1.44.15,2.69.44,3.76.86,1.07.42,1.97,1.01,2.7,1.76.73.75,1.36,1.71,1.88,2.88.94-.76,1.97-1.49,3.1-2.19,1.12-.7,2.35-1.31,3.68-1.84,1.33-.53,2.76-.95,4.27-1.25,1.51-.3,3.19-.45,5.02-.45,2.87,0,5.3.18,7.29.53,1.99.35,3.59,1.07,4.82,2.15,1.23,1.08,2.12,2.6,2.67,4.58.55,1.98.82,4.59.82,7.83,0,4.66-.21,9.33-.63,14.01-.42,4.68-.86,9.5-1.33,14.46l-17.17.86c.63-5.02,1.06-9.24,1.29-12.66.24-3.42.38-6.18.43-8.28.05-2.1.05-3.62,0-4.56-.05-.94-.08-1.47-.08-1.57,0-1.5-.14-2.73-.43-3.68-.29-.95-.68-1.7-1.18-2.23-.5-.53-1.07-.89-1.72-1.08-.65-.19-1.37-.29-2.16-.29-.47,0-.99.02-1.57.06-.58.04-1.18.18-1.8.41-.63.23-1.24.59-1.84,1.08-.3.25-3.53.05-3.53.05,0,0,1.57,1.37,1.85,1.99.34.75.25,2.32.27,3.27.03.95.04,1.62.04,2Z\"/><path fill=\"{d}\" d=\"M98.2,31.31c0,1.29-.21,2.49-.63,3.6s-1.04,2.07-1.88,2.88c-.83.81-1.89,1.45-3.16,1.91s-2.77.69-4.48.69c-1.88,0-3.45-.23-4.73-.69s-2.32-1.1-3.13-1.91-1.4-1.77-1.75-2.88c-.35-1.11-.53-2.31-.53-3.6s.19-2.43.56-3.54c.38-1.11.97-2.08,1.78-2.91s1.87-1.49,3.16-1.97,2.84-.72,4.63-.72,3.33.24,4.6.72,2.32,1.14,3.13,1.97,1.42,1.81,1.82,2.91.59,2.29.59,3.54Z\"/><path fill=\"{d}\" d=\"M64.78,31.31c0,1.29-.21,2.49-.63,3.6s-1.04,2.07-1.88,2.88c-.83.81-1.89,1.45-3.16,1.91s-2.77.69-4.48.69c-1.88,0-3.45-.23-4.73-.69s-2.32-1.1-3.13-1.91-1.4-1.77-1.75-2.88c-.35-1.11-.53-2.31-.53-3.6s.19-2.43.56-3.54.97-2.08,1.78-2.91,1.87-1.49,3.16-1.97,2.84-.72,4.63-.72,3.33.24,4.6.72,2.32,1.14,3.13,1.97c.81.83,1.42,1.81,1.82,2.91.4,1.11.59,2.29.59,3.54Z\"/><path fill=\"#fff\" d=\"M48.51,31.96s.07.11.16.24c.63.97,1.53,1.75,2.52,2.3,2.62,1.47,6.25,1.39,8.43-.84.44-.44.71-.82.99-1.37.05-.1.15-.3.15-.3,0,0-.09.52-.15.69-.24.74-.94,1.91-1.8,2.54-2.75,2.04-6.94,1.45-9.17-1.12-.47-.54-.82-1.15-1.05-1.84-.05-.16-.08-.29-.08-.29Z\"/><path fill=\"#fff\" d=\"M51.22,26.12c-.79,0-1.42.96-1.42,2.15s.64,2.15,1.42,2.15,1.42-.96,1.42-2.15-.64-2.15-1.42-2.15ZM51.22,30.07c-.61,0-1.11-.75-1.11-1.67s.5-1.67,1.11-1.67,1.11.75,1.11,1.67-.5,1.67-1.11,1.67Z\"/><ellipse fill=\"#fff\" cx=\"51.38\" cy=\"27.9\" rx=\".53\" ry=\".79\" transform=\"translate(-3.97 9.08) rotate(-9.72)\"/><path fill=\"#fff\" d=\"M58.12,26.12c-.79,0-1.42.96-1.42,2.15s.64,2.15,1.42,2.15,1.42-.96,1.42-2.15-.64-2.15-1.42-2.15ZM58.12,30.07c-.61,0-1.11-.75-1.11-1.67s.5-1.67,1.11-1.67,1.11.75,1.11,1.67-.5,1.67-1.11,1.67Z\"/><ellipse fill=\"#fff\" cx=\"58.29\" cy=\"27.81\" rx=\".53\" ry=\".79\" transform=\"translate(-3.86 10.24) rotate(-9.72)\"/><path fill=\"#fff\" d=\"M81.93,31.96s.07.11.16.24c.63.97,1.53,1.75,2.52,2.3,2.62,1.47,6.25,1.39,8.43-.84.44-.44.71-.82.99-1.37.05-.1.15-.3.15-.3,0,0-.09.52-.15.69-.24.74-.94,1.91-1.8,2.54-2.75,2.04-6.94,1.45-9.17-1.12-.47-.54-.82-1.15-1.05-1.84-.05-.16-.08-.29-.08-.29Z\"/><path fill=\"#fff\" d=\"M90.04,28.26c0,1.18.64,2.15,1.42,2.15s1.42-.96,1.42-2.15c0-1.18-.64-2.15-1.42-2.15s-1.42.96-1.42,2.15ZM90.36,28.4c0-.92.5-1.67,1.11-1.67s1.11.75,1.11,1.67c0,.92-.5,1.67-1.11,1.67s-1.11-.75-1.11-1.67Z\"/><ellipse fill=\"#fff\" cx=\"91.31\" cy=\"27.9\" rx=\".79\" ry=\".53\" transform=\"translate(48.39 113.19) rotate(-80.28)\"/><path fill=\"#fff\" d=\"M83.15,28.26c0,1.18.64,2.15,1.42,2.15s1.42-.96,1.42-2.15c0-1.18-.64-2.15-1.42-2.15s-1.42.96-1.42,2.15ZM83.46,28.4c0-.92.5-1.67,1.11-1.67s1.11.75,1.11,1.67-.5,1.67-1.11,1.67-1.11-.75-1.11-1.67Z\"/><ellipse fill=\"#fff\" cx=\"84.4\" cy=\"27.81\" rx=\".79\" ry=\".53\" transform=\"translate(42.74 106.3) rotate(-80.28)\"/></svg>";
/* escurece a cor até ter contraste mínimo sobre o papel (letras do logótipo) */
function lum(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4).reduce((s,c,i)=>s+c*[.2126,.7152,.0722][i],0)}
function readable(c,bg,min){let x=c;for(let i=0;i<20;i++){const a=lum(x),b=lum(bg);if((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=min)break;x=hexMix(x,'#000000',92)}return x}
function hexMix(a,b,w){const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v*w/100+B[i]*(100-w)/100).toString(16).padStart(2,'0')).join('')}
function setFavicon(P,dark){
  try{
    const act=readable(P.act.length===4?'#'+[...P.act.slice(1)].map(c=>c+c).join(''):P.act,'#fbfcff',3);
    const svg=FAV.replaceAll('{bg}',hexMix(P.hl,'#ffffff',30)).replaceAll('{d}',act).replaceAll('{c}',hexMix(act,'#000000',72)).replaceAll('{b}',dark?hexMix(act,'#000000',40):P.pen);
    let l=document.querySelector('link[rel="icon"]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}
    l.type='image/svg+xml';l.href='data:image/svg+xml,'+encodeURIComponent(svg);
  }catch(e){}
}
function applyPal(id){
  const P=PALETTES[id]||PALETTES.noite,st=root.style,mix=(a,b,w)=>`color-mix(in srgb, ${a} ${w}%, ${b})`;
  const dark=!!P.hoc;
  const LOGO=readable(P.act.length===4?'#'+[...P.act.slice(1)].map(c=>c+c).join(''):P.act,'#fbfcff',3);
  /* logótipo em cima da capa (brochura, cartaz, selo): nas capas claras usa a cor de ação da paleta, como o logótipo do cabeçalho */
  const LC=dark?P.hoc:readable(P.act.length===4?'#'+[...P.act.slice(1)].map(c=>c+c).join(''):P.act,P.cover,3);
  const vars={'--cover':P.cover,'--cover-deep':mix(P.cover,'#000',dark?70:80),'--on-cover':P.on,'--on-cover-soft':mix(P.on,P.cover,86),'--cover-ink':mix(P.on,P.cover,86),
   '--hl':P.hl,'--hl-soft':mix(P.hl,'#fff',26),'--hl-on-cover':P.hoc||mix(P.on,'#7A3412',55),'--pen':P.pen,'--grid':mix(P.pen,'transparent',7),'--rule':mix(P.pen,'#fff',13),
   '--ring':mix(P.pen,'transparent',26),'--tape':'rgba(255,255,255,.6)','--action':P.act,'--action-ink':P.ai,'--logo-1':LOGO,'--logo-2':mix(LOGO,'#000',72),'--logo-3':dark?mix(LOGO,'#000',40):P.pen,'--logo-c1':LC,'--logo-c2':dark?P.on:mix(LC,'#000',72),'--logo-c3':dark?P.on:P.pen,'--cap1':P.caps[0],'--cap2':P.caps[1],'--cap3':P.caps[2],'--cap4':P.caps[3]};
  for(const k in vars)st.setProperty(k,vars[k]);
  setFavicon(P,dark);
  root.dataset.paleta=id;if(dark)root.dataset.dark='';else delete root.dataset.dark;
  document.querySelectorAll('.paleta [data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===id));
  const t=document.querySelector('.paleta-toggle');if(t)t.setAttribute('aria-label',EN?'Choose the cover (current: '+palName(id)+')':'Escolhe a capa (atual: '+P.n+')');
}
function buildPicker(){
  const panel=document.getElementById('paleta-panel'),tog=document.querySelector('.paleta-toggle');
  panel.querySelectorAll('button').forEach(b=>b.remove());
  PICKER.forEach(id=>{const P=PALETTES[id],nm=palName(id),b=document.createElement('button');b.type='button';b.dataset.p=id;b.setAttribute('aria-pressed','false');
    b.style.setProperty('--a',P.cover);b.style.setProperty('--b',P.hl);b.style.setProperty('--c1',P.caps[0]);b.style.setProperty('--c2',P.caps[2]);
    b.innerHTML='<span class="sw" aria-hidden="true"></span>'+nm;
    b.addEventListener('click',()=>{applyPal(id);try{localStorage.setItem('paleta',id)}catch(e){}});panel.appendChild(b)});
  const close=()=>{panel.hidden=true;tog.setAttribute('aria-expanded','false')};
  tog.onclick=()=>{const o=panel.hidden;panel.hidden=!o;tog.setAttribute('aria-expanded',String(o));if(o)(panel.querySelector('[aria-pressed="true"]')||panel.querySelector('button')).focus()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();tog.focus()}});
  document.addEventListener('click',e=>{if(!e.target.closest('.paleta'))close()});
}
{const qs=new URLSearchParams(location.search);let q=qs.get('paleta'),st=null;try{st=localStorage.getItem('paleta')}catch(e){}
 if(qs.get('picker'))PICKER=qs.get('picker').split(',').filter(x=>PALETTES[x]);
 buildPicker();applyPal(q&&PALETTES[q]?q:(st&&PICKER.includes(st)?st:'noite'));
 if(qs.has('semseletor'))document.querySelector('.paleta').hidden=true;
 if(qs.has('abrircapas'))document.querySelector('.paleta-toggle').click();}


/* ---------- próximo evento automático (js/eventos.js): slide do topo e cartão da agenda ---------- */
(()=>{
  const L=[...(window.EVENTOS||[]),...(window.EVENTOS_PAINEL||[])];if(!L.length)return;
  const hs=document.getElementById('hs-2'),nx=document.querySelector('#eventos article.next, #agenda-next');if(!hs&&!nx)return;
  const T=(a)=>Array.isArray(a)?(EN?a[1]:a[0]):a,t=new Date();t.setHours(0,0,0,0);
  const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
  const up=L.filter(e=>day(e.end||e.date)>=t).sort((a,b)=>day(a.date)-day(b.date))[0];
  const ref=(hs&&hs.querySelector('img'))||(nx&&nx.querySelector('img'));const img=ref?ref.getAttribute('src').replace(/[^/]*$/,''):'img/';
  const evdir=((document.querySelector('.hs-ctas a[href*="eventos/"]')||document.querySelector('a[href$="eventos/"]'))?.getAttribute('href')||'eventos/').replace(/eventos\/.*$/,'eventos/');
  const R=img.replace(/img\/$/,''),pic=e=>/^uploads\//.test(e.poster||'')?R+e.poster:img+e.poster,link=e=>e.url?R+e.url:evdir+e.slug+'.html';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const W={time:EN?'Time':'Hora',where:EN?'Where':'Onde',fee:EN?'Registration':'Inscrição',more:EN?'See details':'Ver detalhes',all:EN?'All events':'Todos os eventos'};
  const dl=e=>`<dl class="ficha hs-ficha">${e.time?`<dt>${W.time}</dt><dd class="num">${esc(e.time)}</dd>`:''}<dt>${W.where}</dt><dd>${esc(T(e.where))}</dd>${T(e.fee)?`<dt>${W.fee}</dt><dd>${esc(T(e.fee))}</dd>`:''}</dl>`;
  if(hs){
    const ctas=hs.querySelector('.hs-ctas');const tab=hs.querySelectorAll('a').length&&hs.getAttribute('aria-hidden')==='true'?' tabindex="-1"':'';
    hs.innerHTML=up?`<p class="hs-kicker hand" data-quando="${up.date}"></p><div class="hs-event"><div><h2 class="hs-title">${esc(T(up.title))}</h2>${dl(up)}<div class="hs-ctas"><a class="btn btn-red" href="${link(up)}"${tab}>${W.more} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a><a class="btn btn-line" href="${evdir}"${tab}>${W.all}</a></div></div><figure class="photo hs-poster"><span class="tape" aria-hidden="true"></span><img src="${pic(up)}" alt="${esc(T(up.alt))}" decoding="async"><figcaption>${EN?'come and join us!':'vem ter connosco!'}</figcaption></figure></div>`
      :`<p class="hs-kicker hand">${EN?'next event: coming soon':'próximo evento: em breve'}</p><h2 class="hs-title">${EN?'We are planning the next one.':'Estamos a preparar o próximo.'}</h2><p style="max-width:40ch;margin:0 0 18px">${EN?'Walks, tournaments, concerts, cake sales: want to organise one with us?':'Caminhadas, torneios, concertos, vendas de bolos: queres organizar um connosco?'}</p><div class="hs-ctas"><a class="btn btn-red" href="${evdir.replace(/eventos\/$/,'')}organiza.html"${tab}>${EN?'Organise with us':'Organiza connosco'} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a><a class="btn btn-line" href="${evdir}"${tab}>${EN?'Past events':'Eventos anteriores'}</a></div>`;
    if(!up){const tb=document.getElementById('ht-2');if(tb)tb.textContent=EN?'Events':'Eventos'}
  }
  if(nx){
    if(up){/* reconstrói o cartão (a página pode ter sido gerada sem próximo evento) */
      const old=nx.querySelector('.share'),sh=old?old.outerHTML:`<div class="share share-oncover"><button class="share-btn" type="button" data-share="whatsapp" aria-label="${EN?'Share on WhatsApp':'Partilhar no WhatsApp'}"><svg aria-hidden="true"><use href="#i-wa"/></svg>WhatsApp</button><button class="share-btn" type="button" data-share="facebook" aria-label="${EN?'Share on Facebook':'Partilhar no Facebook'}"><svg aria-hidden="true"><use href="#i-fb"/></svg>Facebook</button></div>`;
      nx.innerHTML=`<figure class="photo next-photo"><img src="${pic(up)}" alt="${esc(T(up.alt))}"><figcaption>${EN?'the poster':'o cartaz'}</figcaption></figure><div class="body"><div class="when" data-quando="${up.date}"></div><h3>${esc(T(up.title))}</h3>${dl(up).replace(' class="ficha hs-ficha"','')}<a class="btn btn-yellow" href="${link(up)}">${W.more} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>${sh}</div>`;
      const share=nx.querySelector('.share');if(share){share.dataset.shareUrl=link(up);share.dataset.shareText=T(up.share)}
      if(!nx.querySelector('.ics-btn')){const btn=document.createElement('button');btn.type='button';btn.className='ics-btn';
        btn.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>${EN?'Add to calendar':'Adicionar ao calendário'}`;
        btn.addEventListener('click',()=>{const f=d=>d.replace(/-/g,''),tm=(up.time||'').match(/(\d{1,2})[:h](\d{2}).*?(\d{1,2})[:h](\d{2})/),st=(up.time||'').match(/(\d{1,2})[:h](\d{2})/);
          const p=n=>String(n).padStart(2,'0'),nx1=s=>{const d=day(s);d.setDate(d.getDate()+1);return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())};
          const when=tm?[`DTSTART:${f(up.date)}T${p(tm[1])}${tm[2]}00`,`DTEND:${f(up.end||up.date)}T${p(tm[3])}${tm[4]}00`]:st?[`DTSTART:${f(up.date)}T${p(st[1])}${st[2]}00`,`DTEND:${f(up.date)}T${p(Math.min(23,+st[1]+3))}${st[2]}00`]:[`DTSTART;VALUE=DATE:${f(up.date)}`,`DTEND;VALUE=DATE:${nx1(up.end||up.date)}`];
          const esc2=s=>String(s||'').replace(/[\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n'),url=new URL(link(up),location.href).href;
          const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//demaosdadaspelomartim.pt//agenda//PT','BEGIN:VEVENT','UID:'+up.slug+'@demaosdadaspelomartim.pt','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),...when,'SUMMARY:'+esc2(T(up.title)),'LOCATION:'+esc2(T(up.where)),'DESCRIPTION:'+esc2((T(up.share)||'')+'\n'+url),'URL:'+url,'END:VEVENT','END:VCALENDAR'].join('\r\n');
          const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download=up.slug+'.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);if(window.conta)conta('calendario')});
        const go=nx.querySelector('.body a.btn');go.insertAdjacentElement('afterend',btn)}}
    else nx.innerHTML=`<figure class="photo next-photo"><img src="${img}bff-multidao.jpg" alt="${EN?'Long tables full of people at the Boliqueime Food Festival':'Mesas compridas cheias de gente no Boliqueime Food Festival'}"><figcaption>${EN?'the next one could be yours!':'o próximo pode ser teu!'}</figcaption></figure><div class="body"><div class="when">${EN?'Next event: coming soon':'Próximo evento: em breve'}</div><h3>${EN?'We are planning the next one.':'Estamos a preparar o próximo.'}</h3><p>${EN?'Want to organise a walk, a tournament or a cake sale with us?':'Queres organizar uma caminhada, um torneio ou uma venda de bolos connosco?'}</p><a class="btn btn-yellow" href="${evdir.replace(/eventos\/$/,'')}organiza.html">${EN?'Organise with us':'Organiza connosco'} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a></div>`;
  }
  /* "eventos anteriores": os eventos que passaram desde a última publicação entram sozinhos no topo das listas */
  const gone=L.filter(e=>day(e.end||e.date)<t).sort((a,b)=>b.date.localeCompare(a.date));
  const MM=EN?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  const dd=e=>{const a=day(e.date),b=day(e.end||e.date);return[a<b?a.getDate()+'–'+b.getDate():a.getDate(),MM[b.getMonth()],b.getFullYear()]};
  const thumb=e=>{const x=e.thumb||e.poster;return /^uploads\//.test(x||'')?R+x:img+x};
  const inList=(ul,e)=>[...ul.querySelectorAll('a[href]')].some(a=>{const h=a.getAttribute('href');return e.slug?h.includes(e.slug):h.endsWith(e.url)});
  const miss=ul=>{const top=gone.filter(e=>inList(ul,e)).map(e=>e.date).sort().pop()||'';return gone.filter(e=>e.date>top&&!inList(ul,e))};
  const past=document.querySelector('.agenda .past');
  if(past){past.insertAdjacentHTML('afterbegin',miss(past).map(e=>{const[d,m]=dd(e),h=link(e);return `<li><span class="d num">${d} ${m}<small>${EN?'done':'já foi'}</small></span><span><b><a class="plain" href="${h}">${esc(T(e.title))}</a></b><br><span class="small">${esc(T(e.where))}</span></span><a class="mini-photo" href="${h}" tabindex="-1" aria-hidden="true"><img src="${thumb(e)}" alt="" loading="lazy"></a></li>`}).join(''));
    [...past.children].slice(3).forEach(li=>li.remove());
    /* no carrossel do telemóvel, o browser mantinha a posição depois de inserir à cabeça: volta ao mais recente */
    past.scrollLeft=0;requestAnimationFrame(()=>{past.scrollLeft=0})}
  const evl=document.querySelector('.evlist');
  if(evl)evl.insertAdjacentHTML('afterbegin',miss(evl).map(e=>{const[d,m,y]=dd(e);return `<li data-evento><a class="evrow" href="${link(e)}"><span class="evdate num"><b>${d}</b>${m} ${y}</span><span class="evtxt"><small>${esc(T(e.kind)||(EN?'Event':'Evento'))}</small><b>${esc(T(e.title))}</b><span>${esc(T(e.where))}</span></span><span class="mini-photo"><img src="${thumb(e)}" alt="" loading="lazy"></span></a></li>`}).join(''));
})();

/* ---------- conteúdo do painel dos pais: novidades, último resultado, página de evento ---------- */
(()=>{
  const e=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const sj=document.querySelector('script[src*="js/site.js"]'),R=sj?sj.getAttribute('src').replace(/js\/site\.js.*$/,''):'';
  const M=EN?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  const dt=s=>{const[y,m,d]=(s||'').split('-').map(Number);return y?d+' '+M[m-1]+' '+y:''};
  const N=window.NOVIDADES||[];
  const home=document.getElementById('news');
  if(home&&N.length){home.innerHTML=N.slice(0,3).map(n=>`<article class="news-card">${n.foto?`<img src="${R}${e(n.foto)}" alt="" loading="lazy">`:''}<div class="b"><time datetime="${e(n.data)}">${dt(n.data)}</time><h3>${e(n.titulo)}</h3><p>${e((n.texto||'').slice(0,160))}${(n.texto||'').length>160?'…':''}</p><a href="${R}novidades.html#n-${n.id}">${EN?'Read more →':'Ler mais →'}</a></div></article>`).join('');
    document.getElementById('novidades').hidden=false;const hr=document.getElementById('novidades-hr');if(hr)hr.hidden=false}
  const full=document.getElementById('news-full');
  if(full)full.innerHTML=N.length?N.map(n=>`<article class="news-card news-item" id="n-${n.id}">${n.foto?`<img src="${R}${e(n.foto)}" alt="" loading="lazy">`:''}<div class="b"><time datetime="${e(n.data)}">${dt(n.data)}</time><h2>${e(n.titulo)}</h2><p>${e(n.texto).replace(/e a tampa fica para mim\.?/g,'<span class="sublinha">$&</span>')}</p>${n.link?(/^https?:/.test(n.link)?`<a href="${e(n.link)}" target="_blank" rel="noopener">${/facebook\.com|fb\.watch/.test(n.link)?(EN?'See it on Facebook →':'Ver no Facebook →'):(EN?'Read more →':'Saber mais →')}</a>`:`<a href="${R}${e(n.link)}">${EN?'Read more →':'Saber mais →'}</a>`):''}</div></article>`).join('')
    :`<p class="news-empty">${EN?'The first news will be here soon.':'As primeiras novidades chegam em breve.'}</p>`;
  const r=window.RESULTADO,bo=document.querySelector('.boletim');
  if(r&&bo&&r.valor){bo.querySelector('.big').textContent=r.valor;const ps=bo.querySelectorAll('p');if(ps[0])ps[0].innerHTML='<b>'+e(r.titulo)+'</b>';if(ps[1])ps[1].textContent=r.texto||'';const a=bo.querySelector('small a');if(a&&r.link)a.setAttribute('href',/^https?:/.test(r.link)?r.link:R+r.link)}
  /* contador do ano */
  const C=window.CONTADOR,ct=document.getElementById('contador');
  if(C&&ct&&(C.plastico||C.caricas||C.cortica)){const kg=(+C.plastico||0)+(+C.caricas||0)+(+C.cortica||0),eur=(+C.plastico||0)*.4116+(+C.caricas||0)*.4656+(+C.cortica||0)*.5;
    const nf=(n,d=0)=>n.toLocaleString(EN?'en-GB':'pt-PT',{maximumFractionDigits:d});
    document.getElementById('ct-ano').textContent=(EN?'This year, ':'Em ')+(C.ano||new Date().getFullYear())+(EN?' so far':' já entregámos');
    document.getElementById('ct-kg').textContent=nf(kg);document.getElementById('ct-eur').textContent=EN?'€'+nf(eur):nf(eur)+' €';document.getElementById('ct-dias').textContent=nf(eur/(9075/30),1);
    document.getElementById('ct-nota').textContent=C.nota||'';ct.hidden=false}
  /* WhatsApp e escolas */
  const wa=document.getElementById('foot-wa');if(wa&&window.WHATSAPP){wa.href=window.WHATSAPP;wa.hidden=false}
  const er=document.getElementById('escolas-rank');
  if(er){const L=window.ESCOLAS||[];const box=document.getElementById('escolas');if(L.length&&box){box.hidden=false;
    er.innerHTML=L.map((x,i)=>`<li><span class="rk num">${i+1}</span><span><b>${e(x.nome)}</b><small>${e(x.localidade||'')}</small></span><span class="kg num">${(+x.kg).toLocaleString(EN?'en-GB':'pt-PT')} kg${+x.garrafoes?`<small>${x.garrafoes} ${EN?'jugs':'garrafões'}</small>`:''}</span></li>`).join('')}}
  const ev=document.getElementById('evento-painel');
  if(ev){const id=new URLSearchParams(location.search).get('id'),x=(window.EVENTOS_PAINEL||[]).find(v=>String(v.id)===id);
    if(!x){ev.innerHTML=`<p class="news-empty">${EN?'This event no longer exists.':'Este evento já não existe.'} <a href="${R}eventos/">${EN?'See all events':'Ver todos os eventos'}</a></p>`}
    else{document.title=x.title[0]+' · '+document.title.split(' · ').pop();const h=document.getElementById('h1');if(h)h.textContent=x.title[0];
      const q=document.querySelector('.subhero .lede');if(q)q.textContent=[dt(x.date)+(x.end&&x.end!==x.date?' – '+dt(x.end):''),x.where[0]].filter(Boolean).join(' · ');
      ev.innerHTML=`<div class="org ev-page"><div><p class="hs-kicker hand" data-quando="${e(x.date)}"></p><dl class="ficha">${x.time?`<dt>${EN?'Time':'Hora'}</dt><dd class="num">${e(x.time)}</dd>`:''}<dt>${EN?'Where':'Onde'}</dt><dd>${e(x.where[0])}</dd>${x.fee[0]?`<dt>${EN?'Registration':'Inscrição'}</dt><dd>${e(x.fee[0])}</dd>`:''}</dl>${x.texto?`<p style="margin-top:18px;white-space:pre-line">${e(x.texto)}</p>`:''}
        <div class="share" data-share-url="evento.html?id=${x.id}" data-share-text="${e(x.title[0])}"><span class="share-label">${EN?'Share this event:':'Partilha este evento:'}</span><button class="share-btn" type="button" data-share="whatsapp"><svg aria-hidden="true"><use href="#i-wa"/></svg>WhatsApp</button><button class="share-btn" type="button" data-share="facebook"><svg aria-hidden="true"><use href="#i-fb"/></svg>Facebook</button><button class="share-btn" type="button" data-share="copy"><svg aria-hidden="true"><use href="#i-link"/></svg><span>${EN?'Copy link':'Copiar link'}</span></button></div></div>
        ${x.poster?`<figure class="photo"><span class="tape" aria-hidden="true"></span><img src="${R}${e(x.poster)}" alt="${e(x.title[0])}"></figure>`:''}</div>`}}
})();

/* ---------- eventos passados: fotos e valor angariado (painel dos pais) ---------- */
(()=>{
  const FE=window.FOTOS_EVENTO||{},V=window.VALORES||{},ALL=[...(window.EVENTOS||[]),...(window.EVENTOS_PAINEL||[])];
  const e=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const sj=document.querySelector('script[src*="js/site.js"]'),R=sj?sj.getAttribute('src').replace(/js\/site\.js.*$/,''):'';
  const eur=n=>{const o={minimumFractionDigits:n%1?2:0,maximumFractionDigits:2};return EN?'€'+n.toLocaleString('en-GB',o):n.toLocaleString('pt-PT',o)+' €'};
  const val=x=>+(V[x.slug]??x.valor??0)||0;
  const find=h=>ALL.find(x=>x.url?h.endsWith(x.url):h.replace(/\?.*$/,'').endsWith('/'+x.slug+'.html')||h.replace(/\?.*$/,'')===x.slug+'.html');
  const res=x=>(EN?' for the treatments':' para os tratamentos');
  /* página deste evento */
  const m=location.pathname.match(/\/eventos\/([^/]+)\.html$/),pid=/evento\.html$/.test(location.pathname)?new URLSearchParams(location.search).get('id'):null;
  const slug=m?m[1]:(pid?'e'+pid:null),me=slug&&ALL.find(x=>x.slug===slug);
  if(slug){
    const fotos=FE[slug]||[];
    if(fotos.length){const figs=fotos.map(f=>`<figure class="photo"><img src="${R}${e(f.src)}" alt="${e(f.legenda||'')}" loading="lazy">${f.legenda?`<figcaption>${e(f.legenda)}</figcaption>`:''}</figure>`).join('');
      const g=document.querySelector('#h-fotos ~ .gallery');
      if(g)g.insertAdjacentHTML('beforeend',figs);
      else{const nav=document.querySelector('.evnav'),box=nav?nav.closest('.inner'):document.getElementById('evento-painel');
        if(box)box.insertAdjacentHTML(nav?'beforebegin':'afterend',`<div class="inner ev-fotos"><h2 class="h-sm">${EN?'Photos':'Fotografias'}</h2><div class="gallery">${figs}</div></div>`)}}
    const v=me?val(me):(+V[slug]||0),dl=document.querySelector('.evgrid dl.ficha, .ev-page dl.ficha');
    if(v&&dl&&!dl.querySelector('.ev-valor'))dl.insertAdjacentHTML('beforeend',`<dt class="ev-valor">${EN?'Raised':'Angariado'}</dt><dd class="ev-valor"><b>${eur(v)}</b>${res()}</dd>`);
  }
  /* agenda: valor em cada evento e total */
  const evl=document.querySelector('.evlist');
  if(evl){let tot=0,n=0;const seen=new Set();
    evl.querySelectorAll('a.evrow').forEach(a=>{const x=find(a.getAttribute('href'));if(!x||seen.has(x.slug))return;seen.add(x.slug);const v=val(x);if(!v)return;tot+=v;n++;
      const t=a.querySelector('.evtxt');let r=t&&t.querySelector('.res');if(t&&!r){t.insertAdjacentHTML('beforeend','<span class="res"></span>');r=t.querySelector('.res')}if(r)r.textContent=eur(v)+res()});
    const h=document.getElementById('h-past');
    if(n>=2&&h&&!document.getElementById('ev-total'))h.insertAdjacentHTML('afterend',`<p class="ev-total" id="ev-total"><span class="hand">${EN?'So far:':'Até agora:'}</span> ${EN?`the ${n} events with their accounts done raised <b>${eur(tot)}</b> for my treatments.`:`os ${n} eventos com contas feitas já juntaram <b>${eur(tot)}</b> para os meus tratamentos.`}</p>`)}
})();

/* ---------- datas relativas: "Hoje!", "Amanhã!", "Faltam N dias", "Já foi" ---------- */
(function(){
  const dias=EN?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],meses=EN?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  const t=new Date();t.setHours(0,0,0,0);
  document.querySelectorAll('[data-quando]').forEach(el=>{
    const [y,m,d]=el.dataset.quando.split('-').map(Number),dt=new Date(y,m-1,d),diff=Math.round((dt-t)/864e5);
    const base=EN?dias[dt.getDay()]+', '+d+' '+meses[m-1]:dias[dt.getDay()]+', '+d+' '+meses[m-1];
    const rel=EN?(diff===0?'Today!':diff===1?'Tomorrow!':diff>1&&diff<=14?'In '+diff+' days:':diff<0?'Past:':''):(diff===0?'Hoje!':diff===1?'Amanhã!':diff>1&&diff<=14?'Faltam '+diff+' dias:':diff<0?'Já foi:':'');
    el.textContent=(rel?rel+' ':'')+base;
    if(diff<0)el.closest('[data-evento]')?.classList.add('passado');
  });
})();

/* ---------- copiar o link da página ---------- */
document.querySelectorAll('[data-copy-url]').forEach(b=>b.addEventListener('click',async()=>{
  const lbl=b.lastChild.textContent;let ok=true;
  try{await navigator.clipboard.writeText(location.href)}catch(e){ok=false}
  b.lastChild.textContent=ok?(EN?'Link copied':'Link copiado'):location.href;setTimeout(()=>{b.lastChild.textContent=lbl},2400);
}));

/* ---------- partilhar (jogo e eventos): nativo no telemóvel, WhatsApp, Facebook, X, TikTok, copiar ---------- */
document.querySelectorAll('.share').forEach(box=>{
  const nat=box.querySelector('[data-share="native"]');
  if(nat&&navigator.share)nat.hidden=false;
  const url=()=>{const u=new URL(box.dataset.shareUrl||'',location.href);u.search='';return u.href};
  const text=()=>box.dataset.shareText||document.title;
  box.addEventListener('click',async e=>{
    const b=e.target.closest('[data-share]');if(!b)return;
    const k=b.dataset.share,u=url(),t=text();
    if(k==='native'){try{await navigator.share({title:document.title,text:t,url:u})}catch(err){}return}
    if(k==='copy'){let ok=true;try{await navigator.clipboard.writeText(t+' '+u)}catch(err){ok=false}
      const s=b.querySelector('span');const old=s.textContent;s.textContent=ok?(EN?'Copied':'Copiado'):u;b.classList.add('done');setTimeout(()=>{s.textContent=old;b.classList.remove('done')},2200);return}
    if(k==='tiktok'){
      /* o TikTok não tem link de partilha para a web: copia texto e link e abre o TikTok.
         No desafio, a página trata primeiro da imagem do diploma (evento share-tiktok). */
      const s=b.querySelector('span'),old=s.textContent;
      if(box.id==='game-share'){box.dispatchEvent(new CustomEvent('share-tiktok',{detail:{btn:b}}));return}
      let ok=true;try{await navigator.clipboard.writeText(t+' '+u)}catch(err){ok=false}
      s.textContent=ok?(EN?'Text copied, paste it on TikTok':'Texto copiado, cola no TikTok'):u;b.classList.add('done');setTimeout(()=>{s.textContent=old;b.classList.remove('done')},3200);
      window.open('https://www.tiktok.com/upload','_blank','noopener');return}
    const links={whatsapp:'https://wa.me/?text='+encodeURIComponent(t+' '+u),facebook:'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u),
      x:'https://twitter.com/intent/tweet?text='+encodeURIComponent(t)+'&url='+encodeURIComponent(u)};
    window.open(links[k],'_blank','noopener,width=640,height=560');
  });
});

/* ---------- imagens: depois de abrir, carrega em segundo plano as que ainda esperam (Safari iOS) ---------- */
addEventListener('load',()=>{
  const go=()=>document.querySelectorAll('img[loading="lazy"]').forEach(i=>{i.loading='eager'});
  ('requestIdleCallback' in window)?requestIdleCallback(go,{timeout:2500}):setTimeout(go,1500);
});

/* ano do rodapé sempre atual */
document.querySelectorAll('[data-year]').forEach(e=>{e.textContent=new Date().getFullYear()});

/* ---------- movimento: coisas que entram ao fazer scroll (nunca escondidas por defeito) ---------- */
(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
  const ease='cubic-bezier(.16,1,.3,1)';
  const RISE='.sec-head,.way,.team,.bin,.regra,.passos li,.evrow,.next,.person,.boletim,.rates,.warn,.volta,.nobody,.faq details,.board-tabs,.mini-dip,.bk-ctrl,.mapa-frame,.mapa-list,.cartaz-ctrl,.logo-chip,.where-links,.ideias li,.storyside > *,.essay p';
  const PIN='.page .photo:not(.stack-card),.slide,.mini-photo';
  const base=el=>{const t=getComputedStyle(el).transform;return t==='none'?'':t};
  const idx=el=>{const p=el.parentElement;if(!p)return 0;const sib=[...p.children].filter(c=>c.matches(RISE+','+PIN));return Math.min(sib.indexOf(el),6)};
  const run=el=>{const m=base(el),d=idx(el)*70;
    if(el.matches(PIN))el.animate([{opacity:0,transform:`${m} translateY(-22px) rotate(-5deg) scale(1.03)`},{opacity:1,transform:m||'none'}],{duration:800,delay:d,easing:ease,fill:'backwards'});
    else el.animate([{opacity:0,transform:`${m} translateY(22px)`},{opacity:1,transform:m||'none'}],{duration:700,delay:d,easing:ease,fill:'backwards'})};
  let first=true;
  /* 1.ª leitura: o que já está no ecrã fica quieto; o resto continua vigiado e anima ao entrar */
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);if(!first)run(e.target)});first=false},{rootMargin:'0px 0px -6% 0px'});
  /* o que já está visível ao abrir fica quieto; o resto anima quando entra */
  document.querySelectorAll(RISE+','+PIN).forEach(el=>{if(!el.closest('.hero,.paleta,.a4,.diploma'))io.observe(el)});
  /* números que contam até ao valor quando aparecem */
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,txt=el.textContent,m=txt.match(/\d[\d\s.]*/);if(!m)return;
    const n=parseInt(m[0].replace(/\D/g,''),10),t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1100),v=Math.round(n*(1-Math.pow(1-k,3)));el.textContent=txt.replace(m[0],v.toLocaleString(EN?'en':'pt-PT').replace(/ |\./g,' ')+(m[0].endsWith(' ')?' ':''));if(k<1)requestAnimationFrame(f);else el.textContent=txt};requestAnimationFrame(f)}),{threshold:.6});
  document.querySelectorAll('.boletim .big,.bk-figs b,.tally b').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)cio.observe(el)});
})();

/* ---------- monte de fotos: a de trás sai para o lado e volta para a frente ---------- */
(()=>{
  const st=document.getElementById('stack');if(!st)return;
  const cards=[...st.querySelectorAll('.stack-card')],btn=document.getElementById('stack-next'),num=document.getElementById('stack-n');
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let order=cards.slice(),busy=false,paused=false,visible=false,timer=null,shown=0;
  const restack=()=>{order.forEach((c,i)=>{c.style.zIndex=order.length-i;c.classList.toggle('front',i===0);c.setAttribute('aria-hidden',i===0?'false':'true')});
    shown=cards.indexOf(order[0]);if(num)num.textContent=(shown+1)+' / '+cards.length};
  restack();
  async function next(){
    if(busy)return;busy=true;
    const c=order[order.length-1],r=getComputedStyle(c).getPropertyValue('--r').trim()||'0deg';
    const side=window.innerWidth<600?'34%':'46%';
    if(!still){await c.animate([{transform:`rotate(${r})`},{transform:`translate(${side},-10%) rotate(calc(${r} + 12deg))`}],{duration:420,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'}).finished}
    order.pop();order.unshift(c);restack();
    if(!still){const a=c.animate([{transform:`translate(${side},-10%) rotate(calc(${r} + 12deg))`},{transform:`translate(0,-3%) rotate(calc(${r} - 2deg))`,offset:.7},{transform:`rotate(${r})`}],{duration:560,easing:'cubic-bezier(.16,1,.3,1)'});
      c.getAnimations().forEach(x=>{if(x!==a)x.cancel()});await a.finished}
    busy=false;
  }
  const tick=()=>{clearTimeout(timer);if(!still&&!paused&&visible&&!document.hidden)timer=setTimeout(async()=>{await next();tick()},3600)};
  btn.addEventListener('click',()=>{next();tick()});
  cards.forEach(c=>c.addEventListener('click',()=>{next();tick()}));
  st.addEventListener('pointerenter',()=>{paused=true;clearTimeout(timer)});
  st.addEventListener('pointerleave',()=>{paused=false;tick()});
  st.addEventListener('focusin',()=>{paused=true;clearTimeout(timer)});
  st.addEventListener('focusout',()=>{paused=false;tick()});
  document.addEventListener('visibilitychange',tick);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;tick()},{threshold:.3}).observe(st);else{visible=true;tick()}
})();

/* ---------- hero: a folha da direita alterna entre o próximo evento, os jogos e os números ---------- */
(()=>{
  const box=document.getElementById('hero-slides');if(!box)return;
  const tabs=[...document.querySelectorAll('.hero-tabs [role="tab"]')],slides=[...box.querySelectorAll('.hero-slide')];
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let cur=0,timer=null,paused=false,visible=true;
  const show=i=>{cur=(i+slides.length)%slides.length;
    slides.forEach((s,k)=>{const on=k===cur;if(on&&!s.classList.contains('on')){const d=s.querySelector('.draw');if(d){d.classList.remove('draw');void d.offsetWidth;d.classList.add('draw')}}s.classList.toggle('on',on);s.setAttribute('aria-hidden',on?'false':'true');s.querySelectorAll('a,button').forEach(a=>a.tabIndex=on?0:-1)});
    tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k===cur);t.tabIndex=k===cur?0:-1})};
  const tick=()=>{clearTimeout(timer);if(!still&&!paused&&visible&&!document.hidden)timer=setTimeout(()=>{show(cur+1);tick()},cur===0?9000:7000)};
  tabs.forEach((t,k)=>{t.addEventListener('click',()=>{show(k);tick()});
    t.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;show(cur+(e.key==='ArrowRight'?1:-1));tabs[cur].focus();tick()})});
  const sheet=box.closest('.sheet');
  sheet.addEventListener('pointerenter',()=>{paused=true;clearTimeout(timer)});
  sheet.addEventListener('pointerleave',()=>{paused=false;tick()});
  sheet.addEventListener('focusin',()=>{paused=true;clearTimeout(timer)});
  sheet.addEventListener('focusout',()=>{paused=false;tick()});
  document.addEventListener('visibilitychange',tick);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;tick()},{threshold:.4}).observe(sheet);
  show(0);tick();
})();

/* ---------- scroll suave com inércia (só rato/trackpad; telemóveis usam o scroll nativo) ---------- */
(()=>{
  if(!window.Lenis||matchMedia('(prefers-reduced-motion:reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
  /* zonas com scroll próprio mantêm o scroll normal */
  document.querySelectorAll('.mapa-list,#map,.paleta-panel,.track,.tablewrap,textarea,.leaflet-container').forEach(e=>e.setAttribute('data-lenis-prevent',''));
  const nav=document.querySelector('.nav');
  const lenis=new Lenis({lerp:.1,wheelMultiplier:1,smoothWheel:true,autoRaf:true,anchors:{offset:-((nav?nav.offsetHeight:70)+12)}});
  window.lenis=lenis;
  /* scrollIntoView suave do resto do código passa pela Lenis */
  const orig=Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView=function(o){if(o&&typeof o==='object'&&o.behavior==='smooth'){const off=o.block==='center'?-(innerHeight/2-this.getBoundingClientRect().height/2):-((nav?nav.offsetHeight:70)+12);lenis.scrollTo(this,{offset:off});return}return orig.apply(this,arguments)};
})();

/* ---------- imagens "revelam-se" como polaroids ao entrar no ecrã (nunca escondidas por defeito) ---------- */
(()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
  const skip='.hero,.paleta,.a4,.diploma,.stack-card,.leaflet-container,.logo-chip,.who-logo,.volta,.bk-tip,.foot-logos,footer,.brand';
  const imgs=[...document.querySelectorAll('main img')].filter(i=>!i.closest(skip)&&!i.classList.contains('logo-img'));
  const reveal=img=>{
    const go=()=>{if(img.naturalWidth&&img.naturalWidth<120)return;
      img.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:900,delay:120,easing:'cubic-bezier(.65,0,.35,1)',fill:'backwards'});
      img.animate([{filter:'saturate(.2) brightness(1.35) contrast(.85)'},{filter:'none'}],{duration:1600,delay:220,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})};
    img.complete?go():img.addEventListener('load',go,{once:true})};
  let first=true;
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);if(!first)reveal(e.target)});first=false},{rootMargin:'0px 0px -8% 0px'});
  imgs.forEach(i=>io.observe(i));
})();

/* ---------- desafio em ecrã inteiro (útil no telemóvel; o iPhone não permite fullscreen de um elemento) ---------- */
(()=>{
  const g=document.getElementById('game'),b=document.getElementById('game-full');if(!g||!b)return;
  const lab=b.querySelector('span'),on0=lab.textContent,off0=EN?'Close':'Fechar';
  const set=on=>{g.classList.toggle('full',on);document.documentElement.classList.toggle('game-open',on);b.setAttribute('aria-pressed',on);lab.textContent=on?off0:on0;
    if(window.lenis)on?lenis.stop():lenis.start();if(!on)g.scrollIntoView({block:'start'})};
  b.addEventListener('click',()=>set(!g.classList.contains('full')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&g.classList.contains('full'))set(false)});
})();

/* ---------- estatísticas sem cookies (api/stats.php): só no domínio oficial; respeita "não seguir" ---------- */
(()=>{
  if(!/(^|\.)demaosdadaspelomartim\.pt$/.test(location.hostname)||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
  const send=(t,k)=>{const b=JSON.stringify({t,k});try{navigator.sendBeacon?navigator.sendBeacon('/api/stats.php',new Blob([b],{type:'text/plain'})):fetch('/api/stats.php',{method:'POST',body:b,keepalive:true})}catch(e){}};
  window.conta=k=>send('e',k);
  send('v',location.pathname.replace(/index\.html$/,''));
  document.addEventListener('click',e=>{const a=e.target.closest('[data-share],[data-print],#perto,#dip-save,#game-full,a[href$=".pdf"],#m-send');if(!a)return;
    if(a.dataset.share)return conta('partilha_'+a.dataset.share+(a.closest('#game-share')?'_diploma':''));
    if(a.dataset.print)return conta('imprimir_'+a.dataset.print);
    if(a.matches('a[href$=".pdf"]'))return conta('brochura_pdf');
    conta({perto:'mapa_perto','dip-save':'diploma_guardar','game-full':'desafio_ecra_inteiro','m-send':'mural_pedido'}[a.id]||a.id)});
})();

/* ---------- prova de browser dos formulários (api/guarda.php): pedida quando alguém começa a preencher, resolvida em
   segundo plano e enviada com o pedido. Nada para o visitante fazer. ---------- */
(()=>{let p=null;
  const prova=()=>(p=p||(async()=>{const j=await(await fetch('/api/guarda.php',{headers:{Accept:'application/json'}})).json();if(!j.ok)throw new Error('guarda');
    const enc=new TextEncoder(),at=Date.now();
    /* o número que, junto com o desafio, dá um SHA-256 a começar por esse número de bits a zero */
    for(let n=0;;n++){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(j.c+'.'+n)));let bits=j.bits,ok=true;
      for(let i=0;bits>0&&ok;i++,bits-=8)ok=bits>=8?h[i]===0:h[i]>>(8-bits)===0;
      if(ok)return{c:j.c,a:String(n),at}}})().catch(e=>{p=null;throw e}));
  /* envia com a prova; uma prova que o servidor já não aceita (formulário aberto há horas, envio repetido) é refeita, uma vez */
  window.preparaProva=()=>{prova().catch(()=>{})};
  window.enviaComProva=async(url,dados)=>{let j={};
    for(let vez=0;vez<2;vez++){const pr=await prova();
      const falta=3400-(Date.now()-pr.at);if(falta>0)await new Promise(r=>setTimeout(r,falta));   /* o servidor quer uns segundos entre o desafio e o uso */
      const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...dados,g:pr.c,ga:pr.a})});
      j=await r.json().catch(()=>({}));p=null;
      if(j.why!=='prova')break}
    return j};
  if(/(^|\.)demaosdadaspelomartim\.pt$/.test(location.hostname))['focusin','input'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest('#join,#pedido-ponto,#avisos-form,#diploma,#m-terra'))prova().catch(()=>{})}));
})();

/* ---------- avisos por email (rodapé) ---------- */
(()=>{const f=document.getElementById('avisos-form');if(!f)return;const st=document.getElementById('av-st'),live=/(^|\.)demaosdadaspelomartim\.pt$/.test(location.hostname);
  f.addEventListener('submit',async e=>{e.preventDefault();const em=document.getElementById('av-email');
    if(!em.checkValidity()){st.textContent=EN?'Please write a valid email.':'Escreve um email válido.';em.focus();return}
    if(!live){st.textContent=EN?'Sign-ups work on demaosdadaspelomartim.pt.':'A inscrição funciona em demaosdadaspelomartim.pt.';return}
    st.textContent=EN?'Sending…':'A enviar…';
    try{const j=await enviaComProva('/api/avisos.php',{email:em.value,lang:EN?'en':'pt',site:document.getElementById('av-site').value});
      if(j.ok){f.reset();st.textContent=j.ja?(EN?'You are already signed up. Thank you!':'Já estás inscrito. Obrigado!'):(EN?'Almost there: check your email and confirm.':'Quase! Vai ao teu email e confirma a inscrição.');if(window.conta)conta('avisos_inscricao')}
      else st.textContent=j.why==='limite'?(EN?'Too many attempts, try again later.':'Demasiadas tentativas, tenta mais tarde.'):(EN?'That email did not work. Try again.':'Esse email não funcionou. Tenta outra vez.')}catch(err){st.textContent=EN?'We could not send it now. Try again later.':'Não conseguimos enviar agora. Tenta mais tarde.'}});
})();

/* ---------- índice do caderno: separadores de dossiê (capítulos da página inicial), índice completo e cabeçalho que se esconde ao descer ---------- */
(()=>{
  if(!window.HTMLDialogElement||!document.querySelector('header.nav'))return;
  try{localStorage.removeItem('amostra-indice')}catch(e){}
  const sj=document.querySelector('script[src*="js/site.js"]'),R0=sj?sj.getAttribute('src').replace(/js\/site\.js.*$/,''):'',R=R0+(EN?'en/':'');
  const home=R+'index.html',aqui=document.body.classList.contains('compacta');
  /* pela ordem das secções da página inicial */
  const curtos=EN?['Help','Accepted','Money','Challenge','Drop-off','Story','Partners','Events','Album','Questions','Contact']:['Ajudar','Aceito','Dinheiro','Desafio','Entregar','História','Parceiros','Eventos','Álbum','Perguntas','Contacto'];
  const nesta=EN?[['How to help','caps, a donation or your time','#ajudar'],['Which bag does it go in?','what I accept and what I don\'t','#aceito'],['Where the money goes','the BigBag maths','#h-conta'],['The bottle-cap challenge','play and win the certificate','#ficha'],['Where to drop off','21 collection points','#entregar'],['My story','told by me','#historia'],['Partners','who turns caps into treatment','#parceiros'],['Events','the next one and past ones','#eventos'],['Album','my team in photos','#album'],['Questions','what is accepted and much more','#perguntas'],['Contact','talk to my parents','#contactos']]:[['Como ajudar','tampas, donativo ou tempo','#ajudar'],['Em que saco vai?','o que aceito e o que não','#aceito'],['Para onde vai o dinheiro','a conta dos BigBags','#h-conta'],['O desafio das tampinhas','joga e ganha o diploma','#ficha'],['Onde entregar','21 pontos de recolha','#entregar'],['A minha história','contada por mim','#historia'],['Parceiros','quem transforma as tampas','#parceiros'],['Eventos','o próximo e os que já foram','#eventos'],['Álbum','a minha equipa em fotos','#album'],['Perguntas','o que é aceite e muito mais','#perguntas'],['Contacto','fala com os meus pais','#contactos']];
  /* "Novidades do Martim" entra a seguir aos eventos, quando há novidades publicadas no painel (a secção só aparece nesse caso) */
  if(Array.isArray(window.NOVIDADES)&&window.NOVIDADES.length){nesta.splice(8,0,EN?['Martim\'s news','what I have learned and achieved','#novidades']:['Novidades do Martim','o que tenho aprendido e conquistado','#novidades']);curtos.splice(8,0,EN?'News':'Novidades')}
  const outras=EN?[['What I accept and what I don\'t','o-que-aceito.html'],['Games and certificate','jogos.html'],['News','novidades.html'],['Map of points','mapa.html'],['Events (all)','eventos/'],['My full story','historia.html'],['Organise a collection','organiza.html'],['Poster to print','cartaz.html'],['Booklet','brochura.html']]:[['O que aceito e o que não','o-que-aceito.html'],['Jogos e diploma','jogos.html'],['Novidades','novidades.html'],['Mapa dos pontos','mapa.html'],['Eventos (todos)','eventos/'],['A minha história completa','historia.html'],['Organiza uma recolha','organiza.html'],['Cartaz para imprimir','cartaz.html'],['Brochura','brochura.html']];
  const li=(n,t,s,h,pg)=>`<li><a class="ind__a" href="${h}"${pg?' data-pg':''}><span class="ind__n">${n}</span><span class="ind__t"><b>${t}</b>${s?`<small>${s}</small>`:''}</span><span class="ind__dots" aria-hidden="true"></span><svg class="ind__go" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>`;
  const dlg=document.createElement('dialog');dlg.className='indice-dlg';dlg.setAttribute('data-lenis-prevent','');/* a roda do rato faz scroll no índice, não na página por trás */dlg.setAttribute('aria-labelledby','ind-tit');
  dlg.innerHTML=`<div class="ind"><button class="ind__x" type="button" aria-label="${EN?'Close the index':'Fechar o índice'}">×</button><p class="hand ind__k">${EN?'my notebook':'o meu caderno'}</p><h2 id="ind-tit">${EN?'Index.':'Índice.'}</h2>
    <p class="ind__g">${aqui?(EN?'On this page':'Nesta página'):(EN?'On the home page':'Na página inicial')}</p><ol class="ind__list">${nesta.map((c,i)=>li(i+1,c[0],c[1],(aqui?'':home)+c[2],!aqui)).join('')}</ol>
    <p class="ind__g">${EN?'Other pages':'Outras páginas'}</p><ol class="ind__list">${outras.map((c,i)=>li(nesta.length+i+1,c[0],'',R+c[1],true)).join('')}</ol></div>`;
  const btn=document.createElement('button');btn.type='button';btn.className='indice-btn';btn.setAttribute('aria-haspopup','dialog');
  btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 9h6M9 13h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>'+(EN?'Index':'Índice')+'</span>';
  const folha=document.createElement('div');folha.className='folha';folha.setAttribute('aria-hidden','true');
  /* o índice passa a ser o menu: botão no cabeçalho (sempre visível), menu do topo mais curto e "Doar" em destaque */
  document.documentElement.classList.add('amostra');
  const nav=document.querySelector('header.nav'),right=nav&&nav.querySelector('.nav-right');
  /* telemóvel e tablet: "Índice" é o terceiro botão da barra de baixo */
  const bar=document.querySelector('.actionbar');
  /* o índice está na fila de separadores (primeiro separador); a barra de baixo fica só com Onde entregar e Doar */
  /* computador: separadores de dossiê na margem direita, um por capítulo (e o último abre o índice completo) */
  const cores=['var(--cap1)','var(--cap2)','var(--cap3)','var(--cap4)'];
  const dos=document.createElement('nav');dos.className='dossie';dos.setAttribute('aria-label',EN?'Chapters':'Capítulos');
  /* o primeiro separador é o índice (sempre com o nome à vista; "Índice completo" ao passar o rato) */
  dos.innerHTML='<button class="dossie__tab dossie__all" type="button" aria-label="'+(EN?'Open the full index':'Abrir o índice completo')+'"><span class="dossie__n"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 9h6M9 13h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span class="dossie__t"><span class="dossie__curto">'+(EN?'Index':'Índice')+'</span><span class="dossie__longo">'+(EN?'Full index':'Índice completo')+'</span></span></button>'
    +nesta.map((c,i)=>`<a class="dossie__tab" href="${(aqui?'':home)+c[2]}" style="--c:${cores[i%4]}"><span class="dossie__n">${i+1}</span><span class="dossie__t"><span class="dossie__l">${c[0]}</span><span class="dossie__s" aria-hidden="true">${curtos[i]}</span></span></a>`).join('');
  const hdr=document.querySelector('header.nav');
  if(hdr){hdr.after(dos);const setH=()=>document.documentElement.style.setProperty('--hdr',hdr.offsetHeight+'px');setH();addEventListener('resize',setH)}else document.body.append(dos);
  dos.querySelector('.dossie__all').addEventListener('click',()=>dlg.showModal());
  /* separador do capítulo em que estás: o da última secção cujo topo já passou do meio do ecrã */
  if(aqui){const tabs=[...dos.querySelectorAll('a')];
    const secs=nesta.map(c=>{const el=document.getElementById(c[2].slice(1));return el?(el.tagName==='SECTION'?el:el.closest('section')):null});
    let raf=0;const spy=()=>{raf=0;const mid=innerHeight*.45;let k=-1;secs.forEach((sec,j)=>{if(sec&&sec.getBoundingClientRect().top<mid)k=j});
      tabs.forEach((t,j)=>{const was=t.hasAttribute('aria-current');t.toggleAttribute('aria-current',j===k);
        if(j===k&&!was&&dos.scrollWidth>dos.clientWidth)dos.scrollTo({left:t.offsetLeft-dos.clientWidth/2+t.offsetWidth/2,behavior:'smooth'})})};
    addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(spy)},{passive:true});spy()}
  /* telemóvel e tablet: a descer, o cabeçalho e a barra de baixo escondem-se e ficam só as linguetas no topo; a subir, voltam */
  {let lastY=scrollY,ac=0,raf2=0;const root=document.documentElement,small=matchMedia('(max-width:1099px)');
    const upd=()=>{raf2=0;const y=scrollY,dy=y-lastY;lastY=y;
      if(!small.matches||y<120||dlg.open){root.classList.remove('nav-esc');ac=0;return}
      ac=(ac>0)===(dy>0)?ac+dy:dy;               /* acumula na mesma direção, para não piscar com pequenos movimentos */
      if(ac>24)root.classList.add('nav-esc');else if(ac<-12)root.classList.remove('nav-esc')};
    addEventListener('scroll',()=>{if(!raf2)raf2=requestAnimationFrame(upd)},{passive:true});
    document.addEventListener('focusin',e=>{if(e.target.closest&&e.target.closest('header.nav,.actionbar'))root.classList.remove('nav-esc')})}
  /* separador do topo da página em que estás */
  if(nav){const norm=u=>u.replace(/index\.html$/,'');nav.querySelectorAll('.tabs a').forEach(a=>{if(!a.hash&&norm(a.pathname)===norm(location.pathname))a.setAttribute('aria-current','page')})}
  document.body.append(dlg,folha);
  btn.addEventListener('click',()=>dlg.showModal());
  dlg.querySelector('.ind__x').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  dlg.querySelectorAll('.ind__a').forEach(a=>a.addEventListener('click',e=>{
    if(!a.hasAttribute('data-pg')){dlg.close();return}
    e.preventDefault();dlg.close();if(calm){location.href=a.href;return}
    folha.classList.add('vira');setTimeout(()=>location.href=a.href,620)}));
  addEventListener('pageshow',()=>folha.classList.remove('vira'));
})();

/* ---------- o que aceito: procurar o que tens na mão (página o-que-aceito.html e secção #aceito da página inicial) ---------- */
(()=>{
  const N=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const raiz=t=>t.length>3&&t.endsWith('s')?t.slice(0,-1):t;/* "rolhas" encontra "rolha" */
  const VAZIAS=new Set(['das','dos','com','para','uma','umas','uns','sem','que','the','and','with','from','for','its']);
  const SOLTAS=new Set(['tampa','garrafa','frasco','embalagem','lata','cap','lid','bottle','jar']);
  document.querySelectorAll('.ac-busca').forEach(f=>{
    const L=document.getElementById(f.dataset.ac);if(!L)return;
    const q=f.querySelector('input'),x=f.querySelector('.ac-limpar'),st=f.querySelector('.ac-estado'),nada=L.querySelector('.ac-nada'),so=L.classList.contains('ac-so'),st0=st.textContent;
    f.hidden=false;
    const run=()=>{
      /* palavras curtas e de ligação não contam; "tampa", "garrafa", "frasco"... ajudam mas não são obrigatórias */
      const w=N(q.value).split(/[^a-z0-9]+/).filter(t=>t.length>2&&!VAZIAS.has(t)).map(raiz);
      let req=w.filter(t=>!SOLTAS.has(t));if(!req.length)req=w;
      const lis=[...L.querySelectorAll('li[data-k]')];
      /* cada palavra tem de ser o início de uma palavra da lista ("top" não encontra "stopper"); as palavras soltas só desempatam */
      const tem=(li,t)=>(' '+li.dataset.k).includes(' '+t),extra=w.filter(t=>!req.includes(t));
      const conta=li=>{const r=req.filter(t=>tem(li,t)).length;return r?r*10+extra.filter(t=>tem(li,t)).length:0};
      const pts=lis.map(conta),max=Math.max(0,...pts),todas=Math.floor(max/10)===req.length;
      /* primeiro o que tem todas as palavras; se nada tiver, o que tem mais ("Talvez seja isto") */
      let n=0;lis.forEach((li,i)=>{const ok=!w.length||(max>0&&pts[i]===max);li.hidden=!ok;if(ok)n++});
      L.querySelectorAll('[data-g]').forEach(g=>{g.hidden=!g.querySelector('li[data-k]:not([hidden])')});
      const vazio=!w.length;
      if(so)L.hidden=vazio;
      nada.hidden=vazio||n>0;x.hidden=!q.value;
      st.textContent=vazio?st0:!n?(EN?'Nothing found.':'Não encontrei nada.'):!todas?(EN?'Maybe it’s this:':'Talvez seja isto:'):(EN?(n===1?'Found 1 thing:':`Found ${n} things:`):(n===1?'Encontrei 1 coisa:':`Encontrei ${n} coisas:`));
    };
    q.addEventListener('input',run);
    q.addEventListener('keydown',e=>{if(e.key==='Escape'&&q.value){q.value='';run()}});
    x.addEventListener('click',()=>{q.value='';run();q.focus()});
    if(q.value)run();/* o browser pode repor o texto ao voltar atrás */
  });
})();
