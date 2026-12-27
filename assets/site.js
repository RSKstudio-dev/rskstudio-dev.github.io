
/* LAUNCH: set to true when the itch.io plugin pages are public */
const RSK_ITCH_LIVE=false;
const PLUGINS=[{id:'supertool',url:'https://rsk-studio.itch.io/rsk-supertool',thumb:'/thumbnails/rsk_supertool.jpg',name:'RSK_SuperTool',ver:'v19.1',cat:{en:'Ultra Premium UI Editor',es:'Editor de UI Ultra Premium'},desc:{en:'The central UI customization system.',es:'El sistema central de personalización de interfaz.'},compat:['browser'],badge:'NEW',cmds:['RSKSuperTool OpenEditor']},{id:'zoomstudio',url:'https://rsk-studio.itch.io/rsk-zoom-studio',thumb:'/thumbnails/rsk_zoom_studio.jpg',name:'RSK_ZoomStudio',ver:'v10.6.5',cat:{en:'True Perspective & Mode7',es:'Perspectiva Real & Mode7'},desc:{en:'True HD-2D perspective view.',es:'Vista HD-2D con perspectiva real.'},compat:['vistella','joiplay','maldives','browser'],badge:'NEW',cmds:[]},{id:'atmosphere',url:'https://rsk-studio.itch.io/rsk-atmosphere-studio',thumb:'/thumbnails/rsk_atmosphere_studio.jpg',name:'RSK_AtmosphereStudio',ver:'v25.4',cat:{en:'Lights, Post-FX & Weather',es:'Luces, Post-FX y Clima'},desc:{en:'Comprehensive visual effects layer.',es:'Capa de efectos visuales integral.'},compat:['vistella','joiplay','maldives','browser'],cmds:[]},{id:'battlestudio',url:'https://rsk-studio.itch.io/rsk-battle-studio',thumb:'/thumbnails/rsk_battle_studio.jpg',name:'RSK_BattleStudio',ver:'v15.0',cat:{en:'Cinematic Action Battle System',es:'Sistema de Batalla Cinematográfico'},desc:{en:'Console-quality battle visuals.',es:'Visuales de batalla de calidad consola.'},compat:['vistella','browser'],badge:'NEW',cmds:[]},{id:'tbsstudio',url:'https://rsk-studio.itch.io/rsk-tbs-studio',thumb:'/thumbnails/rsk_tbs_studio.jpg',pack:'tbs',name:'RSK_TBSStudio',ver:'v2.0.2',cat:{en:'Tactical Battle System',es:'Sistema de Batalla Táctica'},desc:{en:'Full tactical grid combat system.',es:'Sistema completo de combate táctico.'},compat:['browser'],badge:'NEW',cmds:[]},{id:'nature',url:'https://rsk-studio.itch.io/rsk-nature-studio',thumb:'/thumbnails/rsk_nature_studio.jpg',name:'RSK_NatureStudio',ver:'v10.0',cat:{en:'Environmental Effects & Flora',es:'Efectos Ambientales y Flora'},desc:{en:'Environmental animation system.',es:'Sistema de animación ambiental.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'movement',url:'https://rsk-studio.itch.io/rsk-movement-studio',thumb:'/thumbnails/rsk_movement_studio.jpg',name:'RSK_MovementStudio',ver:'v10.5.4',cat:{en:'Pro Motion FX & Advanced Movement',es:'FX de Movimiento Pro'},desc:{en:'Advanced character movement.',es:'Movimiento avanzado de personajes.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'seamless',url:'https://rsk-studio.itch.io/rsk-seamless-world',thumb:'/thumbnails/rsk_seameless_world.jpg',name:'RSK_SeamlessWorld',ver:'v14.6',cat:{en:'Continuous Map System',es:'Sistema de Mapa Continuo'},desc:{en:'Infinite seamless world system.',es:'Sistema de mundo continuo infinito.'},compat:['joiplay','maldives','browser','vistella'],cmds:[]},{id:'soundstudio',url:'https://rsk-studio.itch.io/rsk-sound-studio',thumb:'/thumbnails/rsk_sound_studio.jpg',name:'RSK_SoundStudio',ver:'v6.1',cat:{en:'Immersive Multi-Channel Audio',es:'Audio Multi-Canal Inmersivo'},desc:{en:'Professional multi-channel audio mixer.',es:'Mezclador de audio multi-canal profesional.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'minimapstudio',url:'https://rsk-studio.itch.io/rsk-minimap-studio',thumb:'/thumbnails/rsk_minimap_studio.jpg',name:'RSK_MinimapStudio',ver:'v8.0.0',cat:{en:'Minimap & Navigation PRO',es:'Minimapa y Navegación PRO'},desc:{en:'Advanced real-tile minimap.',es:'Minimapa avanzado de tiles reales.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'puzzlestudio',url:'https://rsk-studio.itch.io/rsk-puzzle-studio',thumb:'/thumbnails/rsk_puzzle_studio.jpg',name:'RSK_PuzzleStudio',ver:'v5.1.0',cat:{en:'Push/Pull Puzzle Engine',es:'Motor de Puzzles Empujar/Tirar'},desc:{en:'Complete puzzle mechanics engine.',es:'Motor completo de mecánicas de puzzle.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'harveststudio',url:'https://rsk-studio.itch.io/rsk-harvest-studio',thumb:'/thumbnails/rsk_harvest_studio.jpg',name:'RSK_HarvestStudio',ver:'v6.2.1',cat:{en:'Harvest, Fishing & Garden System',es:'Sistema de Recolección, Pesca y Jardín'},desc:{en:'Complete gathering, fishing and farming.',es:'Sistema completo de recolección, pesca y agricultura.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'bubblestudio',url:'https://rsk-studio.itch.io/rsk-bubble-studio',thumb:'/thumbnails/rsk_bubble_studio.jpg',name:'RSK_BubbleStudio',ver:'v7.0.0',cat:{en:'Dialogue Bubbles & Bust PRO',es:'Burbujas de Diálogo y Bust PRO'},desc:{en:'Advanced dialogue bubble system.',es:'Sistema avanzado de burbujas de diálogo.'},compat:['joiplay','maldives','browser','vistella'],cmds:[]},{id:'gamepadstudio',url:'https://rsk-studio.itch.io/rsk-gamepad-studio',thumb:'/thumbnails/rsk_gamepad_studio.jpg',name:'RSK_GamepadStudio',ver:'v7.4',cat:{en:'Ultimate Gamepad & Virtual Controls',es:'Mando Definitivo y Controles Virtuales'},desc:{en:'Complete input management system.',es:'Sistema completo de gestión de entrada.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'mountstudio',url:'https://rsk-studio.itch.io/rsk-mount-studio',thumb:'/thumbnails/rsk_mount_studio.jpg',name:'RSK_MountStudio',ver:'v3.5.0',cat:{en:'Vehicle & Mount System',es:'Sistema de Vehículos y Monturas'},desc:{en:'Complete mount and vehicle system.',es:'Sistema completo de monturas y vehículos.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'jumpstudio',url:'https://rsk-studio.itch.io/rsk-jump-studio',thumb:'/thumbnails/rsk_jump_studio.jpg',name:'RSK_JumpStudio',ver:'v3.8.2',cat:{en:'Professional Jump & Platforming',es:'Salto Profesional y Plataformas'},desc:{en:'Professional 2-tile jump system.',es:'Sistema de salto profesional de 2 tiles.'},compat:['joiplay','maldives','browser'],cmds:[]},{id:'titlestyle',url:'https://rsk-studio.itch.io/rsk-title-studio',thumb:'/thumbnails/rsk_title_studio.jpg',name:'RSK_TitleStudio',ver:'v3.2.3',cat:{en:'Advanced Title Screen Editor',es:'Editor Avanzado de Pantalla de Título'},desc:{en:'Complete visual title screen editor.',es:'Editor visual completo de pantalla de título.'},compat:['joiplay','maldives','browser','vistella'],badge:'NEW',cmds:[]},{id:'splashscreen',url:'https://rsk-studio.itch.io/rsk-official-splashcreen',thumb:'/thumbnails/rsk_splash_screen.jpg',name:'RSK_SplashScreen',ver:'v3.2.0',cat:{en:'Cinematic Intro',es:'Intro Cinemática'},desc:{en:'Premium 3D cinematic intro.',es:'Intro cinemática 3D premium.'},compat:['joiplay','maldives','browser','vistella'],badge:'FREE',cmds:[]},{id:'interaction',url:'https://rsk-studio.itch.io/rsk-interaction-studio',thumb:'/thumbnails/rsk_interaction_studio.jpg',name:'RSK_InteractionStudio',ver:'v2.1.0',cat:{en:'NPC AI & Behavior Engine',es:'Motor de IA y Comportamiento de NPCs'},desc:{en:'Advanced NPC AI system.',es:'Sistema avanzado de IA para NPCs.'},compat:['joiplay','maldives','browser','vistella'],badge:'NEW',cmds:[]},{id:'i18n',url:'https://rsk-studio.itch.io/rsk-i18n-core',thumb:'/thumbnails/rsk_i18n_core.jpg',name:'RSK_I18N_Core',ver:'v2.4.0',cat:{en:'Universal Localization Engine',es:'Motor de Localización Universal'},desc:{en:'Universal localization system.',es:'Sistema de localización universal.'},compat:['joiplay','maldives','browser','vistella'],badge:'FREE',cmds:[]},{id:'tbshud',url:'https://rsk-studio.itch.io/rsk-tbs-studio',thumb:'/thumbnails/rsk_tbs_hud.jpg',pack:'tbs',name:'RSK_TBS_HUD',ver:'v1.7.0',cat:{en:'TBS Battle HUD System',es:'Sistema HUD de Batalla TBS'},desc:{en:'Complete tactical battle HUD.',es:'HUD de batalla táctico completo.'},compat:['joiplay','maldives','browser','vistella'],badge:'NEW',cmds:[]},{id:'parallaxstudio',url:'https://rsk-studio.itch.io/rsk-parallax-studio',thumb:'/thumbnails/rsk_parallax_studio.jpg',pack:'standalone',name:'RSK_ParallaxStudio',ver:'v1.0',cat:{en:'Live Parallax Map Editor',es:'Editor de Mapas Parallax en Vivo'},desc:{en:'Live in-game parallax layer editor with collision mapping.',es:'Editor de capas parallax en tiempo real con mapeo de colisiones.'},compat:['joiplay','maldives','browser','vistella'],badge:'FREE',cmds:['SetParallaxLayer','RemoveParallaxLayer','ClearAllParallax','SetCollision']}];
const CL_DATA=[{name:'RSK Studio Launcher',ver:'v1.3.0',en:'New interface — redesigned home, project, library and license screens, plugin detail cards, welcome guide, 11 languages, full gamepad and keyboard navigation with on-screen keyboard, performance mode.',es:'Interfaz nueva — inicio, proyecto, biblioteca y licencia rediseñados, fichas de plugin, guía de bienvenida, 11 idiomas, navegación completa con mando y teclado con teclado en pantalla, modo rendimiento.'},{name:'RSK_SuperTool',ver:'v17.9',en:'Ultra Premium UI Editor — Photoshop-style editor, Cursor PRO+, Pro Text System, Apply-to-All, Custom HUD, 11-language UI.',es:'Editor de UI Ultra Premium — Editor estilo Photoshop, Cursor PRO+, Sistema de Texto Pro, Aplicar a Todos, HUD personalizado, UI en 11 idiomas.'},{name:'RSK_ZoomStudio',ver:'v10.6.5',en:'True Perspective Mode7 — Billboard anti-vibration pixel-snapping, Y-speed compensation, cinema-grade 151-tap Poisson DoF blur.',es:'Perspectiva Mode7 Real — Anti-vibración billboard, compensación velocidad Y, DoF Poisson 151 taps.'},{name:'RSK_AtmosphereStudio',ver:'v24.7',en:'Lights, Post-FX & Weather — Animated lights, post-processing, procedural textures, day/night cycle, ground effects, ambient audio.',es:'Luces, Post-FX y Clima — Luces animadas, post-procesado, texturas procedurales, ciclo día/noche, efectos de suelo.'},{name:'RSK_BattleStudio',ver:'v14.1',en:'Cinematic Action Battle System — Procedural actor card HUD, pixel-perfect rendering, advanced camera, combo system.',es:'Sistema de Batalla Cinematográfico — HUD con tarjetas procedurales, renderizado pixel-perfect, cámara avanzada.'},{name:'RSK_TBSStudio',ver:'v1.0.0',en:'Tactical Battle System — Grid-based turn-based combat, 4-pattern enemy AI, AoE skills, terrain bonuses. NEW PLUGIN.',es:'Sistema de Batalla Táctica — Combate por turnos en cuadrícula, IA enemiga con 4 patrones. PLUGIN NUEVO.'},{name:'RSK_NatureStudio',ver:'v10.0',en:'Environmental Effects & Flora — Water waves, wind physics, 6 flora types, water reflections, GPU vertex skew.',es:'Efectos Ambientales y Flora — Olas de agua, física del viento, 6 tipos de flora, reflejos de agua.'},{name:'RSK_MovementStudio',ver:'v10.5.2',en:'Pro Motion FX — Walk bobbing, inertia, dynamic leaning, stretch & squash, motion blur, look-ahead camera.',es:'FX de Movimiento Pro — Balanceo, inercia, inclinación dinámica, stretch & squash, desenfoque, cámara look-ahead.'},{name:'RSK_SeamlessWorld',ver:'v14.4',en:'Continuous Map System — Ultra-fluid transitions, diagonal ghost maps, follower fix, 100% JoiPlay/Mobile/Browser.',es:'Sistema de Mapa Continuo — Transiciones ultra-fluidas, mapas fantasma diagonales, 100% JoiPlay/Móvil/Navegador.'},{name:'RSK_SoundStudio',ver:'v5.0',en:'Multi-Channel Audio Mixer — 6 simultaneous BGM channels, occlusion filter, positional audio, crossfade.',es:'Mezclador de Audio Multi-Canal — 6 canales BGM simultáneos, filtro de oclusión, audio posicional.'},{name:'RSK_MinimapStudio',ver:'v8.0.0',en:'Minimap & Navigation PRO — Real-tile rendering, world map, NPC/enemy auto-markers, fog-of-war, waypoints.',es:'Minimapa y Navegación PRO — Tiles reales, mapa del mundo, marcadores auto NPCs/enemigos, niebla de guerra.'},{name:'RSK_PuzzleStudio',ver:'v5.1.0',en:'Push/Pull Puzzle Engine — Lift & Throw, teleport tiles, undo system, magnets, ice slide physics.',es:'Motor de Puzzles — Levantar y Lanzar, tiles teleportadores, sistema deshacer, imanes, física hielo.'},{name:'RSK_HarvestStudio',ver:'v6.2.1',en:'Harvest, Fishing & Garden — Region gathering, tension-based fishing, 4-phase crops, tool upgrades.',es:'Recolección, Pesca y Jardín — Recolección por región, minijuego de pesca por tensión, cultivos 4 fases.'},{name:'RSK_BubbleStudio',ver:'v4.5.1',en:'Dialogue Bubbles & Bust PRO — Custom styles, particles, voice synthesis, loot popups, in-bubble choices.',es:'Burbujas de Diálogo y Bust PRO — Estilos personalizados, partículas, síntesis de voz, popups de botín.'},{name:'RSK_GamepadStudio',ver:'v7.3',en:'Ultimate Gamepad & Virtual Controls — Virtual pad, brand auto-detection, Cursor Studio 12 presets, haptic vibration.',es:'Mando Definitivo — Gamepad virtual, detección automática de marca, Cursor Studio 12 presets, vibración háptica.'},{name:'RSK_MountStudio',ver:'v3.5.0',en:'Vehicle & Mount System — Embedded sprites, item binding, free spawning, PIXI composite layers, aerial mounts.',es:'Sistema de Monturas — Sprites integrados, vinculación de objetos, spawn libre, capas PIXI, monturas aéreas.'},{name:'RSK_JumpStudio',ver:'v3.8.0',en:'Professional Jump — 2-tile jumps, 5 arc presets, follower sync, void-out system, shadow system.',es:'Salto Profesional — Saltos de 2 tiles, 5 presets de arco, sincronización seguidores, sistema void-out.'},{name:'RSK_TitleStudio',ver:'v2.1.0',en:'Advanced Title Screen — Infinite parallax layers, 16+ particle types, video BG, sprite buttons, idle/attract mode.',es:'Pantalla de Título — Capas parallax infinitas, 16+ tipos partículas, video BG, botones sprite.'},{name:'RSK_SplashScreen',ver:'v3.1.0',en:'Cinematic Intro — 3D hexagon logo, materialization, shockwave, god rays, extreme glitch FX, voice synthesis.',es:'Intro Cinemática — Logo hexagonal 3D, materialización, shockwave, rayos de dios, FX glitch, síntesis de voz.'},{name:'RSK_InteractionStudio',ver:'v2.1.0',en:'NPC AI & Behavior — State machines, 24h schedules, vision cones, patrol routes, chase/flee/follow AI.',es:'Motor de IA de NPCs — Máquinas de estado, horarios 24h, conos de visión, rutas de patrulla.'},{name:'RSK_I18N_Core',ver:'v2.3.5',en:'Localization Engine — 11 languages, AI-powered translation, auto database translation, flag screen, live switching.',es:'Motor de Localización — 11 idiomas, traducción IA, traducción automática BD, pantalla de banderas.'},{name:'RSK_TBS_HUD',ver:'v1.0.0',en:'TBS Battle HUD — Unit stats, HP/MP bars, action menus, battle forecasts, terrain info, danger zones.',es:'HUD de Batalla TBS — Stats de unidad, barras HP/MP, menús de acción, previsiones de combate.'},{name:'RSK_License',ver:'v2.1.0',en:'License Management — HMAC-signed .dat, Steam auto-detection, online validation, offline manual keys.',es:'Gestión de Licencias — .dat firmado con HMAC, detección automática Steam, validación online.'},{name:'RSK_ParallaxStudio',ver:'v1.0',en:'Live Parallax Map Editor — In-game visual editor, up to 16 layers, tile-based collision mapping, grid snapping. FREE PLUGIN.',es:'Editor de Mapas Parallax — Editor visual en juego, hasta 16 capas, mapeo de colisiones por tile, snap a cuadrícula. PLUGIN GRATIS.'}];
let lang='en';let curTab='hero';let curFilter='all';
const TAB_LABELS={hero:{en:'Home',es:'Inicio'},plugins:{en:'Plugins',es:'Plugins'},qs:{en:'Quick Start',es:'Inicio Rápido'},compat:{en:'Compatibility',es:'Compatibilidad'},lic:{en:'License',es:'Licencia'},cl:{en:'Versions',es:'Versiones'},faq:{en:'FAQ',es:'FAQ'},sup:{en:'Support',es:'Soporte'}};
function updateTabLabels(){Object.keys(TAB_LABELS).forEach(id=>{const btn=document.getElementById('tnav-'+id);if(btn){const lbl=btn.querySelector('.tab-lbl');if(lbl)lbl.textContent=TAB_LABELS[id][lang];}});var si=document.getElementById('plugin-search');if(si)si.placeholder=si.getAttribute('data-ph-'+lang)||'';}
var searchTerm='';
function searchPlugins(val){searchTerm=val.toLowerCase();buildPlugins();}
function setLang(l){lang=l;document.body.classList.toggle('es',l==='es');document.getElementById('lbtn-en').classList.toggle('on',l==='en');document.getElementById('lbtn-es').classList.toggle('on',l==='es');updateTabLabels();buildPlugins();buildChangelog();buildCompatTable();}
function openTab(id){document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('on'));document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('on'));document.getElementById('tab-'+id).classList.add('on');document.getElementById('tnav-'+id).classList.add('on');curTab=id;window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>{document.querySelectorAll('#tab-'+id+' .rev').forEach(el=>{observer.observe(el);});},50);}
function compatBadges(compat){return compat.map(c=>{if(c==='joiplay')return'<span class="ct ct-j" data-tip="Compatible with Android, JoiPlay & MalDives">Android / JoiPlay / MalDives</span>';if(c==='maldives')return'';if(c==='browser')return'<span class="ct ct-b" data-tip="Works in Browser & NW.js desktop">Browser</span>';if(c==='vistella')return'<span class="ct ct-vs" data-tip="VisuStella Core Engine compatible">VisuStella</span>';return'';}).join('');}
/* mobile: plugins grouped in swipeable rows; filters and search only hide cards/groups */
const RSK_PGROUPS=[
 {en:'World & visuals',es:'Mundo y visuales',ids:['zoomstudio','atmosphere','nature','seamless','parallaxstudio','minimapstudio']},
 {en:'Battle',es:'Batalla',ids:['battlestudio','tbsstudio','tbshud']},
 {en:'Gameplay',es:'Jugabilidad',ids:['movement','jumpstudio','mountstudio','puzzlestudio','harveststudio','interaction','gamepadstudio']},
 {en:'UI, story & presentation',es:'Interfaz, historia y presentación',ids:['supertool','bubblestudio','titlestyle','splashscreen','soundstudio','i18n']}];
