// Meta Pixel: preenche PIXEL com o ID do Gerenciador de Eventos (vazio = desligado)
const PIXEL='';
if(PIXEL){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',PIXEL);fbq('track','PageView');fbq('track','ViewContent',{value:29.9,currency:'BRL',content_name:'Kit Edição com IA'})}
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),demo=$('#screen video'),d=$('dialog'),full=$('dialog video'),gallery=$('#gallery'),low=matchMedia('(prefers-reduced-motion: reduce)').matches;
const items=[
[11,'Matheus • Clone de IA','Legenda em destaque','Use a gravação do apresentador. Centralize o rosto em 9:16. Sincronize legendas em blocos curtos, destacando em azul uma palavra por frase, sem cobrir os olhos ou a boca.'],
[14,'Izabel • Educativo','Dicas numeradas','Separe as três dicas da gravação. Quando começar cada uma, mostre o número no canto livre do quadro e um título de até quatro palavras. Preserve a voz original.'],
[9,'Autor • Manifesto','Cortes no ritmo','Alterne a fala com as cenas de apoio da pasta. Faça os cortes na batida da trilha nos trechos sem fala e reduza a música quando o apresentador voltar.'],
[2,'Tecnologia • Tutorial','Tela dividida','Use minha captura de tela na metade superior e o apresentador na inferior. Sincronize cada ação com a explicação. Recorte a captura para os botões ficarem legíveis.'],
[6,'Odontologia • Explicação','Imagens de apoio','Use os trechos de demonstração que enviei para ilustrar cada etapa da fala. Mantenha a narração contínua e volte ao apresentador na conclusão.'],
[8,'Animação • Humor','Tempo de reação','Monte as cenas animadas que enviei. Alterne o plano geral com o close da reação. Deixe uma breve pausa antes da surpresa e faça o corte na mudança de expressão.']];
const samples=['Edite meu vídeo em 9:16. Abra com a frase mais forte, sem mudar o sentido. Encurte pausas longas, destaque palavras-chave nas legendas e use zoom de 110% na conclusão.','Selecione uma resposta completa de até 45 segundos. Alterne o enquadramento entre os participantes e sincronize duas linhas de legenda por vez.','Crie duas versões de 20 segundos com as cenas do produto. Comece uma pela dúvida do cliente e outra pela demonstração. Use a mesma oferta no final.'];
const end=' Preserve o original e salve uma prévia em MP4 na pasta prontos.';
function sample(i){all('#tabs button').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',i===j)});$('#sample').textContent=samples[i]+end;$('#copy').textContent='Copiar comando'}
sample(0);all('#tabs button').forEach((b,i)=>b.onclick=()=>sample(i));
async function copy(b,s){try{await navigator.clipboard.writeText($(s).textContent);b.textContent='Comando copiado ✓'}catch{let r=document.createRange();r.selectNodeContents($(s));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Texto selecionado. Use Copiar.'}}
$('#copy').onclick=()=>copy($('#copy'),'#sample');$('#clip').onclick=()=>copy($('#clip'),'#instruction');
function buy(b,t=''){b.href='https://wa.me/5511975912060?text='+encodeURIComponent('Oi, Matheus! Quero comprar o Kit Edição com IA por R$ 29,90 via Pix.'+(t?' Gostei do exemplo de '+t+'.':'')+' Pode me passar os dados para pagamento?'+' [origem: '+(new URLSearchParams(location.search).get('utm_source')||'site')+']');b.target='_blank';b.rel='noopener';b.addEventListener('click',()=>window.fbq&&fbq('track','Lead',{value:29.9,currency:'BRL',content_name:'Kit Edição com IA'}))}
all('[data-buy]').forEach(b=>buy(b));
let paused=low,visible=true;
function sync(){let stop=paused||!visible||d.open||document.hidden;document.body.classList.toggle('paused',paused);$('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').ariaLabel=paused?'Reproduzir prévia':'Pausar prévia';if(stop)demo.pause();else demo.play().catch(()=>{})}
$('#pause').onclick=()=>{paused=!paused;sync()};document.addEventListener('visibilitychange',sync);new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(demo);
function play(id){const a=items.find(i=>i[0]==id);$('#label').textContent=a?a[1]:'AUTOR / 16 SEGUNDOS';$('dialog h3').textContent=a?a[2]:'Seis estilos de edição';$('#instruction').textContent=a?a[3]+end:'Uma montagem com trabalhos da Autor. Escolha um vídeo na galeria para copiar um exemplo de comando.';$('#clip').hidden=!a;$('#clip').textContent='Copiar comando';buy($('dialog a'),a?a[2]:'');full.src='media/'+id+'.mp4';d.showModal();d.scrollTop=0;sync();full.play().catch(()=>{})}
all('[data-play]').forEach(b=>b.onclick=()=>play(b.dataset.play));$('#close').onclick=()=>d.close();d.onclose=()=>{full.pause();full.removeAttribute('src');full.load();sync()};d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)d.close()};
items.forEach(([id,g,t])=>{const b=document.createElement('button');b.className='tile';b.innerHTML='<video muted playsinline loop preload="none" poster="media/'+id+'.webp"></video><span class="play"></span><strong><small>'+g+'</small>'+t+'</strong>';b.onclick=()=>play(id);gallery.append(b);const v=b.firstChild;b.onpointerenter=e=>{if(!paused&&e.pointerType==='mouse'){if(!v.src)v.src='media/'+id+'p.mp4';v.play().catch(()=>{})}};b.onpointerleave=()=>v.pause()});
function slide(n){let end=gallery.scrollWidth-gallery.clientWidth;gallery.scrollTo({left:n>0&&gallery.scrollLeft>=end-2?0:n<0&&gallery.scrollLeft<2?end:gallery.scrollLeft+n*(gallery.firstChild.offsetWidth+18),behavior:low?'instant':'smooth'})}
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);
$('.ticker').append($('.ticker div').cloneNode(true));
for(const i of [11,9,14,2,6,8,9,11])$('.strip').insertAdjacentHTML('beforeend','<img alt="" src="media/'+i+'.webp">');
let ctx=$('.track canvas').getContext('2d');ctx.fillStyle='#52fbc0';for(let x=0;x<740;x+=4){let h=4+Math.abs(Math.sin(x*.05)*Math.cos(x*.42))*40;ctx.fillRect(x,24-h/2,2,h)}
function frame(){let t=demo.currentTime;$('#head').style.left=(t/16*100)+'%';$('output').textContent='00:'+String(Math.floor(t)).padStart(2,'0')+':'+String(Math.floor(t%1*30)).padStart(2,'0');if(!demo.paused)requestAnimationFrame(frame)}
demo.onplay=frame;frame();sync();
$('.scene').onpointermove=e=>{if(paused||e.pointerType!=='mouse')return;let r=e.currentTarget.getBoundingClientRect();$('#rig').style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*19+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*14+'deg)'};$('.scene').onpointerleave=()=>$('#rig').style.transform='';
const duo=$('.dual'),movie=$('.dual video'),slider=$('.dual input'),surface=$('.dual canvas').getContext('2d'),bar=$('.tools progress');
let inside=false,halt=low;
function split(p){p=Number(p);slider.value=p;duo.style.setProperty('--pct',p+'%');duo.classList.toggle('whole',!p||p===100);all('[data-p]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.p)===(p===100||p===0?p:50)))}
split(13);slider.oninput=()=>split(slider.value);all('[data-p]').forEach(b=>b.onclick=()=>split(b.dataset.p));
function redraw(){if(movie.readyState>=2){surface.drawImage(movie,0,0,720,1280,0,0,720,1280);bar.value=movie.currentTime/movie.duration||0}}
function refresh(){redraw();if(!movie.paused)requestAnimationFrame(refresh)}
movie.onloadeddata=redraw;movie.onplaying=()=>{$('#toggle').textContent='Pausar';refresh()};movie.onpause=()=>{$('#toggle').textContent='Reproduzir';redraw()};
function playback(){if(inside&&!document.hidden&&!d.open&&!halt)movie.play().catch(()=>{$('#toggle').textContent='Reproduzir'});else movie.pause()}
new IntersectionObserver(([e])=>{inside=e.isIntersecting;if(!inside)movie.muted=true;playback()},{threshold:.25}).observe(duo);
$('#toggle').onclick=()=>{halt=!movie.paused;playback()};$('#sound').onclick=()=>{movie.muted=!movie.muted;if(!movie.muted){halt=false;playback()}};movie.onvolumechange=()=>$('#sound').textContent=movie.muted?'Ativar som':'Sem som';
$('#copiar').onclick=()=>copy($('#copiar'),'#pedido');
document.addEventListener('visibilitychange',playback);new MutationObserver(playback).observe(d,{attributes:true,attributeFilter:['open']});

new IntersectionObserver(e=>document.querySelector('.sticky').hidden=e[0].isIntersecting).observe(document.querySelector('#oferta article'));
