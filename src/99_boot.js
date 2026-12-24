/* ?test: no 3D, instant text and fades, for the automated story check */
if(/[?&]test\b/.test(location.search))window.__test=1;
titleScreen();
// build the world and bake its lighting while the title screen is up, so Begin is usually instant
// (signs and screens are painted with the game's own lettering, so give the fonts a moment to arrive first)
{const go=()=>{try{initWorld()}catch(e){console.error(e)}},F=document.fonts;Promise.race([F?Promise.all(['900 40px Anybody','600 20px "Atkinson Next"','700 20px "Atkinson Next"','20px VT323'].map(f=>F.load(f))).catch(()=>{}):0,new Promise(r=>setTimeout(r,2500))]).then(()=>setTimeout(go,120))}
window.__dbg={evalIn:c=>eval(c),getLoop,get G(){return G},get WD(){return WD},GATES,setQuality,get AU(){return AU},SETTINGS,phone,closePhone,sfx,initWorld,INTS,get baked(){return G.baked},get ready(){return G.ready},resumeGame,startPrologue,show,setBG,L,N,C,CH,charAct,WCH,INTS,get S(){return S},set S(v){S=v},hub,run,ROUTES,fresh,SC,scr,scLint,DAYS,BEATS,LEADS,MYST,CLUE,ACH,META,curBeat,isFree,spend,nextSlot,endDay,newDay,startBeat,beatStep,sceneReady,sceneWhy,hangMenu,leadStart,solveMyst,placeChars,spotIn,WHERE,mapOpen,endingKey,finishEnding,ROM,meet,adv,ev,Q:()=>Q,next,tapBox,WD,G,teleport,teleportArea,AREAS,phone,newScenes,objective,doInteract,interactCheck,candidates,worldLive,fullSVG,heightAt,blockedAt,levelOf};