(function(){if(!window.matchMedia)return;var mq=matchMedia('(max-width:700px)');var f=function(){if(document.getElementById('pgrid'))buildPlugins();if(document.getElementById('cl-list'))buildChangelog();if(document.getElementById('compat-grid'))buildCompatTable();};mq.addEventListener?mq.addEventListener('change',f):mq.addListener(f);})();
function buildPlugins(){const grid=document.getElementById('pgrid');if(!grid)return;var filtered=getFiltered();if(searchTerm){filtered=filtered.filter(p=>p.name.toLowerCase().includes(searchTerm)||p.cat.en.toLowerCase().includes(searchTerm)||p.cat.es.toLowerCase().includes(searchTerm));}const card=(p)=>{const tbs=p.pack==='tbs';const andr=p.compat.includes('joiplay')||p.compat.includes('maldives');const vs=p.compat.includes('vistella');
const badge=p.badge?'<span class="pc-badge'+(p.badge==='FREE'?' free':'')+'">'+(p.badge==='FREE'?(lang==='es'?'Gratis':'Free'):(lang==='es'?'Nuevo':'New'))+'</span>':'';
const tags=(tbs?'<span class="pc-tag tbs">'+(lang==='es'?'Requiere TBS Studio':'Needs TBS Studio')+'</span>':'')+(andr?'<span class="pc-tag ok">✓ Android</span>':'')+(vs?'<span class="pc-tag ok">✓ VisuStella</span>':'');
const live=RSK_ITCH_LIVE&&p.url;const open=live?'<a href="'+p.url+'" target="_blank" rel="noopener" class="p-card-link pc" id="p-'+p.id+'">':'<div class="pc" id="p-'+p.id+'">',close=live?'</a>':'</div>';
return open+(p.thumb?'<img class="pc-img" src="'+p.thumb+'" alt="" loading="lazy" width="816" height="648">':'')+'<div class="pc-b"><div class="pc-top"><span class="pc-n">'+rskPretty(p.name)+'</span>'+badge+'<span class="pc-v">'+p.ver+'</span></div><span class="pc-cat">'+p.cat[lang]+'</span><code class="pc-code">'+p.name+'</code>'+(tags?'<div class="pc-tags">'+tags+'</div>':'')+'</div>'+close;};
const grouped=window.matchMedia&&matchMedia('(max-width:700px)').matches;
grid.classList.toggle('pg-groups',grouped);
if(grouped){const byId={};filtered.forEach(p=>byId[p.id]=p);
grid.innerHTML=RSK_PGROUPS.map(g=>{const ps=g.ids.map(id=>byId[id]).filter(Boolean);if(!ps.length)return '';return '<section class="pg-g"><h3 class="pg-h">'+g[lang]+' <span>'+ps.length+'</span></h3><div class="pg-row">'+ps.map(card).join('')+'</div></section>';}).join('');}
else grid.innerHTML=filtered.map(card).join('');
if(!filtered.length)grid.innerHTML='<p class="pg-none">'+(lang==='es'?'Ningún plugin coincide con la búsqueda.':'No plugin matches your search.')+'</p>';grid.querySelectorAll('.rev').forEach(el=>observer.observe(el));}
function toggleCard(btn){const body=btn.nextElementSibling;const open=btn.classList.toggle('open');body.classList.toggle('vis',open);}
function filterPlugins(btn,filter){document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('on'));btn.classList.add('on');curFilter=filter;buildPlugins();}
function getFiltered(){if(curFilter==='all')return PLUGINS;if(curFilter==='suite')return PLUGINS.filter(p=>p.pack!=='standalone');if(curFilter==='tbs')return PLUGINS.filter(p=>p.pack==='tbs');if(curFilter==='standalone')return PLUGINS.filter(p=>p.badge==='FREE');return PLUGINS.filter(p=>p.compat.includes(curFilter));}
function rskPretty(n){return n.replace(/^RSK_/,'').replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g,'$1 $2');}
function buildChangelog(){var list=document.getElementById('cl-list'),feat=document.getElementById('vx-feat');if(!list)return;
var L=CL_DATA.find(function(c){return /Launcher/.test(c.name)});
if(feat&&L)feat.innerHTML='<img src="/logo-128.png" alt="" width="56" height="56"><div><div class="vx-ft"><span class="vx-n">'+L.name+'</span><span class="vx-v">'+L.ver+'</span></div><p>'+L[lang]+'</p></div>';
var vcard=function(p){var c=CL_DATA.find(function(x){return x.name===p.name&&x.ver===p.ver});var note=c?c[lang]:p.desc[lang];note=note.replace(/^[^—]*—\s*/,'');
var live=RSK_ITCH_LIVE&&p.url;return (live?'<a class="vx-card" href="'+p.url+'" target="_blank" rel="noopener">':'<div class="vx-card">')+'<img loading="lazy" src="'+p.thumb+'" alt=""><div class="vx-b"><div class="vx-ft"><span class="vx-n">'+rskPretty(p.name)+'</span><span class="vx-v">'+p.ver+'</span></div><span class="vx-cat">'+p.cat[lang]+'</span><span class="vx-note">'+note+'</span></div>'+(live?'</a>':'</div>');};
var mob=window.matchMedia&&matchMedia('(max-width:700px)').matches;list.classList.toggle('pg-groups',!!mob);
if(mob){var byId={};PLUGINS.forEach(function(p){byId[p.id]=p});list.innerHTML=RSK_PGROUPS.map(function(g){var ps=g.ids.map(function(id){return byId[id]}).filter(Boolean);if(!ps.length)return '';return '<section class="pg-g"><h3 class="pg-h">'+g[lang]+' <span>'+ps.length+'</span></h3><div class="pg-row">'+ps.map(vcard).join('')+'</div></section>';}).join('');}
else list.innerHTML=PLUGINS.map(vcard).join('');}
var CX_F='all';
function buildCompatTable(){var grid=document.getElementById('compat-grid');if(!grid)return;var es=lang==='es',N=PLUGINS.length;
var and=function(p){return p.compat.includes('joiplay')||p.compat.includes('maldives')},vs=function(p){return p.compat.includes('vistella')};
var nA=PLUGINS.filter(and).length,nV=PLUGINS.filter(vs).length,nB=PLUGINS.filter(function(p){return p.compat.includes('browser')}).length;
var sum=document.getElementById('cx-sum');if(sum)sum.innerHTML=[[nB,es?'PC (NW.js) y navegador':'PC (NW.js) and browser'],[nA,'Android · JoiPlay · MalDives']].map(function(t){return '<div class="cx-t"><span class="cx-num">'+t[0]+'<small>/'+N+'</small></span><span class="cx-lab">'+t[1]+'</span></div>'}).join('');
var pill=function(ok,txt){return '<span class="cx-p'+(ok?' ok':'')+'">'+(ok?'✓ ':'')+txt+'</span>'};
var keep=function(p){return CX_F==='all'||(CX_F==='android'?and(p):vs(p))};
var row=function(p){return '<div class="cx-row"><div class="cx-name"><span class="cx-n">'+rskPretty(p.name)+'</span><code>'+p.name+'</code></div><div class="cx-ps">'+pill(and(p),'Android')+(vs(p)?pill(true,'VisuStella'):'')+'</div></div>';};
var mob=window.matchMedia&&matchMedia('(max-width:700px)').matches;grid.classList.toggle('cx-groups',!!mob);
if(mob){var byId={};PLUGINS.forEach(function(p){byId[p.id]=p});
grid.innerHTML='<div class="cx-gr">'+RSK_PGROUPS.map(function(g){var ps=g.ids.map(function(id){return byId[id]}).filter(function(p){return p&&keep(p)});if(!ps.length)return '';return '<section class="cx-gc"><h3 class="pg-h">'+g[lang]+' <span>'+ps.length+'</span></h3>'+ps.map(row).join('')+'</section>';}).join('')+'</div>';
var gr=grid.firstChild;if(gr)gr.scrollLeft=0;return;}
grid.innerHTML=PLUGINS.filter(keep).map(row).join('');}
document.addEventListener('click',function(e){var b=e.target.closest('.cx-f');if(!b)return;CX_F=b.dataset.f;document.querySelectorAll('.cx-f').forEach(function(x){x.classList.toggle('on',x===b)});buildCompatTable();});
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target);}});},{threshold:0.08});
document.querySelectorAll('.rev').forEach(el=>observer.observe(el));
buildPlugins();buildChangelog();buildCompatTable();updateTabLabels();
(function(){var h=location.hash&&document.getElementById(location.hash.slice(1));if(h&&h.classList.contains('pc')){h.classList.add('pc-hit');setTimeout(function(){h.scrollIntoView({block:'center',inline:'center'})},60);}})();
(function(){if(window.innerWidth<=700){var d=document.getElementById('cp-detail');var a=document.querySelector('.cp-arr');if(d)d.style.display='none';if(a)a.style.transform='rotate(0)';}})();
function updateFilterCounts(){var suiteN=PLUGINS.filter(function(p){return p.pack!=='standalone';}).length;var tbsN=PLUGINS.filter(function(p){return p.pack==='tbs';}).length;["all","joiplay","browser","maldives","vistella"].forEach(function(f){var n=f==="all"?PLUGINS.length:PLUGINS.filter(function(p){return p.compat.includes(f);}).length;["fc-"+f+"-en","fc-"+f+"-es","fc-"+f].forEach(function(id){var el=document.getElementById(id);if(el)el.textContent=n;});});var elS=document.getElementById("fc-suite");if(elS)elS.textContent=suiteN;var elT=document.getElementById("fc-tbs");if(elT)elT.textContent=tbsN;var standaloneN=PLUGINS.filter(function(p){return p.badge==='FREE';}).length;var elSt=document.getElementById("fc-standalone");if(elSt)elSt.textContent=standaloneN;}updateFilterCounts();
(function(){var c=document.getElementById("hero-canvas");if(!c)return;var ctx=c.getContext("2d");var pts=[];function resize(){c.width=c.offsetWidth;c.height=c.offsetHeight;}function mk(){return{x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*2+.5,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,a:Math.random()*Math.PI*2};}resize();window.addEventListener("resize",resize);for(var i=0;i<80;i++)pts.push(mk());function draw(){ctx.clearRect(0,0,c.width,c.height);for(var i=0;i<pts.length;i++){var p=pts[i];p.x+=p.vx;p.y+=p.vy;p.a+=.008;if(p.x<0)p.x=c.width;if(p.x>c.width)p.x=0;if(p.y<0)p.y=c.height;if(p.y>c.height)p.y=0;var alpha=0.15+0.25*Math.abs(Math.sin(p.a));ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(0,229,255,"+alpha+")";ctx.fill();}requestAnimationFrame(draw);}draw();})();
(function(){var bar=document.getElementById("loading-bar");var w=0;var iv=setInterval(function(){w+=Math.random()*18;if(w>85)w=85;bar.style.width=w+"%";},120);window.addEventListener("load",function(){clearInterval(iv);bar.style.width="100%";setTimeout(function(){bar.classList.add("done");},400);});})();
function toggleFaq(btn){btn.classList.toggle("open");btn.nextElementSibling.classList.toggle("vis");}
function animateCounters(){document.querySelectorAll(".stat-n[data-target]").forEach(function(el){var t=parseInt(el.getAttribute("data-target")),c=0;el.textContent=0;var iv=setInterval(function(){c++;el.textContent=c;if(c>=t)clearInterval(iv);},1000/t);});}var _sA=false,_sO=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting&&!_sA){_sA=true;animateCounters();_sO.disconnect();}});});var _sE=document.querySelector(".hero-stats");if(_sE)_sO.observe(_sE);
function toggleTheme(){document.body.classList.toggle('light');var isLight=document.body.classList.contains('light');localStorage.setItem('rsk-theme',isLight?'light':'dark');}
(function(){var saved=localStorage.getItem('rsk-theme');if(saved==='light')document.body.classList.add('light');})();
(function(){var bc=document.getElementById("banner-particles");if(!bc)return;var bctx=bc.getContext("2d");var bpts=[];function bresize(){var wrap=bc.parentElement;bc.width=wrap.offsetWidth;bc.height=wrap.offsetHeight;}function bmk(){return{x:Math.random()*bc.width,y:Math.random()*bc.height,r:Math.random()*1.5+.3,vx:(Math.random()-.5)*.15,vy:(Math.random()-.5)*.15,a:Math.random()*Math.PI*2};}bresize();window.addEventListener("resize",bresize);for(var i=0;i<30;i++)bpts.push(bmk());function bdraw(){bctx.clearRect(0,0,bc.width,bc.height);bpts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.a+=.01;if(p.x<-5)p.x=bc.width+5;if(p.x>bc.width+5)p.x=-5;if(p.y<-5)p.y=bc.height+5;if(p.y>bc.height+5)p.y=-5;var alpha=0.2+0.3*Math.abs(Math.sin(p.a));bctx.beginPath();bctx.arc(p.x,p.y,p.r,0,Math.PI*2);bctx.fillStyle="rgba(0,229,255,"+alpha+")";bctx.fill();});requestAnimationFrame(bdraw);}bdraw();})();

