{
const $=i=>document.getElementById(i),rp=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+$)/g,'.');
// Nomor WhatsApp salon, format 628xxxxxxxxxx. Selama kosong, tombol Hubungi kami menyalin pesan.
const WA='6285773314564';
// Daftar harga dalam ribuan rupiah, urut sesuai pricelist: [id, nama, dari, sampai (0 = harga tetap), 1 = 'mulai', foto, teks foto]
const G=[
["hair-treatment", "Hair Treatment", [
  ["smoothing-matrix", "Smoothing Matrix", 300, 600, 1, "c31", "Rambut cokelat lurus di atas kemeja putih"],
  ["smoothing-loreal", "Smoothing L'Oréal", 400, 700, 1, "c57", "Rambut cokelat lurus mengilap"],
  ["smoothing-keune", "Smoothing Keune", 500, 1000, 1, "c58", "Perempuan meluruskan rambut hitam panjang"],
  ["keratin", "Keratin", 450, 600, 0, "c32", "Rambut cokelat panjang lurus dari belakang"],
  ["coloring", "Coloring", 300, 500, 1, "c33", "Rambut cokelat mengilap bergelombang dari belakang"],
  ["bleaching", "Bleaching", 200, 500, 1, "c34", "Krim dioleskan ke rambut dengan kuas"],
  ["highlight", "Highlight", 400, 700, 0, "c35", "Rambut panjang bergelombang dengan highlight abu muda"],
  ["balayage", "Balayage", 400, 700, 0, "c36", "Rambut bergelombang dengan warna balayage"]]],
["hair-scalp", "Hair & Scalp Treatment", [
  ["creambath", "Creambath Tradisional", 70, 100, 1, "c37", "Handuk cokelat, madu, dan lilin"],
  ["spa-loreal", "Hair Spa L'Oréal", 100, 150, 1, "c54", "Stoples Hair Spa L'Oréal Professionnel"],
  ["spa-keune", "Hair Spa Keune", 110, 170, 1, "c53", "Stoples masker rambut Keune di atas kain putih"],
  ["mask-loreal", "Hair Mask", 120, 180, 1, "c55", "Krim masker dioleskan ke rambut cokelat"],
  ["scalp", "Add-on Scalp Treatment", 80, 0, 0, "c41", "Tangan memijat kulit kepala"]]],
["hair-styling", "Hair Styling", [
  ["hairdo", "Hairdo", 150, 300, 1, "c42", "Rambut cokelat ditata setengah terikat dengan hiasan mutiara"],
  ["catok", "Catok / Curly Wave", 100, 200, 0, "c56", "Rambut panjang bergelombang ditata dengan catok"]]],
["waxing", "Waxing", [
  ["wax-underarm", "Underarm Waxing", 50, 0, 0, "c44", "Wax cair menetes dari spatula"],
  ["wax-kaki", "Kaki Waxing", 100, 0, 0, "c45", "Kaki dengan kulit halus dan bunga putih"],
  ["wax-tangan", "Tangan Waxing", 75, 0, 0, "c46", "Strip wax ditempel di kulit"]]],
["facial", "Facial", [
  ["facial-biokos", "Facial Biokos", 100, 0, 0, "c47", "Klien memakai masker wajah putih"],
  ["facial-latulip", "Facial Latulip", 80, 0, 0, "c48", "Masker wajah dioleskan dengan kuas"],
  ["totok", "Totok Wajah", 75, 0, 0, "c49", "Wajah klien dipijat"]]],
["nail-care", "Nail Care", [
  ["manicure", "Manicure", 70, 0, 0, "c50", "Tangan dengan kuku merah muda di atas kain bulu"],
  ["pedicure", "Pedicure", 110, 0, 0, "c51", "Kaki dan tangan dengan kuku merah"],
  ["gel-polish", "Gel Polish", 60, 0, 0, "c52", "Kuku dengan kutek merah muda"]]]];
