(function(root){const D=root.GA_DATA||require('./data'),E=root.GA_ENGINE||require('./engine');
const ability={ 'white-base-unity':[3,'allyUnit'],'critical-shot':[3,'enemyUnit'],'saturated-fire':[4,'enemyUnit'],'burst-attack':[1,'attack'],'no-escape':[2,'enemyUnit'],'hunters-edge':[1,'enemyPiece',true],'bit-stave-direct':[3,'empty'],'corax-direct':[4,'empty'],'isvara-direct':[2,'empty'],'permet-burst':[3,'allyUnit'],'challenge':[2,'allyPiece'],'sundering-strike':[1,'enemyUnit',true],'psycho-frame-synchrony':[3,'allyUnit'],'material-transfer':[3,'allyUnit'],'rescue-maneuver':[3,'allyGarrison']};
const allowedUnit=d=>!!d&&!['secret','gqx'].includes(d.team);
function moves(u){if(u.kind==='garrison')return [];if(u.kind==='rws')return u.type==='isvara'?[{id:'drones',name:'Beam Saber Drones',range:1,kind:'enemyUnit',ignoreLos:true}]:[];let d=D.units.find(x=>x.id===u.type);if(!allowedUnit(d))return [];let list=[...d.weapons,...D.tactics.filter(t=>t.weapon&&t.unitOnly===d.id).map(t=>({...t.weapon,tactic:true}))].map(w=>({...w,kind:'attack'}));for(let a of [d.command,d.command2,d.response,d.response2]){if(!a)continue;let v=ability[a.id];if(a.id==='burst-attack')list.push({...d.weapons[0],id:a.id,name:a.name,kind:'attack',description:a.id==='hunters-edge'?'Push 2 an adjacent enemy and deal Damage 1 to it.':a.text});else if(v)list.push({id:a.id,name:a.name,range:v[0],kind:v[1],ignoreLos:!!v[2],description:a.id==='hunters-edge'?'Push 2 an adjacent enemy and deal Damage 1 to it.':a.text});else if(['Char Kick','Shuji Kick'].includes(a.name))list.push({id:a.name,name:a.name,range:1,kind:a.name==='Char Kick'?'enemyPiece':'enemyUnit',ignoreLos:true,description:a.text});}return list;}
function makeState(mapId,pieces){D.map=D.maps[mapId];let board={};for(let q=0;q<D.map.cols;q++)for(let r=0;r<D.map.rows;r++){if(!E.inBounds(q,r))continue;let has=k=>(D.map[k]||[]).some(([x,y])=>q===x&&r===y);board[E.key(q,r)]={q,r,elevation:has('elevation2')?2:has('elevation1')?1:0,terrain:has('water')?'water':'ground'};}let all=pieces.filter(p=>!p.staged&&(p.kind!=='unit'||allowedUnit(D.units.find(d=>d.id===p.type)))).map(p=>({...p,originalId:p.type,zone:'board',entityType:p.kind==='rws'?'rws':undefined}));return {board,units:all.filter(p=>p.kind==='unit'),garrisons:all.filter(p=>p.kind==='garrison'),rws:all.filter(p=>p.kind==='rws')};}
function pattern(u,w,rotation){let x=u.q,z=u.r-(u.q-(u.q&1))/2;let p=[[0,1,-1],[0,2,-2],[0,3,-3],[1,0,-1],[1,1,-2],[1,2,-3],[2,0,-2],[2,1,-3],[3,0,-3]];if(['warEdge','breastFire'].includes(w.aoe))p=[p[0],p[1],p[3],p[4],p[6]];return p.map(v=>{let [a,b,c]=v;for(let i=0;i<rotation;i++)[a,b,c]=[-c,-a,-b];let q=x+a;return E.key(q,z+c+(q-(q&1))/2);});}
function assess(s,u,w,rotation=0){let out={},eng=w.kind==='attack'?E.engagedTargets(s,{...u,zone:'board',originalId:u.type}):[],foot=w.aoe?new Set(pattern(u,w,rotation)):null;let all=[...s.units,...s.garrisons,...s.rws];let aoeEng=!foot||!eng.length||eng.some(t=>foot.has(E.key(t.q,t.r))&&E.hasTwinBusterLine(s,u,t,w));for(let h of Object.values(s.board)){let k=E.key(h.q,h.r),dist=E.distance(u,h);if(!dist|| (foot?!foot.has(k):dist>w.range))continue;let p=all.find(t=>t.q===h.q&&t.r===h.r);if(w.kind==='empty'&&(p||E.baseAt(h.q,h.r)))continue;if(E.baseAt(h.q,h.r))continue;if(p){if(w.kind.startsWith('ally')&&p.team!==u.team|| (w.kind.startsWith('enemy')||w.kind==='attack')&&p.team===u.team)continue;if(w.kind.endsWith('Unit')&&p.kind!=='unit'||w.kind==='allyGarrison'&&p.kind!=='garrison')continue;}else if(E.baseAt(h.q,h.r)&&w.kind!=='attack')continue;let clear=w.ignoreLos||(foot?E.hasTwinBusterLine(s,u,h,w):E.hasLineOfSight(s,u,h));out[k]=!clear?'blocked':eng.length&&(foot?!aoeEng:!eng.some(t=>t.q===h.q&&t.r===h.r))?'engaged':'green';}return out;}
function assessAll(s,u,w){if(!w.aoe)return assess(s,u,w);const priority={blocked:1,engaged:2,green:3},out={};for(let rot=0;rot<6;rot++){for(const [k,v] of Object.entries(assess(s,u,w,rot))){if(!out[k]||priority[v]>priority[out[k]])out[k]=v;}}return out;}
function terrainAccuracy(s,u,t){
 const attackerElevation=E.elevationAt(s,u.q,u.r),targetElevation=E.elevationAt(s,t.q,t.r),elevation=Math.sign(attackerElevation-targetElevation),attackerWater=E.terrainAt(s,u.q,u.r)==='water'?-1:0,targetWater=E.terrainAt(s,t.q,t.r)==='water'?-1:0;
 return {attackerElevation,targetElevation,elevation,attackerWater,targetWater,total:elevation+attackerWater+targetWater};
}
function rollPreview(s,u,t,w){
 const terrain=terrainAccuracy(s,u,t);
 if(w.id==='saturated-fire')return {...terrain,mode:'critical-only',minimum:9,critFloor:9,dice:5};
 if(w.kind!=='attack'||!Number.isFinite(w.strength))return {...terrain,mode:'no-roll'};
 const critFloor=u.type==='wing-zero-ew'?7:9,minimum=Math.min(critFloor,Math.max(2,4-terrain.total));
 return {...terrain,mode:'attack',minimum,critFloor,dice:w.strength};
}
function targets(s,u,w,zones=assessAll(s,u,w)){
 const all=[...s.units,...s.garrisons,...s.rws];
 return all.filter(t=>t.id!==u.id&&zones[E.key(t.q,t.r)]==='green'&&(w.kind==='attack'||w.kind.startsWith('enemy')?t.team!==u.team:w.kind.startsWith('ally')?t.team===u.team:false)).map(t=>({piece:t,distance:E.distance(u,t),...rollPreview(s,u,t,w)})).sort((a,b)=>Number(b.piece.kind==='unit')-Number(a.piece.kind==='unit')||a.distance-b.distance||a.piece.id-b.piece.id);
}
// Preview forced movement with the same directional/step functions as the main game.
function forcedEffect(w){
 if(w.preAttack==='pull1')return {type:'Pull',steps:1,timing:'Before attack',direct:0};
 if(w.critical==='push2')return {type:'Push',steps:2,timing:'On critical',direct:0};
 if(w.critical==='push1Slow')return {type:'Push',steps:1,timing:'On critical',direct:0};
 if(w.id==='hunters-edge')return {type:'Push',steps:2,timing:'Ability',direct:1};
 return null;
}
function forcedPaths(s,u,t,w){
 const effect=forcedEffect(w);if(!effect)return [];
 const point=p=>({q:p.q,r:p.r});const paths=[];
 const collideDamage=p=>p?.kind==='unit'&&D.units.find(d=>d.id===p.type)?.ignoreForcedCollisionDamage?0:2;
 function record(path,collision=null){const end=path[path.length-1],victim=collision?.unit||collision?.garrison;const targetDamage=collision?collideDamage(t):0;const otherDamage=victim?collideDamage(victim):0;paths.push({path,end,collision:collision?{q:collision.q,r:collision.r,reason:collision.reason,piece:victim||null,base:!!collision.base}:null,targetDamage,otherDamage,direct:effect.direct,after:effect.type==='Pull'?rollPreview(s,u,{...t,...end},w):null});}
 function walk(current,path,remaining){record(path);if(!remaining)return;
  // Rebuild moving piece occupancy so later steps cannot see the old position.
  const replace=arr=>arr.map(p=>p.id===t.id?current:p);
  const local={...s,units:replace(s.units),garrisons:replace(s.garrisons),rws:replace(s.rws)};
  const options=(effect.type==='Pull'?E.pullDirectionOptions:E.pushDirectionOptions)(local,u,current);
  for(const option of options){const step=E.forcedPushStep(local,current,option.direction);if(step.type==='collision')record(path,step);else if(step.type==='move')walk({...current,q:step.q,r:step.r},[...path,point(step)],remaining-1);}
 }
 walk({...t,zone:'board'},[point(t)],effect.steps);return paths;
}
root.LOS={allowedUnit,moves,makeState,pattern,assess,assessAll,terrainAccuracy,rollPreview,targets,forcedEffect,forcedPaths};if(typeof module!=='undefined')module.exports=root.LOS;})(typeof window!=='undefined'?window:globalThis);
