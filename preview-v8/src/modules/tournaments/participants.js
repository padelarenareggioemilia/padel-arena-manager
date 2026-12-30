const KEY_T="pam_v8_rebuild_tournaments";
const KEY_P="pam_v8_rebuild_participants";
const $=id=>document.getElementById(id);
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"[]")}catch{return[]}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function refresh(){
 const ts=read(KEY_T), ps=read(KEY_P), sel=$("p-tournament");
 const old=sel.value;
 sel.innerHTML=ts.length?ts.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join(""):'<option value="">Crea prima un torneo</option>';
 if(ts.some(t=>t.id===old))sel.value=old;
 render();
}
function render(){
 const id=$("p-tournament").value;
 const ps=read(KEY_P).filter(p=>p.tournamentId===id);
 $("participant-count").textContent=ps.length+" iscritti";
 $("participant-list").innerHTML=ps.length?ps.map(p=>`<div class="saved-tournament"><div><strong>${esc(p.name)}</strong><small>${esc(p.gender)} · ${esc(p.role)} · ${esc(p.level||"Livello non indicato")}</small></div><button class="danger" type="button" data-remove="${esc(p.id)}">Rimuovi</button></div>`).join(""):'<p class="empty">Nessun partecipante inserito per questo torneo.</p>';
}
$("participant-form").addEventListener("submit",e=>{
 e.preventDefault();
 const tid=$("p-tournament").value;
 if(!tid){$("participant-feedback").textContent="Crea prima una bozza torneo.";return;}
 const p={id:crypto.randomUUID(),tournamentId:tid,name:$("p-name").value.trim(),gender:$("p-gender").value,role:$("p-role").value,level:$("p-level").value.trim(),partner:$("p-partner").value.trim(),createdAt:new Date().toISOString()};
 if(!p.name)return;
 const all=read(KEY_P);
 if(all.some(x=>x.tournamentId===tid&&x.name.toLocaleLowerCase()===p.name.toLocaleLowerCase())){$("participant-feedback").textContent="Questo nominativo è già presente nel torneo.";return;}
 all.push(p);write(KEY_P,all);e.target.reset();$("participant-feedback").textContent="Iscrizione aggiunta alla bozza locale.";render();
});
$("p-tournament").addEventListener("change",render);
$("participant-list").addEventListener("click",e=>{
 const b=e.target.closest("[data-remove]");if(!b)return;
 write(KEY_P,read(KEY_P).filter(p=>p.id!==b.dataset.remove));render();
});
window.addEventListener("storage",e=>{if(e.key===KEY_T)refresh()});
refresh();