const rg=(a,b)=>rp(a)+(b>a?'–'+rp(b).slice(2):'');
const items={},K=[];
G.forEach((g,c)=>g[2].forEach(([id,n,a,b,s,f,t])=>{items[id]={name:n,p:a*1000,q:(b||a)*1000,s};K.push({id,n,f,a:t,c})}));
// Bagian yang meminta panjang rambut, dan patokannya
const PJ=["hair-scalp", "hair-styling", "hair-treatment"],UK=[['Short','Di atas bahu'],['Medium','Bahu sampai tali bra'],['Long','Tali bra sampai pinggang']],pj={};
const hs={};K.forEach(k=>hs[k.id]=PJ.includes(G[k.c][0]));const nm=i=>items[i].name+(pj[i]?` (${pj[i]})`:'');
// Harga per panjang: Short = harga terendah, Long = tertinggi, Medium = tengahnya
const hp=(i,u)=>{const{p,q}=items[i];return u=='Short'?p:u=='Long'?q:Math.round((p+q)/1e4)*5e3},lo=i=>pj[i]?hp(i,pj[i]):items[i].p,hi=i=>pj[i]?hp(i,pj[i]):items[i].q,aw=i=>items[i].s&&items[i].q==items[i].p,hs1=i=>pj[i]?(aw(i)?'mulai ':'')+rp(lo(i)):hg(i);
const hg=i=>(items[i].s?'mulai ':'')+rg(items[i].p,items[i].q),kk=k=>k.c;
const tanda=()=>document.querySelectorAll('.k').forEach(b=>{const y=sel.has(K[b.dataset.k].id),e=b.querySelector('i');e.textContent=y?'Dipilih'+(pj[K[b.dataset.k].id]?': '+pj[K[b.dataset.k].id]:''):'';e.className=y?'p':'';e.hidden=!y});
let saring=()=>{};
document.querySelectorAll('.kat').forEach(T=>{const R=T.previousElementSibling;R.innerHTML=['Semua',...G.map(g=>g[1])].map((n,i)=>`<button type="button" data-f="${i-1}" aria-pressed="${!i}">${n}</button>`).join('');
const sr=f=>{R.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==f));T.querySelectorAll('.k').forEach(b=>b.hidden=f>=0&&kk(K[b.dataset.k])!=f);T.querySelectorAll('.kg').forEach(h=>h.hidden=f>=0&&h.dataset.g!=f)};
R.onclick=e=>{const b=e.target.closest('button');if(b)sr(+b.dataset.f)};
T.innerHTML=K.map((k,i)=>`${i&&K[i-1].c==k.c?'':`<h3 class="kg" data-g="${k.c}">${G[k.c][1]}</h3>`}<button type="button" class="k" data-k="${i}" aria-haspopup="dialog"><span class="f"><img src="img/${k.f}.jpg" alt="${k.a}" loading="lazy"></span><i hidden></i><span class="n"><strong>${k.n}</strong><b>${hg(k.id).replace('–','⁠–⁠')}</b></span></button>`).join('');
T.onclick=e=>{const b=e.target.closest('.k');if(!b)return;const k=K[b.dataset.k];$('lbr').innerHTML=`<button type="button" class="x" data-tutup aria-label="Tutup">×</button><div class="w"><img src="${b.querySelector('img').src}" alt=""><div class="t"><h3 id="lbrj">${k.n}</h3><p>${G[k.c][1]}</p>${hs[k.id]?`<p class="hh">${hg(k.id)}</p><p class="pl" id="lpj">Pilih panjang rambut Anda</p><div class="pjs" role="group" aria-labelledby="lpj">${UK.map(u=>`<button type="button" class="op pj" data-id="${k.id}" data-p="${u[0]}" aria-pressed="false"><span>${u[0]}</span><b>${aw(k.id)?"<em>mulai</em> ":""}${rp(hp(k.id,u[0]))}</b><small>${u[1]}</small></button>`).join('')}</div>`:`<button type="button" class="op" data-id="${k.id}" aria-pressed="false"><span>Pilih layanan ini</span><b>${hg(k.id)}</b></button>`}${items[k.id].q>items[k.id].p||aw(k.id)?'<p>Harga pastinya kami konfirmasi sebelum kunjungan.</p>':''}<button type="button" class="btn" data-tutup>Selesai</button></div></div>`;draw();$('lbr').showModal()};
$('lbr').onclick=e=>{if(e.target==$('lbr')||e.target.closest('[data-tutup]'))$('lbr').close()};if(T.id=='kat')saring=sr});


