/* ===== DB ===== */
const DB={db:null,
 open(){return new Promise((ok,no)=>{const r=indexedDB.open('athar',1);r.onupgradeneeded=()=>{const d=r.result;['entries','habits','logs','letters'].forEach(s=>d.createObjectStore(s,{keyPath:'id'}));d.createObjectStore('kv')};r.onsuccess=()=>{this.db=r.result;ok()};r.onerror=()=>no(r.error)})},
 t(s,m,f){return new Promise((ok,no)=>{const q=f(this.db.transaction(s,m).objectStore(s));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})},
 all(s){return this.t(s,'readonly',o=>o.getAll())},put(s,v,k){return this.t(s,'readwrite',o=>o.put(v,k))},
 del(s,id){return this.t(s,'readwrite',o=>o.delete(id))},clear(s){return this.t(s,'readwrite',o=>o.clear())},
 get(k){return this.t('kv','readonly',o=>o.get(k))},set(k,v){return this.put('kv',v,k)}};
