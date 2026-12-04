'use strict';
(() => {
  const rows = window.REVIEW_MATERIAL;
  const el = id => document.getElementById(id);
  const warn = text => {el('warning').textContent=text;el('warning').hidden=false;};
  if (!rows?.length) {warn('Non riesco a caricare i testi. Riapri la pagina con una connessione attiva.');return;}
  const prefix='storie.revisione.v1.';
  const drafts=new Map();
  let persistent=true;
  let row;
  function unavailable(){
    persistent=false;
    warn('Qui il salvataggio locale non è disponibile. Copia o scarica le correzioni prima di uscire.');
  }
  let last;
  try {
    last=localStorage.getItem(prefix+'last');
    for(const item of rows){
      const saved=localStorage.getItem(prefix+item.id);
      if(saved) drafts.set(item.id,JSON.parse(saved));
    }
  } catch {unavailable();}
  function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n;}
  function link(url,label){const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
  const groups=[...new Map(rows.map(r=>[r.group,r.topic]))];
  const groupRows=()=>rows.filter(r=>r.group===row.group);
  const status=r=>{const d=drafts.get(r.id);return !d?'':d.version!==r.version?'Testo aggiornato':d.decision||'In lavorazione';};
  function progress(){
    const list=groupRows();
    const reread=list.filter(r=>status(r)==='Riletto, va bene così').length;
    const done=list.filter(r=>drafts.get(r.id)?.decision && drafts.get(r.id).version===r.version).length;
    el('progress').textContent=done+' di '+list.length+' sezioni annotate · '+reread+' rilette e confermate';
    el('item').replaceChildren(...list.map((r,i)=>new Option((i+1)+'. '+r.title+(status(r)?' · '+status(r):''),r.id)));
    el('item').value=row.id;
  }
  function materialChoice(key,label){
    const box=node('label','Scelta per questo materiale');
    const select=document.createElement('select');
    select.dataset.material=key;select.dataset.label=label;
    for(const choice of ['','Tenere','Verificare','Rimandare','Togliere']){
      select.add(new Option(choice||'Nessuna indicazione',choice));
    }
    select.value=drafts.get(row.id)?.materials?.[key]?.choice||'';
    select.onchange=save;
    box.append(select);return box;
  }
  function invalidate(){el('report').hidden=true;el('feedback').textContent='';}
  function save(event){
    const old=drafts.get(row.id);
    const stale=old && old.version!==row.version;
    const reconciled=!stale || event.target===el('decision');
    const text=el('replacement').value;
    if(event.target===el('replacement') && text!==row.text && (!el('decision').value||['Prima lettura conclusa','Riletto, va bene così'].includes(el('decision').value)) && !stale)
      el('decision').value='Propongo modifiche';
    if(event.target===el('note') && el('decision').value==='Riletto, va bene così') el('decision').value='Da verificare';
    const materials={...old?.materials};
    if(event.target.dataset.material){
      const {material,label}=event.target.dataset;
      if(event.target.value)materials[material]={label,choice:event.target.value};
      else delete materials[material];
      if(el('decision').value==='Riletto, va bene così')el('decision').value='Da verificare';
    }
    const d={materials,version:reconciled?row.version:old.version, original:reconciled?row.text:old.original,
      text,note:el('note').value,decision:el('decision').value};
    const empty=!Object.keys(materials).length && d.original===text && !d.note && !d.decision && reconciled;
    if(empty) drafts.delete(row.id);else drafts.set(row.id,d);
    try {
      if(empty) localStorage.removeItem(prefix+row.id);
      else localStorage.setItem(prefix+row.id,JSON.stringify(d));
    } catch {unavailable();}
    el('changed').hidden=reconciled;
    el('previous').hidden=reconciled;
    el('saved').textContent=persistent?'Salvato in questo browser. Nessun invio automatico.':'Da esportare prima di uscire.';
    invalidate();progress();
  }
  function show(id,focus=true){
    row=rows.find(r=>r.id===id)||rows[0];
    try{localStorage.setItem(prefix+'last',row.id);}catch{unavailable();}
    el('group').value=row.group;
    progress();invalidate();
    const d=drafts.get(row.id);
    const stale=!!d && d.version!==row.version;
    el('counter').textContent=row.topic+' · '+(groupRows().indexOf(row)+1)+' di '+groupRows().length;
    el('heading').textContent=row.title;
    el('live').href=row.href;
    el('prose').replaceChildren(...row.text.split('\n\n').filter(t=>t!==row.title).map(t=>node('p',t)));
    el('photos').hidden=!row.images.length;
    el('photos').querySelector('div').replaceChildren(...row.images.map(i=>{
      const f=node('figure',''),a=link(i.src,''),img=new Image();
      img.alt=i.alt;img.src=i.src;img.loading='lazy';a.append(img);
      f.append(a,node('figcaption',i.caption),link(i.src,'Apri l’immagine intera ↗'),materialChoice(i.src,i.alt));return f;
    }));
    const sources=el('sources');sources.open=false;sources.hidden=!row.links.length;
    sources.querySelector('summary').textContent='Fonti e collegamenti ('+row.links.length+')';
    sources.querySelector('ul').replaceChildren(...row.links.map(i=>{const li=node('li','');li.append(link(i.href,i.label));if(!row.images.some(image=>image.src===i.href))li.append(materialChoice(i.href,i.label));return li;}));
    el('previous').hidden=el('changed').hidden=!stale;
    el('previous').open=false;el('previous').querySelector('p').textContent=stale?d.original:'';
    el('replacement').value=d?.text??row.text;
    el('rewrite').open=!!d && d.text!==row.text;
    el('note').value=d?.note||'';
    el('decision').value=stale?'':d?.decision||'';
    el('saved').textContent=d?'Hai già delle annotazioni per questa sezione.':'';
    el('back').disabled=row===rows[0];el('next').disabled=row===rows.at(-1);
    if(location.hash && location.protocol!=='file:') history.replaceState(null,'',location.pathname+location.search+'#'+row.id);
    if(focus){el('heading').focus({preventScroll:true});el('heading').scrollIntoView();}
  }
  el('group').replaceChildren(...groups.map(([key,title],i)=>new Option((i+1)+'. '+title,key)));
  el('group').onchange=()=>show(rows.find(r=>r.group===el('group').value).id,false);
  el('item').onchange=()=>show(el('item').value,false);
  el('back').onclick=()=>show(rows[rows.indexOf(row)-1].id);
  el('next').onclick=()=>show(rows[rows.indexOf(row)+1].id);
  el('note').oninput=el('replacement').oninput=el('decision').onchange=save;
  el('scope').onchange=()=>{if(!el('report').hidden)report();};
  function entry(r){
    const d=drafts.get(r.id);
    if(!d)return '';
    const lines=[r.topic+' · '+r.title,'https://dkkn96.github.io/tracce-di-confine/'+r.href.replace('index.html',''),
      d.version!==r.version?'La pagina è cambiata. Verificare prima di applicare la proposta.':d.decision||'In lavorazione'];
    if(d.text!==d.original){
      const before=d.original.split('\n\n'), after=d.text.split('\n\n');
      if(before.length===after.length){
        after.forEach((paragraph,i)=>{
          if(paragraph!==before[i]) lines.push('Al posto di',before[i],'Propongo',paragraph||'[Eliminare il passaggio]');
        });
      } else lines.push('Testo proposto per la sezione',d.text||'[Proposta di eliminazione del testo]');
    }
    for(const [url,item] of Object.entries(d.materials||{})){
      lines.push(item.choice+' — '+item.label+'\n'+new URL(url,'https://dkkn96.github.io/tracce-di-confine/').href);
    }
    if(d.note.trim())lines.push('Note',d.note.trim());
    lines.push('Riferimento '+r.id+' · '+d.version);
    return lines.join('\n\n');
  }
  function report(){
    const list=el('scope').value==='one'?[row]:el('scope').value==='group'?groupRows():rows;
    const entries=list.map(entry).filter(Boolean);
    el('report').hidden=false;
    el('summary').value=entries.length?'Storie del confine orientale — Revisione\n\n'+entries.join('\n\n————————————————\n\n'):'';
    el('feedback').textContent=entries.length?entries.length+' sezioni nel riepilogo.':'Nessuna annotazione nella selezione. Scegli un altro ambito oppure aggiungi una nota.';
    for(const id of ['copy','share','download'])el(id).disabled=!entries.length;
    el('scope').focus({preventScroll:true});el('export').scrollIntoView();
  }
  document.querySelectorAll('[data-export]').forEach(b=>b.onclick=report);
  el('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText(el('summary').value);el('feedback').textContent='Copiato. Ora puoi incollare il testo nel gruppo.';}
    catch{el('summary').focus();el('summary').select();el('feedback').textContent='Seleziona Copia nel menu del telefono.';}
  };
  el('share').hidden=!navigator.share;
  el('share').onclick=async()=>{
    try{await navigator.share({text:el('summary').value});}
    catch(e){if(e.name!=='AbortError')el('feedback').textContent='Prova a copiare il testo o a inviare il file.';}
  };
  el('download').onclick=()=>{
    const url=URL.createObjectURL(new Blob([el('summary').value],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='revisione-'+(el('scope').value==='all'?'percorsi':row.id)+'.txt';
    a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  };
  window.addEventListener('storage',e=>{
    if(e.key?.startsWith(prefix) && e.key!==prefix+'last')
      warn('Una seconda scheda ha modificato le annotazioni. Copia le modifiche aperte prima di ricaricare la pagina.');
  });
  el('desk').hidden=false;show(location.hash.slice(1)||last,false);
})();