const nv=()=>$('nav').classList.toggle('on',scrollY>60||hal!='beranda');addEventListener('scroll',nv,{passive:true});
let sel=new Set(),hal=document.body.dataset.pg;const F=['nama','km','tgl','jam','alamat'];
const baca=(s,k)=>{try{return JSON.parse(s().getItem(k))}catch{return null}},tulis=(s,k,v)=>{try{s().setItem(k,JSON.stringify(v))}catch{}};
const simpan=()=>{tulis(()=>localStorage,'pavsalon-pilihan',[...sel]);tulis(()=>localStorage,'pavsalon-panjang',pj);if($('form'))tulis(()=>sessionStorage,'pavsalon-data',Object.fromEntries(F.map(f=>[f,$(f).value])))};
const calc=()=>{const l=[...sel],s=l.reduce((a,i)=>a+lo(i),0),z=l.reduce((a,i)=>a+hi(i),0),t=+($('km')?.value??0);return{l,s,z,t,all:s?rg(s+t,z+t):rp(0)}};
const draw=()=>{const{l,s,z,all}=calc();
document.querySelectorAll('[data-id]').forEach(b=>{const y=sel.has(b.dataset.id)&&(!b.dataset.p||pj[b.dataset.id]==b.dataset.p);b.setAttribute('aria-pressed',y);if(b.matches('.tb'))b.textContent=y?'Sudah dipilih, ketuk untuk batal':'Tambah ke kunjungan'});
if($('form')){
$('list').innerHTML=l.length?l.map(i=>`<li><span>${items[i].name}${pj[i]?` <small>${pj[i]}</small>`:''}</span><b>${hs1(i)}</b><button type="button" data-rm="${i}" aria-label="Hapus ${items[i].name}">×</button></li>`).join(''):'<li><span>Belum ada layanan. Pilih dulu dari katalog layanan.</span></li>';
$('total').textContent=all;
const kurang=150000-z;$('note').textContent=s&&kurang>0?`Tambah layanan ${rp(kurang)} lagi untuk mencapai minimal order.`:l.some(i=>items[i].q>items[i].p||aw(i))?'Harga pastinya kami konfirmasi sebelum kunjungan.':'';
$('msg').hidden=true}
$('bar').hidden=!l.length||hal=='booking';$('bart').textContent=`${l.length} layanan, ${rg(s,z)}`;tanda()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]'),r=e.target.closest('[data-rm]');
if(b){const i=b.dataset.id,u=b.dataset.p;if(sel.has(i)&&(!u||pj[i]==u)){sel.delete(i);delete pj[i]}else{sel.add(i);if(u)pj[i]=u}draw();simpan()}
if(r){sel.delete(r.dataset.rm);delete pj[r.dataset.rm];draw();simpan()}});
if($('form')&&window.IntersectionObserver)new IntersectionObserver(e=>$('bar').classList.toggle('tepi',e.at(-1).isIntersecting)).observe($('form'));
if($('form')){$('form').addEventListener('input',()=>{simpan()});$('km').onchange=()=>{draw();simpan()}
$('form').onsubmit=async e=>{e.preventDefault();const{l,z,t,all}=calc();
if(!l.length){$('note').textContent='Pilih minimal satu layanan dulu.';return}
if(z<150000)return;
const d=$('tgl').value.split('-').reverse().join('/');
const m=['Halo pavsalon, saya mau booking home service.','',...l.map(i=>`- ${nm(i)}: ${hs1(i)}`),`- Transport (${$('km').selectedOptions[0].text}): ${t?rp(t):'gratis'}`,`Total: ${all}`,'',...[['Nama',$('nama').value],['Tanggal',d],['Jam',$('jam').value],['Alamat',$('alamat').value]].filter(x=>x[1]).map(x=>x.join(': '))].join('\n').trim();
const wa=`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,tw=t=>{const a=document.createElement('a');a.href=wa;a.target='_blank';a.rel='noopener';a.textContent='Buka WhatsApp';$('note').replaceChildren(t+' ',a)};
if(WA&&window.open(wa,'_blank')){tw('WhatsApp pavsalon dibuka di jendela baru. Belum terbuka?');return}
$('msg').textContent=m;$('msg').hidden=false;
try{await navigator.clipboard.writeText(m);tw('Pesan booking sudah tersalin. Kirim ke WhatsApp 0857-7331-4564.')}catch{tw('Pesan booking siap. Kirim teks di bawah ini ke WhatsApp 0857-7331-4564.')}};

}
const start=d=>{const p=d.sel??baca(()=>localStorage,'pavsalon-pilihan');const q=d.pj??baca(()=>localStorage,'pavsalon-panjang')??{};if(Array.isArray(p)){for(const i in pj)delete pj[i];sel=new Set(p.filter(i=>items[i]&&(!hs[i]||UK.some(u=>u[0]==q[i]))));sel.forEach(i=>{if(hs[i])pj[i]=q[i]})}if($('form')){const v={...baca(()=>sessionStorage,'pavsalon-data')??{},...d};F.forEach(f=>{if(v[f])$(f).value=v[f]})}draw()};
window.claude?.hot?.snapshot(()=>({sel:[...sel],pj:{...pj},...($('form')?Object.fromEntries(F.map(f=>[f,$(f).value])):{})}));
draw();
$('mn').onclick=()=>$('mn').setAttribute('aria-expanded',$('nav').classList.toggle('buka'));
const KAT=G.map(g=>g[0]);const rute=()=>{if(hal=='layanan')saring(KAT.indexOf(location.hash.slice(1)))};addEventListener('hashchange',rute);rute();addEventListener('pageshow',e=>{if(e.persisted)start({})});nv();
if(window.claude?.hot?.ready)window.claude.hot.ready(start);else start(window.claude?.hot?.data??{});

if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
const P=[...document.querySelectorAll('[data-y],[data-s]')];let mx=0,q=0;
const move=()=>{q=0;const y=scrollY,h=innerHeight;for(const e of P){if(e.dataset.y){if(y<1000){const k=e.matches('.fc')&&innerWidth<861?.3:1;e.style.transform=`translate3d(${mx*e.dataset.x*k}px,${y*e.dataset.y*k}px,0)`}}
else{const r=e.parentElement.getBoundingClientRect();if(r.top<h&&r.bottom>0)e.style.transform=`translate3d(0,${(r.top+r.height/2-h/2)*e.dataset.s}px,0)`}}};
const ask=()=>{q=q||requestAnimationFrame(move)};
addEventListener('scroll',ask,{passive:true});addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth-.5;ask()}},{passive:true});move()}
}