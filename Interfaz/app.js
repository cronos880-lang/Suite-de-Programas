(()=>{'use strict';
 const $=id=>document.getElementById(id);
 const token=document.querySelector('meta[name="suite-token"]').content;
 const state={apps:[],selected:null,busy:new Set()};
 const modal=$('settings');
 let timer;
 function message(text,failed=false){const n=$('toast');n.textContent=text;n.classList.toggle('error',failed);n.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('visible'),6100)}
 async function api(path,data){const res=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json','X-Suite-Token':token},body:JSON.stringify(data)});const obj=await res.json();if(!res.ok)throw new Error(obj.error||'Error '+res.status);return obj}
 async function reload(){try{const res=await fetch('/api/apps',{cache:'no-store'});if(!res.ok)throw new Error('No se pudo consultar el estado.');const data=await res.json();state.apps=data.programas;draw()}catch(err){message(err.message,true)}}
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
 function btn(cls,label,fn){const b=el('button','btn '+cls,label);b.type='button';b.addEventListener('click',fn);return b}
 function draw(){const cards=$('cards'),menu=$('tool-menu');cards.replaceChildren();menu.replaceChildren();$('linked-count').textContent=String(state.apps.filter(a=>a.configurado).length);
   for(const app of state.apps){
     const item=el('article','tool-card'),head=el('div','card-top'),ic=el('div','app-icon tone-'+app.tono,app.icono),tag=el('span','chip',app.configurado?(app.encontrado?'Vinculado':'Ruta no encontrada'):'Sin vincular');tag.classList.toggle('linked',app.configurado&&app.encontrado);tag.classList.toggle('missing',app.configurado&&!app.encontrado);head.append(ic,tag);
     item.append(head,el('div','card-type',app.tipo),el('h3','',app.nombre),el('p','',app.descripcion));
     const foot=el('div','card-bottom');foot.append(el('div','version',app.version));
     const actions=el('div','card-actions'),settings=btn('ghost',app.configurado?'Cambiar ruta':'Vincular',()=>configure(app.id)),open=btn('primary','Abrir programa ↗',()=>openProgram(app.id));open.disabled=!app.configurado||!app.encontrado||state.busy.has(app.id);open.title=app.configurado?('Abrir '+app.nombre):'Primero vincula la ruta del programa';actions.append(settings,open);foot.append(actions);item.append(foot,el('div','route',app.configurado?app.ruta:'Todavía no hay una ruta configurada.'));cards.append(item);
     const mini=el('button','mini-tool');mini.type='button';mini.append(el('span','mini-icon',app.icono),el('span','',app.nombre),el('span','mini-dot'+(app.configurado&&app.encontrado?' linked':'')));mini.addEventListener('click',()=>{item.scrollIntoView({behavior:'smooth',block:'center'});item.style.borderColor='#72bad6';setTimeout(()=>item.style.borderColor='',1200)});menu.append(mini);
   }
 }
 function configure(id){const a=state.apps.find(a=>a.id===id);if(!a)return;state.selected=id;$('dialog-title').textContent=a.nombre;$('path').value=a.ruta||'';$('unlink').hidden=!a.configurado;modal.showModal();$('path').focus()}
 function close(){modal.close();state.selected=null}
 async function openProgram(id){const app=state.apps.find(a=>a.id===id);if(!app)return;state.busy.add(id);draw();try{await api('/api/abrir',{id});message(app.nombre+': solicitud de apertura enviada. Si el programa no aparece, comprueba su lanzador.')}catch(err){message('No se pudo abrir '+app.nombre+': '+err.message,true)}finally{state.busy.delete(id);await reload()}}
 $('configure-form').addEventListener('submit',async e=>{e.preventDefault();const id=state.selected;if(!id)return;const save=$('save');save.disabled=true;try{await api('/api/guardar',{id,ruta:$('path').value});close();message('Ruta guardada. Ningún programa se ha ejecutado todavía.');await reload()}catch(err){message(err.message,true)}finally{save.disabled=false}});
 const explorer=$('file-explorer');
 const explorerState={id:null,folder:null,upper:null,selected:null,loading:false};
 function explorerStatus(text,isError=false){const e=$('explorer-status');e.textContent=text;e.classList.toggle('error',isError)}
 function explorerSelect(file){explorerState.selected=file;
   $('explorer-select').disabled=!file;
   for(const b of $('explorer-results').children)b.classList.toggle('selected',Boolean(file && b.dataset.path===file));
 }
 async function explorerLoad(ruta){
   if(explorerState.loading)return;
   explorerState.loading=true;
   $('explorer-go').disabled=true;$('explorer-up').disabled=true;
   $('explorer-results').replaceChildren();
   explorerSelect(null);explorerStatus('Leyendo carpeta…');
   try {
     const data=await api('/api/explorar',{id:explorerState.id,...(ruta==null?{}:{ruta})});
     explorerState.folder=data.carpeta;explorerState.upper=data.superior;
     $('explorer-location').value=data.carpeta;
     $('explorer-shortcuts').replaceChildren();
     for(const shortcut of data.accesos){
       const b=btn('explorer-shortcut',(shortcut.nombre==='Disco C:'||shortcut.nombre==='Disco D:'?'▣ ':'⌂ ')+shortcut.nombre,()=>explorerLoad(shortcut.ruta));
       b.title=shortcut.ruta;$('explorer-shortcuts').append(b);
     }
     for(const item of data.elementos){
       const b=el('button','explorer-entry '+item.tipo);
       b.type='button';b.dataset.path=item.ruta;
       b.append(el('span','explorer-icon',item.tipo==='carpeta'?'📁':'▤'),el('span','explorer-name',item.nombre));
       b.addEventListener('click',()=>{
         if(item.tipo==='carpeta')explorerLoad(item.ruta);
         else explorerSelect(item.ruta);
       });
       b.addEventListener('dblclick',()=>{if(item.tipo==='archivo')chooseExplorerFile(item.ruta)});
       $('explorer-results').append(b);
     }
     explorerStatus(data.total===0?'Carpeta vacía o sin archivos compatibles.':
       data.total+' elementos disponibles'+(data.recortado?' (mostrando los primeros 1500)':'')+'.');
   }catch(err){explorerStatus(err.message,true)}
   finally{explorerState.loading=false;$('explorer-go').disabled=false;$('explorer-up').disabled=!explorerState.upper;}
 }
 function chooseExplorerFile(file){
   if(!file || !explorerState.id)return;
   if(state.selected!==explorerState.id){explorer.close();return}
   $('path').value=file;explorer.close();
   message('Archivo seleccionado. Pulsa Guardar ruta para vincularlo.');
 }
 $('browse').addEventListener('click',()=>{
   if(!state.selected)return;
   explorerState.id=state.selected;
   explorerState.folder=null;explorerState.upper=null;
   explorer.showModal();explorerLoad(null);
 });
 $('explorer-close').addEventListener('click',()=>explorer.close());
 $('explorer-cancel').addEventListener('click',()=>explorer.close());
 $('explorer-select').addEventListener('click',()=>chooseExplorerFile(explorerState.selected));
 $('explorer-up').addEventListener('click',()=>{if(explorerState.upper)explorerLoad(explorerState.upper)});
 $('explorer-go').addEventListener('click',()=>explorerLoad($('explorer-location').value.trim()));
 $('explorer-location').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();explorerLoad($('explorer-location').value.trim())}});
 $('unlink').addEventListener('click',async()=>{const id=state.selected;if(!id)return;if(!confirm('¿Quitar el enlace de esta tarjeta? El programa instalado y sus datos NO se borrarán.'))return;try{await api('/api/desvincular',{id});close();await reload();message('Enlace eliminado; el programa instalado permanece intacto.')}catch(e){message(e.message,true)}});
 $('cancel').addEventListener('click',close);$('cancel-top').addEventListener('click',close);
 $('exit').addEventListener('click',async()=>{if(!confirm('¿Cerrar únicamente el menú de la Suite? Los programas abiertos permanecerán funcionando.'))return;try{await api('/api/salir',{});document.body.replaceChildren(el('div','closing','Suite cerrada. Puedes cerrar esta ventana; los programas abiertos siguen independientes.'))}catch(e){message(e.message,true)}});
 reload();
})();