function lxPick(i){var b=document.querySelectorAll('.lx-shot');b.forEach(function(x,k){x.classList.toggle('on',k===i);});var img=document.getElementById('lx-big');img.src=b[i].querySelector('img').src;img.style.animation='none';void img.offsetWidth;img.style.animation='';}

;

/* Shorts: paste the ID from each link (youtube.com/shorts/ID) and a short title. Empty list = section hidden. */
/* Tutorials (horizontal videos): youtube.com/watch?v=ID */
const RSK_TUTORIALS=[
  {id:'Q-PKIElaDB0',tag:{en:'Quick look',es:'Vistazo rápido'},title:{en:'Speech bubbles and dialogue scenes in RPG Maker MZ',es:'Bocadillos y escenas de diálogo en RPG Maker MZ'}},
  {id:'-RycfvxkT0Y',tag:{en:'Quick look',es:'Vistazo rápido'},title:{en:'Echo, positional audio and 8 channels in RPG Maker MZ',es:'Eco, audio posicional y 8 canales en RPG Maker MZ'}},
  {id:'fXLonS2AmBw',tag:{en:'Quick look',es:'Vistazo rápido'},title:{en:'Day, night and weather in RPG Maker MZ',es:'Día, noche y clima en RPG Maker MZ'}},
];
const RSK_SHORTS=[
  {id:'KDrk8GGU8bo',title:'Turn-based battles in 3D'},
  {id:'LQf3DGj7iN4',title:'RPG Maker MZ as a 3D FPS'},
  {id:'9bbk9nnhls0',title:'Would you play this?'},
  {id:'ZTYGDTrgy7k',title:'Building 3D maps in RPG Maker MZ'},
];
(function(){
  const box=document.getElementById('sh-tuts'), sec=document.getElementById('shorts');
  if(!box||!RSK_TUTORIALS.length) return;
  sec.hidden=false;
  const multi=RSK_TUTORIALS.length>1; if(multi) box.classList.add('multi');
  for(const v of RSK_TUTORIALS){
    const b=document.createElement('button'); b.className='sh-tut'; b.type='button';
    b.setAttribute('aria-label','Play: '+v.title.en);
    b.innerHTML='<img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v.id+'/maxresdefault.jpg" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg\'">'+
      '<span class="sh-play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>'+
      (multi?'':'<span class="sh-tcap"><em><span data-l="en">'+v.tag.en+'</span><span data-l="es">'+v.tag.es+'</span></em><b><span data-l="en">'+v.title.en+'</span><span data-l="es">'+v.title.es+'</span></b></span>');
    b.addEventListener('click',()=>{ if(b.querySelector('iframe')) return;
      const f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&playsinline=1&rel=0';
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; f.title=v.title.en; b.appendChild(f); });
    if(!multi){ box.appendChild(b); continue; }
    const it=document.createElement('div'); it.className='sh-titem'; it.appendChild(b);
    const cap=document.createElement('div'); cap.className='sh-tcap';
    cap.innerHTML='<em><span data-l="en">'+v.tag.en+'</span><span data-l="es">'+v.tag.es+'</span></em><b><span data-l="en">'+v.title.en+'</span><span data-l="es">'+v.title.es+'</span></b>';
    it.appendChild(cap); box.appendChild(it);
  }
})();
(function(){
  const row=document.getElementById('sh-row'), sec=document.getElementById('shorts');
  if(!row||!RSK_SHORTS.length) return;
  sec.hidden=false;
  for(const v of RSK_SHORTS){
    const b=document.createElement('button'); b.className='sh-card'; b.type='button';
    b.setAttribute('aria-label','Play: '+v.title);
    b.innerHTML='<img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v.id+'/oar2.jpg" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg\'">'+
      '<span class="sh-play"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>';
    b.addEventListener('click',()=>{ if(b.querySelector('iframe')) return;
      const f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&playsinline=1&rel=0&loop=1&playlist='+v.id;
      f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true; f.title=v.title; b.appendChild(f); });
    row.appendChild(b);
  }
})();

