const IM={t1:"img/t1.webp",t5:"img/t5.webp",l5:"img/l5.webp"}; // troque aqui as fotos de cada treino
const $=s=>document.querySelector(s);
const P={bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',dumb:'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',chart:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',chev:'<path d="M9 6l6 6-6 6"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',edit:'<path d="M4 20l4-1L19 8l-3-3L5 16z"/>',plus:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',dots:'<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',scale:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',moon:'<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',ruler:'<path d="M5 5v14M5 5h4M5 10h3M5 15h4"/>',rep:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',check:'<path d="M5 12l5 5 9-10"/>'};
const I=(n,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=new Date(),iso=d=>d.toLocaleDateString('sv'),ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
const mk=(n,s,r,rest,mu)=>({n,s,r,rest,l:'',mu});
const seed=()=>({theme:'dark',name:'Guilherme Otávio',idade:17,altura:175,peso:75,meta:65,start:100,obj:'Emagrecimento',freq:3,notif:true,un:'kg',
log:[[56,100],[42,92],[28,85],[14,80],[0,75]].map(([a,w])=>({d:ago(a),w})),
done:Array.from({length:59},(_,i)=>ago(i+1)),
w:{push:{n:'Push',g:'Peito · Ombros · Tríceps',im:'t1',ex:[mk('Supino reto',4,'8-12',90,['Peitoral maior','Deltoide anterior','Tríceps braquial']),mk('Desenvolvimento',4,'8-12',90,['Deltoide','Tríceps braquial']),mk('Crucifixo no cabo',4,'8-12',90,['Peitoral maior']),mk('Tríceps na polia',4,'8-12',90,['Tríceps braquial']),mk('Elevação lateral',4,'8-12',90,['Deltoide lateral']),mk('Tríceps francês',4,'8-12',90,['Tríceps braquial'])]},
pull:{n:'Pull',g:'Costas · Bíceps · Antebraço',im:'t5',ex:[mk('Puxada frontal',4,'8-12',90,['Latíssimo do dorso','Bíceps braquial']),mk('Remada curvada',4,'8-12',90,['Dorsais','Trapézio']),mk('Remada baixa',4,'8-12',90,['Dorsais','Romboides']),mk('Rosca direta',4,'8-12',90,['Bíceps braquial']),mk('Rosca martelo',4,'8-12',90,['Braquial','Antebraço']),mk('Face pull',4,'12-15',60,['Deltoide posterior','Trapézio'])]},
legs:{n:'Legs',g:'Pernas · Panturrilha',im:'l5',ex:[mk('Agachamento livre',4,'8-12',120,['Quadríceps','Glúteos']),mk('Leg press',4,'8-12',90,['Quadríceps','Glúteos']),mk('Cadeira extensora',4,'10-12',90,['Quadríceps']),mk('Mesa flexora',4,'10-12',90,['Posteriores de coxa']),mk('Stiff',4,'8-12',90,['Posteriores de coxa','Glúteos']),mk('Panturrilha em pé',4,'12-15',60,['Panturrilha'])]}}});
let S;try{S=JSON.parse(localStorage.getItem('lt'))}catch(e){}if(!S||!S.w)S=seed();
const save=()=>{try{localStorage.setItem('lt',JSON.stringify(S))}catch(e){}};
const ORD=['push','pull','legs'],tw=()=>ORD[(T.getDay()+1)%3];
const has=d=>S.done.includes(d);
const streak=()=>{let n=0,i=has(ago(0))?0:1;while(has(ago(i))){n++;i++}return n};
const week=()=>[0,1,2,3,4,5,6].filter(i=>has(ago(i))).length;
const pct=()=>Math.max(0,Math.min(100,Math.round((S.start-S.peso)/(S.start-S.meta)*100)));
const fw=k=>S.un=='kg'?k+' kg':Math.round(k*2.2046)+' lb';
const fh=c=>S.un=='kg'?(c/100).toFixed(2).replace('.',',')+' m':Math.floor(c/2.54/12)+'′ '+Math.round(c/2.54%12)+'″';
const dstr=(()=>{const s=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(T);return s[0].toUpperCase()+s.slice(1)})();
let H=[],V={p:'home'},E=null,CB=null;
const go=(p,a,b)=>{H.push(V);V={p,a,b};if(p=='edit')E=JSON.parse(JSON.stringify(S.w[a]));draw()};
const tab=p=>{H=[];V={p};draw()};
const back=()=>{V=H.pop()||{p:'home'};draw()};
const to=m=>{const e=$('#to');e.textContent=m;e.style.opacity=1;clearTimeout(to.t);to.t=setTimeout(()=>e.style.opacity=0,2000)};
const sh=h=>{$('#sh').innerHTML=`<div class=sheet>${h}</div>`;$('#sh').style.display='flex'};
const cl=()=>{$('#sh').style.display='none'};
const ask=(t,v,ty,cb,hint='')=>{CB=cb;sh(`<h3>${t}</h3>${hint?`<p class=m>${hint}</p>`:''}<input id=in type=${ty} value="${esc(v)}" ${ty=='text'?'list=ls':'step=any'}><button class=btn data-a=ok>Salvar</button>`);setTimeout(()=>$('#in').focus(),60)};
const pick=(t,o,cb)=>{CB=cb;sh(`<h3>${t}</h3>`+o.map((x,i)=>`<button class=opt data-a=pk data-i=${i}>${x}</button>`).join(''))};
const theme=()=>{document.documentElement.dataset.theme=S.theme};
const hdr=()=>`<div class=top><div class=logo>${I('heart',28)}LoveTraining</div><div><button class=ib data-a=theme aria-label="Alternar tema">${I(S.theme=='dark'?'sun':'moon')}</button><button class=ib data-a=bell aria-label="Notificações">${I('bell')}</button></div></div>`;
const ring=(v,t,x,l)=>{const c=2*Math.PI*34,f=Math.min(1,v/t);return `<div class=rc><div class=rg><svg viewBox="0 0 80 80" width=78 height=78><circle cx=40 cy=40 r=34 fill=none stroke="var(--b)" stroke-width=6 /><circle cx=40 cy=40 r=34 fill=none stroke="var(--a)" stroke-width=6 stroke-linecap=round stroke-dasharray="${f*c} ${c}" transform="rotate(-90 40 40)"/></svg><b>${x}</b></div>${l}</div>`};
const qa=(i,l,a,d='')=>`<button class=qa data-a="${a}" ${d}>${I(i,26)}<span>${l}</span></button>`;
const home=()=>{const id=tw(),w=S.w[id],ok=has(ago(0));
return hdr()+`<h1>Eai, ${esc(S.name.split(' ')[0])}!</h1><p class=m style="margin:0 0 18px">Disciplina hoje, resultados amanhã.</p>
<div class="card p"><div class=row>${I('user',24)}<div><div class=b>Treino de hoje</div><div class=m>${dstr}</div></div></div>
<div class="card hero" style="margin-top:12px;background:var(--c2)"><img src="${IM[w.im]}" alt=""><div class=b style="font-size:20px">${w.n}</div><div class=m style="margin-bottom:12px">${w.g}</div><button class=btn style="width:auto;align-self:flex-start;padding:11px 22px" data-a=go data-p=detail data-x=${id}>${ok?'Treino concluído':'Ver treino'} ${I(ok?'check':'chev',16)}</button></div></div>
<div class="row sp" style="margin:22px 0 0"><span class=b>${I('chart',16)} Seu progresso</span><button class=ib style="font-size:12px;color:var(--m)" data-a=tab data-p=prog>Ver tudo ›</button></div>
<div class=rings>${ring(week(),7,week()+'/7','Treinos da<br>semana')}${ring(pct(),100,pct()+'%','Meta de<br>peso')}${ring(streak(),60,streak(),'Dias de<br>constância')}</div>
<h2>Ações rápidas</h2><div class=g2>${qa('dumb','Ver todos<br>os treinos','tab','data-p=treinos')}${qa('scale','Registrar<br>peso','wt')}${qa('chart','Ver<br>progresso','tab','data-p=prog')}${qa('gear','Configurações','cfg')}</div>`};
const treinos=()=>hdr()+`<h1>Treinos</h1><p class=m style="margin:0 0 18px">Escolha o treino do dia ou veja todos os treinos.</p>`+ORD.map(k=>{const w=S.w[k];return `<button class=li style="padding:8px 14px" data-a=go data-p=detail data-x=${k}><img class=th src="${IM[w.im]}" alt=""><div class=t><b style="font-size:17px">${w.n}</b><span>${w.g}</span></div></button>`}).join('')+`<button class=li data-a=pe>${I('edit')}<div class=t>Editar treinos</div>${I('chev')}</button>`;
const exl=(w,k)=>w.ex.map((e,i)=>`<button class=li data-a=go data-p=exer data-x=${k} data-i=${i}><span class=num>${i+1}</span><div class=t><b>${esc(e.n)}</b><span>${e.s}×${e.r} • ${e.rest}s</span></div>${I('chev',18)}</button>`).join('');
const detail=()=>{const k=V.a,w=S.w[k],ok=has(ago(0)),n=w.ex.length;
return `<div class="card hero" style="min-height:170px;background:var(--c2)"><button class=ib data-a=bk aria-label=Voltar>${I('back')}</button><img src="${IM[w.im]}" alt=""><div class=m>${k==tw()?'Treino de hoje':'Treino'}</div><h1>${w.n}</h1><div class=m>${w.g}</div></div>
<div class=g2 style="margin:12px 0"><div class="card p row">${I('dumb',22)}<div><b>${n}</b><div class=m>Exercícios</div></div></div><div class="card p row">${I('clock',22)}<div><b>~${Math.round(n*7.5)} min</b><div class=m>Duração</div></div></div></div>
<h2 style="margin-top:6px">Exercícios</h2>${exl(w,k)||'<p class=m>Nenhum exercício ainda. Toque em Editar treinos para adicionar.</p>'}
<button class=btn data-a=go data-p=edit data-x=${k}>${I('edit',16)} Editar treinos</button><button class="btn g" data-a=fin>${ok?'Treino de hoje já concluído':'Concluir treino de hoje'}</button>`};
const edit=()=>{const w=E;return `<div class=row style="margin-bottom:6px"><button class=ib data-a=bk aria-label=Voltar>${I('back',22)}</button><h3 style="margin:0">Editar treino</h3></div><p class=m style="margin:0 0 14px">Organize, adicione ou remova exercícios</p>
<div class="card hero" style="min-height:110px;margin-bottom:14px;background:var(--c2)"><img src="${IM[w.im]}" alt=""><b style="font-size:20px">${esc(w.n)}</b><span class=m>${w.g}</span></div><h2 style="margin-top:0">Exercícios</h2>`+
w.ex.map((e,i)=>`<div class=li><span class=m>${I('menu',18)}</span><div class=t><b>${esc(e.n)}</b><span>${e.s}×${e.r} • ${e.rest}s</span></div><button class=ib data-a=em data-i=${i} aria-label="Opções">${I('dots')}</button></div>`).join('')+
`<button class=li style="justify-content:center;color:var(--m)" data-a=ea>${I('plus',18)} Adicionar exercício</button><button class=btn data-a=sv>Salvar alterações</button>`};
const exer=()=>{const w=S.w[V.a],e=w.ex[V.b];if(!e)return back(),'';
return `<div class=row style="margin-bottom:12px"><button class=ib data-a=bk aria-label=Voltar>${I('back',22)}</button><h3 style="margin:0">Exercícios</h3></div>
<div class="card hero" style="min-height:230px;background:var(--c2)"><img src="${IM[w.im]}" alt=""></div>
<h1 style="font-size:24px;margin-top:14px">${esc(e.n)}</h1><div class=m>${w.g}</div>
<div class="card p row" style="margin-top:14px;align-items:flex-start"><div style="flex:1"><span class=pill>${esc(e.mu[0]||w.n)}</span><ul class=mu style="margin-top:8px">${e.mu.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
<h2>Configuração</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
<button class=tile data-a=fe data-k=s>${I('dumb',24)}<b>${e.s}</b><span>Séries</span></button><button class=tile data-a=fe data-k=r>${I('rep',24)}<b>${e.r}</b><span>Repetições</span></button><button class=tile data-a=fe data-k=l>${I('dumb',24)}<b>${e.l?e.l+' kg':'—'}</b><span>Carga</span></button></div>
<button class=li style="margin-top:12px" data-a=fe data-k=rest>${I('clock',22)}<div class=t><span>Descanso</span><b>${e.rest} segundos</b></div>${I('chev',18)}</button>`};
const row=(i,l,v,a,d='')=>`<button class=rw data-a="${a}" ${d}>${I(i,22)}<div class=t>${l}</div><span class=v>${v}</span>${I('chev',16)}</button>`;
const perfil=()=>`<div class="row sp"><h3 style="margin:0">Perfil</h3><button class=ib data-a=cfg aria-label=Configurações>${I('gear')}</button></div>
<button class=row style="background:none;border:0;margin:18px 0 6px;text-align:left" data-a=pf data-k=name><div class=card style="width:64px;height:64px;border-radius:50%;display:grid;place-items:center;color:var(--a)">${I('user',32)}</div><div><b style="font-size:16px">${esc(S.name)}</b><div class=m>Membro desde ago. 2026</div></div></button>
<h2>Dados pessoais</h2><div class="card p" style="padding:4px 12px">${row('user','Idade',S.idade+' anos','pf','data-k=idade')}${row('ruler','Altura',fh(S.altura),'pf','data-k=altura')}${row('scale','Peso atual',fw(S.peso),'wt')}${row('chart','Objetivo de peso',fw(S.meta),'pf','data-k=meta')}</div>
<h2>Metas</h2><div class="card p" style="padding:4px 12px">${row('target','Objetivo principal<br><b>'+S.obj+'</b>','','pf','data-k=obj')}${row('cal','Frequência de treino<br><b>'+S.freq+'x por semana</b>','','pf','data-k=freq')}</div>
<h2>Preferências</h2><div class="card p" style="padding:4px 12px">${row('bell','Notificações',S.notif?'Ativadas':'Desativadas','pf','data-k=notif')}${row('ruler','Unidade de medida',S.un=='kg'?'Kg / cm':'Lb / in','pf','data-k=un')}${row('moon','Tema',S.theme=='dark'?'Escuro':'Claro','pf','data-k=theme')}</div>
<h2>Mais</h2><div class="card p" style="padding:4px 12px">${row('globe','Idioma','Português','pf','data-k=lang')}${row('info','Sobre o app','','pf','data-k=about')}</div>`;
const prog=()=>{const L=[...S.log].sort((a,b)=>a.d<b.d?-1:1),ws=L.map(x=>x.w),mn=Math.min(...ws,S.meta),mx=Math.max(...ws),X=i=>10+i*(300/Math.max(1,L.length-1)),Y=w=>10+(mx-w)/Math.max(1,mx-mn)*100;
const dn=['D','S','T','Q','Q','S','S'];
return hdr()+`<h1>Progresso</h1><div class=rings style="margin:14px 0">${ring(week(),7,week()+'/7','Treinos da<br>semana')}${ring(pct(),100,pct()+'%','Meta de<br>peso')}${ring(streak(),60,streak(),'Dias de<br>constância')}</div>
<div class="card p"><div class=b>Últimos 7 dias</div><div class=days>${[6,5,4,3,2,1,0].map(i=>{const d=new Date();d.setDate(d.getDate()-i);return `<i><u class="${has(ago(i))?'on':''}">${has(ago(i))?I('check',14):''}</u>${dn[d.getDay()]}</i>`}).join('')}</div></div>
<div class="card p" style="margin-top:12px"><div class="row sp"><b>Peso</b><span class=m>Meta: ${fw(S.meta)}</span></div><svg viewBox="0 0 320 120" width=100% style="margin-top:8px"><line x1=10 x2=310 y1=${Y(S.meta)} y2=${Y(S.meta)} stroke="var(--b)" stroke-dasharray="4 4"/><polyline fill=none stroke="var(--a)" stroke-width=2.5 stroke-linejoin=round points="${L.map((x,i)=>X(i)+','+Y(x.w)).join(' ')}"/>${L.map((x,i)=>`<circle cx=${X(i)} cy=${Y(x.w)} r=3.5 fill="var(--a)"/>`).join('')}</svg></div>
<button class=btn style="margin-top:12px" data-a=wt>${I('scale',16)} Registrar peso</button>
<h2>Histórico</h2>`+[...L].reverse().map(x=>`<div class="li" style="margin-bottom:8px"><div class=t><b>${fw(x.w)}</b><span>${x.d.split('-').reverse().join('/')}</span></div></div>`).join('')};
const VW={home,treinos,detail,edit,exer,perfil,prog};
const draw=()=>{const p=V.p,m={detail:'treinos',edit:'treinos',exer:'treinos'};$('#app').innerHTML=VW[p]();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.p==(m[p]||p)));scrollTo(0,0)};
$('#nav').innerHTML=[['home','Início','home'],['treinos','Treinos','dumb'],['prog','Progresso','chart'],['perfil','Perfil','user']].map(([p,l,i])=>`<button data-a=tab data-p=${p}>${I(i,22)}${l}</button>`).join('');
const regW=v=>{v=parseFloat(String(v).replace(',','.'));if(!(v>20&&v<400))return to('Digite um peso válido em kg');S.peso=v;const t=ago(0),e=S.log.find(x=>x.d==t);e?e.w=v:S.log.push({d:t,w:v});save();draw();to('Peso registrado')};
const cfg=()=>pick('Configurações',['Tema '+(S.theme=='dark'?'claro':'escuro'),'Notificações: '+(S.notif?'desativar':'ativar'),'Redefinir todos os dados'],i=>{if(i==0){S.theme=S.theme=='dark'?'light':'dark';theme()}if(i==1)S.notif=!S.notif;if(i==2){if(!confirm('Apagar todos os dados e voltar ao início?'))return;S=seed()}save();theme();draw()});
const A={
tab:d=>tab(d.p),go:d=>go(d.p,d.x,d.i!==undefined?+d.i:undefined),bk:back,
theme:()=>{S.theme=S.theme=='dark'?'light':'dark';theme();save();draw()},
bell:()=>{S.notif=!S.notif;save();to(S.notif?'Notificações ativadas':'Notificações desativadas')},
wt:()=>ask('Registrar peso','' + S.peso,'number',regW,'Informe seu peso atual em kg'),cfg,
fin:()=>{if(has(ago(0)))return to('Você já concluiu o treino de hoje');S.done.push(ago(0));save();draw();to('Treino concluído. Bom trabalho!')},
pe:()=>pick('Qual treino editar?',ORD.map(k=>S.w[k].n),i=>go('edit',ORD[i])),
fe:d=>{const e=S.w[V.a].ex[V.b],k=d.k,lb={s:'Séries',r:'Repetições (ex.: 8-12)',l:'Carga (kg)',rest:'Descanso (segundos)'}[k];ask(lb,e[k],k=='r'||k=='l'?'text':'number',v=>{v=String(v).trim();if(k=='s'||k=='rest'){v=Math.round(+v);if(!(v>0&&v<1000))return to('Valor inválido')}else if(k=='r'&&!v)return to('Valor inválido');e[k]=v;save();draw()})},
em:d=>{const i=+d.i;pick(esc(E.ex[i].n),['Renomear','Mover para cima','Mover para baixo','Remover exercício'],o=>{const a=E.ex;if(o==0)return ask('Nome do exercício',a[i].n,'text',v=>{if(v.trim()){a[i].n=v.trim();draw()}});if(o==1&&i>0)[a[i-1],a[i]]=[a[i],a[i-1]];if(o==2&&i<a.length-1)[a[i+1],a[i]]=[a[i],a[i+1]];if(o==3)a.splice(i,1);draw()})},
ea:()=>ask('Novo exercício','','text',v=>{v=v.trim();if(!v)return;E.ex.push(mk(v,4,'8-12',90,[E.g.split(' · ')[0]]));draw();to('Exercício adicionado')},'Digite o nome ou escolha uma sugestão'),
sv:()=>{S.w[V.a]=E;save();back();to('Alterações salvas')},
pf:d=>{const k=d.k;
if(k=='name')return ask('Seu nome',S.name,'text',v=>{if(v.trim()){S.name=v.trim();save();draw()}});
if(k=='idade')return ask('Idade','' + S.idade,'number',v=>{v=Math.round(+v);if(v>5&&v<110){S.idade=v;save();draw()}});
if(k=='altura')return ask('Altura (cm)','' + S.altura,'number',v=>{v=Math.round(+v);if(v>100&&v<250){S.altura=v;save();draw()}});
if(k=='meta')return ask('Objetivo de peso (kg)','' + S.meta,'number',v=>{v=+v;if(v>20&&v<400){S.meta=v;save();draw()}});
if(k=='obj')return pick('Objetivo principal',['Emagrecimento','Ganho de massa','Definição','Saúde e bem-estar'],i=>{S.obj=['Emagrecimento','Ganho de massa','Definição','Saúde e bem-estar'][i];save();draw()});
if(k=='freq')return pick('Frequência de treino',[2,3,4,5,6].map(n=>n+'x por semana'),i=>{S.freq=i+2;save();draw()});
if(k=='notif'){S.notif=!S.notif;save();return draw()}
if(k=='un')return pick('Unidade de medida',['Kg / cm','Lb / in'],i=>{S.un=i?'lb':'kg';save();draw()});
if(k=='theme')return pick('Tema',['Escuro','Claro'],i=>{S.theme=i?'light':'dark';theme();save();draw()});
if(k=='lang')return pick('Idioma',['Português (Brasil)','English (em breve)'],i=>{if(i)to('Inglês em breve')});
if(k=='about')return sh(`<h3>LoveTraining</h3><p class=m>Disciplina hoje, resultados amanhã. Organize seus treinos, registre seu peso e acompanhe sua constância.</p><button class=btn data-a=cl>Fechar</button>`)},
ok:()=>{const v=$('#in').value;cl();CB&&CB(v)},pk:d=>{cl();CB&&CB(+d.i)},cl,bg:(d,e)=>{if(e.target.id=='sh')cl()}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const f=A[t.dataset.a];if(f)f(t.dataset,e)});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&$('#in')&&document.activeElement==$('#in'))A.ok();if(e.key=='Escape')cl()});
theme();draw();
