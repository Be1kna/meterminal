(function(){
  // §6 BOOT pre-step — teardown of a previous instance (must run before
  // §3.1 build creates the new panels)
  if(window._s03Bot)clearInterval(window._s03Bot);
  ['mi-h','mi-p','mi-s','mi-c','mi-path-panel','mi-pattern-panel'].forEach(function(id){
    var el=document.getElementById(id);
    if(el)el.remove();
  });

  // ============================================================
  // s03new.js — rebuilt from s03-nav.js per structure.txt
  // §1 MAIN (data) · §2 LIFE (reactive) · §3 UI (screen)
  // §4 ANALYSIS (pure) · §5 BOT (strategy) · §6 BOOT (wiring)
  // ============================================================

  // ---------------- §1 MAIN (data — no logic) ----------------

  // §1.1 CFG — constants (intervals, limits, storage key)
  var CFG={
    STORAGE_KEY:'mi-s03-chain',
    SCENE_W:1672,
    SCENE_H:941,
    BOT_TICK_MS:3600,
    DIRTY_MS:120,
    PAUSE_MS:30000,
    SEQ_MAX_N:16,
    FLOOR_TRY:12,
    PREVIEW_W:218,
    PREVIEW_H:81,
    // path panel renders only the last N records (chain/analysis/download keep all)
    PATH_RENDER_MAX:300,
    // max repeat-groups per combo mode ("done" thresholds)
    GROUP_MAX:{c1:30,c2:10,c3:4,c4:49,c5:30*10,c6:30*49,c7:30*10*4,c8:30*49*4,r1:10*4},
    // sequence modes: base alphabet size for done-thresholds
    SEQ_BASE:{s1:30,s2:10,s3:4,s4:49}
  };

  // helpers (§1.4; declared before MODES because their keyFns use them)
  function esc(v){
    return String(v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]});
  }
  function fileName(src){return String(src||'').split('/').pop().split('?')[0]||'—'}
  function isNum(v){return Number.isFinite(v)}
  function $(id){return typeof id==='string'?document.getElementById(id):id}
  function qsa(sel,root){return Array.prototype.slice.call((root||document).querySelectorAll(sel))}
  function debounce(fn,ms){
    var t=null;
    return function(){var a=arguments,self=this;clearTimeout(t);t=setTimeout(function(){fn.apply(self,a)},ms)};
  }
  // normalizers shared by MODES (§1.2) and ANALYSIS (§4.1)
  function normMs(v){return Number.isFinite(v)?String(v):'—'}
  function normRoom(v){return v||'—'}
  function normDoorFile(v){return v||'—'}
  function normDoorMark(r){
    if(Number.isFinite(r&&r.doorSign))return 'Зн#'+r.doorSign;
    return 'Зн#?';
  }
  function isSeqModeId(id){return id==='s1'||id==='s2'||id==='s3'||id==='s4'}

  // §1.2 MODES — c1-c8, s1-s4, r1 definitions
  var MODES=[
    {id:'c1',title:'C1) Одинаковая дверь',keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)}},
    {id:'c2',title:'C2) Одинаковая стартовая комната',keyFn:function(r){return 'from='+normRoom(r.from)}},
    {id:'c3',title:'C3) Одинаковая стартовая частота',keyFn:function(r){return 'fromMs='+normMs(r.fromMs)}},
    {id:'c4',title:'C4) Одинаковая комната + позиция двери',keyFn:function(r){return 'from='+normRoom(r.from)+' | door='+normDoorMark(r)}},
    {id:'c5',title:'C5) Одинаковая дверь + комната',keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)}},
    {id:'c6',title:'C6) Одинаковая дверь + комната + позиция двери',keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)+' | door='+normDoorMark(r)}},
    {id:'c7',title:'C7) Одинаковая дверь + комната + частота',keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)+' | fromMs='+normMs(r.fromMs)}},
    {id:'c8',title:'C8) Одинаковая дверь + комната + позиция двери + частота',keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)+' | door='+normDoorMark(r)+' | fromMs='+normMs(r.fromMs)}},
    {id:'s1',title:'S1) Последовательность дверей',maxN:CFG.SEQ_MAX_N,keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)}},
    {id:'s2',title:'S2) Последовательность комнат',maxN:CFG.SEQ_MAX_N,keyFn:function(r){return 'from='+normRoom(r.from)}},
    {id:'s3',title:'S3) Последовательность частот',maxN:CFG.SEQ_MAX_N,keyFn:function(r){return 'fromMs='+normMs(r.fromMs)}},
    {id:'s4',title:'S4) Последовательность комнаты + позиции двери',maxN:CFG.SEQ_MAX_N,keyFn:function(r){return 'from='+normRoom(r.from)+' | door='+normDoorMark(r)}},
    {id:'r1',title:'R1) Одинаковые комната + частота (что привело)',keyFn:function(r){return 'to='+normRoom(r.to)+' | toMs='+normMs(r.toMs)}}
  ];
  function modeById(id){
    for(var i=0;i<MODES.length;i++)if(MODES[i].id===id)return MODES[i];
    return MODES[0];
  }

  // §1.3 app — mutable state
  var app={
    snd:'ожидание...',
    bg:'—',
    curMs:9999,
    botOn:false,
    pauseUntil:0,
    wasCap:false,
    mousePt:{x:0,y:0},
    pathOpen:false,
    patternOpen:false,
    analysisMode:'c1',
    sequenceNByMode:{s1:2,s2:2,s3:2,s4:2},
    doorViewMode:'coords',
    dirty:false
  };

  // §1.5 store — localStorage load/save
  var store={
    _load:function(){
      try{return JSON.parse(localStorage.getItem(CFG.STORAGE_KEY)||'[]')}catch(e){return[]}
    },
    _save:function(chain){localStorage.setItem(CFG.STORAGE_KEY,JSON.stringify(chain))}
  };

  // §1.6 cache — ONE place for all caches
  var cache={
    doorStatus:new Map(),   // §4.6 per-door status, key: from|fromMs|doorFile|doorSign
    doorSeq:new Map(),      // §4.6 S1 sequence status, key: doorFile
    seqDone:{},             // §3.4 pattern-tab "done" flags, key: modeId:length
    chainRef:null,          // chain identity+length the door caches belong to
    chainLen:-1,
    doorDomKey:'',          // §2.2 HUD-refresh signature (full rects version)
    doorLightSig:null,      // §2.2 cheap signature (src+hidden only)
    hudQueued:false,        // §2.2 rAF coalescing flag
    lastPreviewDoor:null,   // §3.4 hover-preview dedupe
    lastHalfHeight:0,       // §3.5 panel layout dedupe
    // door caches are invalidated whenever the chain array / its length changes
    validFor:function(chain){
      if(chain!==cache.chainRef||chain.length!==cache.chainLen){
        cache.doorStatus.clear();
        cache.doorSeq.clear();
        cache.seqDone={};
        cache.chainRef=chain;
        cache.chainLen=chain.length;
      }
    }
  };

  // §1.7 chain — chain array + accessors (+ pending click/door, doorDB)
  var chain=(function(){
    var arr=store._load();
    var doorDB=new Map();
    var pending={click:null,door:null,doorSign:null,doorFile:'',lastKey:'',fromMs:null};
    var lastRoom='';

    function all(){return arr}
    function load(next){arr=Array.isArray(next)?next:[];store._save(arr)}
    function clear(){arr=[];store._save(arr)}
    function getDoorDB(){return doorDB}
    function getPending(){return pending}
    function getLastRoom(){return lastRoom}
    function setLastRoom(v){lastRoom=v}
    // door key for the current room/pulse: "bg|Зн#<sign>|П:<ms>"
    function makeKey(doorEl){
      var r=doorEl.getBoundingClientRect(),coord=XY(r.left+r.width/2,r.top+r.height/2),sign=getDoorSign(doorEl);
      return{key:app.bg+'|Зн#'+sign+'|П:'+app.curMs,coord:coord};
    }
    function getDoorSign(el){
      var idx=getDoors().indexOf(el);
      return idx>=0?idx+1:0;
    }
    return{
      all:all,load:load,clear:clear,
      getDoorDB:getDoorDB,getPending:getPending,getLastRoom:getLastRoom,setLastRoom:setLastRoom,
      makeKey:makeKey,getDoorSign:getDoorSign
    };
  })();

  // ---------------- §2 LIFE (reactive — "when X happens, do Y") ----------------
  var LIFE=(function(){
    var onChange=function(){};

    // §2.1 hooks — fetch, XHR, pointerdown
    function parsePayload(raw){
      if(!raw)return null;
      if(typeof raw==='string'){try{return JSON.parse(raw)}catch(e){return null}}
      return raw;
    }
    function hooks(){
      var fetch0=window._cleanS03Fetch||window.fetch;
      window._cleanS03Fetch=fetch0;
      if(fetch0)window.fetch=function(){
        return fetch0.apply(this,arguments).then(function(r){
          var st=r.status;
          r.clone().text().then(function(t){onResponse(parsePayload(t),st)}).catch(function(){});
          return r;
        });
      };

      var open0=XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open=function(){
        this.addEventListener('load',function(){onResponse(parsePayload(this.responseText),this.status)});
        return open0.apply(this,arguments);
      };

      document.addEventListener('pointerdown',function(e){
        if(!e.target.closest||!e.target.closest('#x54c'))return;
        onClick(XY(e.clientX,e.clientY),e.target.closest('.j5f'));
      },true);

      window.addEventListener('mousemove',function(e){
        app.mousePt=XY(e.clientX,e.clientY);
        var mouseEl=document.getElementById('mi-mouse');
        if(mouseEl)mouseEl.textContent=app.mousePt.x+' - '+app.mousePt.y;
        var door=e.target.closest?e.target.closest('.j5f'):null;
        UI.renderPreview(door);
      });
    }

    // §2.2 observers — MutationObserver on #x54c (+ HUD dom signatures)
    function getDoorDomKey(){
      var ds=getDoors();
      return ds.map(function(im){
        var r=im.getBoundingClientRect();
        return fileName(im.src)+'@'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height);
      }).join('|');
    }
    // cheap signature (no layout reads: src + hidden only); the full key
    // with rects is computed only when this actually changes
    function getDoorLightSig(){
      var els=qsa('.j5f'),parts=[];
      for(var i=0;i<els.length;i++)parts.push((els[i].hidden?'h':'v')+':'+fileName(els[i].src));
      return parts.join('|');
    }
    function refreshDoorSigs(){
      cache.doorDomKey=getDoorDomKey();
      cache.doorLightSig=getDoorLightSig();
    }
    function scheduleHudDomRefresh(){
      if(cache.hudQueued)return;
      cache.hudQueued=true;
      requestAnimationFrame(function(){
        cache.hudQueued=false;
        var sig=getDoorLightSig();
        if(sig===cache.doorLightSig)return;
        cache.doorLightSig=sig;
        var key=getDoorDomKey();
        if(key===cache.doorDomKey)return;
        cache.doorDomKey=key;
        UI.renderHud();
      });
    }
    function mutationHasDoor(mu){
      function isDoorNode(n){return n.nodeType===1&&((n.classList&&n.classList.contains('j5f'))||(n.querySelector&&n.querySelector('.j5f')))}
      if(mu.type==='attributes')return !!(mu.target&&mu.target.classList&&mu.target.classList.contains('j5f'));
      var added=mu.addedNodes,removed=mu.removedNodes;
      for(var i=0;i<added.length;i++)if(isDoorNode(added[i]))return true;
      for(var j=0;j<removed.length;j++)if(isDoorNode(removed[j]))return true;
      return false;
    }
    function attachSceneHudObserver(attempt){
      var root=document.querySelector('#x54c');
      if(!root){
        if(attempt<20)setTimeout(function(){attachSceneHudObserver(attempt+1)},150);
        return;
      }
      var observer=new MutationObserver(function(muts){
        for(var i=0;i<muts.length;i++){
          if(mutationHasDoor(muts[i])){scheduleHudDomRefresh();return}
        }
      });
      observer.observe(root,{
        subtree:true,
        childList:true,
        attributes:true,
        attributeFilter:['src','hidden']
      });
      scheduleHudDomRefresh();
    }

    // §2.3 receive — onResponse, onClick
    function onClick(coord,doorEl){
      var pending=chain.getPending();
      pending.click=coord;
      pending.fromMs=isNum(app.curMs)?app.curMs:null;
      if(doorEl){
        var rr=doorEl.getBoundingClientRect();
        pending.door=XY(rr.left+rr.width/2,rr.top+rr.height/2);
        pending.doorSign=chain.getDoorSign(doorEl)||null;
        pending.doorFile=fileName(doorEl.src);
        pending.lastKey=chain.makeKey(doorEl).key;
      }else{
        pending.door=null;
        pending.doorSign=null;
        pending.doorFile='';
        pending.lastKey='';
      }
      onChange('click');
    }

    function onResponse(data,status){
      var pending=chain.getPending(),doorDB=chain.getDoorDB();
      if(status===403||status===429){app.pauseUntil=Date.now()+CFG.PAUSE_MS;app.wasCap=true;app.dirty=true;return}
      if(!data)return;
      if(data.scene==='rsc'){app.pauseUntil=Date.now()+CFG.PAUSE_MS;app.wasCap=true;app.dirty=true;return}
      if(data.scene&&data.scene!=='s03'){app.botOn=false;console.warn('🎉 ВЫХОД:',data);app.dirty=true;return}

      var v=data.view||(data.reply&&data.reply.view);
      if(!v)return;
      var newMs=v.t?v.t[0]:null,newBg=v.bg?v.bg.split('/').pop():app.bg;
      if(v.t)app.snd=v.t[0]+' мс · '+v.t[1]+'%';

      if(pending.lastKey&&newMs!==null){
        var rec=doorDB.get(pending.lastKey);
        if(rec)rec.ms=newMs;
        else doorDB.set(pending.lastKey,{ms:newMs});
      }

      if(newMs!==null)app.curMs=newMs;
      var lastRoom=chain.getLastRoom();
      if(newBg&&newBg!==lastRoom){
        app.bg=newBg;
        if(lastRoom&&pending.click){
          chain.all().push({
            from:lastRoom,
            to:newBg,
            fromMs:pending.fromMs,
            toMs:newMs,
            click:{x:pending.click.x,y:pending.click.y},
            door:pending.door,
            doorSign:pending.doorSign,
            doorFile:pending.doorFile||'—'
          });
          store._save(chain.all());
          onChange('chain');
        }
        chain.setLastRoom(newBg);
      }else{
        app.bg=newBg;
      }

      pending.lastKey='';pending.click=null;pending.door=null;pending.doorSign=null;pending.doorFile='';pending.fromMs=null;
      app.dirty=true;
      onChange('response');
    }

    // §2.6 clear — clearAll (+ loadChain used by the path-panel loader)
    function clearAll(){
      chain.clear();
      onChange('clear');
    }
    function loadChain(nextChain){
      chain.load(nextChain);
      onChange('chain');
    }

    // analyse + render sink (§2.4/§2.5, wired in init below):
    // whenever the chain/state changes, re-render path/pattern/HUD
    var _onChange=function(kind){
      // path/pattern depend only on the chain itself — re-render them only
      // when it actually changes, not on every click/response
      if(kind==='chain'||kind==='clear'){UI.renderPath();if(app.patternOpen)UI.renderPattern()}
      if(kind!=='click'){
        UI.renderHud();
        refreshDoorSigs();
      }
      UI.syncPanels();
    };

    // §2.7 botSend — fire the bot immediately when toggled on
    var _botSend=function(){BOT.send()};

    function init(){
      onChange=_onChange;
      hooks();
      attachSceneHudObserver(0);
      setInterval(function(){if(app.dirty){app.dirty=false;UI.renderHud()}},CFG.DIRTY_MS);
    }

    return{
      onClick:onClick,
      onResponse:onResponse,
      clearAll:clearAll,
      loadChain:loadChain,
      botSend:_botSend,
      refreshDoorSigs:refreshDoorSigs,
      attachSceneHudObserver:attachSceneHudObserver,
      init:init
    };
  })();

  // ---------------- §3 UI (screen — DOM, events, render) ----------------
  var UI=(function(){

    // §3.1 build — create panels, inject CSS
    var s=document.createElement('style');s.id='mi-s';
    s.textContent='' +
    '.j5f{outline:2px solid rgba(255,204,80,.75)!important;box-shadow:inset 0 0 18px rgba(255,190,50,.2)!important;transition:.15s!important;pointer-events:auto!important}' +
    '.j5f:hover{outline:3px solid #ffd54f!important;box-shadow:inset 0 0 32px rgba(255,213,79,.45),0 0 16px rgba(255,213,79,.4)!important}' +
    '#mi-h{position:fixed;top:14px;left:14px;z-index:2147483646;width:360px;max-height:calc(100vh - 360px);overflow:hidden;background:linear-gradient(180deg,rgba(24,14,8,.94),rgba(12,7,4,.96));backdrop-filter:blur(8px);color:#f3e5ab;border:1px solid rgba(212,175,55,.45);border-radius:10px;padding:10px 12px;font:12px/1.5 monospace;pointer-events:auto}' +
    '#mi-p{position:fixed;left:14px;bottom:14px;z-index:2147483646;display:none;background:linear-gradient(180deg,rgba(24,14,8,.95),rgba(12,7,4,.96));border:1px solid rgba(212,175,55,.65);border-radius:12px;padding:8px;box-shadow:0 12px 36px #000;pointer-events:none;text-align:center}' +
    '#mi-path-panel{position:fixed;top:14px;right:14px;z-index:2147483645;width:300px;height:calc(50vh - 22px);display:none;overflow-y:auto;background:linear-gradient(180deg,rgba(24,14,8,.97),rgba(12,7,4,.98));backdrop-filter:blur(8px);color:#f3e5ab;border:1px solid rgba(212,175,55,.65);border-radius:10px;padding:8px 10px;font:11px/1.45 monospace;box-shadow:0 12px 36px #000}' +
    '#mi-pattern-panel{position:fixed;right:14px;bottom:14px;z-index:2147483644;width:300px;height:calc(50vh - 22px);display:none;overflow-y:scroll;scrollbar-gutter:stable;background:linear-gradient(180deg,rgba(24,14,8,.97),rgba(12,7,4,.98));backdrop-filter:blur(8px);color:#f3e5ab;border:1px solid rgba(212,175,55,.65);border-radius:10px;padding:8px 10px;font:11px/1.45 monospace;box-shadow:0 12px 36px #000}' +
    '#mi-path-panel .row{padding:4px 5px;margin:3px 0;background:rgba(255,255,255,.05);border-left:2px solid #d4af37;border-radius:4px}' +
    '#mi-path-panel .path-head,#mi-pattern-panel .pattern-head{position:sticky;top:-8px;z-index:2;margin:-8px -10px 5px;padding:8px 10px 5px;background:linear-gradient(180deg,rgba(24,14,8,.99) 80%,rgba(24,14,8,.8));backdrop-filter:blur(8px);border-bottom:1px solid rgba(212,175,55,.25)}';
    document.head.appendChild(s);

    var h=document.createElement('div');h.id='mi-h';document.body.appendChild(h);
    var p=document.createElement('div');p.id='mi-p';
    p.innerHTML='<canvas id="mi-pc" width="218" height="81" style="width:218px;height:81px;display:block;border-radius:6px;image-rendering:pixelated"></canvas><div id="mi-pl" style="margin-top:6px;font:600 11.5px monospace;color:#ffd54f;letter-spacing:.5px"></div>';
    document.body.appendChild(p);
    var path=document.createElement('div');path.id='mi-path-panel';document.body.appendChild(path);
    var pattern=document.createElement('div');pattern.id='mi-pattern-panel';document.body.appendChild(pattern);

    // §3.2 info — getDoors, XY, sceneToClient (hoisted; §1.7 uses these too)
    function getDoors(){
      return qsa('.j5f').filter(function(e){
        return !e.hidden&&e.getBoundingClientRect().width>0;
      }).sort(function(a,b){
        var ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
        var ax=ar.left+ar.width/2,bx=br.left+br.width/2;
        if(ax!==bx)return ax-bx;
        return (ar.top+ar.height/2)-(br.top+br.height/2);
      });
    }
    function XY(cx,cy){
      var cv=document.querySelector('#x54c canvas');
      if(!cv)return{x:0,y:0};
      var r=cv.getBoundingClientRect(),k=Math.min(r.width/CFG.SCENE_W,r.height/CFG.SCENE_H),w=CFG.SCENE_W*k,he=CFG.SCENE_H*k;
      return{x:Math.floor((cx-r.left-(r.width-w)/2)/w*CFG.SCENE_W),y:Math.floor((cy-r.top-(r.height-he)/2)/he*CFG.SCENE_H)};
    }
    function sceneToClient(x,y){
      var cv=document.querySelector('#x54c canvas');
      if(!cv)return null;
      var r=cv.getBoundingClientRect(),k=Math.min(r.width/CFG.SCENE_W,r.height/CFG.SCENE_H),w=CFG.SCENE_W*k,he=CFG.SCENE_H*k;
      return{cx:r.left+(r.width-w)/2+x/CFG.SCENE_W*w,cy:r.top+(r.height-he)/2+y/CFG.SCENE_H*he,canvas:cv};
    }

    // §3.3 buttons — one delegated listener per panel (attached once;
    // innerHTML is rebuilt by renders, so dispatch by clicked target)

    // HUD panel: bot toggle / path toggle / pattern toggle / door-view
    h.addEventListener('pointerdown',function(e){
      if(e.button!==0)return;
      var btn=e.target.closest?e.target.closest('button'):null;
      if(!btn)return;
      e.stopPropagation();
      if(btn.id==='mi-bot'){app.botOn=!app.botOn;app.pauseUntil=0;renderHud();if(app.botOn)LIFE.botSend()}
      else if(btn.id==='mi-path'){app.pathOpen=!app.pathOpen;path.style.display=app.pathOpen?'block':'none';renderPath();syncPanels()}
      else if(btn.id==='mi-pattern'){e.preventDefault();togglePattern()}
      else if(btn.hasAttribute('data-mi-doorview')){app.doorViewMode=btn.getAttribute('data-mi-doorview')||'coords';renderHud()}
    });

    // path panel: load / copy / save / json / clear
    path.addEventListener('pointerdown',function(e){
      if(e.button!==0)return;
      var btn=e.target.closest?e.target.closest('button'):null;
      if(!btn)return;
      e.stopPropagation();
      var ch=chain.all();
      if(btn.id==='mi-path-load'){
        var input=document.createElement('input');
        input.type='file';
        input.accept='application/json,.json';
        input.onchange=function(){
          var f=input.files&&input.files[0];
          if(!f)return;
          var fr=new FileReader();
          fr.onload=function(){
            try{
              var parsed=JSON.parse(String(fr.result||'[]'));
              if(!Array.isArray(parsed))throw new Error('bad format');
              var loaded=parsed.map(function(r){
                return{
                  from:r&&r.from||'—',
                  to:r&&r.to||'—',
                  fromMs:Number.isFinite(r&&r.fromMs)?r.fromMs:null,
                  toMs:Number.isFinite(r&&r.toMs)?r.toMs:null,
                  click:r&&r.click&&Number.isFinite(r.click.x)&&Number.isFinite(r.click.y)?{x:r.click.x,y:r.click.y}:{x:0,y:0},
                  door:r&&r.door&&Number.isFinite(r.door.x)&&Number.isFinite(r.door.y)?{x:r.door.x,y:r.door.y}:null,
                  doorSign:Number.isFinite(r&&r.doorSign)?r.doorSign:null,
                  doorFile:r&&r.doorFile?r.doorFile:'—'
                };
              });
              LIFE.loadChain(loaded);
            }catch(err){
              alert('Не удалось загрузить JSON пути');
            }
          };
          fr.readAsText(f);
        };
        input.click();
      }
      else if(btn.id==='mi-path-copy'){navigator.clipboard.writeText(chainText(ch))}
      else if(btn.id==='mi-path-save'){download(new Blob([chainText(ch)],{type:'text/plain'}),'s03-chain.txt')}
      else if(btn.id==='mi-path-json'){
        var out=ch.map(function(r){
          return{from:r.from,to:r.to,fromMs:r.fromMs,toMs:r.toMs,doorSign:r.doorSign,doorFile:r.doorFile};
        });
        download(new Blob([JSON.stringify(out,null,2)],{type:'application/json'}),'s03-chain.json');
      }
      else if(btn.id==='mi-path-clear'){if(confirm('Очистить путь?'))LIFE.clearAll()}
    });

    // pattern panel: mode tabs / sequence length
    pattern.addEventListener('pointerdown',function(e){
      if(e.button!==0)return;
      var btn=e.target.closest?e.target.closest('button'):null;
      if(!btn)return;
      e.stopPropagation();
      if(btn.hasAttribute('data-mi-mode')){
        app.analysisMode=btn.getAttribute('data-mi-mode')||MODES[0].id;
        renderPattern();
        window.dispatchEvent(new Event('resize'));
      }else if(btn.hasAttribute('data-mi-n')){
        var modeId=app.analysisMode;
        var newN=parseInt(btn.getAttribute('data-mi-n'),10);
        app.sequenceNByMode[modeId]=newN;
        renderPattern();
        window.dispatchEvent(new Event('resize'));
      }
    });

    // §3.4 render — HUD, preview, path, pattern

    function seqStatusText(ps){
      return ps.matchN!==null
        ?'<span style="color:#69f0ae">Совпадения в '+ps.matchN+'</span>'
        :'<span style="color:#ffd54f">Путь в '+(ps.pathN===null?1:ps.pathN)+' шаг'+(ps.pathN===null||ps.pathN===1?'':'ах')+'</span>';
    }

    function renderHud(){
      var ch=chain.all();
      var doorViewMode=(app.doorViewMode==='status'||app.doorViewMode==='s1')?app.doorViewMode:'coords';
      function doorViewBtn(mode,label,title){
        var active=doorViewMode===mode;
        return '<button data-mi-doorview="'+mode+'" title="'+title+'" style="flex:1;background:'+(active?'#2a1b10':'rgba(255,255,255,.03)')+';color:'+(active?'#ffd54f':'#d4af37')+';border:1px solid '+(active?'#d4af37':'rgba(212,175,55,.35)')+';border-radius:4px;padding:2px 0;cursor:pointer;text-align:center">'+label+'</button>';
      }
      var doorViewBar='<div style="display:flex;gap:4px;margin-bottom:4px">'+doorViewBtn('coords','🎲 Обычно','Дверь # (файл) x-y')+doorViewBtn('status','✅ Статус','Статус подтверждения')+doorViewBtn('s1','🔀 Путь','S1) Последовательность дверей')+'</div>';
      var ds=getDoors(),rows=ds.map(function(im,i){
        var info=chain.makeKey(im);
        var filename=fileName(im.src);
        var right;
        if(doorViewMode==='s1'){
          right=seqStatusText(ANALYSIS.doorSequenceStatusCached(ch,filename));
        }else if(doorViewMode==='status'){
          var st=ANALYSIS.doorStatusCached(ch,{from:app.bg,fromMs:app.curMs,doorFile:filename,doorSign:i+1});
          right='<span style="color:'+st.color+'">'+st.text+'</span>';
        }else{
          right='<span>'+info.coord.x+' - '+info.coord.y+'</span>';
        }
        return '<div style="display:flex;justify-content:space-between;padding:2px 5px;margin-top:2px;background:rgba(255,255,255,.05)"><span>Дверь '+(i+1)+' ('+esc(filename)+')</span>'+right+'</div>';
      }).join('');
      if(doorViewMode==='status'||doorViewMode==='s1'){
        var floorRight;
        if(doorViewMode==='s1'){
          floorRight=seqStatusText(ANALYSIS.doorSequenceStatusCached(ch,'—'));
        }else{
          var fst=ANALYSIS.doorStatusCached(ch,{from:app.bg,fromMs:app.curMs,doorFile:'—',doorSign:null});
          floorRight='<span style="color:'+fst.color+'">'+fst.text+'</span>';
        }
        rows+='<div style="display:flex;justify-content:space-between;padding:2px 5px;margin-top:2px;background:rgba(255,255,255,.05)"><span>Пол</span>'+floorRight+'</div>';
      }
      var left=Date.now()<app.pauseUntil?Math.ceil((app.pauseUntil-Date.now())/1000):0,botTxt=app.botOn?'🤖 ВКЛ':'🤖 ВЫКЛ';
      if(left>0)botTxt+=' 🛡️ '+left+'с';

      h.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d4af37;padding-bottom:5px;margin-bottom:6px"><b style="color:#ffd54f">НАВИГАТОР</b><div><button id="mi-pattern" style="margin-right:4px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">🎲 ПОВТОР</button><button id="mi-path" style="margin-right:4px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">🗺️ ПУТЬ</button><button id="mi-bot" style="background:#2a1b10;color:#ffd54f;border:1px solid #d4af37;border-radius:4px;padding:2px 5px;cursor:pointer">'+botTxt+'</button></div></div>'+
        '<div>Комната: <b>'+esc(app.bg)+'</b> | Пульс: <b style="color:#69f0ae">'+esc(app.snd)+'</b></div>'+
        '<div style="margin-bottom:6px">Мышь: <b id="mi-mouse" style="color:#69f0ae">'+app.mousePt.x+' - '+app.mousePt.y+'</b></div>'+doorViewBar+rows+
        '<div style="margin-top:5px;color:#777">Автоматическое нажатие: '+(app.botOn?'🤖 ВКЛ':'🤖 ВЫКЛ')+'</div>';
    }

    function renderPreview(door){
      if(door===cache.lastPreviewDoor)return;
      cache.lastPreviewDoor=door;
      if(door){
        var filename=fileName(door.src);
        var cv=document.getElementById('mi-pc');
        var ctx=cv&&cv.getContext?cv.getContext('2d'):null;
        if(!ctx||!door.complete||door.naturalWidth<259||door.naturalHeight<278){p.style.display='none';return}
        ctx.imageSmoothingEnabled=false;
        ctx.clearRect(0,0,CFG.PREVIEW_W,CFG.PREVIEW_H);
        ctx.drawImage(door,41,197,CFG.PREVIEW_W,CFG.PREVIEW_H,0,0,CFG.PREVIEW_W,CFG.PREVIEW_H);
        document.getElementById('mi-pl').textContent='Дверь '+(getDoors().indexOf(door)+1)+' ('+filename+')';
        p.style.display='block';
      }else p.style.display='none';
    }
    function renderPath(){
      var ch=chain.all();
      var head='<div class="path-head" style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd54f">🗺️ ПУТЬ</b><span><button id="mi-path-load" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">📤</button><button id="mi-path-copy" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">📋</button><button id="mi-path-save" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">📝</button><button id="mi-path-json" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">💾</button><button id="mi-path-clear" style="background:#2a1b10;color:#ff8a8a;border:1px solid #d4af37;border-radius:4px;padding:2px 5px;cursor:pointer">🗑️</button></span></div>';
      if(!ch.length){path.innerHTML=head+'<div style="color:#777;font-style:italic">Переходов пока нет</div>';syncPanels();return}
      // display only the last PATH_RENDER_MAX records, latest first;
      // chain.all() itself (analysis, txt/json download, copy) keeps
      // every entry in chronological order
      var start=Math.max(0,ch.length-CFG.PATH_RENDER_MAX);
      var rows=[];
      for(var di=ch.length-1;di>=start;di--){
        var r=ch[di];
        var fromMs=isNum(r.fromMs)?r.fromMs:'—';
        var toMs=isNum(r.toMs)?r.toMs:'—';
        var doorLabel=r.door?'Зн#'+(isNum(r.doorSign)?r.doorSign:'?'):'пол';
        rows.push('<div class="row"><div><b style="color:#ffd54f">#'+(di+1)+' '+esc(r.from)+'</b> → <span>'+esc(r.to)+'</span></div><div>Частота: '+fromMs+' → '+toMs+' мс</div><div>Клик: '+r.click.x+', '+r.click.y+' · Дверь: '+doorLabel+'</div><div>Файл двери: '+esc(r.doorFile||'—')+'</div></div>');
      }
      path.innerHTML=head+rows.join('');
      syncPanels();
    }

    // §4.2 result -> pattern panel (tabs + sequence-length bar + rows).
    // Presentation half of the old analysis.renderTabs; the pure half
    // (analyze / analyzeSequence) lives in §4.
    function renderPatternTabs(el,ch){
      var mode=modeById(app.analysisMode);
      var res=ANALYSIS.analyze(ch,mode.id);
      var seqDoneCache=cache.seqDone;

      function getGroupMaxByModeId(modeId){
        if(CFG.SEQ_BASE[modeId]){
          var k=Math.max(2,app.sequenceNByMode[modeId]||2);
          var n=CFG.SEQ_BASE[modeId];
          return n*Math.pow(n-1,k-1);
        }
        return CFG.GROUP_MAX[modeId];
      }
      function getSequenceLengthMax(modeId,n){
        var base=CFG.SEQ_BASE[modeId];
        if(!base)return null;
        return base*Math.pow(base-1,n-1);
      }
      function isSequenceLengthDone(modeId,n){
        var cacheKey=modeId+':'+n;
        if(Object.prototype.hasOwnProperty.call(seqDoneCache,cacheKey))return seqDoneCache[cacheKey];
        var seqRes=ANALYSIS.analyzeSequence(ch,modeId,n);
        var seqMax=getSequenceLengthMax(modeId,n);
        var done=!!(seqMax&&seqRes.totalGroups>=seqMax);
        seqDoneCache[cacheKey]=done;
        return done;
      }
      function isSequenceModeDone(modeId){
        var seqMode=modeById(modeId);
        for(var n=2;n<=seqMode.maxN;n++){
          if(!isSequenceLengthDone(modeId,n))return false;
        }
        return true;
      }
      var modeGroups={};
      for(var mi=0;mi<MODES.length;mi++)modeGroups[MODES[mi].id]=ANALYSIS.analyze(ch,MODES[mi].id).totalGroups;
      var header='<div class="pattern-head" style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd54f">🎲 ПОВТОР</b><span style="color:#69f0ae">'+esc(mode.id)+'</span></div>';
      var tabBar='<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-bottom:6px">'+MODES.map(function(m){
        var active=m.id===mode.id;
        var max=getGroupMaxByModeId(m.id);
        var done=CFG.SEQ_BASE[m.id]?isSequenceModeDone(m.id):(max&&modeGroups[m.id]>=max);
        var color=done?'#69f0ae':(active?'#ffd54f':'#d4af37');
        var border=done?'#69f0ae':(active?'#d4af37':'rgba(212,175,55,.35)');
        return '<button data-mi-mode="'+esc(m.id)+'" style="background:'+(active?'#2a1b10':'rgba(255,255,255,.03)')+';color:'+color+';border:1px solid '+border+';border-radius:4px;padding:2px 0;cursor:pointer;text-align:center">'+esc(m.id)+'</button>';
      }).join('')+'</div>';

      var nBar='';
      if(mode.maxN){
        var n=app.sequenceNByMode[mode.id]||2;
        nBar='<div style="margin-bottom:6px"><div style="margin-bottom:4px"><b style="color:#ffd54f">Длина последовательности:</b></div><div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px">';
        for(var ni=2;ni<=mode.maxN;ni++){
          var activeN=ni===n;
          var doneN=CFG.SEQ_BASE[mode.id]&&isSequenceLengthDone(mode.id,ni);
          var colorN=doneN?'#69f0ae':(activeN?'#ffd54f':'#d4af37');
          var borderN=doneN?'#69f0ae':(activeN?'#d4af37':'rgba(212,175,55,.35)');
          nBar+='<button data-mi-n="'+ni+'" style="background:'+(activeN?'#2a1b10':'rgba(255,255,255,.03)')+';color:'+colorN+';border:1px solid '+borderN+';border-radius:4px;padding:1px 5px;cursor:pointer">'+ni+'</button>';
        }
        nBar+='</div></div>';
      }

      var groupMax=getGroupMaxByModeId(mode.id);
      function fmtMax(v){
        if(!Number.isFinite(v))return String(v);
        return v>10000?v.toExponential(2):String(v);
      }
      var groupsText=groupMax?'Группы: '+res.totalGroups+'/'+fmtMax(groupMax):'Группы: '+res.totalGroups;

      var summary='<div style="margin-bottom:7px;padding:6px;background:rgba(255,255,255,.04);border-left:2px solid #d4af37;border-radius:4px">'+
        '<div style="color:#ffd54f">'+esc(mode.title)+'</div>'+
        '<div>Переходы: '+res.totalTransitions+' | '+groupsText+'</div>'+
        '<div style="color:#69f0ae">Совпадения: '+res.matchGroups+'</div>'+
        '<div style="color:#ffb3b3">Опровергнутые: '+res.disprovedGroups+'</div>'+
      '</div>';

      var body='';
      if(!res.rows.length){
        body='';
      }else{
        body=res.rows.map(function(r){
          function fmtN(v){return esc(v[0])+' × '+v[1]}
          function fmtDoorN(v){
            var label=String(v[0]).replace(/^doorFile=/,'');
            return esc(label)+' × '+v[1]
          }
          function section(label,items){
            if(!items.length)return '';
            return '<div><b>'+label+':</b> '+items.join(' | ')+'</div>';
          }

          var outRooms=new Map(),outFreqs=new Map();
          for(var oi=0;oi<r.outcomes.length;oi++){
            var ok=r.outcomes[oi][0],cnt=r.outcomes[oi][1],sep=ok.indexOf(' | ');
            var room=sep>=0?ok.slice(0,sep):ok;
            var freq=sep>=0?ok.slice(sep+3):'—';
            outRooms.set(room,(outRooms.get(room)||0)+cnt);
            outFreqs.set(freq,(outFreqs.get(freq)||0)+cnt);
          }

          var outRoomHi=Array.from(outRooms.entries()).filter(function(v){return v[1]>=2}).sort(function(a,b){return b[1]-a[1]}).map(function(v){return fmtN(v)});
          var outFreqHi=Array.from(outFreqs.entries()).filter(function(v){return v[1]>=2}).sort(function(a,b){return b[1]-a[1]}).map(function(v){return fmtN(v)});
          var outcomesParts=[
            section('Комнаты',outRoomHi),
            section('Частота',outFreqHi)
          ].filter(Boolean);
          var outcomesBody=outcomesParts.length?outcomesParts.join(''):'—';
          var outcomesLine='<div>Исходы: '+outcomesBody+'</div>';

          var usePrev=(mode.id==='c6'||mode.id==='c7'||mode.id==='c8');
          var srcDoorFiles=usePrev?r.prevCauseDoorFiles:r.causeDoorFiles;
          var srcRooms=usePrev?r.prevCauseFromRooms:r.causeFromRooms;
          var srcDoors=usePrev?r.prevCauseDoors:r.causeDoors;
          var srcFreq=usePrev?r.prevCauseFromMs:r.causeFromMs;

          var doorFileHi=srcDoorFiles.filter(function(v){return v[1]>=2}).map(function(v){return fmtDoorN(v)});
          var roomHi=srcRooms.filter(function(v){return v[1]>=2}).map(function(v){return fmtN(v)});
          var doorPosHi=srcDoors.filter(function(v){return v[1]>=2}).map(function(v){return fmtN(v)});
          var freqHi=srcFreq.filter(function(v){return v[1]>=2}).map(function(v){return fmtN(v)});

          var causeParts=[
            section('Двери',doorFileHi),
            section('Комнаты',roomHi),
            section('Позиции',doorPosHi),
            section('Частота',freqHi)
          ].filter(Boolean);
          var causesBody=causeParts.length?causeParts.join(''):'—';
          var causeLine='<div>Причины: '+causesBody+'</div>';

          var details='';
          if(mode.id==='r1')details=causesBody;
          else if(mode.id==='c6'||mode.id==='c7'||mode.id==='c8')details=outcomesLine+causeLine;
          else if(isSeqModeId(mode.id))details=outcomesLine;
          else details=outcomesBody;

          var label=r.match?'СОВПАДЕНИЕ':'ОПРОВЕРГНУТО';
          var labelColor=r.match?'#69f0ae':'#ff8a8a';
          return '<div class="row" style="border-left-color:'+labelColor+'">'+
            '<div><b style="color:'+labelColor+'">'+label+'</b> · '+r.count+' совп.</div>'+
            '<div style="margin:2px 0"><span style="color:#ffd54f">'+esc(r.key)+'</span></div>'+
            details+
          '</div>';
        }).join('');
      }

      el.innerHTML=header+tabBar+nBar+summary+body;
      return true;
    }

    function renderPattern(){
      try{
        renderPatternTabs(pattern,chain.all());
      }catch(e){
        pattern.innerHTML='<div class="pattern-head" style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd54f">🎲 ПОВТОР</b><span style="color:#ff8a8a">ошибка</span></div><div style="color:#ffb3b3">Не удалось отрисовать анализ</div>';
      }
      pattern.style.display=app.patternOpen?'block':'none';
      syncPanels();
    }

    function togglePattern(){
      var isShown=pattern.style.display==='block';
      var nextOpen=!isShown;
      app.patternOpen=nextOpen;
      if(nextOpen){
        renderPattern();
      }else{
        pattern.style.display='none';
        syncPanels();
      }
    }

    // §3.5 layout — syncPanels, resize
    function syncPanels(){
      var halfHeight=Math.max(140,Math.floor(window.innerHeight*0.5)-22);
      if(halfHeight===cache.lastHalfHeight)return;
      cache.lastHalfHeight=halfHeight;
      path.style.height=halfHeight+'px';
      pattern.style.height=halfHeight+'px';
    }
    window.addEventListener('resize',syncPanels);

    function download(blob,name){
      var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
      setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
    }
    function chainText(ch){
      if(!ch.length)return 'Путь пуст.';
      return ch.map(function(r,i){
        return '#'+(i+1)+' '+r.from+' → '+r.to+'\n  клик: '+r.click.x+', '+r.click.y+'\n  дверь: '+(isNum(r.doorSign)?('Зн#'+r.doorSign):'пол');
      }).join('\n\n');
    }

    return{
      build:function(){/* DOM already built above (§3.1) */},
      getDoors:getDoors,
      XY:XY,
      sceneToClient:sceneToClient,
      renderHud:renderHud,
      renderPath:renderPath,
      renderPattern:renderPattern,
      renderPatternTabs:renderPatternTabs,
      togglePattern:togglePattern,
      renderPreview:renderPreview,
      syncPanels:syncPanels,
      hudEl:h,
      previewEl:p,
      pathEl:path,
      patternEl:pattern
    };
  })();
  // top-level aliases used across sections (hoisted function declarations
  // in §3.2 — exposed here so §1.7/§2/§5 can reference them by name)
  var getDoors=UI.getDoors, XY=UI.XY, sceneToClient=UI.sceneToClient;

  // ---------------- §4 ANALYSIS (pure — data in, result out) ----------------
  var ANALYSIS=(function(){

    // §4.1 helpers — outKey
    function outKey(r){return normRoom(r.to)+' | '+normMs(r.toMs)}

    function finalizeRows(groups){
      var rows=Array.from(groups.values()).map(function(g){
        var variants=g.outcomesArr;
        return{
          key:g.key,
          count:g.count,
          match:g.match,
          disproved:!g.match,
          outcomes:variants,
          causeFromRooms:g.causeFromRoomsArr,
          causeFromMs:g.causeFromMsArr,
          causeDoorFiles:g.causeDoorFilesArr,
          causeDoors:g.causeDoorsArr,
          prevCauseFromRooms:g.prevCauseFromRoomsArr,
          prevCauseFromMs:g.prevCauseFromMsArr,
          prevCauseDoorFiles:g.prevCauseDoorFilesArr,
          prevCauseDoors:g.prevCauseDoorsArr,
          topOutcome:variants.length?variants[0][0]:'—',
          topCount:variants.length?variants[0][1]:0,
          samples:g.samples
        };
      }).filter(function(r){return r.count>1}).sort(function(a,b){
        // Show match groups first regardless of count.
        if(a.match!==b.match)return a.match?-1:1;
        return b.count-a.count;
      });
      var matchCount=0,disprovedCount=0;
      for(var j=0;j<rows.length;j++){
        if(rows[j].match)matchCount++;
        else if(rows[j].disproved)disprovedCount++;
      }
      return{rows:rows,matchGroups:matchCount,disprovedGroups:disprovedCount};
    }
    function sortedEntries(map){return Array.from(map.entries()).sort(function(a,b){return b[1]-a[1]})}

    // §4.3 c1-c8 forward combos (and r1 — same engine, reverse keyFn)
    function analyzeCombo(ch,mode){
      var groups=new Map();
      for(var i=0;i<ch.length;i++){
        var r=ch[i],gk=mode.keyFn(r),out=outKey(r),g=groups.get(gk);
        if(!g){
          g={
            key:gk,
            count:0,
            outcomes:new Map(),
            causeFromRooms:new Map(),
            causeFromMs:new Map(),
            causeDoorFiles:new Map(),
            causeDoors:new Map(),
            prevCauseFromRooms:new Map(),
            prevCauseFromMs:new Map(),
            prevCauseDoorFiles:new Map(),
            prevCauseDoors:new Map(),
            samples:[]
          };
          groups.set(gk,g);
        }
        g.count++;
        g.outcomes.set(out,(g.outcomes.get(out)||0)+1);
        var fromRoom='from='+normRoom(r.from);
        var fromMs='fromMs='+normMs(r.fromMs);
        var doorFile='doorFile='+normDoorFile(r.doorFile);
        var doorPos='door='+normDoorMark(r);
        g.causeFromRooms.set(fromRoom,(g.causeFromRooms.get(fromRoom)||0)+1);
        g.causeFromMs.set(fromMs,(g.causeFromMs.get(fromMs)||0)+1);
        g.causeDoorFiles.set(doorFile,(g.causeDoorFiles.get(doorFile)||0)+1);
        g.causeDoors.set(doorPos,(g.causeDoors.get(doorPos)||0)+1);
        if(i>0){
          var prev=ch[i-1];
          var pRoom='from='+normRoom(prev.from);
          var pMs='fromMs='+normMs(prev.fromMs);
          var pDoorFile='doorFile='+normDoorFile(prev.doorFile);
          var pDoorPos='door='+normDoorMark(prev);
          g.prevCauseFromRooms.set(pRoom,(g.prevCauseFromRooms.get(pRoom)||0)+1);
          g.prevCauseFromMs.set(pMs,(g.prevCauseFromMs.get(pMs)||0)+1);
          g.prevCauseDoorFiles.set(pDoorFile,(g.prevCauseDoorFiles.get(pDoorFile)||0)+1);
          g.prevCauseDoors.set(pDoorPos,(g.prevCauseDoors.get(pDoorPos)||0)+1);
        }
        if(g.samples.length<3)g.samples.push('#'+(i+1)+' '+normRoom(r.from)+' -> '+normRoom(r.to)+' @ '+normMs(r.toMs));
      }

      groups.forEach(function(g){
        g.outcomesArr=sortedEntries(g.outcomes);
        g.match=g.outcomesArr.length===1;
        g.causeFromRoomsArr=sortedEntries(g.causeFromRooms);
        g.causeFromMsArr=sortedEntries(g.causeFromMs);
        g.causeDoorFilesArr=sortedEntries(g.causeDoorFiles);
        g.causeDoorsArr=sortedEntries(g.causeDoors);
        g.prevCauseFromRoomsArr=sortedEntries(g.prevCauseFromRooms);
        g.prevCauseFromMsArr=sortedEntries(g.prevCauseFromMs);
        g.prevCauseDoorFilesArr=sortedEntries(g.prevCauseDoorFiles);
        g.prevCauseDoorsArr=sortedEntries(g.prevCauseDoors);
      });

      var fin=finalizeRows(groups);
      return{
        totalTransitions:ch.length,
        totalGroups:fin.rows.length,
        matchGroups:fin.matchGroups,
        disprovedGroups:fin.disprovedGroups,
        rows:fin.rows
      };
    }

    // §4.4 s1-s4 sequences
    function sequenceKey(seg,modeId){
      if(modeId==='s1'){
        return 'doors=' + seg.map(function(r){return normDoorFile(r.doorFile)}).join(' > ');
      }
      if(modeId==='s2'){
        var rooms=seg.map(function(r){return normRoom(r.from)});
        return 'rooms=' + rooms.join(' > ');
      }
      if(modeId==='s3'){
        return 'freq=' + seg.map(function(r){return normMs(r.fromMs)}).join(' > ');
      }
      return 'roomDoor=' + seg.map(function(r){
        return normRoom(r.from)+' | '+normDoorMark(r);
      }).join(' > ');
    }

    function analyzeSequence(ch,modeId,n){
      var mode=modeById(modeId);
      var groups=new Map();
      n=Math.max(2,Math.min(n||2,mode.maxN||CFG.SEQ_MAX_N));
      if(!ch.length||n>ch.length){
        return{totalTransitions:0,totalGroups:0,matchGroups:0,disprovedGroups:0,rows:[]};
      }

      for(var i=0;i+n<=ch.length;i++){
        var seg=ch.slice(i,i+n);
        var gk=sequenceKey(seg,mode.id);
        var out=outKey(seg[seg.length-1]);
        var g=groups.get(gk);
        if(!g){g={key:gk,count:0,outcomes:new Map()};groups.set(gk,g)}
        g.count++;
        g.outcomes.set(out,(g.outcomes.get(out)||0)+1);
      }

      groups.forEach(function(g){
        g.outcomesArr=sortedEntries(g.outcomes);
        g.match=g.outcomesArr.length===1;
        g.causeFromRoomsArr=[];g.causeFromMsArr=[];g.causeDoorFilesArr=[];g.causeDoorsArr=[];
        g.prevCauseFromRoomsArr=[];g.prevCauseFromMsArr=[];g.prevCauseDoorFilesArr=[];g.prevCauseDoorsArr=[];
        g.samples=[];
      });

      var fin=finalizeRows(groups);
      var sequenceStarts=Math.max(0,ch.length-n+1);
      return{
        totalTransitions:sequenceStarts,
        totalGroups:fin.rows.length,
        matchGroups:fin.matchGroups,
        disprovedGroups:fin.disprovedGroups,
        rows:fin.rows
      };
    }

    // §4.6 doorStatus — per-door status + sequence status (cached via §1.6)

    function doorStatus(ch,r){
      var ms=MODES.slice(0,8),newId='',newIdx=-1;
      for(var i=0;i<ms.length;i++){
        var k=ms[i].keyFn(r),n=0,outs={},d=0;
        for(var j=0;j<ch.length;j++){
          var c=ch[j];
          if(ms[i].keyFn(c)!==k)continue;
          n++;
          var o=outKey(c);
          if(!outs[o]){outs[o]=1;d++}
        }
        if(n>1&&d===1)return{kind:'match',modeIdx:i,text:'совпадение в '+ms[i].id,color:'#69f0ae'};
        if(n<2&&!newId){newId=ms[i].id;newIdx=i}
      }
      return newId?{kind:'new',modeIdx:newIdx,text:'новое в '+newId,color:'#ffd54f'}:{kind:'disproved',modeIdx:-1,text:'опровергнуто',color:'#ff8a8a'};
    }

    // S1 door sequence status for a candidate door: prospective suffix =
    // recent chain doors + this door. matchN = LONGEST length (>=2 past
    // occurrences, single outcome); pathN = longest length with >=2 past
    // occurrences (any outcome). Counts shrink as length grows, so the
    // first length with <2 occurrences ends the search.
    function doorSequenceStatus(ch,doorFile){
      var seq=ch.map(function(r){return normDoorFile(r.doorFile)});
      var hist=seq.concat([normDoorFile(doorFile)]);
      var matchN=null,pathN=null;
      for(var n=2;n<=CFG.SEQ_MAX_N&&n<=seq.length;n++){
        var target=hist.slice(hist.length-n);
        var count=0,outs={};
        for(var i=0;i+n<=seq.length;i++){
          var same=true;
          for(var k=0;k<n;k++){if(seq[i+k]!==target[k]){same=false;break}}
          if(!same)continue;
          count++;
          outs[outKey(ch[i+n-1])]=1;
          if(count>=2&&Object.keys(outs).length>=2)break;
        }
        if(count<2)break;
        pathN=n;
        if(Object.keys(outs).length===1)matchN=n;
      }
      return{matchN:matchN,pathN:pathN};
    }

    function doorStatusCached(ch,r){
      cache.validFor(ch);
      var k=r.from+'|'+r.fromMs+'|'+r.doorFile+'|'+r.doorSign;
      var hit=cache.doorStatus.get(k);
      if(hit)return hit;
      var v=doorStatus(ch,r);
      cache.doorStatus.set(k,v);
      return v;
    }
    function doorSequenceStatusCached(ch,doorFile){
      cache.validFor(ch);
      var hit=cache.doorSeq.get(doorFile);
      if(hit)return hit;
      var v=doorSequenceStatus(ch,doorFile);
      cache.doorSeq.set(doorFile,v);
      return v;
    }

    // §4.2 analyze(chain, modeId, n?) → result
    // (seq modes default n from app.sequenceNByMode, like the old code)
    function analyze(ch,modeId,n){
      var mode=modeById(modeId);
      if(isSeqModeId(mode.id)){
        return analyzeSequence(ch,mode.id,(n!==undefined?n:(app.sequenceNByMode[mode.id]||2)));
      }
      return analyzeCombo(ch,mode);
    }

    return{
      outKey:outKey,
      analyze:analyze,
      analyzeCombo:analyzeCombo,
      analyzeSequence:analyzeSequence,
      doorStatus:doorStatus,
      doorStatusCached:doorStatusCached,
      doorSequenceStatus:doorSequenceStatus,
      doorSequenceStatusCached:doorSequenceStatusCached
    };
  })();

  // ---------------- §5 BOT (strategy — picks + clicks) ----------------
  var BOT=(function(){

    // §5.1 strategies — status / seq / random
    // статус: совпадение > новое > опровергнуто; внутри класса — меньший модуль
    // (c1..c8 по порядку modes) выше; равный приоритет -> рандом.
    // пол участвует наравне с дверями (doorFile '—', doorSign null)
    function strategyStatus(ch,doorActions,floorActions,ds){
      var scored=[];
      for(var s=0;s<doorActions.length;s++){
        var a=doorActions[s];
        var stNow=ANALYSIS.doorStatusCached(ch,{from:app.bg,fromMs:app.curMs,doorFile:fileName(a.el.src),doorSign:ds.indexOf(a.el)+1});
        var rank=stNow.kind==='match'?0:(stNow.kind==='new'?1:2);
        scored.push({a:a,rank:rank,idx:stNow.modeIdx});
      }
      for(var sf=0;sf<floorActions.length;sf++){
        var fst2=ANALYSIS.doorStatusCached(ch,{from:app.bg,fromMs:app.curMs,doorFile:'—',doorSign:null});
        var frank=fst2.kind==='match'?0:(fst2.kind==='new'?1:2);
        scored.push({a:floorActions[sf],rank:frank,idx:fst2.modeIdx});
      }
      scored.sort(function(x,y){return(x.rank-y.rank)||(x.idx-y.idx)});
      var best=scored[0];
      var tied=scored.filter(function(x){return x.rank===best.rank&&x.idx===best.idx});
      return tied[Math.floor(Math.random()*tied.length)].a;
    }
    // путь: сначала совпадения, потом путь; меньшая длина выше; равно -> рандом.
    // пол участвует наравне с дверями (doorFile '—')
    function strategySeq(ch,doorActions,floorActions){
      var scored2=[];
      for(var s2=0;s2<doorActions.length;s2++){
        var a2=doorActions[s2];
        var psNow=ANALYSIS.doorSequenceStatusCached(ch,fileName(a2.el.src));
        if(psNow.matchN!==null)scored2.push({a:a2,rank:0,n:psNow.matchN});
        // нет последовательности >=2 -> «Путь в 1 шаг» (низшая длина, выше длинных путей)
        else scored2.push({a:a2,rank:1,n:psNow.pathN===null?1:psNow.pathN});
      }
      for(var sf2=0;sf2<floorActions.length;sf2++){
        var fps2=ANALYSIS.doorSequenceStatusCached(ch,'—');
        if(fps2.matchN!==null)scored2.push({a:floorActions[sf2],rank:0,n:fps2.matchN});
        else scored2.push({a:floorActions[sf2],rank:1,n:fps2.pathN===null?1:fps2.pathN});
      }
      scored2.sort(function(x,y){return(x.rank-y.rank)||(x.n-y.n)});
      var best2=scored2[0];
      var tied2=scored2.filter(function(x){return x.rank===best2.rank&&x.n===best2.n});
      return tied2[Math.floor(Math.random()*tied2.length)].a;
    }
    // обычно: рандом, дверь 75% / пол 25%
    function strategyRandom(doorActions,floorActions){
      var pick;
      if(Math.random()<0.75){
        var doorPool=doorActions;
        pick=doorPool.length?doorPool[Math.floor(Math.random()*doorPool.length)] : null;
        if(!pick&&floorActions.length)pick=floorActions[Math.floor(Math.random()*floorActions.length)];
      }else{
        var floorPool=floorActions;
        pick=floorPool.length?floorPool[Math.floor(Math.random()*floorPool.length)] : null;
        if(!pick&&doorActions.length)pick=doorActions[Math.floor(Math.random()*doorActions.length)];
      }
      return pick;
    }

    // §5.2 pick — dispatch by doorView
    function pick(){
      var ds=getDoors();
      var actions=[];
      for(var i=0;i<ds.length;i++){
        var info=chain.makeKey(ds[i]);
        var dKey=app.bg+'|door|'+info.coord.x+'-'+info.coord.y+'|'+fileName(ds[i].src);
        actions.push({type:'door',el:ds[i],coord:info.coord,key:dKey});
      }
      var floorCoord=getFloorCoord();
      if(floorCoord){
        actions.push({type:'floor',el:null,coord:floorCoord,key:app.bg+'|floor'});
      }
      if(!actions.length)return null;

      var doorActions=[],floorActions=[];
      for(var k=0;k<actions.length;k++){
        if(actions[k].type==='door')doorActions.push(actions[k]);
        else floorActions.push(actions[k]);
      }

      var ch=chain.all();
      if(app.doorViewMode==='status'&&(doorActions.length||floorActions.length)){
        return strategyStatus(ch,doorActions,floorActions,ds);
      }
      if(app.doorViewMode==='s1'&&(doorActions.length||floorActions.length)){
        return strategySeq(ch,doorActions,floorActions);
      }
      return strategyRandom(doorActions,floorActions);
    }

    // §5.3 click — dispatchClickAt, clickCanvas (+ gameAim, clickEl, clickFloor)
    function dispatchClickAt(el,cx,cy){
      var o={bubbles:true,cancelable:true,view:window,clientX:cx,clientY:cy,button:0,buttons:1,pointerId:1,isPrimary:true};
      var o0=Object.assign({},o,{buttons:0});
      el.dispatchEvent(new PointerEvent('pointerdown',o));
      el.dispatchEvent(new MouseEvent('mousedown',o));
      el.dispatchEvent(new PointerEvent('pointerup',o0));
      el.dispatchEvent(new MouseEvent('mouseup',o0));
      el.dispatchEvent(new MouseEvent('click',o0));
    }
    function clickCanvas(cx,cy){
      var cv=document.querySelector('#x54c canvas');
      if(!cv)return;
      dispatchClickAt(cv,cx,cy);
    }
    function gameAim(coord){
      var p=sceneToClient(coord.x,coord.y);
      if(!p)return false;
      if(window.MI&&typeof window.MI.get==='function'){
        var sceneEntry=window.MI.get('s03');
        var api=sceneEntry&&sceneEntry.api;
        if(api&&typeof api.aim==='function'){
          api.aim('',p.cx,p.cy);
          return true;
        }
      }
      return false;
    }
    function clickEl(el,coord){
      if(coord&&gameAim(coord))return;
      if(!el)return;
      var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
      dispatchClickAt(el,cx,cy);
    }
    function clickFloor(sceneCoord){
      if(gameAim(sceneCoord))return;
      var p=sceneToClient(sceneCoord.x,sceneCoord.y);
      if(p)clickCanvas(p.cx,p.cy);
    }

    function randInt(min,max){
      return Math.floor(Math.random()*(max-min+1))+min;
    }
    function getFloorCoord(){
      for(var i=0;i<CFG.FLOOR_TRY;i++){
        var c={x:randInt(120,1550),y:randInt(120,860)};
        var p=sceneToClient(c.x,c.y);
        if(!p)return null;
        var topEl=document.elementFromPoint(p.cx,p.cy);
        if(!(topEl&&topEl.closest&&topEl.closest('.j5f')))return c;
      }
      return{x:836,y:470};
    }

    // §5.4 tick — pending-aware wait (captcha / pause aware)
    function tick(){
      var cap=document.querySelector('[id*="rsc"],[class*="rsc"]');
      if(cap&&cap.offsetParent!==null){app.wasCap=true;if(Date.now()>app.pauseUntil)app.pauseUntil=Date.now()+CFG.PAUSE_MS;return}
      else if(app.wasCap&&Date.now()<app.pauseUntil){app.wasCap=false;app.pauseUntil=0}
      if(!app.botOn||Date.now()<app.pauseUntil)return;

      var chosen=pick();
      if(!chosen)return;

      LIFE.onClick(chosen.coord,chosen.el);
      if(chosen.type==='door')clickEl(chosen.el,chosen.coord);
      else clickFloor(chosen.coord);
    }

    var timer=null;
    function start(){
      stop();
      timer=setInterval(tick,CFG.BOT_TICK_MS);
      window._s03Bot=timer;
    }
    function stop(){
      if(timer){clearInterval(timer);timer=null}
    }
    // act now instead of waiting for the next tick (LIFE.botSend target)
    function send(){
      if(!app.botOn)return;
      tick();
      if(!timer)start();
    }

    return{
      strategies:{status:strategyStatus,seq:strategySeq,random:strategyRandom},
      pick:pick,
      dispatchClickAt:dispatchClickAt,
      clickCanvas:clickCanvas,
      gameAim:gameAim,
      tick:tick,
      send:send,
      start:start,
      stop:stop
    };
  })();

  // ---------------- §6 BOOT (wires everything) ----------------
  // §6.1 init()
  function init(){
    UI.build();
    LIFE.init();
    BOT.start();
    UI.renderPath();
    UI.renderHud();
    LIFE.refreshDoorSigs();
    console.log('S03 Navigator new READY (§1-§6)');
  }
  init();
})();