;

/* play the race loop only while it is on screen; respect reduced motion */
document.querySelectorAll('.dx-vid').forEach(function(v){
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!('IntersectionObserver' in window)){v.preload='auto';v.play().catch(function(){});return;}
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(v.preload!=='auto')v.preload='auto';v.play().catch(function(){});}else v.pause();});},{threshold:.35}).observe(v);});

;

(function(){var m=document.getElementById('creator');if(!m)return;
if(!('IntersectionObserver' in window)){m.classList.add('in');return;}
new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){m.classList.add('in');o.disconnect();}});},{threshold:.3}).observe(m);})();

;

(function(){var h=document.getElementById('hdr');if(!h)return;var b=h.querySelector('.hd-burger'),m=document.getElementById('hd-mob');
b.addEventListener('click',function(){var o=m.hidden;m.hidden=!o;h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){m.hidden=true;h.classList.remove('open');b.setAttribute('aria-expanded',false);b.focus();}});})();

;

/* DLC gallery lightbox: click opens in place, arrows / keys / swipe move between shots, Esc or backdrop closes */
(function(){var gals=document.querySelectorAll('.dx-gal');if(!gals.length)return;
var ic=function(d){return '<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'};
var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Screenshot viewer');
lb.innerHTML='<div class="lb-dots"></div><img class="lb-img" alt=""><p class="lb-cap"></p><button class="lb-btn lb-prev" aria-label="Previous">'+ic('M15 5l-7 7 7 7')+'</button><button class="lb-btn lb-next" aria-label="Next">'+ic('M9 5l7 7-7 7')+'</button><button class="lb-btn lb-x" aria-label="Close">'+ic('M6 6l12 12M18 6L6 18')+'</button>';
document.body.appendChild(lb);
var img=lb.querySelector('.lb-img'),cap=lb.querySelector('.lb-cap'),dots=lb.querySelector('.lb-dots'),items=[],k=0,last=null;
function show(n){k=(n+items.length)%items.length;var a=items[k];img.style.opacity=0;var pre=new Image();pre.onload=function(){img.src=a.href;img.alt=a.alt;img.style.opacity=1};pre.src=a.href;
cap.innerHTML='<b>'+(k+1)+' / '+items.length+'</b>'+a.alt;dots.innerHTML=items.map(function(_,i){return '<i'+(i===k?' class="on"':'')+'></i>'}).join('');}
function open(list,n){items=list;last=document.activeElement;lb.classList.add('open');document.documentElement.style.overflow='hidden';show(n);lb.querySelector('.lb-next').focus();}
function close(){lb.classList.remove('open');document.documentElement.style.overflow='';if(last)last.focus();}
gals.forEach(function(g){var as=[].slice.call(g.querySelectorAll('a'));var list=as.map(function(a){var im=a.querySelector('img');return{href:a.getAttribute('href'),alt:im?im.alt:''}});
as.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();open(list,i)})})});
lb.querySelector('.lb-prev').onclick=function(e){e.stopPropagation();show(k-1)};lb.querySelector('.lb-next').onclick=function(e){e.stopPropagation();show(k+1)};
lb.querySelector('.lb-x').onclick=close;lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(k+1);else if(e.key==='ArrowLeft')show(k-1)});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(k+(dx<0?1:-1));sx=null});
})();

