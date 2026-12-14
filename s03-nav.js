(function(){
  if(window._s03Bot)clearInterval(window._s03Bot);
  ['mi-h','mi-p','mi-s','mi-c','mi-path-panel','mi-pattern-panel'].forEach(function(id){
    var el=document.getElementById(id);
    if(el)el.remove();
  });

  var appState={
    snd:'ожидание...',
    bg:'—',
    curMs:9999,
    botOn:false,
    pauseUntil:0,
    wasCap:false,
    mousePt:{x:0,y:0},
    pathOpen:false,
    patternOpen:false,
    analysisMode:'m1',
    sequenceNByMode:{p1:2,p2:2,p3:2,p4:2},
    dirty:false
  };

  function esc(v){
    return String(v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]});
  }
  function fileName(src){return String(src||'').split('/').pop().split('?')[0]||'—'}
  function getDoors(){
    return Array.prototype.slice.call(document.querySelectorAll('.j5f')).filter(function(e){
      return !e.hidden&&e.getBoundingClientRect().width>0;
    }).sort(function(a,b){
      var ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
      var ax=ar.left+ar.width/2,bx=br.left+br.width/2;
      if(ax!==bx)return ax-bx;
      return (ar.top+ar.height/2)-(br.top+br.height/2);
    });
  }
  function xy(cx,cy){
    var cv=document.querySelector('#x54c canvas');
    if(!cv)return{x:0,y:0};
    var r=cv.getBoundingClientRect(),k=Math.min(r.width/1672,r.height/941),w=1672*k,he=941*k;
    return{x:Math.floor((cx-r.left-(r.width-w)/2)/w*1672),y:Math.floor((cy-r.top-(r.height-he)/2)/he*941)};
  }

  // §2 RECORDER (created before §1 so instrumentation can emit into it)
  var recorder=(function(){
    var chain=[];
    var doorDB=new Map();
    var pending={click:null,door:null,doorSign:null,doorFile:'',lastKey:'',fromMs:null};
    var lastRoom='';
    var onChange=function(){};

    try{chain=JSON.parse(localStorage.getItem('mi-s03-chain')||'[]')}catch(e){chain=[]}

    function save(){localStorage.setItem('mi-s03-chain',JSON.stringify(chain))}
    function getDoorSign(el){
      var ds=getDoors(),idx=ds.indexOf(el);
      return idx>=0?idx+1:0;
    }
    function makeKey(doorEl){
      var r=doorEl.getBoundingClientRect(),coord=xy(r.left+r.width/2,r.top+r.height/2),sign=getDoorSign(doorEl);
      return{key:appState.bg+'|Зн#'+sign+'|П:'+appState.curMs,coord:coord};
    }

    function onClick(coord,doorEl){
      pending.click=coord;
      pending.fromMs=Number.isFinite(appState.curMs)?appState.curMs:null;
      if(doorEl){
        var rr=doorEl.getBoundingClientRect();
        pending.door=xy(rr.left+rr.width/2,rr.top+rr.height/2);
        pending.doorSign=getDoorSign(doorEl)||null;
        pending.doorFile=fileName(doorEl.src);
        pending.lastKey=makeKey(doorEl).key;
      }else{
        pending.door=null;
        pending.doorSign=null;
        pending.doorFile='';
        pending.lastKey='';
      }
      appState.dirty=true;
      onChange('click');
    }

    function onResponse(data,status){
      if(status===403||status===429){appState.pauseUntil=Date.now()+30000;appState.wasCap=true;appState.dirty=true;return}
      if(!data)return;
      if(data.scene==='rsc'){appState.pauseUntil=Date.now()+30000;appState.wasCap=true;appState.dirty=true;return}
      if(data.scene&&data.scene!=='s03'){appState.botOn=false;console.warn('🎉 ВЫХОД:',data);appState.dirty=true;return}

      var v=data.view||(data.reply&&data.reply.view);
      if(!v)return;
      var newMs=v.t?v.t[0]:null,newBg=v.bg?v.bg.split('/').pop():appState.bg;
      if(v.t)appState.snd=v.t[0]+' мс · '+v.t[1]+'%';

      if(pending.lastKey&&newMs!==null){
        var rec=doorDB.get(pending.lastKey);
        if(rec)rec.ms=newMs;
        else doorDB.set(pending.lastKey,{ms:newMs});
      }

      if(newMs!==null)appState.curMs=newMs;
      if(newBg&&newBg!==lastRoom){
        appState.bg=newBg;
        if(lastRoom&&pending.click){
          chain.push({
            from:lastRoom,
            to:newBg,
            fromMs:pending.fromMs,
            toMs:newMs,
            click:{x:pending.click.x,y:pending.click.y},
            door:pending.door,
            doorSign:pending.doorSign,
            doorFile:pending.doorFile||'—'
          });
          save();
          onChange('chain');
        }
        lastRoom=newBg;
      }else{
        appState.bg=newBg;
      }

      pending.lastKey='';pending.click=null;pending.door=null;pending.doorSign=null;pending.doorFile='';pending.fromMs=null;
      appState.dirty=true;
      onChange('response');
    }

    function clear(){chain=[];save();onChange('clear')}
    function loadChain(nextChain){
      chain=Array.isArray(nextChain)?nextChain:[];
      save();
      onChange('chain');
    }
    function setOnChange(fn){onChange=typeof fn==='function'?fn:function(){}}
    function getChain(){return chain}
    function getDoorDB(){return doorDB}
    function getMakeKey(){return makeKey}

    return{
      onClick:onClick,
      onResponse:onResponse,
      getChain:getChain,
      getDoorDB:getDoorDB,
      getMakeKey:getMakeKey,
      loadChain:loadChain,
      setOnChange:setOnChange,
      clear:clear
    };
  })();

  // §1 INSTRUMENTATION
  var instrumentation=(function(){
    function parsePayload(raw){
      if(!raw)return null;
      if(typeof raw==='string'){try{return JSON.parse(raw)}catch(e){return null}}
      return raw;
    }
    function init(opts){
      var onResponse=opts.onResponse,onClick=opts.onClick;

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
        onClick(xy(e.clientX,e.clientY),e.target.closest('.j5f'));
      },true);
    }
    return{init:init};
  })();

  // §4 ANALYSIS + RENDERER
  var analysis=(function(){
    function normMs(v){return Number.isFinite(v)?String(v):'—'}
    function normRoom(v){return v||'—'}
    function normDoorFile(v){return v||'—'}
    function isSeqModeId(id){return id==='p1'||id==='p2'||id==='p3'||id==='p4'}
    function normDoorMark(r){
      if(Number.isFinite(r&&r.doorSign))return 'Зн#'+r.doorSign;
      return 'Зн#?';
    }
    function outcomeKey(r){return normRoom(r.to)+' | '+normMs(r.toMs)}

    var modes=[
      {
        id:'m1',
        title:'M1) Одинаковая дверь',
        keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)}
      },
      {
        id:'m2',
        title:'M2) Одинаковая стартовая комната',
        keyFn:function(r){return 'from='+normRoom(r.from)}
      },
      {
        id:'m3',
        title:'M3) Одинаковая стартовая частота',
        keyFn:function(r){return 'fromMs='+normMs(r.fromMs)}
      },
      {
        id:'m4',
        title:'M4) Одинаковая комната + позиция двери',
        keyFn:function(r){return 'from='+normRoom(r.from)+' | door='+normDoorMark(r)}
      },
      {
        id:'c1',
        title:'C1) Одинаковая дверь + комната',
        keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)}
      },
      {
        id:'c2',
        title:'C2) Одинаковая дверь + комната + позиция двери',
        keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)+' | door='+normDoorMark(r)}
      },
      {
        id:'c3',
        title:'C3) Одинаковая дверь + комната + частота',
        keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)+' | fromMs='+normMs(r.fromMs)}
      },
      {
        id:'c4',
        title:'C4) Одинаковая дверь + комната + позиция двери + частота',
        keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)+' | from='+normRoom(r.from)+' | door='+normDoorMark(r)+' | fromMs='+normMs(r.fromMs)}
      },
      {
        id:'r1',
        title:'R1) Одинаковые комната + частота (что привело)',
        keyFn:function(r){return 'to='+normRoom(r.to)+' | toMs='+normMs(r.toMs)}
      },
      {
        id:'p1',
        title:'P1) Последовательность дверей',
        keyFn:function(r){return 'doorFile='+normDoorFile(r.doorFile)}
      },
      {
        id:'p2',
        title:'P2) Последовательность комнат',
        keyFn:function(r){return 'from='+normRoom(r.from)}
      },
      {
        id:'p3',
        title:'P3) Последовательность частот',
        keyFn:function(r){return 'fromMs='+normMs(r.fromMs)}
      },
      {
        id:'p4',
        title:'P4) Последовательность комнаты + позиции двери',
        keyFn:function(r){return 'from='+normRoom(r.from)+' | door='+normDoorMark(r)}
      }
    ];

    for(var pi=0;pi<modes.length;pi++)if(modes[pi].id[0]==='p')modes[pi].maxN=16;

    function modeById(id){
      for(var i=0;i<modes.length;i++)if(modes[i].id===id)return modes[i];
      return modes[0];
    }

    function sequenceKey(seg,modeId){
      if(modeId==='p1'){
        return 'doors=' + seg.map(function(r){return normDoorFile(r.doorFile)}).join(' > ');
      }
      if(modeId==='p2'){
        var rooms=seg.map(function(r){return normRoom(r.from)});
        return 'rooms=' + rooms.join(' > ');
      }
      if(modeId==='p3'){
        return 'freq=' + seg.map(function(r){return normMs(r.fromMs)}).join(' > ');
      }
      return 'roomDoor=' + seg.map(function(r){
        return normRoom(r.from)+' | '+normDoorMark(r);
      }).join(' > ');
    }

    function analyzeSequence(chain,mode,n){
      var groups=new Map();
      n=Math.max(2,Math.min(n||2,mode.maxN));
      if(!chain.length||n>chain.length){
        return{totalTransitions:0,totalGroups:0,deterministicGroups:0,nonDeterministicGroups:0,rows:[]};
      }

      for(var i=0;i+n<=chain.length;i++){
        var seg=chain.slice(i,i+n);
        var gk=sequenceKey(seg,mode.id);
        var out=outcomeKey(seg[seg.length-1]);
        var g=groups.get(gk);
        if(!g){g={key:gk,count:0,outcomes:new Map()};groups.set(gk,g)}
        g.count++;
        g.outcomes.set(out,(g.outcomes.get(out)||0)+1);
      }

      var rows=Array.from(groups.values()).map(function(g){
        var variants=Array.from(g.outcomes.entries()).sort(function(a,b){return b[1]-a[1]});
        return{
          key:g.key,
          count:g.count,
          deterministic:variants.length===1,
          varies:variants.length!==1,
          outcomes:variants,
          causeFromRooms:[],causeFromMs:[],causeDoorFiles:[],causeDoors:[],
          prevCauseFromRooms:[],prevCauseFromMs:[],prevCauseDoorFiles:[],prevCauseDoors:[],
          topOutcome:variants.length?variants[0][0]:'—',
          topCount:variants.length?variants[0][1]:0
        };
      }).filter(function(r){return r.count>1}).sort(function(a,b){
        if(a.deterministic!==b.deterministic)return a.deterministic?-1:1;
        return b.count-a.count;
      });

      var sequenceStarts=Math.max(0,chain.length-n+1);
      var deterministicCount=0,variesCount=0;
      for(var j=0;j<rows.length;j++){
        if(rows[j].deterministic)deterministicCount++;
        else variesCount++;
      }

      return{
        totalTransitions:sequenceStarts,
        totalGroups:rows.length,
        deterministicGroups:deterministicCount,
        nonDeterministicGroups:variesCount,
        rows:rows
      };
    }

    function analyze(chain,mode){
      if(isSeqModeId(mode.id)){
        return analyzeSequence(chain,mode,appState.sequenceNByMode[mode.id]||2);
      }

      var groups=new Map();
      for(var i=0;i<chain.length;i++){
        var r=chain[i],gk=mode.keyFn(r),out=outcomeKey(r),g=groups.get(gk);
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
          var prev=chain[i-1];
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

      var rows=Array.from(groups.values()).map(function(g){
        var variants=Array.from(g.outcomes.entries()).sort(function(a,b){return b[1]-a[1]});
        var deterministic=variants.length===1;
        return{
          key:g.key,
          count:g.count,
          deterministic:deterministic,
          varies:!deterministic,
          outcomes:variants,
          causeFromRooms:Array.from(g.causeFromRooms.entries()).sort(function(a,b){return b[1]-a[1]}),
          causeFromMs:Array.from(g.causeFromMs.entries()).sort(function(a,b){return b[1]-a[1]}),
          causeDoorFiles:Array.from(g.causeDoorFiles.entries()).sort(function(a,b){return b[1]-a[1]}),
          causeDoors:Array.from(g.causeDoors.entries()).sort(function(a,b){return b[1]-a[1]}),
          prevCauseFromRooms:Array.from(g.prevCauseFromRooms.entries()).sort(function(a,b){return b[1]-a[1]}),
          prevCauseFromMs:Array.from(g.prevCauseFromMs.entries()).sort(function(a,b){return b[1]-a[1]}),
          prevCauseDoorFiles:Array.from(g.prevCauseDoorFiles.entries()).sort(function(a,b){return b[1]-a[1]}),
          prevCauseDoors:Array.from(g.prevCauseDoors.entries()).sort(function(a,b){return b[1]-a[1]}),
          topOutcome:variants.length?variants[0][0]:'—',
          topCount:variants.length?variants[0][1]:0,
          samples:g.samples
        };
      }).filter(function(r){
        return r.count>1;
      }).sort(function(a,b){
        // Show deterministic groups first regardless of match count.
        if(a.deterministic!==b.deterministic)return a.deterministic?-1:1;
        return b.count-a.count;
      });

      var deterministicCount=0,variesCount=0;
      for(var j=0;j<rows.length;j++){
        if(rows[j].deterministic)deterministicCount++;
        else if(rows[j].varies)variesCount++;
      }

      return{
        totalTransitions:chain.length,
        totalGroups:rows.length,
        deterministicGroups:deterministicCount,
        nonDeterministicGroups:variesCount,
        rows:rows
      };
    }

    function renderTabs(pathEl,ctx){
      var mode=modeById(appState.analysisMode);
      var res=analyze(ctx.chain,mode);
      var groupMaxByMode={m1:30,m2:10,m3:4,m4:49,c1:30*10,c2:30*49,c3:30*10*4,c4:30*49*4,r1:10*4};
      var seqBaseByMode={p1:30,p2:10,p3:4,p4:49};
      var seqDoneCache={};
      function getGroupMaxByModeId(modeId){
        if(seqBaseByMode[modeId]){
          var k=Math.max(2,appState.sequenceNByMode[modeId]||2);
          var n=seqBaseByMode[modeId];
          return n*Math.pow(n-1,k-1);
        }
        return groupMaxByMode[modeId];
      }
      function getSequenceLengthMax(modeId,n){
        var base=seqBaseByMode[modeId];
        if(!base)return null;
        return base*Math.pow(base-1,n-1);
      }
      function isSequenceLengthDone(modeId,n){
        var cacheKey=modeId+':'+n;
        if(Object.prototype.hasOwnProperty.call(seqDoneCache,cacheKey))return seqDoneCache[cacheKey];
        var seqMode=modeById(modeId);
        var seqRes=analyzeSequence(ctx.chain,seqMode,n);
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
      for(var mi=0;mi<modes.length;mi++)modeGroups[modes[mi].id]=analyze(ctx.chain,modes[mi]).totalGroups;
      var header='<div class="pattern-head" style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd54f">🎲 ПОВТОР</b><span style="color:#69f0ae">'+esc(mode.id)+'</span></div>';
      var tabBar='<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-bottom:6px">'+modes.map(function(m){
        var active=m.id===mode.id;
        var max=getGroupMaxByModeId(m.id);
        var done=seqBaseByMode[m.id]?isSequenceModeDone(m.id):(max&&modeGroups[m.id]>=max);
        var color=done?'#69f0ae':(active?'#ffd54f':'#d4af37');
        var border=done?'#69f0ae':(active?'#d4af37':'rgba(212,175,55,.35)');
        return '<button data-mi-mode="'+esc(m.id)+'" style="background:'+(active?'#2a1b10':'rgba(255,255,255,.03)')+';color:'+color+';border:1px solid '+border+';border-radius:4px;padding:2px 0;cursor:pointer;text-align:center">'+esc(m.id)+'</button>';
      }).join('')+'</div>';

      var nBar='';
      if(mode.maxN){
        var n=appState.sequenceNByMode[mode.id]||2;
        nBar='<div style="margin-bottom:6px"><div style="margin-bottom:4px"><b style="color:#ffd54f">Длина последовательности:</b></div><div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px">';
        for(var ni=2;ni<=mode.maxN;ni++){
          var activeN=ni===n;
          var doneN=seqBaseByMode[mode.id]&&isSequenceLengthDone(mode.id,ni);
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
        '<div style="color:#69f0ae">Детерминированные: '+res.deterministicGroups+'</div>'+
        '<div style="color:#ffb3b3">Недетерминированные: '+res.nonDeterministicGroups+'</div>'+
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

          var usePrev=(mode.id==='c2'||mode.id==='c3'||mode.id==='c4');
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
          else if(mode.id==='c2'||mode.id==='c3'||mode.id==='c4')details=outcomesLine+causeLine;
          else if(isSeqModeId(mode.id))details=outcomesLine;
          else details=outcomesBody;

          var label=r.deterministic?'ДЕТЕРМИНИРОВАНО':'ВАРЬИРУЕТСЯ';
          var labelColor=r.deterministic?'#69f0ae':'#ff8a8a';
          return '<div class="row" style="border-left-color:'+labelColor+'">'+
            '<div><b style="color:'+labelColor+'">'+label+'</b> · '+r.count+' совп.</div>'+
            '<div style="margin:2px 0"><span style="color:#ffd54f">'+esc(r.key)+'</span></div>'+
            details+
          '</div>';
        }).join('');
      }

      pathEl.innerHTML=header+tabBar+nBar+summary+body;

      var buttons=pathEl.querySelectorAll('button[data-mi-mode]');
      for(var i=0;i<buttons.length;i++){
        buttons[i].onclick=function(e){
          e.stopPropagation();
          appState.analysisMode=this.getAttribute('data-mi-mode')||modes[0].id;
          renderTabs(pathEl,ctx);
          window.dispatchEvent(new Event('resize'));
        };
      }

      var nButtons=pathEl.querySelectorAll('button[data-mi-n]');
      for(var i=0;i<nButtons.length;i++){
        nButtons[i].onclick=function(e){
          e.stopPropagation();
          var newN=parseInt(this.getAttribute('data-mi-n'),10);
          appState.sequenceNByMode[mode.id]=newN;
          renderTabs(pathEl,ctx);
          window.dispatchEvent(new Event('resize'));
        };
      }

      return true;
    }

    return{
      modes:modes,
      analyze:analyze,
      renderTabs:renderTabs
    };
  })();

  // §3 UI
  var ui=(function(){
    var s=document.createElement('style');s.id='mi-s';
    s.textContent=''+
    '.j5f{outline:2px solid rgba(255,204,80,.75)!important;box-shadow:inset 0 0 18px rgba(255,190,50,.2)!important;transition:.15s!important;pointer-events:auto!important}'+
    '.j5f:hover{outline:3px solid #ffd54f!important;box-shadow:inset 0 0 32px rgba(255,213,79,.45),0 0 16px rgba(255,213,79,.4)!important}'+
    '#mi-h{position:fixed;top:14px;left:14px;z-index:2147483646;width:360px;max-height:calc(100vh - 360px);overflow:hidden;background:linear-gradient(180deg,rgba(24,14,8,.94),rgba(12,7,4,.96));backdrop-filter:blur(8px);color:#f3e5ab;border:1px solid rgba(212,175,55,.45);border-radius:10px;padding:10px 12px;font:12px/1.5 monospace;pointer-events:auto}'+
    '#mi-p{position:fixed;left:14px;bottom:14px;z-index:2147483646;display:none;background:linear-gradient(180deg,rgba(24,14,8,.95),rgba(12,7,4,.96));border:1px solid rgba(212,175,55,.65);border-radius:12px;padding:8px;box-shadow:0 12px 36px #000;pointer-events:none;text-align:center}'+
    '#mi-path-panel{position:fixed;top:14px;right:14px;z-index:2147483645;width:300px;height:calc(50vh - 22px);display:none;overflow-y:auto;background:linear-gradient(180deg,rgba(24,14,8,.97),rgba(12,7,4,.98));backdrop-filter:blur(8px);color:#f3e5ab;border:1px solid rgba(212,175,55,.65);border-radius:10px;padding:8px 10px;font:11px/1.45 monospace;box-shadow:0 12px 36px #000}'+
    '#mi-pattern-panel{position:fixed;right:14px;bottom:14px;z-index:2147483644;width:300px;height:calc(50vh - 22px);display:none;overflow-y:scroll;scrollbar-gutter:stable;background:linear-gradient(180deg,rgba(24,14,8,.97),rgba(12,7,4,.98));backdrop-filter:blur(8px);color:#f3e5ab;border:1px solid rgba(212,175,55,.65);border-radius:10px;padding:8px 10px;font:11px/1.45 monospace;box-shadow:0 12px 36px #000}'+
    '#mi-path-panel .row{padding:4px 5px;margin:3px 0;background:rgba(255,255,255,.05);border-left:2px solid #d4af37;border-radius:4px}'+
    '#mi-path-panel .path-head,#mi-pattern-panel .pattern-head{position:sticky;top:-8px;z-index:2;margin:-8px -10px 5px;padding:8px 10px 5px;background:linear-gradient(180deg,rgba(24,14,8,.99) 80%,rgba(24,14,8,.8));backdrop-filter:blur(8px);border-bottom:1px solid rgba(212,175,55,.25)}';
    document.head.appendChild(s);

    var h=document.createElement('div');h.id='mi-h';document.body.appendChild(h);
    var p=document.createElement('div');p.id='mi-p';
    p.innerHTML='<canvas id="mi-pc" width="218" height="81" style="width:218px;height:81px;display:block;border-radius:6px;image-rendering:pixelated"></canvas><div id="mi-pl" style="margin-top:6px;font:600 11.5px monospace;color:#ffd54f;letter-spacing:.5px"></div>';
    document.body.appendChild(p);
    var path=document.createElement('div');path.id='mi-path-panel';document.body.appendChild(path);
    var pattern=document.createElement('div');pattern.id='mi-pattern-panel';document.body.appendChild(pattern);
    var lastPreviewDoor=null;
    var lastHalfHeight=0;

    var analysisRenderer=function(){};
    function setAnalysisRenderer(fn){analysisRenderer=fn||function(){}}

    function syncPanels(){
      var halfHeight=Math.max(140,Math.floor(window.innerHeight*0.5)-22);
      if(halfHeight===lastHalfHeight)return;
      lastHalfHeight=halfHeight;
      path.style.height=halfHeight+'px';
      pattern.style.height=halfHeight+'px';
    }

    function renderPattern(){
      try{
        analysisRenderer(pattern,{chain:recorder.getChain(),doorDB:recorder.getDoorDB()});
      }catch(e){
        pattern.innerHTML='<div class="pattern-head" style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd54f">🎲 ПОВТОР</b><span style="color:#ff8a8a">ошибка</span></div><div style="color:#ffb3b3">Не удалось отрисовать анализ</div>';
      }
      pattern.style.display=appState.patternOpen?'block':'none';
      syncPanels();
    }

    function togglePattern(){
      var isShown=pattern.style.display==='block';
      var nextOpen=!isShown;
      appState.patternOpen=nextOpen;
      if(nextOpen){
        renderPattern();
      }else{
        pattern.style.display='none';
        syncPanels();
      }
    }

    function download(blob,name){
      var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
      setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
    }

    function chainText(chain){
      if(!chain.length)return 'Путь пуст.';
      return chain.map(function(r,i){
        return '#'+(i+1)+' '+r.from+' → '+r.to+'\n  клик: '+r.click.x+', '+r.click.y+'\n  дверь: '+(Number.isFinite(r.doorSign)?('Зн#'+r.doorSign):'пол');
      }).join('\n\n');
    }

    function bindPathButtons(){
      var chain=recorder.getChain();
      document.getElementById('mi-path-load').onclick=function(){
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
              recorder.loadChain(loaded);
              renderPath();
            }catch(e){
              alert('Не удалось загрузить JSON пути');
            }
          };
          fr.readAsText(f);
        };
        input.click();
      };
      document.getElementById('mi-path-copy').onclick=function(){navigator.clipboard.writeText(chainText(chain))};
      document.getElementById('mi-path-save').onclick=function(){download(new Blob([chainText(chain)],{type:'text/plain'}),'s03-chain.txt')};
      document.getElementById('mi-path-json').onclick=function(){
        var out=chain.map(function(r){
          return{from:r.from,to:r.to,fromMs:r.fromMs,toMs:r.toMs,doorSign:r.doorSign,doorFile:r.doorFile};
        });
        download(new Blob([JSON.stringify(out,null,2)],{type:'application/json'}),'s03-chain.json');
      };
      document.getElementById('mi-path-clear').onclick=function(){if(confirm('Очистить путь?')){recorder.clear();renderPath()}};
    }

    function renderPath(){
      var chain=recorder.getChain();
      var head='<div class="path-head" style="display:flex;justify-content:space-between;align-items:center"><b style="color:#ffd54f">🗺️ ПУТЬ</b><span><button id="mi-path-load" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">📤</button><button id="mi-path-copy" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">📋</button><button id="mi-path-save" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">📝</button><button id="mi-path-json" style="margin-right:3px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">💾</button><button id="mi-path-clear" style="background:#2a1b10;color:#ff8a8a;border:1px solid #d4af37;border-radius:4px;padding:2px 5px;cursor:pointer">🗑️</button></span></div>';
      if(!chain.length){path.innerHTML=head+'<div style="color:#777;font-style:italic">Переходов пока нет</div>';bindPathButtons();syncPanels();return}
      var rows=chain.map(function(r,i){
        var fromMs=Number.isFinite(r.fromMs)?r.fromMs:'—';
        var toMs=Number.isFinite(r.toMs)?r.toMs:'—';
        var doorLabel=r.door?'Зн#'+(Number.isFinite(r.doorSign)?r.doorSign:'?'):'пол';
        return '<div class="row"><div><b style="color:#ffd54f">#'+(i+1)+' '+esc(r.from)+'</b> → <span>'+esc(r.to)+'</span></div><div>Частота: '+fromMs+' → '+toMs+' мс</div><div>Клик: '+r.click.x+', '+r.click.y+' · Дверь: '+doorLabel+'</div><div>Файл двери: '+esc(r.doorFile||'—')+'</div></div>';
      }).join('');
      path.innerHTML=head+rows;
      bindPathButtons();
      syncPanels();
    }

    function renderHud(){
      var makeKey=recorder.getMakeKey();
      var ds=getDoors(),rows=ds.map(function(im,i){
        var info=makeKey(im);
        var filename=fileName(im.src);
        return '<div style="display:flex;justify-content:space-between;padding:2px 5px;margin-top:2px;background:rgba(255,255,255,.05)"><span>Дверь '+(i+1)+' ('+esc(filename)+')</span><span>'+info.coord.x+' - '+info.coord.y+'</span></div>';
      }).join('');
      var left=Date.now()<appState.pauseUntil?Math.ceil((appState.pauseUntil-Date.now())/1000):0,botTxt=appState.botOn?'🤖 ВКЛ':'🤖 ВЫКЛ';
      if(left>0)botTxt+=' 🛡️ '+left+'с';

      h.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d4af37;padding-bottom:5px;margin-bottom:6px"><b style="color:#ffd54f">НАВИГАТОР</b><div><button id="mi-pattern" style="margin-right:4px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">🎲 ПОВТОР</button><button id="mi-path" style="margin-right:4px;background:#1b2824;color:#00ff41;border:1px solid #00ff41;border-radius:4px;padding:2px 5px;cursor:pointer">🗺️ ПУТЬ</button><button id="mi-bot" style="background:#2a1b10;color:#ffd54f;border:1px solid #d4af37;border-radius:4px;padding:2px 5px;cursor:pointer">'+botTxt+'</button></div></div>'+
        '<div>Комната: <b>'+esc(appState.bg)+'</b> | Пульс: <b style="color:#69f0ae">'+esc(appState.snd)+'</b></div>'+
        '<div style="margin-bottom:6px">Мышь: <b id="mi-mouse" style="color:#69f0ae">'+appState.mousePt.x+' - '+appState.mousePt.y+'</b></div>'+rows+
        '<div style="margin-top:5px;color:#777">Автоматическое нажатие: '+(appState.botOn?'🤖 ВКЛ':'🤖 ВЫКЛ')+'</div>';

      document.getElementById('mi-bot').onclick=function(e){e.stopPropagation();appState.botOn=!appState.botOn;appState.pauseUntil=0;renderHud()};
      document.getElementById('mi-path').onclick=function(e){e.stopPropagation();appState.pathOpen=!appState.pathOpen;path.style.display=appState.pathOpen?'block':'none';renderPath();syncPanels()};
      document.getElementById('mi-pattern').onpointerdown=function(e){
        e.preventDefault();
        e.stopPropagation();
        togglePattern();
      };
    }

    window.addEventListener('resize',syncPanels);

    function renderPreview(door){
      if(door===lastPreviewDoor)return;
      lastPreviewDoor=door;
      if(door){
        var filename=fileName(door.src);
        var cv=document.getElementById('mi-pc');
        var ctx=cv&&cv.getContext?cv.getContext('2d'):null;
        if(!ctx||!door.complete||door.naturalWidth<259||door.naturalHeight<278){p.style.display='none';return}
        ctx.imageSmoothingEnabled=false;
        ctx.clearRect(0,0,218,81);
        ctx.drawImage(door,41,197,218,81,0,0,218,81);
        document.getElementById('mi-pl').textContent='Дверь '+(Array.prototype.slice.call(getDoors()).indexOf(door)+1)+' ('+filename+')';
        p.style.display='block';
      }else p.style.display='none';
    }

    return{
      renderHud:renderHud,
      renderPath:renderPath,
      renderPattern:renderPattern,
      togglePattern:togglePattern,
      renderPreview:renderPreview,
      setAnalysisRenderer:setAnalysisRenderer,
      pathEl:path,
      patternEl:pattern,
      syncPanels:syncPanels
    };
  })();

  // wire §4 into §3
  ui.setAnalysisRenderer(function(patternEl,ctx){analysis.renderTabs(patternEl,ctx)});

  // wire §1 into §2
  instrumentation.init({
    onResponse:function(data,status){recorder.onResponse(data,status)},
    onClick:function(coord,doorEl){recorder.onClick(coord,doorEl)}
  });

  var hudDomRefreshQueued=false;
  var lastDoorDomKey='';
  function getDoorDomKey(){
    var ds=getDoors();
    return ds.map(function(im){
      var r=im.getBoundingClientRect();
      return fileName(im.src)+'@'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.width)+','+Math.round(r.height);
    }).join('|');
  }
  function scheduleHudDomRefresh(){
    if(hudDomRefreshQueued)return;
    hudDomRefreshQueued=true;
    requestAnimationFrame(function(){
      hudDomRefreshQueued=false;
      var key=getDoorDomKey();
      if(key===lastDoorDomKey)return;
      lastDoorDomKey=key;
      ui.renderHud();
    });
  }
  function attachSceneHudObserver(attempt){
    var root=document.querySelector('#x54c');
    if(!root){
      if(attempt<20)setTimeout(function(){attachSceneHudObserver(attempt+1)},150);
      return;
    }
    var observer=new MutationObserver(function(){
      scheduleHudDomRefresh();
    });
    observer.observe(root,{
      subtree:true,
      childList:true,
      attributes:true,
      attributeFilter:['src','style','class','hidden']
    });
    scheduleHudDomRefresh();
  }

  recorder.setOnChange(function(kind){
    if(kind==='click'||kind==='chain'||kind==='clear')ui.renderPath();
    if(appState.patternOpen)ui.renderPattern();
    ui.renderHud();
    lastDoorDomKey=getDoorDomKey();
    ui.syncPanels();
  });

  function clickEl(el,coord){
    if(coord&&gameAim(coord))return;
    if(!el)return;
    var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    dispatchClickAt(el,cx,cy);
  }

  function dispatchClickAt(el,cx,cy){
    var o={bubbles:true,cancelable:true,view:window,clientX:cx,clientY:cy,button:0,buttons:1,pointerId:1,isPrimary:true};
    var o0=Object.assign({},o,{buttons:0});
    el.dispatchEvent(new PointerEvent('pointerdown',o));
    el.dispatchEvent(new MouseEvent('mousedown',o));
    el.dispatchEvent(new PointerEvent('pointerup',o0));
    el.dispatchEvent(new MouseEvent('mouseup',o0));
    el.dispatchEvent(new MouseEvent('click',o0));
  }

  function sceneToClient(x,y){
    var cv=document.querySelector('#x54c canvas');
    if(!cv)return null;
    var r=cv.getBoundingClientRect(),k=Math.min(r.width/1672,r.height/941),w=1672*k,he=941*k;
    return{cx:r.left+(r.width-w)/2+x/1672*w,cy:r.top+(r.height-he)/2+y/941*he,canvas:cv};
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
    for(var i=0;i<12;i++){
      var c={x:randInt(120,1550),y:randInt(120,860)};
      var p=sceneToClient(c.x,c.y);
      if(!p)return null;
      var topEl=document.elementFromPoint(p.cx,p.cy);
      if(!(topEl&&topEl.closest&&topEl.closest('.j5f')))return c;
    }
    return{x:836,y:470};
  }

  // bot loop (uses §2 data)
  window._s03Bot=setInterval(function(){
    var cap=document.querySelector('[id*="rsc"],[class*="rsc"]');
    if(cap&&cap.offsetParent!==null){appState.wasCap=true;if(Date.now()>appState.pauseUntil)appState.pauseUntil=Date.now()+30000;return}
    else if(appState.wasCap&&Date.now()<appState.pauseUntil){appState.wasCap=false;appState.pauseUntil=0}
    if(!appState.botOn||Date.now()<appState.pauseUntil)return;

    var ds=getDoors(),makeKey=recorder.getMakeKey();
    var actions=[];
    for(var i=0;i<ds.length;i++){
      var info=makeKey(ds[i]);
      var dKey=appState.bg+'|door|'+info.coord.x+'-'+info.coord.y+'|'+fileName(ds[i].src);
      actions.push({type:'door',el:ds[i],coord:info.coord,key:dKey});
    }

    var floorCoord=getFloorCoord();
    if(floorCoord){
      actions.push({type:'floor',el:null,coord:floorCoord,key:appState.bg+'|floor'});
    }

    if(!actions.length)return;

    var doorActions=[],floorActions=[];
    for(var k=0;k<actions.length;k++){
      if(actions[k].type==='door')doorActions.push(actions[k]);
      else floorActions.push(actions[k]);
    }

    var pick;
    if(Math.random()<0.75){
      var doorPool=doorActions;
      pick=doorPool.length?doorPool[Math.floor(Math.random()*doorPool.length)] : null;
    }else{
      var floorPool=floorActions;
      pick=floorPool.length?floorPool[Math.floor(Math.random()*floorPool.length)] : null;
    }
    if(!pick){
      var pool=doorActions.length?doorActions:floorActions;
      pick=pool[Math.floor(Math.random()*pool.length)];
    }

    recorder.onClick(pick.coord,pick.el);
    if(pick.type==='door')clickEl(pick.el,pick.coord);
    else clickFloor(pick.coord);
  },3600);

  window.addEventListener('mousemove',function(e){
    appState.mousePt=xy(e.clientX,e.clientY);
    var mouseEl=document.getElementById('mi-mouse');
    if(mouseEl)mouseEl.textContent=appState.mousePt.x+' - '+appState.mousePt.y;
    var door=e.target.closest?e.target.closest('.j5f'):null;
    ui.renderPreview(door);
  });

  setInterval(function(){if(appState.dirty){appState.dirty=false;ui.renderHud()}},120);
  ui.renderPath();
  ui.renderHud();
  lastDoorDomKey=getDoorDomKey();
  attachSceneHudObserver(0);
  console.log('S03 Navigator modular READY (§1-§4)');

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

  function clickCanvas(cx,cy){
    var cv=document.querySelector('#x54c canvas');
    if(!cv)return;
    dispatchClickAt(cv,cx,cy);
  }
})();