;

(function(){var w=document.querySelector('.tz');if(!w)return;var v=document.getElementById('tz-vid'),b=w.querySelector('.tz-play');
v.removeAttribute('controls');
function go(){if(w.classList.contains('playing'))return;w.classList.add('playing');v.controls=true;v.play().catch(function(){});}b.addEventListener('click',go);w.querySelector('.tz-player').addEventListener('click',function(e){if(e.target===v)go();});
v.addEventListener('ended',function(){w.classList.remove('playing');v.controls=false;v.load();});})();

;

/* launch email form: posts to MailerLite through a hidden frame (no page change), MailerLite sends the confirmation email */
(function(){function ph(){var es=document.body.classList.contains('es');document.querySelectorAll('form[data-nl] input[type=email]').forEach(function(i){i.placeholder=es?'tu@correo.com':'you@example.com'})}ph();new MutationObserver(ph).observe(document.body,{attributes:true,attributeFilter:['class']});})();
document.querySelectorAll('form[data-nl]').forEach(function(f){
  var msg=f.querySelector('.nl-msg'),btn=f.querySelector('button'),em=f.querySelector('input[type=email]'),ok=f.querySelector('.nl-ok input');
  var T=function(en,es){return document.body.classList.contains('es')?es:en};
  f.addEventListener('submit',function(e){
    msg.className='nl-msg';
    if(!em.value||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value)){e.preventDefault();msg.className='nl-msg err';msg.textContent=T('Enter a valid email address.','Escribe un correo válido.');em.focus();return;}
    if(!ok.checked){e.preventDefault();msg.className='nl-msg err';msg.textContent=T('Tick the box to agree to the launch emails.','Marca la casilla para aceptar los correos del lanzamiento.');return;}
    btn.disabled=true;
    setTimeout(function(){f.classList.add('done');msg.className='nl-msg ok';msg.textContent=T('Almost done! Check your inbox and confirm your email. Not there? Look in spam or promotions.','¡Casi listo! Revisa tu correo y confirma tu dirección. ¿No lo ves? Mira en spam o en promociones.');},900);
  });
});

;

/* count-up for the closing facts (22 plugins, 11 languages) when they scroll into view */
(function(){var els=[].slice.call(document.querySelectorAll('.fin-facts b')).filter(function(b){return +b.textContent>0});
if(!els.length||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
els.forEach(function(b){b.dataset.to=b.textContent;b.textContent='0'});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var b=e.target,to=+b.dataset.to,t0=null;
function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1100),v=Math.round(to*(1-Math.pow(1-k,3)));b.textContent=v;if(k<1)requestAnimationFrame(step);}requestAnimationFrame(step);});},{threshold:.6});
els.forEach(function(b){io.observe(b)});})();

;

/* creator portrait: random wink every 5-8 s, big wink-smile while hovered/tapped */
(function(){
  var img=document.getElementById('me-img'); if(!img) return;
  var src=img.parentNode.querySelector('source'), stage=img.closest('.me-stage');
  var mob=matchMedia('(max-width: 900px)'), F={}, state='open', hover=false;
  function url(n){return '/img/creator-v3-'+n+(mob.matches?'-m':'')+'.webp';}
  function pre(){['blink','smile'].forEach(function(n){var u=url(n);if(F[u])return;var i=new Image();i.src=u;F[u]=i;if(i.decode)i.decode().catch(function(){});});}
  function show(n){state=n;var u=url(n);src.srcset='/img/creator-v3-'+n+'-m.webp';img.src='/img/creator-v3-'+n+'.webp';}
  pre(); mob.addEventListener&&mob.addEventListener('change',pre);
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(){setTimeout(function(){ if(!hover&&!document.hidden&&!reduce){show('blink');setTimeout(function(){if(!hover)show('open');},300);} loop();},5000+Math.random()*3000);}
  loop();
  stage.addEventListener('mouseenter',function(){hover=true;show('smile');});
  stage.addEventListener('mouseleave',function(){hover=false;show('open');});
  img.addEventListener('click',function(){if(state==='smile'){hover=false;show('open');}else{hover=true;show('smile');setTimeout(function(){hover=false;show('open');},1800);}});
})();

;

/* mobile carousels open on their 2nd card, so there is a card peeking on both sides */
function rskCenterRows(){
  if(!window.matchMedia||!matchMedia('(max-width:700px)').matches)return;
  document.querySelectorAll('.sh-row,.xp-grid,.pg-row,.pk-row').forEach(function(row){
    if(row.dataset.centred||row.scrollWidth<=row.clientWidth+2)return;
    if(row.querySelector('.pc-hit'))return;
    var c=row.children[Math.min(1,row.children.length-1)];if(!c)return;
    row.scrollLeft=c.offsetLeft-(row.clientWidth-c.offsetWidth)/2;row.dataset.centred='1';
  });
}
(function(){var go=function(){requestAnimationFrame(rskCenterRows);};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  window.addEventListener('load',go);
  ['pgrid','cl-list'].forEach(function(id){var g=document.getElementById(id);if(g&&window.MutationObserver)new MutationObserver(go).observe(g,{childList:true});});
  if(window.matchMedia){var mq=matchMedia('(max-width:700px)');var f=function(){document.querySelectorAll('[data-centred]').forEach(function(r){delete r.dataset.centred});go();};mq.addEventListener?mq.addEventListener('change',f):mq.addListener(f);}
})();

;

/* subtle arrows on mobile carousels so people know they can swipe */
function rskArrows(){
  var mob=window.matchMedia&&matchMedia('(max-width:700px)').matches;
  document.querySelectorAll('.sh-row,.xp-grid,.pg-row,.pk-row,.cx-gr').forEach(function(row){
    var w=row.parentNode;
    if(!w.classList.contains('cr-w')){
      var sl=row.scrollLeft;w=document.createElement('div');w.className='cr-w';row.parentNode.insertBefore(w,row);w.appendChild(row);row.scrollLeft=sl;
      ['l','r'].forEach(function(d){var b=document.createElement('button');b.type='button';b.className='cr-a '+d;b.setAttribute('aria-label',d==='l'?'Previous':'Next');
        b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(d==='l'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/></svg>';
        b.addEventListener('click',function(){var k=row.children,cur=0,best=1e9,mid=row.scrollLeft+row.clientWidth/2;
          for(var i=0;i<k.length;i++){var c=k[i].offsetLeft+k[i].offsetWidth/2;if(Math.abs(c-mid)<best){best=Math.abs(c-mid);cur=i;}}
          var t=k[Math.max(0,Math.min(k.length-1,cur+(d==='l'?-1:1)))];if(t)row.scrollTo({left:t.offsetLeft-(row.clientWidth-t.offsetWidth)/2,behavior:'smooth'});});
        w.appendChild(b);});
      row.addEventListener('scroll',function(){upd(row)},{passive:true});
    }
    upd(row);
  });
  function upd(row){var w=row.parentNode,a=w.querySelectorAll(':scope>.cr-a');if(a.length<2)return;
    var can=mob&&row.scrollWidth>row.clientWidth+4;
    a[0].hidden=!can||row.scrollLeft<8;a[1].hidden=!can||row.scrollLeft>row.scrollWidth-row.clientWidth-8;
    var top=row.offsetTop+(row.offsetHeight-6)/2;
    a[0].style.top=a[1].style.top=top+'px';}
}
(function(){var go=function(){requestAnimationFrame(function(){requestAnimationFrame(rskArrows)});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  window.addEventListener('load',go);window.addEventListener('resize',go);
  ['pgrid','cl-list','compat-grid'].forEach(function(id){var g=document.getElementById(id);if(g&&window.MutationObserver)new MutationObserver(go).observe(g,{childList:true});});
  document.addEventListener('click',function(e){if(e.target.closest('[data-tab],.hd a,.cx-f'))setTimeout(go,60);});
})();

;/* multipage: tabs are real pages now */
var RSK_ROUTES = {"hero": "/", "plugins": "/plugins/", "race": "/race-drift/", "shooter": "/shooter/", "privacy": "/privacy/", "thanks": "/thanks/", "qs": "/plugins/quick-start/", "compat": "/plugins/compatibility/", "cl": "/plugins/versions/", "lic": "/license/", "faq": "/faq/", "sup": "/support/"};
openTab = function (id) {
  var p = document.getElementById('tab-' + id);
  if (p && p.classList.contains('on')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  location.href = RSK_ROUTES[id] || '/';
};
(function () {
  var _set = setLang;
  setLang = function (l) { _set(l); try { localStorage.setItem('rsk-lang', l); } catch (e) {} document.documentElement.lang = l; };
  var saved = null; try { saved = localStorage.getItem('rsk-lang'); } catch (e) {}
  var want = saved || ((navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (want !== lang) setLang(want);
})();
