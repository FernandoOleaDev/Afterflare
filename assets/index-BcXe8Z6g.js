(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var l={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},d=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{t[e]!=null&&r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=d(e);r.appendChild(t)}),r},f=(e,t={})=>d([`svg`,{...l,...t},e]),p=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},i=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},a=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},o=e=>{let t=a(e);return t.charAt(0).toUpperCase()+t.slice(1)},s=e=>typeof e==`string`?e.split(` `).filter(Boolean):!e||!e.class?[]:e.class&&typeof e.class==`string`?e.class.split(` `).filter(Boolean):e.class&&Array.isArray(e.class)?e.class.filter(Boolean):[],c=(e,{nameAttr:t,icons:n,attrs:r})=>{let a=e.getAttribute(t);if(a==null)return;let c=n[o(a)];if(!c)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let u=(e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}))(e),d=i(u)||i(r)?{}:{"aria-hidden":`true`},m={...l,"data-lucide":a,...d,...r,...u},h=s(u),g=s(r),_=p(`lucide`,`lucide-${a}`,...h,...g);_&&Object.assign(m,{class:_});let v=f(c,m);return e.parentNode?.replaceChild(v,e)},e=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],u=[[`path`,{d:`m5 12 7-7 7 7`}],[`path`,{d:`M12 19V5`}]],t=[[`path`,{d:`m6 9 6 6 6-6`}]],n=[[`path`,{d:`m15 18-6-6 6-6`}]],r=[[`path`,{d:`m9 18 6-6-6-6`}]],m=[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`circle`,{cx:`12`,cy:`12`,r:`10`}]],h=[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`}]],g=[[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}]],_=[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0`}],[`path`,{d:`M16 17h4`}],[`path`,{d:`M4 13h4`}]],v=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],y=[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`}]],b=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],x=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],S=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],C=[[`path`,{d:`M12 2v20`}],[`path`,{d:`m15 19-3 3-3-3`}],[`path`,{d:`m19 9 3 3-3 3`}],[`path`,{d:`M2 12h20`}],[`path`,{d:`m5 9-3 3 3 3`}],[`path`,{d:`m9 5 3-3 3 3`}]],w=[[`path`,{d:`M20.341 6.484A10 10 0 0 1 10.266 21.85`}],[`path`,{d:`M3.659 17.516A10 10 0 0 1 13.74 2.152`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}],[`circle`,{cx:`19`,cy:`5`,r:`2`}],[`circle`,{cx:`5`,cy:`19`,r:`2`}]],T=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],E=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],D=[[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`}],[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09`}],[`path`,{d:`M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05`}]],O=[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}]],k=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}]],A=[[`path`,{d:`M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`}],[`path`,{d:`M3 4v16`}]],j=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],M=[[`path`,{d:`m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`}],[`rect`,{x:`2`,y:`6`,width:`14`,height:`12`,rx:`2`}]],N=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],ee=[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],P=[[`path`,{d:`M12.8 19.6A2 2 0 1 0 14 16H2`}],[`path`,{d:`M17.5 8a2.5 2.5 0 1 1 2 4H2`}],[`path`,{d:`M9.8 4.4A2 2 0 1 1 11 8H2`}]],F=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],I=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>c(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>I({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>c(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}},L={rocket:[`Cohete`,`Cohetes`],cracker:[`Petardo`,`Petardos`],cake:[`Batería`,`Baterías`],fountain:[`Fuente`,`Fuentes`],spinner:[`Alas`,`Alas y giros`],smoke:[`Humo`,`Humos`],chain:[`Traca`,`Tracas`],roman:[`Candela romana`,`Candelas`],sparkler:[`Bengala`,`Bengalas`]},te=`https://petardoscm.com/`,R=te+`wp-content/uploads/pdf/Catalogo_Petardos_CM.pdf?catalogo=2026`,z=e=>te+`producto/`+e+`/`,B=`#ff1944`,V=`#ffb338`,ne=`#47ff98`,re=`#397bff`,H=`#fffaff`,ie=`#c458ff`,ae=[B,V,ne,re,ie];function oe(e,t,n,r,i,a,o,s,c,l,u=R,d=t){return{id:e,name:t,kind:n,pattern:r,wrap:i,colors:a,power:o,shots:s,duration:c,description:l,reference:u,label:d}}var se=[oe(`color-show`,`Color Show`,`rocket`,`chrysanthemum`,`#e92d30`,[`#ff2856`,`#ff8045`,`#ff1c71`],1,1,1.15,`Un crisantemo de trazos dorados. Las puntas se encienden en rojo y rosa antes de caer sobre el horizonte.`,`https://www.youtube.com/watch?v=Ca_h6t-eb0c`),oe(`nitro`,`Nitro`,`cracker`,`crackle`,`#ff3824`,[V,H],.88,1,.1,`Un golpe seco en el asfalto deja una nube compacta. El eco rebota entre las fachadas.`,z(`10-nitro`)),oe(`petra`,`Petra`,`cake`,`strobe`,`#7937ec`,[B,V],.86,16,20,`Dieciséis salidas sucesivas en rojo y oro con destellos intermitentes. El humo recoge el color de la siguiente apertura.`,z(`bateria-petra-20mm-16d`)),oe(`kilauea`,`Kilauea`,`fountain`,`crackle`,`#ff7100`,ae,1,1,9,`Una columna de chispas de altura variable entre perlas de colores, flashes y crepitaciones.`,z(`fuente-kilauea`)),oe(`abejitas`,`Abejitas`,`spinner`,`multi`,`#ffce12`,[V,ne,B],.85,1,3,`Las alas se levantan en espiral con un zumbido. El giro va cambiando de color durante la subida.`,`https://petardosonline.com/petardos/efectos-voladores/12-abejitas/`),oe(`thunder`,`Thunder`,`rocket`,`palm`,`#2260ec`,[H,`#c7e4ff`],1.08,1,1.15,`Un trueno da paso a una palmera blanca. Las ramas se separan en grandes arcos plateados.`,z(`6-cohetes-thunder`)),oe(`xxl-rosa`,`Humo rosa`,`smoke`,`multi`,`#ed2189`,[`#ff2992`],1,1,10,`Una columna de humo rosa que se expande a ras de suelo y se deshace con el viento. Pruébala de día.`,z(`bote-humo-rosa-xxl-60seg`),`XXL`),oe(`traca`,`Traca valenciana`,`chain`,`crackle`,`#e83713`,[V,H],.85,22,3.8,`Una sucesión de pequeños estampidos recorre la calle y termina en un golpe más grave.`,z(`traca-valenciana-20-metros`),`Traca`),oe(`roncador`,`Roncador`,`rocket`,`crackle`,`#22ae80`,[H,H,V],.94,1,1.15,`Silbido en ascenso, estela dorada y crepitación blanca al final del vuelo.`,z(`12-cohetes-3-efectos`)),oe(`estrellas`,`Estrellas`,`sparkler`,`strobe`,`#118dd6`,[H,V],.75,1,9,`Bengala de luz blanca con pequeñas estrellas incandescentes que saltan en todas direcciones.`,z(`10-bengalas-wunderkerzen-30cm`)),oe(`candela`,`30 bolas`,`roman`,`multi`,`#df2948`,ae,.7,30,17,`Una sucesión de perlas de distintos colores sube dejando trazos breves en el cielo.`,z(`candela-30-bolas-color`),`Candela`),oe(`storm`,`Storm`,`cracker`,`strobe`,`#364ed9`,[H],1.2,1,.16,`Destello intenso y golpe grave que se prolonga en los ecos de la calle.`,z(`5-storm`)),oe(`imperial`,`Imperial`,`fountain`,`strobe`,`#39ccee`,[H,`#e3efff`],1.1,1,12,`Un surtidor blanco de chispas plateadas. Las gotas más lentas se apagan junto al suelo.`),oe(`volador`,`Multicolor`,`rocket`,`peony`,`#9b28cc`,ae,1,1,1.15,`Estela dorada y silbido que culminan en una esfera de luces verdes, rojas, ámbar y azules.`,z(`12-rocket-surtido`)),oe(`xxl-azul`,`Humo azul`,`smoke`,`multi`,`#1764f7`,[`#2268ef`],1,1,10,`Una nube azul cambia de forma con las ráfagas. Sin viento, asciende y se diluye lentamente.`,z(`bote-humo-azul-xxl-60seg`),`XXL`),oe(`yellowstone`,`Yellowstone`,`fountain`,`multi`,`#ffbb1b`,[B,V,ne],.97,1,14,`Perlas rojas, chispas de oro y estrellas verdes en una fuente con un final de crepitación.`,`https://www.youtube.com/watch?v=r3MikAZiFvo`),oe(`ovni`,`Ovni`,`spinner`,`ring`,`#25c379`,[ne,re],1,1,3.6,`El giro forma una hélice de luz verde y azul en el aire. El viento desplaza su recorrido.`),oe(`apocalypse`,`Apocalypse`,`cracker`,`crackle`,`#ff8a19`,[V,B],1.1,1,.13,`Un estampido corto acompañado de una nube de humo y chispas que salen despedidas.`,z(`5-apocalypse`)),oe(`bogota`,`Bogotá`,`cake`,`multi`,`#de1749`,ae,.85,100,70,`Una batería larga de cien salidas alterna colores y figuras, con aperturas que se superponen.`,z(`bateria-bogota-20mm-100d`)),oe(`sauce`,`Sauce dorado`,`rocket`,`willow`,`#c88a15`,[`#ffcf68`,V],1.04,1,1.15,`Largas ramas de oro caen despacio. Versión libre del efecto sauce de las baterías españolas.`,``,`Sauce`),oe(`halo`,`Aro violeta`,`rocket`,`ring`,`#6c33ec`,[ie,`#ff57db`,re],.96,1,1.15,`Un anillo violeta se abre en un plano inclinado. El ángulo varía en cada lanzamiento.`,``,`Halo`),oe(`xxl-verde`,`Humo verde`,`smoke`,`multi`,`#159f56`,[`#00d456`],1,1,10,`Una cortina esmeralda que el viento empuja por la carretera. El sol hace visible su relieve.`,z(`bote-humo-verde-xxl-60seg`),`XXL`),oe(`plata`,`Lluvia de plata`,`cake`,`willow`,`#3a649d`,[H,`#c3d9ff`],.92,12,12,`Doce aperturas de largas ramas plateadas se solapan para formar un dosel sobre la calle.`,``,`Plata`),oe(`aurora`,`Aurora`,`roman`,`peony`,`#ec408c`,[ie,ne,re],.84,12,8,`Una secuencia corta de bengalas de color turquesa, azul y violeta.`,``),oe(`jamaica`,`Jamaica`,`cake`,`peony`,`#008753`,[re,B,ie,V],.94,25,30,`Peonías azules, rojas y púrpuras se combinan con trazos en espiral y una corona dorada.`,z(`bateria-jamaica-30mm-25d`)),oe(`trueno-rojo`,`Trueno rojo`,`rocket`,`strobe`,`#df1836`,[B],1.14,1,1.15,`Un único fogonazo rojo con un trueno grave que rebota en las fachadas.`,`https://www.petardoscampanar.es/productos/cohete-trueno-flash-rojo/`,`Trueno`),oe(`ojos-locos`,`Ojos locos`,`spinner`,`crackle`,`#ff692d`,[B,ne,V],.93,1,5.4,`El giro se mantiene pegado al suelo y cambia de color antes del chasquido final.`,`https://petardosonline.com/petardos/efectos-de-tierra-y-girasuelos/3-ojos-locos/`,`Ojos`),oe(`rafaga`,`Ráfaga 480`,`roman`,`multi`,`#cc1945`,ae,.52,480,40,`Una batería de candelas llena el cielo de pequeños puntos de color en rápida sucesión.`,`https://www.youtube.com/watch?v=DkNxqVJ8hWU`,`Ráfaga`),oe(`xxl-negro`,`Humo negro`,`smoke`,`multi`,`#464355`,[`#131319`],1,1,10,`Humo oscuro de contorno irregular. Con luz de día se aprecia el paso de la nube frente a las casas.`,`https://www.youtube.com/watch?v=HKZqpur1AhU`,`XXL`),oe(`carcajada`,`Carcajada`,`rocket`,`peony`,`#ffca26`,[V],.78,1,1.15,`Un silbido entrecortado acompaña la estela de plata hasta la aparición de puntos dorados.`,z(`rockets-pack`)),oe(`amazon`,`Amazon`,`cake`,`multi`,`#4e52ef`,[re,B],.73,36,12,`Batería de candelas en dos colores. Las bengalas azules y rojas se alternan en abanico.`,`https://www.pirovampiro.es/shop/candelas-romanas/blue-red-amazon-parrots`),oe(`corazon`,`Corazón`,`rocket`,`ring`,`#ed2385`,[`#ff115f`,`#ff4e98`],1,1,1.15,`Un corazón de puntos rosas queda suspendido unos instantes antes de deshacerse en el aire.`,``,`Love`)];function ce(e){return e.id===`ojos-locos`?`Girasuelo`:e.id===`amazon`||e.id===`rafaga`?`Batería de candelas`:L[e.kind][0]}var le=e=>`./`+e;function ue(e,t,n,r){let i=[`video/webm;codecs=vp9,opus`,`video/webm;codecs=vp8,opus`,`video/mp4`].find(e=>MediaRecorder.isTypeSupported(e)),a=e.captureStream(30),o=t.recording();o&&a.addTrack(o.track);let s=[],c=()=>{o?.disconnect(),a.getTracks().forEach(e=>e.stop())};try{let e=new MediaRecorder(a,{...i?{mimeType:i}:{},videoBitsPerSecond:11e6});return e.ondataavailable=e=>{e.data.size&&s.push(e.data)},e.onstop=()=>{if(c(),!s.length){r(!1);return}let t=URL.createObjectURL(new Blob(s,{type:e.mimeType})),i=document.createElement(`a`);i.href=t,i.download=`Afterflare-`+n+`-`+Date.now()+(e.mimeType.startsWith(`video/mp4`)?`.mp4`:`.webm`),i.click(),setTimeout(()=>URL.revokeObjectURL(t),6e4),r(!0)},e.start(1e3),()=>{e.state!==`inactive`&&e.stop()}}catch(e){throw c(),e}}var de=1e3,fe=1001,pe=1002,me=1003,he=1004,ge=1005,_e=1006,U=1007,ve=1008,ye=1009,be=1010,xe=1011,Se=1012,Ce=1013,we=1014,W=1015,Te=1016,Ee=1017,et=1018,tt=1020,nt=35902,rt=35899,it=1021,at=1022,ot=1023,st=1026,ct=1027,lt=1028,ut=1029,dt=1030,ft=1031,pt=1033,mt=33776,ht=33777,gt=33778,_t=33779,vt=35840,yt=35841,bt=35842,xt=35843,St=36196,Ct=37492,wt=37496,Tt=37488,Et=37489,en=37490,tn=37491,nn=37808,rn=37809,an=37810,on=37811,sn=37812,cn=37813,ln=37814,un=37815,dn=37816,fn=37817,pn=37818,mn=37819,hn=37820,gn=37821,_n=36492,vn=36494,yn=36495,bn=36283,xn=36284,Sn=36285,Cn=36286,wn=2300,Tn=2301,En=2302,er=2303,tr=2400,nr=2401,rr=2402,ir=3200,ar=`srgb`,or=`srgb-linear`,sr=`linear`,cr=`srgb`,lr=7680,ur=35044,dr=35048,fr=`300 es`,pr=2e3;function mr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var hr={};function gr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _r(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=_r(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=_r(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vr(...e){let t=e.join(` `);t in hr||(hr[t]=!0,G(...e))}var yr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},br=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Sr=1234567,Cr=Math.PI/180,wr=180/Math.PI;function Tr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xr[e&255]+xr[e>>8&255]+xr[e>>16&255]+xr[e>>24&255]+`-`+xr[t&255]+xr[t>>8&255]+`-`+xr[t>>16&15|64]+xr[t>>24&255]+`-`+xr[n&63|128]+xr[n>>8&255]+`-`+xr[n>>16&255]+xr[n>>24&255]+xr[r&255]+xr[r>>8&255]+xr[r>>16&255]+xr[r>>24&255]).toLowerCase()}function Er(e,t,n){return Math.max(t,Math.min(n,e))}function ei(e,t){return(e%t+t)%t}function ti(e,t,n){return(1-n)*e+n*t}function ni(e){return 2**Math.floor(Math.log2(e))}function ri(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ii(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ri(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ai(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ri(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var oi={DEG2RAD:Cr,RAD2DEG:wr,generateUUID:Tr,clamp:Er,euclideanModulo:ei,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ti,damp:function(e,t,n,r){return ti(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ei(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Sr=e);let t=Sr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Cr},radToDeg:function(e){return e*wr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ni,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ai,denormalize:ii},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Er(this.x,e.x,t.x),this.y=Er(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Er(this.x,e,t),this.y=Er(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Er(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Er(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(li.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(li.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Er(this.x,e.x,t.x),this.y=Er(this.y,e.y,t.y),this.z=Er(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Er(this.x,e,t),this.y=Er(this.y,e,t),this.z=Er(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ci.copy(this).projectOnVector(e),this.sub(ci)}reflect(e){return this.sub(ci.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Er(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ci=new J,li=new si,ui=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(di.makeScale(e,t)),this}rotate(e){return vr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(di.makeRotation(-e)),this}translate(e,t){return vr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(di.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},di=new ui,fi=new ui().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pi=new ui().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mi=function(){let e={enabled:!0,workingColorSpace:or,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hi(e.r),e.g=hi(e.g),e.b=hi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gi(e.r),e.g=gi(e.g),e.b=gi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[or]:{primaries:t,whitePoint:r,transfer:sr,toXYZ:fi,fromXYZ:pi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ar},outputColorSpaceConfig:{drawingBufferColorSpace:ar}},[ar]:{primaries:t,whitePoint:r,transfer:cr,toXYZ:fi,fromXYZ:pi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ar}}}),e}();function hi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _i,vi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=mr(`canvas`)),_i.width=e.width,_i.height=e.height;let t=_i.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hi(t[e]/255)*255):t[e]=hi(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yi=0,bi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yi++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xi(r[t].image)):e.push(xi(r[t]))}else e=xi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var Si=0,Ci=new J,wi=class e extends br{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fe,i=fe,a=_e,o=ve,s=ot,c=ye,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Si++}),this.uuid=Tr(),this.name=``,this.source=new bi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ui,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ci).x}get height(){return this.source.getSize(Ci).y}get depth(){return this.source.getSize(Ci).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case de:e.x-=Math.floor(e.x);break;case fe:e.x=e.x<0?0:1;break;case pe:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case de:e.y-=Math.floor(e.y);break;case fe:e.y=e.y<0?0:1;break;case pe:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null,wi.DEFAULT_MAPPING=300,wi.DEFAULT_ANISOTROPY=1;var Ti=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Er(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Er(this.x,e.x,t.x),this.y=Er(this.y,e.y,t.y),this.z=Er(this.z,e.z,t.z),this.w=Er(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Er(this.x,e,t),this.y=Er(this.y,e,t),this.z=Er(this.z,e,t),this.w=Er(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Er(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ei=class extends br{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ti(0,0,e,t),this.scissorTest=!1,this.viewport=new Ti(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_e,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ea=class extends Ei{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends wi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=me,this.minFilter=me,this.wrapR=fe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},na=class extends wi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=me,this.minFilter=me,this.wrapR=fe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ra=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ia.setFromMatrixColumn(e,0).length(),i=1/ia.setFromMatrixColumn(e,1).length(),a=1/ia.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oa,e,sa)}lookAt(e,t,n){let r=this.elements;return ua.subVectors(e,t),ua.lengthSq()===0&&(ua.z=1),ua.normalize(),ca.crossVectors(n,ua),ca.lengthSq()===0&&(Math.abs(n.z)===1?ua.x+=1e-4:ua.z+=1e-4,ua.normalize(),ca.crossVectors(n,ua)),ca.normalize(),la.crossVectors(ua,ca),r[0]=ca.x,r[4]=la.x,r[8]=ua.x,r[1]=ca.y,r[5]=la.y,r[9]=ua.y,r[2]=ca.z,r[6]=la.z,r[10]=ua.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ia.set(r[0],r[1],r[2]).length(),o=ia.set(r[4],r[5],r[6]).length(),s=ia.set(r[8],r[9],r[10]).length();i<0&&(a=-a),aa.copy(this);let c=1/a,l=1/o,u=1/s;return aa.elements[0]*=c,aa.elements[1]*=c,aa.elements[2]*=c,aa.elements[4]*=l,aa.elements[5]*=l,aa.elements[6]*=l,aa.elements[8]*=u,aa.elements[9]*=u,aa.elements[10]*=u,t.setFromRotationMatrix(aa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ia=new J,aa=new ra,oa=new J(0,0,0),sa=new J(1,1,1),ca=new J,la=new J,ua=new J,da=new ra,fa=new si,pa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Er(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Er(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Er(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Er(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Er(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Er(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return da.makeRotationFromQuaternion(e),this.setFromRotationMatrix(da,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fa.setFromEuler(this),this.setFromQuaternion(fa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pa.DEFAULT_ORDER=`XYZ`;var ma=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ha=0,ga=new J,_a=new si,va=new ra,ya=new J,ba=new J,xa=new J,Sa=new si,Ca=new J(1,0,0),wa=new J(0,1,0),Ta=new J(0,0,1),Ea={type:`added`},eo={type:`removed`},to={type:`childadded`,child:null},no={type:`childremoved`,child:null},ro=!0,io=!0,ao=class e extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=Tr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new pa,r=new si,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ra},normalMatrix:{value:new ui}}),this.matrix=new ra,this.matrixWorld=new ra,this.matrixAutoUpdate=ro,this.matrixWorldAutoUpdate=io,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(Ca,e)}rotateY(e){return this.rotateOnAxis(wa,e)}rotateZ(e){return this.rotateOnAxis(Ta,e)}translateOnAxis(e,t){return ga.copy(e).applyQuaternion(this.quaternion),this.position.add(ga.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ca,e)}translateY(e){return this.translateOnAxis(wa,e)}translateZ(e){return this.translateOnAxis(Ta,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(ba,ya,this.up):va.lookAt(ya,ba,this.up),this.quaternion.setFromRotationMatrix(va),r&&(va.extractRotation(r.matrixWorld),_a.setFromRotationMatrix(va),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?K(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ea),to.child=e,this.dispatchEvent(to),to.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eo),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ea),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,xa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Sa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ro}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ro=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),io}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),io=e}};ao.DEFAULT_UP=new J(0,1,0);var oo=class extends ao{constructor(){super(),this.isGroup=!0,this.type=`Group`}},so={type:`move`},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(so)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},uo={h:0,s:0,l:0},fo={h:0,s:0,l:0};function po(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ar){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mi.workingColorSpace){return this.r=e,this.g=t,this.b=n,mi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mi.workingColorSpace){if(e=ei(e,1),t=Er(t,0,1),n=Er(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=po(i,r,e+1/3),this.g=po(i,r,e),this.b=po(i,r,e-1/3)}return mi.colorSpaceToWorking(this,r),this}setStyle(e,t=ar){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ar){let n=lo[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ar){return mi.workingToColorSpace(mo.copy(this),e),Math.round(Er(mo.r*255,0,255))*65536+Math.round(Er(mo.g*255,0,255))*256+Math.round(Er(mo.b*255,0,255))}getHexString(e=ar){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mi.workingColorSpace){mi.workingToColorSpace(mo.copy(this),t);let n=mo.r,r=mo.g,i=mo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mi.workingColorSpace){return mi.workingToColorSpace(mo.copy(this),t),e.r=mo.r,e.g=mo.g,e.b=mo.b,e}getStyle(e=ar){mi.workingToColorSpace(mo.copy(this),e);let t=mo.r,n=mo.g,r=mo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(uo),this.setHSL(uo.h+e,uo.s+t,uo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(uo),e.getHSL(fo),uo.s===0&&(uo.h=fo.h),fo.s===0&&(fo.h=uo.h);let n=ti(uo.h,fo.h,t),r=ti(uo.s,fo.s,t),i=ti(uo.l,fo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mo=new Y;Y.NAMES=lo;var ho=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},go=class extends ao{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pa,this.environmentIntensity=1,this.environmentRotation=new pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=new J,vo=new J,yo=new J,bo=new J,xo=new J,So=new J,Co=new J,wo=new J,To=new J,Eo=new J,es=new Ti,ts=new Ti,ns=new Ti,rs=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_o.subVectors(e,t),r.cross(_o);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_o.subVectors(r,t),vo.subVectors(n,t),yo.subVectors(e,t);let a=_o.dot(_o),o=_o.dot(vo),s=_o.dot(yo),c=vo.dot(vo),l=vo.dot(yo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bo)!==null&&bo.x>=0&&bo.y>=0&&bo.x+bo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bo.x),s.addScaledVector(a,bo.y),s.addScaledVector(o,bo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(es,i.x),a.addScaledVector(ts,i.y),a.addScaledVector(ns,i.z),a}static isFrontFacing(e,t,n,r){return _o.subVectors(n,t),vo.subVectors(e,t),_o.cross(vo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _o.subVectors(this.c,this.b),vo.subVectors(this.a,this.b),_o.cross(vo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xo.subVectors(r,n),So.subVectors(i,n),wo.subVectors(e,n);let s=xo.dot(wo),c=So.dot(wo);if(s<=0&&c<=0)return t.copy(n);To.subVectors(e,r);let l=xo.dot(To),u=So.dot(To);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xo,a);Eo.subVectors(e,i);let f=xo.dot(Eo),p=So.dot(Eo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(So,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Co.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Co,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xo,a).addScaledVector(So,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,os):os.fromBufferAttribute(r,t),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),hs.subVectors(this.max,ms),cs.subVectors(e.a,ms),ls.subVectors(e.b,ms),us.subVectors(e.c,ms),!ys(vs,cs,ls,us,hs)))return!1;ds.subVectors(ls,cs),fs.subVectors(us,ls),ps.subVectors(cs,us);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-ps.z,ps.y,ds.z,0,-ds.x,fs.z,0,-fs.x,ps.z,0,-ps.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-ps.y,ps.x,0];return ys(t,cs,ls,us,hs)?(gs.crossVectors(ds,fs),t=[gs.x,gs.y,gs.z],ys(t,cs,ls,us,hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new J,new J,new J,new J,new J,new J,new J,new J],os=new J,ss=new is,cs=new J,ls=new J,us=new J,ds=new J,fs=new J,ps=new J,ms=new J,hs=new J,gs=new J,_s=new J,vs=[1,0,0,0,1,0,0,0,1];function ys(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_s.fromArray(e,a);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),s=t.dot(_s),c=n.dot(_s),l=r.dot(_s);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bs=new J,xs=new q,Ss=0,Cs=class extends br{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ss++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ur,this.updateRanges=[],this.gpuType=W,this.version=0,this._normalizationScale=e===void 0?void 0:ri(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xs.fromBufferAttribute(this,t),xs.applyMatrix3(e),this.setXY(t,xs.x,xs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix4(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyNormalMatrix(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.transformDirection(e),this.setXYZ(t,bs.x,bs.y,bs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ii(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ai(e,this.array):Math.round(e*t)}},ws=class extends Cs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ts=class extends Cs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends Cs{constructor(e,t,n){super(new Float32Array(e),t,n)}},Es=new is,ec=new J,tc=new J,nc=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Es.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ec.subVectors(e,this.center);let t=ec.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ec,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ec.copy(e.center).add(tc)),this.expandByPoint(ec.copy(e.center).sub(tc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rc=0,ic=new ra,ac=new ao,oc=new J,sc=new is,cc=new is,lc=new J,uc=new J,dc=new J,fc=class e extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=Tr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ts:ws)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ui().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ic.makeRotationFromQuaternion(e),this.applyMatrix4(ic),this}rotateX(e){return ic.makeRotationX(e),this.applyMatrix4(ic),this}rotateY(e){return ic.makeRotationY(e),this.applyMatrix4(ic),this}rotateZ(e){return ic.makeRotationZ(e),this.applyMatrix4(ic),this}translate(e,t,n){return ic.makeTranslation(e,t,n),this.applyMatrix4(ic),this}scale(e,t,n){return ic.makeScale(e,t,n),this.applyMatrix4(ic),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oc).negate(),this.translate(oc.x,oc.y,oc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sc.setFromBufferAttribute(n),this.morphTargetsRelative?(uc.addVectors(this.boundingBox.min,sc.min),dc.addVectors(this.boundingBox.max,sc.max),this.boundingBox.expandByPoint(uc),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(sc.min),this.boundingBox.expandByPoint(sc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(sc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cc.setFromBufferAttribute(n),this.morphTargetsRelative?(uc.addVectors(sc.min,cc.min),dc.addVectors(sc.max,cc.max),sc.expandByPoint(uc),sc.expandByPoint(dc)):(sc.expandByPoint(cc.min),sc.expandByPoint(cc.max))}sc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lc.fromBufferAttribute(a,t),o&&(oc.fromBufferAttribute(e,t),lc.add(oc)),r=Math.max(r,n.distanceToSquared(lc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lc.fromBufferAttribute(e,t),lc.normalize(),e.setXYZ(t,lc.x,lc.y,lc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cs(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ur,this.updateRanges=[],this.version=0,this.uuid=Tr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Tr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var hc=new J,gc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ri(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix4(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.applyNormalMatrix(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hc.fromBufferAttribute(this,t),hc.transformDirection(e),this.setXYZ(t,hc.x,hc.y,hc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){gr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cs(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ii(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ai(e,this.data.array):Math.round(e*t)}},_c=new J,vc=new J,yc=new ui,bc=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_c.subVectors(n,t).cross(vc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_c),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yc.getNormalMatrix(e),r=this.coplanarPoint(_c).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xc=0,Sc=class extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=Tr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cc=class extends Sc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wc,Tc=new J,Ec=new J,el=new J,tl=new q,nl=new q,rl=new ra,il=new J,al=new J,ol=new J,sl=new q,cl=new q,ll=new q,ul=class extends ao{constructor(e=new Cc){if(super(),this.isSprite=!0,this.type=`Sprite`,wc===void 0){wc=new fc;let e=new pc(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);wc.setIndex([0,1,2,0,2,3]),wc.setAttribute(`position`,new gc(e,3,0,!1)),wc.setAttribute(`uv`,new gc(e,2,3,!1))}this.geometry=wc,this.material=e,this.center=new q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&K(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ec.setFromMatrixScale(this.matrixWorld),rl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),el.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ec.multiplyScalar(-el.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;dl(il.set(-.5,-.5,0),el,a,Ec,r,i),dl(al.set(.5,-.5,0),el,a,Ec,r,i),dl(ol.set(.5,.5,0),el,a,Ec,r,i),sl.set(0,0),cl.set(1,0),ll.set(1,1);let o=e.ray.intersectTriangle(il,al,ol,!1,Tc);if(o===null&&(dl(al.set(-.5,.5,0),el,a,Ec,r,i),cl.set(0,1),(o=e.ray.intersectTriangle(il,ol,al,!1,Tc))===null))return;let s=e.ray.origin.distanceTo(Tc);s<e.near||s>e.far||t.push({distance:s,point:Tc.clone(),uv:rs.getInterpolation(Tc,il,al,ol,sl,cl,ll,new q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function dl(e,t,n,r,i,a){tl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?nl.copy(tl):(nl.x=a*tl.x-i*tl.y,nl.y=i*tl.x+a*tl.y),e.copy(t),e.x+=nl.x,e.y+=nl.y,e.applyMatrix4(rl)}var fl=new J,pl=new J,ml=new J,hl=new J,gl=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fl.copy(this.origin).addScaledVector(this.direction,t),fl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pl.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(pl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=hl.dot(this.direction),s=-hl.dot(ml),c=hl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pl).addScaledVector(ml,d),f}intersectSphere(e,t){if(e.radius<0)return null;fl.subVectors(e.center,this.origin);let n=fl.dot(this.direction),r=fl.dot(fl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,F=1/w,I=T-ee*D,L=E-P*D,te=O-ee*A,R=k-P*A,z=j-ee*N,B=M-P*N,V=z*R-B*te,ne=I*B-L*z,re=te*L-R*I;if(r){if(V<0||ne<0||re<0)return null}else if((V<0||ne<0||re<0)&&(V>0||ne>0||re>0))return null;let H=V+ne+re;if(H===0)return null;let ie=F*(V*D+ne*A+re*N);return(H>0?ie<0:ie>0)?null:this.at(ie/H,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_l=class extends Sc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vl=new ra,yl=new gl,bl=new nc,xl=new J,Sl=new J,Cl=new J,wl=new J,Tl=new J,El=new J,eu=new J,tu=new q,nu=new q,ru=new q,iu=new Ti,au=new Ti,ou=new J,su=new J,cu=class extends ao{constructor(e=new fc,t=new _l){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){au.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(iu.fromBufferAttribute(a[e],t),o?au.addScaledVector(iu,r):au.addScaledVector(iu.sub(n),r))}n.add(au)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(i),yl.copy(e.ray).recast(e.near),bl.containsPoint(yl.origin)===!1&&(yl.intersectSphere(bl,xl)===null||yl.origin.distanceToSquared(xl)>(e.far-e.near)**2)||(vl.copy(i).invert(),yl.copy(e.ray).applyMatrix4(vl),(n.boundingBox===null||yl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=lu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=lu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=lu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=lu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Sl),e.getVertexAttribute(`position`,c,Cl),e.getVertexAttribute(`position`,l,wl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;su.copy(s),su.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(su);return c<n.near||c>n.far?null:{distance:c,point:su.clone(),object:e}}(e,t,n,r,Sl,Cl,wl,ou);if(u){let t=new J;rs.getBarycoord(ou,Sl,Cl,wl,t),i&&(e.getVertexAttribute(`uv`,s,tu),e.getVertexAttribute(`uv`,c,nu),e.getVertexAttribute(`uv`,l,ru),u.uv=new q().addScaledVector(tu,t.x).addScaledVector(nu,t.y).addScaledVector(ru,t.z)),a&&(e.getVertexAttribute(`uv1`,s,tu),e.getVertexAttribute(`uv1`,c,nu),e.getVertexAttribute(`uv1`,l,ru),u.uv1=new q().addScaledVector(tu,t.x).addScaledVector(nu,t.y).addScaledVector(ru,t.z)),o&&(e.getVertexAttribute(`normal`,s,Tl),e.getVertexAttribute(`normal`,c,El),e.getVertexAttribute(`normal`,l,eu),u.normal=new J().addScaledVector(Tl,t.x).addScaledVector(El,t.y).addScaledVector(eu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};rs.getNormal(Sl,Cl,wl,n.normal),u.face=n,u.barycoord=t}return u}var uu=class extends wi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=me,l=me,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},du=class extends Cs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fu=new ra,pu=new ra,mu=[],hu=new is,gu=new ra,_u=new cu,vu=new nc,yu=class extends cu{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new du(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,gu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fu),hu.copy(e.boundingBox).applyMatrix4(fu),this.boundingBox.union(hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fu),vu.copy(e.boundingSphere).applyMatrix4(fu),this.boundingSphere.union(vu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(_u.geometry=this.geometry,_u.material=this.material,_u.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(n),e.ray.intersectsSphere(vu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,fu),pu.multiplyMatrices(n,fu),_u.matrixWorld=pu,_u.raycast(e,mu);for(let e=0,n=mu.length;e<n;e++){let n=mu[e];n.instanceId=i,n.object=this,t.push(n)}mu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new uu(new Float32Array(r*this.count),r,this.count,lt,W));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bu=new nc,xu=new q(.5,.5),Su=new J,Cu=class{constructor(e=new bc,t=new bc,n=new bc,r=new bc,i=new bc,a=new bc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bu)}intersectsSprite(e){return bu.center.set(0,0,0),bu.radius=.7071067811865476+xu.distanceTo(e.center),bu.applyMatrix4(e.matrixWorld),this.intersectsSphere(bu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Su.x=r.normal.x>0?e.max.x:e.min.x,Su.y=r.normal.y>0?e.max.y:e.min.y,Su.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Su)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new ra,Tu=class e{constructor(){this.coordinateSystem=pr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Cu),n[e].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Cu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Eu=class extends wi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ed=class extends wi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},td=class extends wi{constructor(e,t,n=we,r,i,a,o=me,s=me,c,l=st,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nd=class extends td{constructor(e,t=we,n=301,r,i,a=me,o=me,s,c=st){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rd=class extends wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},id=class e extends fc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ad=class e extends fc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},od=class e extends fc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new J,t=new J,n=new J,r=new J,o=new q,s=new q,c=new q;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new q:new J);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,r=[],i=[],a=[],o=new J,s=new ra;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new J)}i[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Er(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Er(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cd=class extends sd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new q){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ld=class extends cd{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ud(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var dd=new J,fd=new J,pd=new ud,md=new ud,hd=new ud,gd=class extends sd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new J){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(fd.subVectors(n[0],n[1]).add(n[0]),s=fd);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(dd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=dd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),pd.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),md.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),hd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(pd.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),md.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),hd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(pd.calc(o),md.calc(o),hd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _d(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function vd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function yd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var bd=class extends sd{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(yd(e,n.x,r.x,i.x,a.x),yd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xd=class extends sd{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(yd(e,n.x,r.x,i.x,a.x),yd(e,n.y,r.y,i.y,a.y),yd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sd=class extends sd{constructor(e=new q,t=new q){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends sd{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new J){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wd=class extends sd{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=this.v0,r=this.v1,i=this.v2;return t.set(vd(e,n.x,r.x,i.x),vd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Td=class extends sd{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=this.v0,r=this.v1,i=this.v2;return t.set(vd(e,n.x,r.x,i.x),vd(e,n.y,r.y,i.y),vd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ed=class extends sd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new q){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(_d(a,o.x,s.x,c.x,l.x),_d(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this}},ef=Object.freeze({__proto__:null,ArcCurve:ld,CatmullRomCurve3:gd,CubicBezierCurve:bd,CubicBezierCurve3:xd,EllipseCurve:cd,LineCurve:Sd,LineCurve3:Cd,QuadraticBezierCurve:wd,QuadraticBezierCurve3:Td,SplineCurve:Ed}),tf=class extends sd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ef[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ef[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},nf=class extends tf{constructor(e){super(),this.type=`Path`,this.currentPoint=new q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sd(this.currentPoint.clone(),new q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new wd(this.currentPoint.clone(),new q(e,t),new q(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new bd(this.currentPoint.clone(),new q(e,t),new q(n,r),new q(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ed([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new cd(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rf=class extends nf{constructor(e){super(e),this.uuid=Tr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new nf().fromJSON(n))}return this}};function af(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=of(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=of(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_f(o))}i.sort(pf);for(let e=0;e<i.length;e++)n=mf(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cf(a,o,n,s,c,l,0),o}function of(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tp(i/r|0,e[i],e[i+1],a);return a&&Sf(a,a.next)&&(np(a),a=a.next),a}function sf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sf(n,n.next)||xf(n.prev,n,n.next)===0)){if(np(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=gf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?uf(e,r,i,a):lf(e))t.push(c.i,e.i,l.i),np(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=df(sf(e),t),cf(e,t,n,r,i,a,2)):o===2&&ff(e,t,n,r,i,a):cf(sf(e),t,n,r,i,a,1);break}}}function lf(e){let t=e.prev,n=e.next;if(xf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yf(r,o,i,s,a,c,p.x,p.y)&&xf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function uf(e,t,n,r){let i=e.prev,a=e.next;if(xf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=gf(f,p,t,n,r),_=gf(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yf(o,l,s,u,c,d,v.x,v.y)&&xf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yf(o,l,s,u,c,d,y.x,y.y)&&xf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yf(o,l,s,u,c,d,v.x,v.y)&&xf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yf(o,l,s,u,c,d,y.x,y.y)&&xf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function df(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sf(r,i)&&Cf(r,n,n.next,i)&&Ef(r,i)&&Ef(i,r)&&(t.push(r.i,n.i,i.i),np(n),np(n.next),n=e=i),n=n.next}while(n!==e);return sf(n)}function ff(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bf(o,e)){let s=ep(o,e);o=sf(o,o.next),s=sf(s,s.next),cf(o,t,n,r,i,a,0),cf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function mf(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sf(e,n))return n;do{if(Sf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ef(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ep(n,e);return sf(r,r.next),sf(n,n.next)}function hf(e,t){return xf(e.prev,e,t.prev)<0&&xf(t.next,e,e.next)<0}function gf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _f(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vf(e,t,n,r,i,a,o,s)}function bf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Ef(e,t)&&Ef(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xf(e.prev,e,t.prev)||xf(e,t.prev,t))||Sf(e,t)&&xf(e.prev,e,e.next)>0&&xf(t.prev,t,t.next)>0)}function xf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sf(e,t){return e.x===t.x&&e.y===t.y}function Cf(e,t,n,r){let i=Tf(xf(e,t,n)),a=Tf(xf(e,t,r)),o=Tf(xf(n,r,e)),s=Tf(xf(n,r,t));return!!(i!==a&&o!==s||i===0&&wf(e,n,t)||a===0&&wf(e,r,t)||o===0&&wf(n,e,r)||s===0&&wf(n,t,r))}function wf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Tf(e){return e>0?1:e<0?-1:0}function Ef(e,t){return xf(e.prev,e,e.next)<0?xf(e,t,e.next)>=0&&xf(e,e.prev,t)>=0:xf(e,t,e.prev)<0||xf(e,e.next,t)<0}function ep(e,t){let n=rp(e.i,e.x,e.y),r=rp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tp(e,t,n,r){let i=rp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function np(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ip=class{static triangulate(e,t,n=2){return af(e,t,n)}},ap=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];op(e),sp(n,e);let a=e.length;t.forEach(op);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,sp(n,t[e]);let o=ip.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function op(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cp=class e extends fc{constructor(e=new rf([new q(.5,.5),new q(-.5,.5),new q(-.5,-.5),new q(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new X(r,3)),this.setAttribute(`uv`,new X(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?lp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new J,b=new J,x=new J}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ap.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ap.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||K(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new q(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new q(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=ap.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=ap.triangulateShape(e,t)}let F=P.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];R(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];R(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];R(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];R(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;L(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];L(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function L(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);z(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function R(e,t,i){B(e),B(t),B(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);V(o[0]),V(o[1]),V(o[2])}function z(e,t,i,a){B(e),B(t),B(a),B(t),B(i),B(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);V(s[0]),V(s[1]),V(s[3]),V(s[1]),V(s[2]),V(s[3])}function B(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function V(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ef[i.type]().fromJSON(i)),new e(r,t.options)}},lp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new q(a,o),new q(s,c),new q(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new q(o,1-c),new q(l,1-d),new q(f,1-m),new q(h,1-_)]:[new q(s,1-c),new q(u,1-d),new q(p,1-m),new q(g,1-_)]}},up=class e extends od{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dp=class e extends fc{constructor(e=[new q(0,-.5),new q(.5,0),new q(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Er(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new J,d=new q,f=new J,p=new J,m=new J,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`uv`,new X(o,2)),this.setAttribute(`normal`,new X(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},fp=class e extends fc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pp=class e extends fc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mp=class e extends fc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new J,f=new J,p=new J;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},hp=class e extends fc{constructor(e=new Td(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,s=new J,c=new q,l=new J,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ef[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vp(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _p(e){let t={};for(let n=0;n<e.length;n++){let r=gp(e[n]);for(let e in r)t[e]=r[e]}return t}function vp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mi.workingColorSpace}var bp={clone:gp,merge:_p},xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cp=class extends Sc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ti().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ui().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ra().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wp=class extends Cp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tp=class extends Sc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ep=class extends Sc{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new Y(0xffffff),this.specular=new Y(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},em=class extends Sc{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pa,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tm=class extends Sc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ir,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nm=class extends Sc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function im(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var am=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},om=class extends am{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nr:i=e,o=2*t-n;break;case rr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case nr:a=e,s=2*n-t;break;case rr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cm=class extends am{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lm=class extends am{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fm(n,t,g,y,r);i[p]=um(x,o,_,b,m)}return i}};function um(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function dm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=um(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=dm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rm(t,this.TimeBufferType),this.values=rm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rm(e.times,Array),values:rm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),im(e.settings)&&(n.settings={inTangents:rm(e.settings.inTangents,Array),outTangents:rm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wn:t=this.InterpolantFactoryMethodDiscrete;break;case Tn:t=this.InterpolantFactoryMethodLinear;break;case En:t=this.InterpolantFactoryMethodSmooth;break;case er:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wn;case this.InterpolantFactoryMethodLinear:return Tn;case this.InterpolantFactoryMethodSmooth:return En;case this.InterpolantFactoryMethodBezier:return er}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;im(this.settings)&&(mm(this.settings.inTangents,e),mm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;im(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===En,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,im(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pm.prototype.ValueTypeName=``,pm.prototype.TimeBufferType=Float32Array,pm.prototype.ValueBufferType=Float32Array,pm.prototype.DefaultInterpolation=Tn;var gm=class extends pm{constructor(e,t,n){super(e,t,n)}};gm.prototype.ValueTypeName=`bool`,gm.prototype.ValueBufferType=Array,gm.prototype.DefaultInterpolation=wn,gm.prototype.InterpolantFactoryMethodLinear=void 0,gm.prototype.InterpolantFactoryMethodSmooth=void 0;var _m=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}};_m.prototype.ValueTypeName=`color`;var vm=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}};vm.prototype.ValueTypeName=`number`;var ym=class extends am{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)si.slerpFlat(i,0,a,c-o,a,c,s);return i}},bm=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ym(this.times,this.values,this.getValueSize(),e)}};bm.prototype.ValueTypeName=`quaternion`,bm.prototype.InterpolantFactoryMethodSmooth=void 0;var xm=class extends pm{constructor(e,t,n){super(e,t,n)}};xm.prototype.ValueTypeName=`string`,xm.prototype.ValueBufferType=Array,xm.prototype.DefaultInterpolation=wn,xm.prototype.InterpolantFactoryMethodLinear=void 0,xm.prototype.InterpolantFactoryMethodSmooth=void 0;var Sm=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}};Sm.prototype.ValueTypeName=`vector`;var Cm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(wm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!wm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function wm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Tm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Em=class{constructor(e){this.manager=e===void 0?Tm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Em.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var eh=new WeakMap,th=class extends Em{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Cm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=eh.get(a);e===void 0&&(e=[],eh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=mr(`img`);function s(){l(),t&&t(this);let n=eh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}eh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Cm.remove(`image:${e}`);let n=eh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}eh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Cm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},nh=class extends Em{constructor(e){super(e)}load(e,t,n,r){let i=new wi,a=new th(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},rh=class extends ao{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ih=class extends rh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ao.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new ra,oh=new J,sh=new J,ch=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=ye,this.map=null,this.mapPass=null,this.matrix=new ra,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cu,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Ti(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(oh),sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=new J,uh=new si,dh=new J,fh=class extends ao{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ra,this.projectionMatrix=new ra,this.projectionMatrixInverse=new ra,this.coordinateSystem=pr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lh,uh,dh),dh.x===1&&dh.y===1&&dh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,uh,dh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lh,uh,dh),dh.x===1&&dh.y===1&&dh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lh,uh,dh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ph=new J,mh=new q,hh=new q,gh=class extends fh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ph.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ph.x,ph.y).multiplyScalar(-e/ph.z),ph.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ph.x,ph.y).multiplyScalar(-e/ph.z)}getViewSize(e,t){return this.getViewBounds(e,mh,hh),t.subVectors(hh,mh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_h=class extends ch{constructor(){super(new gh(90,1,.5,500)),this.isPointLightShadow=!0}},vh=class extends rh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yh=class extends fh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends ch{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xh=class extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ao.DEFAULT_UP),this.updateMatrix(),this.target=new ao,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sh=class extends fc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ch=class extends pc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},wh=-90,Th=1,Eh=class extends ao{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gh(wh,Th,e,t);r.layers=this.layers,this.add(r);let i=new gh(wh,Th,e,t);i.layers=this.layers,this.add(i);let a=new gh(wh,Th,e,t);a.layers=this.layers,this.add(a);let o=new gh(wh,Th,e,t);o.layers=this.layers,this.add(o);let s=new gh(wh,Th,e,t);s.layers=this.layers,this.add(s);let c=new gh(wh,Th,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eg=class extends gh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tg=RegExp(`[\\[\\]\\.:\\/]`,`g`),ng=`[^\\[\\]\\.:\\/]`,rg=`((?:WC+[\\/:])*)`.replace(`WC`,ng),ig=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ng),ag=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ng),og=RegExp(`^`+rg+`([^\\[\\]:\\/]+)?`+ig+ag+`$`),sg=[`material`,`materials`,`bones`,`map`],cg=[`__proto__`,`constructor`,`prototype`],lg=class{constructor(e,t,n){let r=n||ug.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ug=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tg,``)}static parseTrackName(e){let t=og.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cg.includes(r)||cg.includes(n.objectIndex)||cg.includes(i)||cg.includes(a)){K(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){K(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){K(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ug.Composite=lg,ug.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ug.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ug.prototype.GetterByBindingType=[ug.prototype._getValue_direct,ug.prototype._getValue_array,ug.prototype._getValue_arrayElement,ug.prototype._getValue_toArray],ug.prototype.SetterByBindingTypeAndVersioning=[[ug.prototype._setValue_direct,ug.prototype._setValue_direct_setNeedsUpdate,ug.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_array,ug.prototype._setValue_array_setNeedsUpdate,ug.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_arrayElement,ug.prototype._setValue_arrayElement_setNeedsUpdate,ug.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ug.prototype._setValue_fromArray,ug.prototype._setValue_fromArray_setNeedsUpdate,ug.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dg=class e{constructor(e){this.value=e}clone(){return new e(this.value.clone===void 0?this.value:this.value.clone())}},fg=new ra,pg=class{constructor(e,t,n=0,r=1/0){this.ray=new gl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):K(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return fg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fg),this}intersectObject(e,t=!0,n=[]){return hg(e,this,n,t),n.sort(mg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)hg(e[r],this,n,t);return n.sort(mg),n}};function mg(e,t){return e.distance-t.distance}function hg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)hg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var gg=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),_g=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&G(`DataUtils.toHalfFloat(): Value out of range.`),e=Er(e,-65504,65504),gg.floatView[0]=e;let t=gg.uint32View[0],n=t>>23&511;return gg.baseTable[n]+((t&8388607)>>gg.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return gg.uint32View[0]=gg.mantissaTable[gg.offsetTable[t]+(e&1023)]+gg.exponentTable[t],gg.floatView[0]}(e)}};function vg(e,t,n,r){let i=function(e){switch(e){case ye:case be:return{byteLength:1,components:1};case Se:case xe:case Te:return{byteLength:2,components:1};case Ee:case et:return{byteLength:2,components:4};case we:case Ce:case W:return{byteLength:4,components:1};case nt:case rt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case it:return e*t;case lt:case ut:return e*t/i.components*i.byteLength;case dt:case ft:return e*t*2/i.components*i.byteLength;case at:return e*t*3/i.components*i.byteLength;case ot:case pt:return e*t*4/i.components*i.byteLength;case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yt:case xt:return Math.max(e,16)*Math.max(t,8)/4;case vt:case bt:return Math.max(e,8)*Math.max(t,8)/2;case St:case Ct:case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wt:case en:case tn:case nn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case an:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case on:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case un:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _n:case vn:case yn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bn:case xn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Sn:case Cn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function yg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var xg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Sg=class extends ea{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Eu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new id(5,5,5),i=new Cp({name:`CubemapFromEquirect`,uniforms:gp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_e),new Eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Eh(1,10,null),this._boxMesh=new cu(new id(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=e_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wg(e,t,n){return new Sg(e,{minFilter:ve,generateMipmaps:t,type:Te,colorSpace:or,depthBuffer:n})}function Tg(e,t,n){return new Cp({name:e,uniforms:t,vertexShader:xg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Eg(e){return Tg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function e_(e){return Tg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t_=256,n_=256,r_=512,i_=class{constructor(e){this._cubeMapGenerator=new Cg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ni(6/i),16),t_),o=Math.min(2*a,n_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wg(a,!1,!1),n.texture.minFilter=_e);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ni(n),n_),r_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ui},alphaMap:{value:null},alphaMapTransform:{value:new ui},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ui}},envmap:{envMap:{value:null},envMapRotation:{value:new ui},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ui}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ui}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ui},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ui},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ui},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ui}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ui}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ui}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ui},alphaTest:{value:0},uvTransform:{value:new ui}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ui},alphaMap:{value:null},alphaMapTransform:{value:new ui},alphaTest:{value:0}}},a_={basic:{uniforms:_p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:xg.meshbasic_vert,fragmentShader:xg.meshbasic_frag},lambert:{uniforms:_p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:xg.meshlambert_vert,fragmentShader:xg.meshlambert_frag},phong:{uniforms:_p([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xg.meshphong_vert,fragmentShader:xg.meshphong_frag},standard:{uniforms:_p([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xg.meshphysical_vert,fragmentShader:xg.meshphysical_frag},toon:{uniforms:_p([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:xg.meshtoon_vert,fragmentShader:xg.meshtoon_frag},matcap:{uniforms:_p([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:xg.meshmatcap_vert,fragmentShader:xg.meshmatcap_frag},points:{uniforms:_p([Z.points,Z.fog]),vertexShader:xg.points_vert,fragmentShader:xg.points_frag},dashed:{uniforms:_p([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xg.linedashed_vert,fragmentShader:xg.linedashed_frag},depth:{uniforms:_p([Z.common,Z.displacementmap]),vertexShader:xg.depth_vert,fragmentShader:xg.depth_frag},normal:{uniforms:_p([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:xg.meshnormal_vert,fragmentShader:xg.meshnormal_frag},sprite:{uniforms:_p([Z.sprite,Z.fog]),vertexShader:xg.sprite_vert,fragmentShader:xg.sprite_frag},background:{uniforms:{uvTransform:{value:new ui},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xg.background_vert,fragmentShader:xg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ui}},vertexShader:xg.backgroundCube_vert,fragmentShader:xg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xg.cube_vert,fragmentShader:xg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xg.equirect_vert,fragmentShader:xg.equirect_frag},distance:{uniforms:_p([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xg.distance_vert,fragmentShader:xg.distance_frag},shadow:{uniforms:_p([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:xg.shadow_vert,fragmentShader:xg.shadow_frag}};a_.physical={uniforms:_p([a_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ui},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ui},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ui},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ui},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ui},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ui},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ui},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ui},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ui},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ui},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ui},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ui},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ui}}]),vertexShader:xg.meshphysical_vert,fragmentShader:xg.meshphysical_frag};var o_={r:0,b:0,g:0},s_=new ra,c_=new ui;c_.set(-1,0,0,0,1,0,0,0,1);function l_(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new i_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(o_,yp(e)),n.buffers.color.setClear(o_.r,o_.g,o_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new cu(new id(1,1,1),new Cp({name:`BackgroundCubeMaterial`,uniforms:gp(a_.backgroundCube.uniforms),vertexShader:a_.backgroundCube.vertexShader,fragmentShader:a_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c_),l.material.toneMapped=mi.getTransfer(i.colorSpace)!==cr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cu(new fp(2,2),new Cp({name:`BackgroundMaterial`,uniforms:gp(a_.background.uniforms),vertexShader:a_.background.vertexShader,fragmentShader:a_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mi.getTransfer(i.colorSpace)!==cr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function u_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function d_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bc,s=new ui,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var m_=256,h_=3,g_=20,__=256,v_=16,y_=3,b_=new J,x_=new Y,S_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=b_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(x_));let h=new Eh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m_,ni(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?m_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wg(e,!1,!1),n=Math.log2(e)-h_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${__}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Tg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/v_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-y_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(__*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function C_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new S_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new S_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Sg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function w_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function T_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ts:ws)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function E_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function e1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}}}function t1(e,t,n){let r=new WeakMap,i=new Ti;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ta(h,p,m,u);g.type=W,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new q(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function n1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var r1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function i1(e,t,n,r,i,a){let o=new ea(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fc;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new wp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new cu(u,d),p=new yh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ea(t,n,{type:Te,depthBuffer:!1,stencilBuffer:!1}),c=new ea(t,n,{type:Te,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new td(t,n),a===!0&&(l.format=ct,l.type=tt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=r1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var a1=new wi,o1=new td(1,1),s1=new nd(1),c1=new ta,l1=new na,u1=new Eu,d1=[],f1=[],p1=new Float32Array(16),m1=new Float32Array(9),h1=new Float32Array(4);function g1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=d1[i];if(a===void 0&&(a=new Float32Array(i),d1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function v1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function y1(e,t){let n=f1[t];n===void 0&&(n=new Int32Array(t),f1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function b1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2fv(this.addr,t),v1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_1(n,t))return;e.uniform3fv(this.addr,t),v1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4fv(this.addr,t),v1(n,t)}}function w1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),v1(n,t)}else{if(_1(n,r))return;h1.set(r),e.uniformMatrix2fv(this.addr,!1,h1),v1(n,r)}}function T1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),v1(n,t)}else{if(_1(n,r))return;m1.set(r),e.uniformMatrix3fv(this.addr,!1,m1),v1(n,r)}}function E1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),v1(n,t)}else{if(_1(n,r))return;p1.set(r),e.uniformMatrix4fv(this.addr,!1,p1),v1(n,r)}}function e0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function t0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2iv(this.addr,t),v1(n,t)}}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_1(n,t))return;e.uniform3iv(this.addr,t),v1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4iv(this.addr,t),v1(n,t)}}function i0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_1(n,t))return;e.uniform2uiv(this.addr,t),v1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_1(n,t))return;e.uniform3uiv(this.addr,t),v1(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_1(n,t))return;e.uniform4uiv(this.addr,t),v1(n,t)}}function c0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function l0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?c0(o1):a1,n.setTexture2D(t||a,i)}function u0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||l1,i)}function d0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?c0(s1):u1,n.setTextureCube(t||a,i)}function f0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||c1,i)}function p0(e,t){e.uniform1fv(this.addr,t)}function m0(e,t){let n=g1(t,this.size,2);e.uniform2fv(this.addr,n)}function h0(e,t){let n=g1(t,this.size,3);e.uniform3fv(this.addr,n)}function g0(e,t){let n=g1(t,this.size,4);e.uniform4fv(this.addr,n)}function _0(e,t){let n=g1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function v0(e,t){let n=g1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function y0(e,t){let n=g1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function b0(e,t){e.uniform1iv(this.addr,t)}function x0(e,t){e.uniform2iv(this.addr,t)}function S0(e,t){e.uniform3iv(this.addr,t)}function C0(e,t){e.uniform4iv(this.addr,t)}function w0(e,t){e.uniform1uiv(this.addr,t)}function T0(e,t){e.uniform2uiv(this.addr,t)}function E0(e,t){e.uniform3uiv(this.addr,t)}function ev(e,t){e.uniform4uiv(this.addr,t)}function tv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i),o;_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?c0(o1):a1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i);_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||l1,a[e])}function rv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i),o;_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?c0(s1):u1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function iv(e,t,n){let r=this.cache,i=t.length,a=y1(n,i);_1(r,a)||(e.uniform1iv(this.addr,a),v1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||c1,a[e])}var av=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return b1;case 35664:return x1;case 35665:return S1;case 35666:return C1;case 35674:return w1;case 35675:return T1;case 35676:return E1;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return r0;case 5125:return i0;case 36294:return a0;case 36295:return o0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}(t.type)}},ov=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return p0;case 35664:return m0;case 35665:return h0;case 35666:return g0;case 35674:return _0;case 35675:return v0;case 35676:return y0;case 5124:case 35670:return b0;case 35667:case 35671:return x0;case 35668:case 35672:return S0;case 35669:case 35673:return C0;case 5125:return w0;case 36294:return T0;case 36295:return E0;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return iv}}(t.type)}},sv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cv=/(\w+)(\])?(\[|\.)?/g;function lv(e,t){e.seq.push(t),e.map[t.id]=t}function uv(e,t,n){let r=e.name,i=r.length;for(cv.lastIndex=0;;){let a=cv.exec(r),o=cv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lv(n,l===void 0?new av(s,e,t):new ov(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sv(s),lv(n,e)),n=e}}}var dv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);uv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pv=37297,mv=0,hv=new ui;function gv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _v={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vv=new J;function yv(e){return e!==``}function bv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cv(e){return e.replace(Sv,wv)}function wv(e,t){let n=xg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cv(n)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ev(e){return e.replace(Tv,ey)}function ey(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ty(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ny={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ry={302:`ENVMAP_MODE_REFRACTION`},iy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ay(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ny[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ry[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:iy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yv).join(`
`)).length>0&&(g+=`
`)):(h=[ty(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yv).join(`
`),g=[ty(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_v[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xg.colorspace_pars_fragment,function(e,t){let n=function(e){mi._getMatrix(hv,mi.workingColorSpace,e);let t=`mat3( ${hv.elements.map(e=>e.toFixed(4))} )`;switch(mi.getTransfer(e)){case sr:return[t,`LinearTransferOETF`];case cr:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mi.getLuminanceCoefficients(vv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vv.x.toFixed(4)}, ${vv.y.toFixed(4)}, ${vv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yv).join(`
`)),o=Cv(o),o=bv(o,n),o=xv(o,n),s=Cv(s),s=bv(s,n),s=xv(s,n),o=Ev(o),s=Ev(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fv(i,i.VERTEX_SHADER,v),x=fv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gv(i,b,`vertex`),n=gv(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new dv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,pv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var oy=0,sy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cy(e),t.set(e,n)),n}},cy=class{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}};function ly(e,t,n,r,i,a){let o=new ma,s=new sy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=a_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,V=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,H=!!i.roughnessMap,ie=i.anisotropy>0,ae=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,de=i.transmission>0,fe=ie&&!!i.anisotropyMap,pe=ae&&!!i.clearcoatMap,me=ae&&!!i.clearcoatNormalMap,he=ae&&!!i.clearcoatRoughnessMap,ge=oe&&!!i.diffuseRoughnessMap,_e=le&&!!i.iridescenceMap,U=le&&!!i.iridescenceThicknessMap,ve=ue&&!!i.sheenColorMap,ye=ue&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=de&&!!i.transmissionMap,we=de&&!!i.thicknessMap,W=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?rt.length-1:null,envMapSize:L?rt[0].width:null,aoMap:te,lightMap:R,bumpMap:z,normalMap:B,displacementMap:V,emissiveMap:ne,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:H,anisotropy:ie,anisotropyMap:fe,clearcoat:ae,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:oe,diffuseRoughnessMap:ge,dispersion:se,retroreflection:ce,iridescence:le,iridescenceMap:_e,iridescenceThicknessMap:U,sheen:ue,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:de,transmissionMap:Ce,thicknessMap:we,gradientMap:W,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:V&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:H&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:U&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||ie),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&mi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&mi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=a_[t];n=bp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ay(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function uy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function py(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dy),r.length>1&&r.sort(t||fy),i.length>1&&i.sort(t||fy)}}}function my(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new py,e.set(t,[i])):n>=r.length?(i=new py,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Y};break;case`SpotLight`:n={position:new J,direction:new J,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}var gy=0;function _y(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vy(e){let t=new hy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new ra,o=new ra;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_y);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yy(e){let t=new vy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function by(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yy(e),t.set(n,[a])):r>=i.length?(a=new yy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cy=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],wy=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ty=new ra,Ey=new J,e2=new J;function t2(e,t,n){let r=new Cu,i=new q,a=new q,o=new Ti,s=new tm,c=new nm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Cp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:xy,fragmentShader:Sy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fc;m.setAttribute(`position`,new Cs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new cu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ea(i.x,i.y,{format:dt,type:Te,minFilter:_e,magFilter:_e,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new td(i.x,i.y,W),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=st,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me}else l.isPointLight?(d.map=new Sg(i.x),d.map.depthTexture=new nd(i.x,we)):(d.map=new ea(i.x,i.y),d.map.depthTexture=new td(i.x,i.y,we)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=st,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=_e,d.map.depthTexture.magFilter=_e):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ey.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ey),e2.copy(e.position),e2.add(Cy[t]),e.up.copy(wy[t]),e.lookAt(e2),e.updateMatrixWorld(),n.makeTranslation(-Ey.x,-Ey.y,-Ey.z),Ty.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ty,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ea(i.x,i.y,{format:dt,type:Te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n2(e,t){let n=new function(){let t=!1,n=new Ti,r=null,i=new Ti(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new Ti().fromArray(P),L=new Ti().fromArray(F);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),H(!1),ie(1),z(e.CULL_FACE),re(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let ne={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(V[n],V[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ne[r],ne[i],ne[o],ne[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function H(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ie(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ae(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),H(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ae(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:ie,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ae,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mr(`canvas`)}function v(e,t,n){let r=1,i=se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sr:mi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{z(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mi.getPrimaries(mi.workingColorSpace),r=o.colorSpace===``?null:mi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(L(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ct,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[de]:e.REPEAT,[fe]:e.CLAMP_TO_EDGE,[pe]:e.MIRRORED_REPEAT},F={[me]:e.NEAREST,[he]:e.NEAREST_MIPMAP_NEAREST,[ge]:e.NEAREST_MIPMAP_LINEAR,[_e]:e.LINEAR,[U]:e.LINEAR_MIPMAP_NEAREST,[ve]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=me,s=s!==1003&&s!==1006&&a.mipmaps.length>0?he:me),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mi.getPrimaries(mi.workingColorSpace),r=o.colorSpace===``?null:mi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=oe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ct,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=vg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=vg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ie(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function V(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ie(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ie(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ie(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function re(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ne(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ne(i.__webglFramebuffer[0],t,0):ne(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),V(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),V(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let H=[];function ie(e){return Math.min(i.maxSamples,e.samples)}function ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?z(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&re(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ae(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ie(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),V(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&re(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(H.length=0,H.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&H.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,H))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=B,this.useMultisampledRTT=ae,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function i2(e,t){return{convert:function(n,r=``){let i,a=mi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,s2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cp({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cu(new fp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c2=class extends br{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new s2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new q,C=null,w=null,T=new gh;T.viewport=new Ti;let E=new gh;E.viewport=new Ti;let D=[T,E],O=new eg,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new co,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new co,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new co,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ct:st,a=_.stencil?tt:we);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ea(d.textureWidth,d.textureHeight,{format:ot,type:ye,depthTexture:new td(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ea(f.framebufferWidth,f.framebufferHeight,{format:ot,type:ye,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,F=new yg;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new gh,o.layers.enable(n),o.viewport=new Ti,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new rd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},l2=new ra,u2=new ui;u2.set(-1,0,0,0,1,0,0,0,1);function d2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function f2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m2=null,h2=class{constructor(e={}){let{canvas:t=function(){let e=mr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ye}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pt,ft,ut]),g=new Set([ye,we,Se,tt,Ee,et]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ar;let j=0,M=0,N=null,ee=-1,P=null,F=new Ti,I=new Ti,L=null,te=new Y(0),R=0,z=t.width,B=t.height,V=1,ne=null,re=null,H=new Ti(0,0,z,B),ie=new Ti(0,0,z,B),ae=!1,oe=new Cu,se=new Tu,ce=!1,le=!1,ue=new ra,de=new J,pe=new Ti,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return N===null?V:1}let U=n;function be(e,n){return t.getContext(e,n)}let xe,Ce,W,nt,rt,it,at,ot,st,ct,lt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,tn,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,rn,!1),U===null){let t=`webgl2`;if((U=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),K(`WebGLRenderer: `+e.message),e}function Et(){xe=new w_(U),xe.init(),Ct=new i2(U,xe),Ce=new f_(U,xe,e,Ct),W=new n2(U,xe),Ce.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),O=U.createFramebuffer(),k=U.createFramebuffer(),A=U.createFramebuffer(),nt=new e1(U),rt=new uy,it=new r2(U,xe,W,rt,Ce,Ct,nt),at=new C_(T),ot=new bg(U),wt=new u_(U,ot),st=new T_(U,ot,nt,wt),ct=new n1(U,st,ot,wt,nt),bt=new t1(U,Ce,it),_t=new p_(rt),lt=new ly(T,at,xe,Ce,wt,_t),mt=new d2(T,rt),ht=new my,gt=new by(xe),yt=new l_(T,at,W,ct,p,s),vt=new t2(T,ct,Ce),Tt=new f2(U,nt,Ce,W),xt=new d_(U,xe,nt),St=new E_(U,xe,nt),nt.programs=lt.programs,T.capabilities=Ce,T.extensions=xe,T.properties=rt,T.renderLists=ht,T.shadowMap=vt,T.state=W,T.info=nt}m!==1009&&(w=new i1(m,t.width,t.height,o,r,i));let en=new c2(T,U);function tn(e){e.preventDefault(),gr(`WebGLRenderer: Context Lost.`),E=!0}function nn(){gr(`WebGLRenderer: Context Restored.`),E=!1;let e=nt.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;Et(),nt.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function rn(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function an(e){let t=e.target;t.removeEventListener(`dispose`,an),function(e){(function(e){let t=rt.get(e).programs;t!==void 0&&(t.forEach(function(e){lt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&lt.releaseShaderCache(e)})(e),rt.remove(e)}(t)}function on(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ce===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,_n(e,t,r),e.side=0,e.needsUpdate=!0,_n(e,t,r),e.side=2):_n(e,t,r)}this.xr=en,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(e){e!==void 0&&e!==V&&(V=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){en.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*V),t.height=Math.floor(n*V),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*V,B*V).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,V=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(H)},this.setViewport=function(e,t,n,r){e.isVector4?H.set(e.x,e.y,e.z,e.w):H.set(e,t,n,r),W.viewport(F.copy(H).multiplyScalar(ge()).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),W.scissor(I.copy(ie).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){W.setScissorTest(ae=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,U.clearBufferiv(U.COLOR,0,v))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),w!==null&&w.dispose(),yt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),rt.dispose(),at.dispose(),ct.dispose(),st.dispose(),wt.dispose(),Tt.dispose(),lt.dispose(),en.dispose(),en.removeEventListener(`sessionstart`,cn),en.removeEventListener(`sessionend`,ln),un.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=me),it.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:mi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=at.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=rt.get(r),b=x.state.lights;if(ce===!0&&(le===!0||e!==P)){let t=e===P&&r.id===ee;_t.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===gn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=rt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=_n(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):_n(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(W.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(U,`projectionMatrix`,e.projectionMatrix),A.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(U,de.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(U,`sunShadowMap`,b.state.sunShadowMap,it),b.state.directionalShadowMap.length>0&&A.setValue(U,`directionalShadowMap`,b.state.directionalShadowMap,it),b.state.spotShadowMap.length>0&&A.setValue(U,`spotShadowMap`,b.state.spotShadowMap,it),b.state.pointShadowMap.length>0&&A.setValue(U,`pointShadowMap`,b.state.pointShadowMap,it)),i.isSkinnedMesh){A.setOptional(U,i,`bindMatrix`),A.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(U,`boneTexture`,e.boneTexture,it))}i.isBatchedMesh&&(A.setOptional(U,i,`batchingTexture`),A.setValue(U,`batchingTexture`,i._matricesTexture,it),A.setOptional(U,i,`batchingIdTexture`),A.setValue(U,`batchingIdTexture`,i._indirectTexture,it),A.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(U,`batchingColorTexture`,i._colorsTexture,it));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&bt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(m2===null&&(m2=new uu(p2,16,16,dt,Te),m2.name=`DFG_LUT`,m2.minFilter=_e,m2.magFilter=_e,m2.wrapS=fe,m2.wrapT=fe,m2.generateMipmaps=!1,m2.needsUpdate=!0),m2)),O){if(A.setValue(U,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&mt.refreshFogUniforms(j,a),mt.refreshMaterialUniforms(j,r,V,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}dv.upload(U,vn(v),j,it)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dv.upload(U,vn(v),j,it),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(U,`center`,i.center),A.setValue(U,`modelViewMatrix`,i.modelViewMatrix),A.setValue(U,`normalMatrix`,i.normalMatrix),A.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=st.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;wt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=ot.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*ge()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ot.get(c).bytesPerElement:1,o=rt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=gt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),le=this.localClippingEnabled,(ce=_t.init(this.clippingPlanes,le))===!0&&_t.setGlobalState(this.clippingPlanes,t),D!==null&&vt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];on(o,n,t,e),r.add(o)}else on(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=rt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sn=null;function cn(){un.stop()}function ln(){un.start()}let un=new yg;function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?se:oe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ue);let i=ct.update(e),a=e.material;a.visible&&b.push(e,i,a,n,pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?se:oe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(ue)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,pe.z,s,t)}}else a.visible&&b.push(e,i,a,n,pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function fn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ce===!0&&_t.setGlobalState(T.clippingPlanes,n),r&&W.viewport(F.copy(r)),i.length>0&&mn(i,t,n),a.length>0&&mn(a,t,n),o.length>0&&mn(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function pn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ea(1,1,{generateMipmaps:!0,type:e?Te:ye,minFilter:ve,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),(R=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&yt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ce===!0&&_t.setGlobalState(T.clippingPlanes,r),mn(e,n,r),it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,hn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(it.updateMultisampleRenderTarget(a),it.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function mn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&hn(o,t,n,s,l,c)}}function hn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function gn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function _n(e,t,n){t.isScene!==!0&&(t=me);let r=rt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=lt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=lt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=at.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,an),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return yn(e,s),d}else s.uniforms=lt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=lt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),yn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=gn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function vn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yn(e,t){let n=rt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bn(e){let t=rt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}un.setAnimationLoop(function(e){sn&&sn(e)}),typeof self<`u`&&un.setContext(self),this.setAnimationLoop=function(e){sn=e,en.setAnimationLoop(e),e===null?un.stop():un.start()},en.addEventListener(`sessionstart`,cn),en.addEventListener(`sessionend`,ln),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=en.enabled===!0&&en.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),en.enabled===!0&&en.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(en.cameraAutoUpdate===!0&&en.updateCamera(t),t=en.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=gt.get(e,C.length),x.init(t),x.state.textureUnits=it.getTextureUnits(),C.push(x),ue.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?se.setFromArrayCamera(t):oe.setFromProjectionMatrix(ue,pr,t.reversedDepth),le=this.localClippingEnabled,ce=_t.init(this.clippingPlanes,le),b=ht.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,en.enabled===!0&&en.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,T.sortObjects)}dn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ne,re),(he=en.enabled===!1||en.isPresenting===!1||en.hasDepthSensing()===!1)&&yt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ce===!0&&_t.beginShadows();let i=x.state.shadowsArray;if(vt.render(i,e,t),ce===!0&&_t.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)pn(n,r,e,i[t]);he&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];fn(b,e,n,n.viewport)}}else r.length>0&&pn(n,r,e,t),he&&yt.render(e),fn(b,e,t)}N!==null&&M===0&&(it.updateMultisampleRenderTarget(N),it.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),wt.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],it.setTextureUnits(x.state.textureUnits),ce===!0&&_t.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=rt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),rt.get(e.texture).__webglTexture=t,rt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=rt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=rt.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),L=e.scissorTest,W.viewport(F),W.scissor(I),W.setScissorTest(L),ee=-1;return}if(o.__webglFramebuffer===void 0)it.setupRenderTarget(e);else if(o.__hasExternalTextures)it.rebindTextures(e,rt.get(e.texture).__webglTexture,rt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&rt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);it.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=rt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&it.useMultisampledRTT(e)===!1?rt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),L=e.scissorTest}else F.copy(H).multiplyScalar(V).round(),I.copy(ie).multiplyScalar(V).round(),L=ae;if(n!==0&&(r=O),W.bindFramebuffer(U.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(F),W.scissor(I),W.setScissorTest(L),i){let r=rt.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=rt.get(e.textures[r]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=rt.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=rt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=bn(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{W.bindFramebuffer(U.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=rt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=W.getBoundFramebuffer(U.READ_FRAMEBUFFER);W.bindFramebuffer(U.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let f=bn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Ct.convert(u),Ct.convert(d),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(U.READ_FRAMEBUFFER,o);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,p),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(p),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;it.setTexture2D(e,0),W.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(it.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(it.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(it.setTexture2D(t,0),v=U.TEXTURE_2D),W.activeTexture(U.TEXTURE0),W.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(U.UNPACK_ROW_LENGTH),b=W.getParameter(U.UNPACK_IMAGE_HEIGHT),x=W.getParameter(U.UNPACK_SKIP_PIXELS),S=W.getParameter(U.UNPACK_SKIP_ROWS),C=W.getParameter(U.UNPACK_SKIP_IMAGES);W.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(U.UNPACK_SKIP_PIXELS,l),W.pixelStorei(U.UNPACK_SKIP_ROWS,u),W.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=rt.get(e),r=rt.get(t),h=rt.get(n.__renderTarget),g=rt.get(r.__renderTarget);W.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||rt.has(e)){let n=rt.get(e),r=rt.get(t);W.bindFramebuffer(U.READ_FRAMEBUFFER,k),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);W.bindFramebuffer(U.READ_FRAMEBUFFER,null),W.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(U.UNPACK_ROW_LENGTH,y),W.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(U.UNPACK_SKIP_PIXELS,x),W.pixelStorei(U.UNPACK_SKIP_ROWS,S),W.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){rt.get(e).__webglFramebuffer===void 0&&it.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?it.setTextureCube(e,0):e.isData3DTexture?it.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?it.setTexture2DArray(e,0):it.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,W.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mi._getDrawingBufferColorSpace(e),t.unpackColorSpace=mi._getUnpackColorSpace()}},g2=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_2=new yh(-1,1,1,-1,0,1),v2=new class extends fc{constructor(){super(),this.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new X([0,2,0,0,2,0],2))}},y2=class{constructor(e){this._mesh=new cu(v2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},b2=`
  uniform vec3 cells;
  uniform vec2 tiles;
  uniform vec3 minCorner;
  uniform float dx,dt,seconds;
  uniform vec3 air;
  uniform sampler2D flow, dye, guessV, guessD, curlMap, pressureMap;
  const vec3 X=vec3(1.,0.,0.), Y=vec3(0.,1.,0.), Z=vec3(0.,0.,1.);
  vec3 voxel(){
    vec2 k=floor(gl_FragCoord.xy/cells.xy);
    return vec3(mod(gl_FragCoord.xy,cells.xy),k.y*tiles.x+k.x+.5);
  }
  vec2 sliceUV(vec2 xy, float z){
    return (vec2(mod(z,tiles.x),floor(z/tiles.x))+xy/cells.xy)/tiles;
  }
  vec4 getCell(sampler2D field,vec3 p){
    vec3 k=clamp(p,vec3(.5),cells-.5);
    return texture(field,sliceUV(k.xy,floor(k.z)));
  }
  vec4 linearCell(sampler2D field, vec3 p) {
    vec3 k=clamp(p,vec3(.5),cells-.5);
    float z=floor(k.z-.5);
    return mix(texture(field,sliceUV(k.xy,z)),texture(field,sliceUV(k.xy,min(z+1.,cells.z-1.))),fract(k.z-.5));
  }
  float floorY(vec3 p){
    float x=abs(minCorner.x+p.x*dx);
    return ((x>7.? .14:0.)-minCorner.y)/dx;
  }
  bool wall(vec3 p){
    vec3 w=minCorner+p*dx;
    return abs(w.x)>9.65 && w.y<7.6 && w.z>-60. && w.z<48.;
  }
  vec3 clipVelocity(vec3 p,vec3 v) {
    if(p.y<floorY(p)+.96)v.y=max(0.,v.y);
    if(wall(p+X))v.x=min(0.,v.x);
    if(wall(p-X))v.x=max(0.,v.x);
    return v;
  }
`,x2=`
  layout(location=0) out vec4 nextV;
  layout(location=1) out vec4 nextD;
`,S2=x2+`
  void main(){
    vec3 p=voxel();
    vec3 offset=(getCell(flow,p).xyz+air)*(.5*dt/dx);
    vec3 foot=p-(linearCell(flow,p-offset).xyz+air)*(dt/dx);
    nextV=linearCell(flow,foot);
    nextD=linearCell(dye,foot);
  }
`,C2=x2+`
  uniform int eventCount;
  uniform vec4 source[16], momentum[16], pigment[16];
  uniform float lift, decay;
  // Limit reversed transport at boundaries of the plume to avoid ringing
  // and negative density. Heat and pigment travel with the velocity field.
  void main(){
    vec3 p=voxel();
    vec3 world=minCorner+p*dx;
    if(p.y<floorY(p)||wall(p)){nextV=vec4(0.);nextD=vec4(0.);return;}
    vec4 oldV=getCell(flow,p),oldD=getCell(dye,p);
    vec4 v=getCell(guessV,p),d=getCell(guessD,p);
    vec3 reverseFoot=p+(v.xyz+air)*dt/dx;
    vec4 dv=.5*(oldV-linearCell(guessV,reverseFoot));
    v+=clamp(dv,-.16,.16)*.69;
    if(d.a>.0004){
      vec4 correction=.5*(oldD-linearCell(guessD,reverseFoot));
      float limit=.42*d.a;
      d=max(vec4(0.),d+clamp(correction,-limit,limit)*.84);
    }
    v.xyz*=exp(-dt*(.84+.16*length(v.xyz)));
    v.w*=exp(-dt*1.21);
    d*=exp(-dt*decay);
    // Sources are bounded, short-lived impulses from the particle integrator.
    // The local curl is different for each event, including simultaneous ones.
    for(int i=0;i<16;++i){
      if(i>=eventCount)break;
      vec3 delta=(world-source[i].xyz)/source[i].w;
      float r2=dot(delta,delta);
      if(r2>8.)continue;
      float g=exp(-r2);
      vec3 u=momentum[i].xyz;
      float amount=g*pigment[i].w;
      v.xyz+=g*(u+cross(delta,u.yzx)*.83+delta*.32)*momentum[i].w;
      v.w+=amount*.73;
      d+=vec4(pigment[i].rgb,1.)*amount;
    }
    float temp=min(3.,v.w);
    v.y+=dt*(temp*lift-.13*min(1.2,d.a));
    v.xyz=clipVelocity(p,v.xyz+air)-air;
    // Open boundaries bleed out continuously. The street is a solid floor.
    vec3 outside=min(vec3(p.x,100.,p.z),cells-p);
    float edge=smoothstep(.04,4.6,min(outside.x,min(outside.y,outside.z)));
    nextV=vec4(clamp(v.xyz,-6.,6.),clamp(temp,0.,3.))*edge;
    nextD=d*(edge/max(1.,d.a/5.6));
  }
`,w2=`void main(){gl_Position=vec4(position.xy,0.,1.);}`,T2=(e,t,n=1,r=ot)=>new ea(e,t,{count:n,format:r,type:Te,depthBuffer:!1,stencilBuffer:!1,minFilter:_e,magFilter:_e,generateMipmaps:!1}),E2=()=>Array.from({length:16},()=>new Ti),e4=e=>new dg(e),t4=class{renderer;cells=new J(96,72,96);tiles=new q(12,8);minCorner=new J;source=E2();momentum=E2();pigment=E2();u={cells:e4(this.cells),tiles:e4(this.tiles),minCorner:e4(this.minCorner),seconds:e4(0),dx:e4(0),dt:e4(0),air:e4(new J),drift:e4(new J),flow:e4(null),dye:e4(null),guessV:e4(null),guessD:e4(null),curlMap:e4(null),pressureMap:e4(null),eventCount:e4(0),source:e4(this.source),momentum:e4(this.momentum),pigment:e4(this.pigment),lift:e4(1),decay:e4(1),day:e4(0),lightAt:e4(new J),flash:e4(new Y),lit:e4(null),sceneZ:e4(null),screenSize:e4(new q),unproject:e4(new ra),cameraEye:e4(new J),fade:e4(1),extinction:e4(2.9),detail:e4(function(){let e=1199,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)>>>24,n=new Uint8Array(1048576),r=e=>e*e*(3-2*e);for(let e=0;e<4;e++){let i=new Float32Array(262144);for(let[e,n]of[[8,.68],[16,.46],[32,.31],[64,.19]]){let a=Uint8Array.from({length:e**3},t),o=64/e,s=e-1;for(let t=0;t<64;t++)for(let c=0;c<64;c++){let l=c/o,u=t/o,d=l|0,f=u|0,p=r(l-d),m=r(u-f),h=(d+f*e)*e,g=((d+1&s)+f*e)*e,_=(d+(f+1&s)*e)*e,v=((d+1&s)+(f+1&s)*e)*e,y=e=>((1-p)*a[h+e]+p*a[g+e])*(1-m)+((1-p)*a[_+e]+p*a[v+e])*m;for(let e=0;e<64;e++){let a=e/o,l=a|0,u=r(a-l);i[e+64*(c+64*t)]+=((1-u)*y(l)+u*y(l+1&s)-128)*n}}}for(let t=0;t<i.length;t++)n[t*4+e]=oi.clamp(128+i[t]*1.18,0,255)}let i=new na(n,64,64,64);return i.wrapS=i.wrapT=i.wrapR=de,i.minFilter=i.magFilter=_e,i.needsUpdate=!0,i}())};shader(e){return new y2(new Cp({glslVersion:fr,vertexShader:w2,fragmentShader:b2+e,uniforms:this.u,depthTest:!1,depthWrite:!1,blending:0}))}predict=this.shader(S2);revise=this.shader(C2);curl=this.shader(`
  out vec4 result;
  void main(){
    vec3 p=voxel();
    vec3 a=getCell(flow,p+X).xyz-getCell(flow,p-X).xyz;
    vec3 b=getCell(flow,p+Y).xyz-getCell(flow,p-Y).xyz;
    vec3 c=getCell(flow,p+Z).xyz-getCell(flow,p-Z).xyz;
    result=vec4(b.z-c.y,c.x-a.z,a.y-b.x,a.x+b.y+c.z)*.5;
  }
`);solve=this.shader(`
  out vec4 result;
  void main(){
    vec3 p=voxel();
    float sum=getCell(pressureMap,p+X).r+getCell(pressureMap,p-X).r+
      getCell(pressureMap,p+Y).r+getCell(pressureMap,p-Y).r+
      getCell(pressureMap,p+Z).r+getCell(pressureMap,p-Z).r;
    result=vec4((sum-getCell(curlMap,p).a)/6.,0.,0.,1.);
  }
`);subtract=this.shader(`
  out vec4 result;
  float strength(vec3 p){return length(getCell(curlMap,p).xyz);}
  void main(){
    vec3 p=voxel();
    vec3 grad=vec3(getCell(pressureMap,p+X).r-getCell(pressureMap,p-X).r,
                  getCell(pressureMap,p+Y).r-getCell(pressureMap,p-Y).r,
                  getCell(pressureMap,p+Z).r-getCell(pressureMap,p-Z).r);
    vec3 N=vec3(strength(p+X)-strength(p-X),strength(p+Y)-strength(p-Y),strength(p+Z)-strength(p-Z));
    N*=inversesqrt(dot(N,N)+.00001);
    vec4 v=getCell(flow,p);
    vec3 w=getCell(curlMap,p).xyz;
    v.xyz+=cross(N,w)*(dt*8.15)-grad*.5;
    result=vec4(clipVelocity(p,clamp(v.xyz,-6.,6.)+air)-air,v.w);
  }
`);lighting=this.shader(`
  uniform vec3 lightAt,flash;
  uniform float day;
  out vec4 result;
  const vec3 sun=vec3(.58,.71,.39);
  void main(){
    vec3 p=voxel();
    vec4 ink=getCell(dye,p);
    if(ink.a<.00028){result=vec4(0.);return;}
    vec3 particle=ink.rgb/ink.a;
    vec3 w=minCorner+p*dx;
    float thickness=0.;
    for(int i=1;i<=9;i++){
      float stepLen=.63+float(i)*.53;
      float offset=float(i)*(.78+float(i)*.27);
      thickness+=linearCell(dye,p+sun*offset).a*stepLen;
    }
    float visibility=exp(-thickness*dx*4.78);
    float sky=exp(-1.28*dx*(getCell(dye,p+Y*2.).a+getCell(dye,p+Y*5.).a+getCell(dye,p+Y*9.).a));
    float bounce=.36+.64*smoothstep(-.1,1.65,w.y);
    vec3 ambient=mix(vec3(.045,.062,.105),vec3(.247,.279,.327),day)*bounce*(.38+.62*sky);
    vec3 direct=mix(vec3(.073,.086,.16),vec3(.782,.734,.688),day)*(.042+.958*visibility);
    vec3 toFlash=lightAt-w;
    vec3 impact=flash/(.11+dot(toFlash,toFlash))*(.2+.8*sky);
    if(dx<.01) impact=flash*.21/(.00135+dot(toFlash,toFlash));
    float lampZ=round((w.z+51.)/15.)*15.-51.;
    vec3 toLamp=vec3(7.55-abs(w.x),4.56-w.y,lampZ-w.z);
    vec3 street=(1.-day)*vec3(3.84,1.56,.54)/(1.+dot(toLamp,toLamp));
    result=vec4(particle*(ambient+direct+street+impact)+impact*.022,1.)*ink.a;
  }
`);view=this.shader(`
  precision highp sampler3D;
  uniform sampler3D detail;
  uniform sampler2D lit,sceneZ;
  uniform vec2 screenSize;
  uniform vec3 cameraEye,drift;
  uniform mat4 unproject;
  uniform float day,fade,extinction;
  out vec4 result;
  float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){
    vec2 uv=gl_FragCoord.xy/screenSize;
    float depth=texture(sceneZ,uv).r;
    vec4 point=unproject*vec4(2.*uv-1.,2.*depth-1.,1.);
    vec3 hit=point.xyz/point.w;
    vec3 ray=hit-cameraEye;
    float distanceToScene=length(ray);
    ray/=distanceToScene;
    vec3 a=(minCorner-cameraEye)/ray;
    vec3 b=(minCorner+cells*dx-cameraEye)/ray;
    vec3 front=min(a,b),back=max(a,b);
    float start=max(0.,max(max(front.x,front.y),front.z));
    float end=min(distanceToScene,min(min(back.x,back.y),back.z));
    if(end<=start){result=vec4(0.);return;}
    float stride=max(dx*.83,(end-start)/108.);
    float t=start+grain(gl_FragCoord.xy)*stride;
    float transmit=1.;
    vec3 color=vec3(0.);
    const vec3 sun=vec3(.58,.71,.39);
    float angular=1.+day*.53*pow(max(0.,dot(ray,sun)),6.);
    // The finer density structures use two octaves of a repeating 3D field.
    for(int i=0;i<110;i++){
      if(t>=end||transmit<.009)break;
      vec3 w=cameraEye+ray*t;
      vec3 p=(w-minCorner)/dx;
      vec4 v=linearCell(lit,p);
      if(v.a>.00065){
        vec3 q=(w-drift)*(dx<.01 ? 3.42 : .32);
        vec4 n=texture(detail,q);
        vec4 micro=texture(detail,q*2.82+n.zxy*.145);
        vec3 twist=((n.xyz-.5)*4.41+(micro.xyz-.5)*1.62);
        v=mix(v,linearCell(lit,p+twist),.93);
        float lace=texture(detail,q*6.28+.18*micro.zxy).w;
        float turbulent=max(.012,.93+1.81*(n.w-.5)+1.08*(micro.w-.5)+.57*(lace-.5));
        float folds=clamp(.97+.49*(n.y-.5)+.23*(micro.z-.5)+.13*(lace-.5),.53,1.31);
        float scatter=1.-exp(-v.a*turbulent*extinction*stride*fade);
        color+=transmit*scatter*(v.rgb/max(.0001,v.a))*angular*folds;
        transmit*=1.-scatter;
      }
      t+=stride;
    }
    // March back toward the sun from the road to cast moving, soft shadows.
    if(dx>.01 && hit.y<.18 && day>.001 && distanceToScene-end<.22){
      float shade=0.;
      vec3 p=(hit-minCorner)/dx;
      for(int i=0;i<17;i++){
        float k=float(i);
        vec3 sampleAt=p+sun*(1.3+k*(.98+.187*k));
        if(any(lessThan(sampleAt,vec3(0.)))||any(greaterThan(sampleAt,cells)))break;
        shade+=linearCell(lit,sampleAt).a*(1.+k*.374);
      }
      transmit*=mix(1.,exp(-shade*dx*extinction*fade),day*.52);
    }
    result=vec4(color,1.-transmit);
  }
`);w=this.cells.x*this.tiles.x;h=this.cells.y*this.tiles.y;a=T2(this.w,this.h,2);b=T2(this.w,this.h,2);predicted=T2(this.w,this.h,2);projected=T2(this.w,this.h);spin=T2(this.w,this.h);p=T2(this.w,this.h,1,lt);q=T2(this.w,this.h,1,lt);lit=T2(this.w,this.h);screen=T2(1,1);over=new y2(new Cp({uniforms:{image:e4(this.screen.texture)},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D image;void main(){gl_FragColor=texture2D(image,v);}`,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1}));kind=`cracker`;remaining=0;idle=0;count=0;ready=!1;accumulator=0;fresh=!0;lightDirty=!0;cameraOrigin=new J;constructor(e){this.renderer=e}prepare(){let e=this.renderer,t=e.getRenderTarget(),n=new ea(1,1,{depthTexture:new td(1,1)}),r=[this.a,this.b,this.projected,this.spin,this.predicted,this.p,this.q,this.lit];for(let e of r)e.scissorTest=!0,e.scissor.set(0,0,1,1);this.begin(new J,`cracker`),this.remaining=1,this.update(.02,new J);let i=new gh;e.setRenderTarget(n),e.clear(),this.composite(n,i,0,new vh(0xffbb33,0)),e.setRenderTarget(t),this.u.sceneZ.value=null,n.dispose();for(let e of r)e.scissorTest=!1;this.clear()}get active(){return this.remaining>0||this.count>0}clear(){this.remaining=this.count=this.accumulator=this.idle=0,this.ready=!1,this.fresh=!0}begin(e,t){if(this.ready&&this.active&&this.kind===t&&this.cameraOrigin.distanceTo(e)<1.9&&this.idle<.15)return;this.clear(),this.kind=t;let n=this.u,r=t===`wick`?.0075:t===`smoke`?.094:t===`sparkler`?.042:t===`cracker`||t===`chain`?.068:.082;this.cameraOrigin.copy(e),this.minCorner.set(e.x-this.cells.x*r*.5,t===`wick`?Math.max(0,e.y-.177):0,e.z-this.cells.z*r*.5),n.dx.value=r,n.drift.value.set(0,0,0),n.seconds.value=0,n.lift.value=t===`wick`?.55:t===`smoke`?3.16:1.32,n.decay.value=t===`wick`?1.83:t===`smoke`?.42:t===`cracker`?.84:.68,n.extinction.value=t===`wick`?23.8:t===`smoke`?4.18:3.09,this.ready=!0}inject(e,t,n,r,i,a,o,s,c,l,u){let d=this.kind===`wick`;if(!this.ready||!d&&o<.042||l<.016)return!1;let f=this.u.dx.value;if(t-this.minCorner.y>this.cells.y*f*.89||t<this.minCorner.y||Math.abs(e-this.cameraOrigin.x)>this.cells.x*f*.4||Math.abs(n-this.cameraOrigin.z)>this.cells.z*f*.4)return!1;let p=this.count,m=this.kind===`cracker`||this.kind===`chain`,h=this.kind===`smoke`;if(this.remaining=Math.max(this.remaining,Math.min(7.5,c+.9)),this.idle=0,p===16)return!0;let g=d?.022:m?.104:h?.018:.059,_=d?Math.max(f*1.6,o*.79):Math.max(f*1.52,o*(m?1.13:1.27)+.052*s);this.source[p].set(e+r*g,Math.max(t+i*g,_*.42),n+a*g,_);let v=d?.42:m?.92:h?.66:.51;this.momentum[p].set(r,i,a,v);let y=l*(h?1.82:m?1.38:.97),b=e=>Math.min(1.13,Math.max(.04,e)**1.85);return this.pigment[p].set(b(u[0]),b(u[1]),b(u[2]),y),this.count++,!0}pass(e,t){this.renderer.setRenderTarget(t),e.render(this.renderer)}simulate(e,t){let n=this.u,r=t.clone().multiplyScalar(this.kind===`wick`?.138:.62);n.dt.value=e,n.seconds.value+=e,this.idle+=e,this.remaining-=e;let i=this.kind===`wick`?0:oi.smoothstep(this.idle,.15,.65);if(this.minCorner.addScaledVector(r,e*i),n.drift.value.addScaledVector(r,e*.81).y+=e*(this.kind===`wick`?.164:.39),n.air.value.copy(r).multiplyScalar(1-i),this.fresh){let e=this.renderer.getClearAlpha();this.renderer.setClearAlpha(0);for(let e of[this.a,this.projected,this.p])this.renderer.setRenderTarget(e),this.renderer.clear(!0,!1,!1);this.renderer.setClearAlpha(e),this.fresh=!1}n.eventCount.value=this.count,n.flow.value=this.projected.texture,n.dye.value=this.a.textures[1],this.pass(this.predict,this.predicted),n.guessV.value=this.predicted.textures[0],n.guessD.value=this.predicted.textures[1],this.pass(this.revise,this.b);let a=this.a;this.a=this.b,this.b=a,n.flow.value=this.a.textures[0],n.dye.value=this.a.textures[1],this.pass(this.curl,this.spin),n.curlMap.value=this.spin.texture;for(let e=0;e<10;e++){n.pressureMap.value=this.p.texture,this.pass(this.solve,this.q);let e=this.q;this.q=this.p,this.p=e}n.pressureMap.value=this.p.texture,this.pass(this.subtract,this.projected),this.count=0,this.lightDirty=!0}update(e,t){if(!this.active||(this.accumulator+=e,this.accumulator<1/74&&!this.count))return;let n=this.renderer.getRenderTarget(),r=this.renderer.autoClear;this.renderer.autoClear=!1;let i=this.accumulator,a=Math.max(1,Math.ceil(i/.043));for(let e=0;e<a;e++)this.simulate(i/a,t);this.accumulator=0,this.renderer.autoClear=r,this.renderer.setRenderTarget(n)}composite(e,t,n,r){if(!this.active||this.fresh||!e.depthTexture)return;let i=this.renderer,a=this.u,o=i.autoClear;i.autoClear=!1,(this.lightDirty||n!==a.day.value||r.intensity>.01)&&(a.lightAt.value.copy(r.position),a.flash.value.copy(r.color).multiplyScalar(Math.min(4,r.intensity*.29)),a.day.value=n,this.pass(this.lighting,this.lit),this.lightDirty=!1);let s=Math.min(.76,Math.sqrt(115e4/(e.width*e.height)));this.screen.setSize(Math.round(e.width*s),Math.round(e.height*s)),a.fade.value=oi.smoothstep(this.remaining,0,1.3),a.lit.value=this.lit.texture,a.screenSize.value.set(this.screen.width,this.screen.height),a.sceneZ.value=e.depthTexture,a.cameraEye.value.copy(t.position),a.unproject.value.multiplyMatrices(t.matrixWorld,t.projectionMatrixInverse),this.pass(this.view,this.screen),this.pass(this.over,e),i.autoClear=o}};function n4(e,t,n,r,i,a,o,s,c){let l=Object.values(r).reduce((e,t)=>e+t),u=new Float32Array(l*n),d=new Ch(u,l).setUsage(dr),f=new Sh;f.setIndex([0,1,2,0,2,3]),f.setAttribute(`position`,new Cs(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));let p=0;for(let[e,t]of Object.entries(r))f.setAttribute(e,new gc(d,t,p)),p+=t;let m=new Cp({vertexShader:i,fragmentShader:a,transparent:!0,depthWrite:!1,blending:s?2:1,toneMapped:!1,uniforms:c}),h=new cu(f,m);return h.frustumCulled=!1,h.renderOrder=o,h.name=t,h.visible=!1,e.add(h),{data:u,mesh:h,commit:e=>{h.visible=e>0,f.instanceCount=e/l,e>0&&(d.clearUpdateRanges(),d.addUpdateRange(0,e),d.needsUpdate=!0)},dispose:()=>{e.remove(h),f.dispose(),m.dispose()}}}var r4=`
  attribute vec3 aStart, aEnd, aColor;
  attribute vec2 aStyle;
  uniform vec2 viewport;
  varying vec2 uvPx;
  varying vec3 radiance;
  varying vec3 shape;
  void main() {
    vec4 p = projectionMatrix * modelViewMatrix * vec4(aStart, 1.);
    vec4 q = projectionMatrix * modelViewMatrix * vec4(aEnd, 1.);
    if (p.w < .05 || q.w < .05) {
      gl_Position = vec4(3., 3., 3., 1.);
      return;
    }
    vec2 ab = (q.xy / q.w - p.xy / p.w) * (.5 * viewport);
    float len = length(ab);
    vec2 dir = len < .001 ? vec2(1.,0.) : ab / len;
    float w = aStyle.x * .5 * projectionMatrix[1][1] * viewport.y / q.w;
    float style=aStyle.y;
    bool line=style<.5;
    float footprint=clamp(viewport.y*.0011,.84,1.38);
    // Airy core plus physical size in quadrature. Prevent a nearby grain
    // from turning into a billboard when the camera travels through a plume.
    float limit=footprint*(style< -1.5?1.83:3.74);
    float resolved=w*inversesqrt(1.+w*w/(limit*limit));
    float width=line?sqrt(footprint*footprint+resolved*resolved):max(footprint,w);
    float radius=width*(line?3.9:1.);
    float t=.5+.5*position.x;
    vec2 corner=position.xy*radius;
    vec4 clip=mix(p,q,t);
    clip.xy+=(dir*corner.x + vec2(-dir.y,dir.x)*corner.y)*2.*clip.w/viewport;
    gl_Position=clip;
    uvPx=vec2(t*len,0.)+corner;
    shape=vec3(len,width,style);
    // Lengthen exposure without giving a long streak the same radiance
    // per unit length as a stationary point. Filter subpixel sparks too.
    float coverage=line?min(1.,pow(max(w/width,.075),.78)):1.;
    float spread=style<-.5?inversesqrt(1.+.041*len/width):1.;
    radiance=aColor*aColor*coverage*spread;
  }
`,i4=`
  varying vec2 uvPx;
  varying vec3 radiance;
  varying vec3 shape;
  void main() {
    float width=shape.y;
    if(shape.z<.5) {
      float lengthPx=shape.x;
      bool head=shape.z<-.5;
      float u=clamp((uvPx.x+width)/(lengthPx+width*2.),0.,1.);
      float fy=uvPx.y/width;
      // Difference of two cumulative filters along the axis. Endpoints of
      // consecutive segments sum to one even for sub-pixel-length segments.
      float x0=uvPx.x/width;
      float x1=(uvPx.x-lengthPx)/width;
      float ext=head?.82:0.;
      float coverage=smoothstep(-1.17,1.17,x0+ext)-smoothstep(-1.17,1.17,x1-ext);
      float heat=head?mix(.12,1.21,smoothstep(.0,.82,u)):1.;
      float core=exp2(-fy*fy*(head?mix(7.5,3.8,u):3.94));
      float dist=length(vec2(max(0.,max(-x0,x1)),fy));
      float halo=.068*exp2(-1.74*dist)*smoothstep(.0,1.7,lengthPx+ext*2.);
      vec3 rgb=radiance*(coverage*core*heat+halo);
      // A tiny luminous head survives even in a frontal or stationary view.
      if(head) {
        float focus=exp2(-2.77*(x1*x1+fy*fy));
        rgb+=radiance*focus*.48;
      }
      gl_FragColor=vec4(rgb,1.);
    } else {
      vec2 delta=uvPx/width;
      float r2=dot(delta,delta);
      float edge=1.-smoothstep(.27,1.,r2);
      float r=sqrt(r2);
      float glow=exp2(-6.9*r)*edge;
      if(shape.z>1.5){
        float spike=exp2(-87.*abs(delta.y)-7.7*abs(delta.x))
                   +.29*exp2(-96.*abs(delta.x)-10.8*abs(delta.y));
        glow+=(.186*spike+.77*exp2(-243.*r2))*edge;
      }
      gl_FragColor=vec4(radiance*glow*.84,1.);
    }
  }
`,a4=`
  attribute vec3 aPos, aTint;
  attribute vec4 aData;
  uniform vec4 lightSphere;
  uniform vec3 lightColor;
  uniform float daylight;
  varying vec3 uvw, scatter, lighting;
  varying vec2 outline;
  varying float opacity, height;
  void main() {
    float radius = aData.x;
    float spin = aData.z;
    vec2 local = position.xy;
    vec4 view = modelViewMatrix * vec4(aPos, 1.);
    float dist = -view.z;
    if (dist < radius * .57) {
      gl_Position = vec4(3., 3., 3., 1.);
      return;
    }
    view.xy += local * radius;
    gl_Position = projectionMatrix * view;
    mat2 rot = mat2(cos(spin), sin(spin), -sin(spin), cos(spin));
    uvw = vec3(rot * local, aData.w);
    outline = local;
    height = aPos.y / radius + local.y;
    opacity = aData.y * smoothstep(.57, 1.38, dist / radius);
    vec3 albedo = mix(vec3(.32,.355,.435),vec3(.85,.855,.86),daylight);
    scatter = albedo * aTint;
    vec3 localLight = (viewMatrix * vec4(lightSphere.xyz,1.)).xyz - view.xyz;
    float attenuation = 1. + dot(localLight,localLight) / max(.01,lightSphere.w * lightSphere.w);
    lighting = lightColor / attenuation;
  }
`,o4=`
  uniform sampler2D turbulence;
  varying vec3 uvw, scatter, lighting;
  varying vec2 outline;
  varying float opacity, height;
  void main() {
    vec2 uv = uvw.xy * .46;
    float t = uvw.z;
    vec4 f1 = texture2D(turbulence, uv * .63 + vec2(.15*t, -.07*t));
    vec2 warp = (f1.rg - .5) * .52;
    vec4 f2 = texture2D(turbulence, uv + warp * .48 + vec2(-.08*t,.1*t));
    vec4 f3 = texture2D(turbulence, uv * 1.96 + warp * .95 + t * .045);
    float detail = f2.b * .62 + f3.a * .38;
    float r = length(uvw.xy + warp * .72);
    float volume = clamp(1. - r*r, 0., 1.);
    float cloud = smoothstep(.15, .95, volume + (detail-.61) * 1.36);
    float cutoff = 1. - smoothstep(.68, 1., length(outline));
    float density = cloud * cutoff * (.22 + .8 * detail) * smoothstep(-.18, .16, height);
    // Broad shadow lobes and a high-frequency, sunlit turbulent edge.
    float shade = f1.a * .65 + f2.g * .35;
    float ambient = .43 + .42 * detail + .48 * shade + .19 * outline.y;
    vec3 shaded = scatter * ambient + lighting * (1.3 - .5 * cloud);
    gl_FragColor = sRGBTransferEOTF(vec4(shaded, density * opacity));
  }
`,s4=`
  attribute vec3 aPos, aTint;
  attribute float aRadius;
  varying vec2 vLocal;
  varying vec3 vTint;
  void main() {
    vLocal = position.xy;
    vTint = aTint;
    vec3 p = aPos + vec3(position.x,0.,position.y * 1.24) * aRadius;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`,c4=`
  varying vec2 vLocal;
  varying vec3 vTint;
  uniform sampler2D turbulence;
  void main() {
    float d = length(vLocal);
    float rough = texture2D(turbulence,vLocal * vec2(7.5,2.)).b;
    float gain = (1. - smoothstep(.65, 1., d)) * exp2(-5.5 * d);
    gl_FragColor = vec4(vTint * gain * (.38 + 1.25 * rough), 1.);
  }
`,l4=`
  varying vec2 vLocal;
  varying vec3 vTint;
  uniform sampler2D turbulence;
  void main(){
    float f=texture2D(turbulence, vLocal*.66+vTint.zy).r;
    float density=1.-smoothstep(.0,.98,length(vLocal)+.28*(f-.5));
    gl_FragColor=vec4(.04,.045,.086,density*vTint.x);
  }
`,u4=class{shadows;shadeCount=0;streaks;smoke;pools;noise=function(){let e=new Uint8Array(262144),t=298734;for(let n=0;n<4;n++){let r=new Float32Array(65536),i=1,a=0;for(let e=4;e<=256;e*=2){let o=new Float32Array(e*e);for(let e=0;e<o.length;e++)t=1664525*t+0x3c6ef35f>>>0,o[e]=t/4294967296;for(let t=0;t<256;t++){let n=t*e/256,a=Math.floor(n),s=n-a,c=s*s*(3-2*s),l=a*e,u=(a+1)%e*e;for(let n=0;n<256;n++){let a=n*e/256,s=Math.floor(a),d=(s+1)%e,f=a-s,p=f*f*(3-2*f),m=o[l+s]*(1-p)+o[l+d]*p,h=o[u+s]*(1-p)+o[u+d]*p;r[t*256+n]+=(m*(1-c)+h*c)*i}}a+=i,i*=n<2?.59:.72}for(let t=0;t<r.length;t++)e[t*4+n]=Math.min(255,Math.max(0,128+(r[t]/a-.5)*412))}let n=new uu(e,256,256);return n.wrapS=n.wrapT=de,n.magFilter=_e,n.minFilter=ve,n.generateMipmaps=!0,n.needsUpdate=!0,n}();lightSphere=new Ti;light=new J;day={value:0};lines=0;puffs=0;spots=0;constructor(e){let t=new q,n={value:this.noise};this.streaks=n4(e,`Chispas y estelas`,92e3,{aStart:3,aEnd:3,aColor:3,aStyle:2},r4,i4,23,!0,{viewport:{value:t}}),this.streaks.mesh.onBeforeRender=e=>{e.getDrawingBufferSize(t)},this.smoke=n4(e,`Humo turbulento`,640,{aPos:3,aTint:3,aData:4},a4,o4,21,!1,{lightSphere:{value:this.lightSphere},lightColor:{value:this.light},daylight:this.day,turbulence:n}),this.shadows=n4(e,`Sombra del humo`,640,{aPos:3,aTint:3,aRadius:1},s4,l4,19,!1,{turbulence:n}),this.shadows.mesh.material.side=1,this.pools=n4(e,`Reflejo en el asfalto`,12,{aPos:3,aTint:3,aRadius:1},s4,c4,20,!0,{turbulence:n}),this.pools.mesh.material.side=1}streak(e,t,n,r,i,a,o,s,c,l=0,u=0){let d=this.streaks.data,f=this.lines;f>=d.length||c<.006||(d[f++]=e,d[f++]=t,d[f++]=n,d[f++]=r,d[f++]=i,d[f++]=a,d[f++]=(s[0]+(1-s[0])*u*.4)*c,d[f++]=s[1]*c*(1-.67*u),d[f++]=s[2]*c*(1-.96*u),d[f++]=o,d[f++]=l,this.lines=f)}glow(e,t,n,r,i,a,o=!1,s=0){this.streak(e,t,n,e,t,n,r,i,a,o?2:1,s)}puff(e,t,n,r,i,a,o,s){let c=this.smoke.data,l=this.puffs;if(!(l>=c.length||a<.008)&&(c[l++]=e,c[l++]=t,c[l++]=n,c[l++]=i[0],c[l++]=i[1],c[l++]=i[2],c[l++]=r,c[l++]=a,c[l++]=o,c[l++]=s,this.puffs=l,Math.abs(e)<7&&t<5&&this.shadeCount<this.shadows.data.length)){let i=this.shadows.data,c=this.shadeCount;i[c++]=e-t*.72,i[c++]=.006,i[c++]=n-t*.53,i[c++]=a*.066/(1+t*.35),i[c++]=s,i[c++]=o,i[c++]=Math.min(r*1.15,3.2),this.shadeCount=c}}pool(e,t,n,r,i){let a=this.pools.data,o=this.spots;o>=a.length||i<.006||(a[o++]=e,a[o++]=.012,a[o++]=t,a[o++]=r[0]*i,a[o++]=r[1]*i,a[o++]=r[2]*i,a[o++]=n,this.spots=o)}draw(e,t,n,r,i){this.lightSphere.set(t.x,t.y,t.z,i),this.light.set(n[0],n[1],n[2]).multiplyScalar(r),this.day.value=+!!e,this.flush()}flush(){this.streaks.commit(this.lines),this.smoke.commit(this.puffs),this.shadows.commit(this.day.value?this.shadeCount:0),this.shadeCount=0,this.pools.commit(this.spots),this.lines=this.puffs=this.spots=0}clear(){this.lines=this.puffs=this.spots=0,this.flush()}dispose(){this.streaks.dispose(),this.smoke.dispose(),this.shadows.dispose(),this.pools.dispose(),this.noise.dispose()}},d4=Math.PI*2,f4=[1,.61,.225],p4=[1,.795,.49],m4=[1,.965,.855],h4=[1,1,1],g4=[1,.28,.4],_4=[.81,.91,1],Q=(e,t)=>e+Math.random()*(t-e),v4=()=>Q(-1,1),y4=e=>Math.min(1,Math.max(0,e)),b4=e=>{let t=new Y(e).convertLinearToSRGB();return[t.r,t.g,t.b]},x4=class{x;y;z;vx;vy;vz;color;life;width;drag;gravity;age=0;seed=Math.random()*200;trail=0;tail=f4;history=[];nextKnot=0;grain=!1;blink=!1;split=!1;fork=!1;wake=!1;spin=0;aerial=!1;glow=0;bounce=!1;fixed=!1;intensity=1;constructor(e,t,n,r,i,a,o,s,c,l,u){this.x=e,this.y=t,this.z=n,this.vx=r,this.vy=i,this.vz=a,this.color=o,this.life=s,this.width=c,this.drag=l,this.gravity=u}},S4=class{volume;emitter=new J;emitterAngle=0;inFlight=!1;flash=0;flashColor=new Y;flashPosition=new J;jobs=[];shells=[];embers=[];knots=[];fog=[];lights=[];particles;sound;soundPoint=new J;phase=0;day=!1;windPathX=0;windPathZ=0;lightTint=m4;lightRange=1;constructor(e,t){this.particles=new u4(e),this.sound=t}get active(){return!!(this.jobs.length||this.shells.length||this.embers.length||this.fog.length||this.lights.length)}fire(e,t,n=[]){this.jobs.push({p:e,origin:t.clone(),ports:n,colors:e.colors.length?e.colors.map(b4):[f4],time:0,shot:0,nextSound:0,nextLight:0,bank:0,phase:Math.random()*d4,driftX:0,driftZ:0,altitude:0,velocity:new J,rpm:0})}release(e){if(e.history.length){for(let t of e.history)this.knots.push(t);e.history.length=0}}clear(){for(let e of this.embers)this.release(e);this.jobs.length=this.shells.length=this.embers.length=this.fog.length=this.lights.length=0,this.inFlight=!1,this.windPathX=this.windPathZ=0,this.flash=this.phase=0,this.flashColor.setRGB(1,1,1),this.flashPosition.set(0,0,0),this.particles.clear()}dispose(){this.clear(),this.knots.length=0,this.particles.dispose()}update(e,t,n){if(!Number.isFinite(e))return;this.day=n;let r=Math.max(1,Math.ceil(Math.min(30,Math.max(e,0))*60)),i=Math.min(30,Math.max(e,0))/r;for(let e=0;e<r&&this.active;e++)this.step(i,t);this.draw()}audio(e,t,n,r,i){this.sound(e,this.soundPoint.set(t,n,r).clone(),i)}light(e,t,n,r,i,a,o){this.lights.push({position:new J(e,t,n),radius:r,tint:i,power:a,age:0,life:o})}view=new J(0,0,-1);setView(e){this.view.copy(e)}smoulder(e,t,n,r){let{x:i,y:a,z:o}=e,s=Math.floor(t*n*725+Math.random());r&&s>0&&this.specks(i,a,o,s,Q(.48,1.69),f4,39e-5,.185,!0),r&&this.light(i,a,o,.092*n,p4,Q(.4,.63)*n,.049);for(let e=t*(r?50:20)*n;e>Math.random();e--)this.cloud(i,a,o,v4()*.095,.18+Math.random()*.38,v4()*.095,.009+Math.random()*.021,.082+Math.random()*.093,Q(.39,1.52),Q(.12,.32)*n,[.84,.85,.89])}wisp(e,t){this.cloud(e.x,e.y+.008,e.z,v4()*.042,.14+.32*t,v4()*.042,.013,.082,Q(.36,1.32),.127*t,[.76,.73,.69])}cloud(e,t,n,r,i,a,o,s,c,l,u=h4){this.volume?.inject(e,t,n,r,i,a,o,s,c,l,u)&&(l*=.14),this.fog.length>=630&&this.fog.shift(),this.fog.push({x:e,y:t,z:n,vx:r,vy:i,vz:a,radius:o,growth:s,life:c,opacity:l,tint:u,age:0,seed:Q(0,300),spin:v4()*1.15})}specks(e,t,n,r,i,a,o,s,c){let l=o<.002;for(let u=0;u<r;u++){let r=Q(0,d4),d=c?Q(.045,.92):v4(),f=i*Q(.25,1.1),p=f*Math.sqrt(1-d*d),m=new x4(e,t,n,p*Math.cos(r),f*d,p*Math.sin(r),u%4?a:m4,s*Q(.26,1.24),o*Q(.39,1.3),l?Q(1.47,3.54):Q(1.46,2.38),c?6.7:2);m.bounce=c,m.grain=!0,m.intensity=Q(.79,1.98)*(l?1.32:1),m.glow=o*(l?7:4.7),l&&Math.random()<.14&&(m.split=!0),this.embers.push(m)}}fracture(e,t){let n=e.width<8e-4,r=t?Q(.48,1.24):n?Q(.32,.68):Q(.72,2.72),i=t?3:Math.floor(Q(4,11)),a=Q(0,d4);for(let o=0;o<i;o++){let s=a+o*2.39996323+v4()*.39,c=t?Math.random():2*(o+.5)/i-1,l=r*Q(.39,1.27),u=l*Math.sqrt(1-c*c),d=new x4(e.x,e.y,e.z,e.vx*.19+u*Math.cos(s),e.vy*.14+c*l,e.vz*.19+u*Math.sin(s),o%4==0?m4:o%2?e.color:p4,Q(.052,.208)*(n?.58:1),(n?142e-6:73e-5)*Q(.55,1.53),Q(1.6,3.1),5.24);d.intensity=e.intensity*Q(.67,1.52),d.grain=!0,d.glow=d.width*9,d.trail=Q(.018,.056),d.tail=o%2?f4:p4,this.embers.push(d)}}step(e,t){this.phase+=e,this.windPathX+=t.x*e,this.windPathZ+=t.z*e;for(let t=this.lights.length-1;t>=0;t--){let n=this.lights[t];n.age+=e,n.age>n.life&&this.lights.splice(t,1)}for(let n=this.jobs.length-1;n>=0;n--)this.emit(this.jobs[n],e,t)&&this.jobs.splice(n,1);for(let n=this.shells.length-1;n>=0;n--)this.ascend(this.shells[n],e,t)&&this.shells.splice(n,1);this.integrate(e,t)}pin(e,t,n){let r=.25-.45*n,i=.88/.997,a=.22*t;this.emitter.set(e.x+i*(.11*t+Math.sin(a)*r),i*(.747-.026*Math.abs(t)+Math.cos(a)*r),e.z+i*.018*(t%2))}emit(e,t,n){let{p:r,origin:i,time:a,colors:o}=e,{kind:s,shots:c,duration:l,power:u}=r;if(s===`rocket`||s===`cake`||s===`roman`||s===`cracker`||s===`chain`){let n=l/Math.max(1,c);for(;e.shot<c&&a>=e.shot*n;){let t=e.shot++,n=e.ports[t];if(n&&i.copy(n),s===`cracker`||s===`chain`){let{y:e,z:r}=i,a=s===`chain`,o=i.x+(a&&!n?(t/Math.max(1,c-1)-.5)*1.4:0),l=u*(a?t===c-1?.9:.44:1);this.light(o,e,r,2.85*l,p4,l,.37),this.audio(`bang`,o,e,r,l),this.specks(o,e,r,228*l,7.3*l,f4,.0038,.56,!0);for(let t=0;t<(a?10:61);t++){let t=Q(0,d4),n=Q(.3,5.2)*l;this.cloud(o,e+Q(0,.08),r,Math.cos(t)*n,Q(.2,2.65)*l,Math.sin(t)*n,Q(.09,.27)*l,Q(.38,.82)*l,Q(2.6,6.7),Q(.28,.76))}}else r.id===`rafaga`||r.id===`amazon`?this.pearl(e,t):this.launch(e,t)}return e.time+=t,e.shot>=c}let d=y4(a/l),f=o[Math.min(o.length-1,Math.floor(d*o.length))],p=s===`spinner`,m=r.id===`ojos-locos`,h=s===`sparkler`,g=s===`smoke`,_=s===`fountain`,v=r.id===`imperial`,y=r.pattern===`crackle`||r.id===`yellowstone`&&d>.77,b=_?.82+.17*Math.cos(a*4.7+e.phase)+.09*Math.sin(a*13.1):1;if(p){let r=1-Math.exp(-t*5.2);e.rpm+=(54+5*Math.sin(a*8)-e.rpm)*r,e.phase+=e.rpm*t;let i=m?0:y4((d-.17)*5),o=e.velocity,s=e.phase*.24,c=1-Math.exp(-t*3.2);o.x+=(Math.cos(s)*2.09+n.x*.29*i-o.x)*c,o.z+=(Math.sin(s)*1.76+n.z*.29*i-i*2.17/l-o.z)*c,o.y+=(i*(e.rpm/54)**2*13.4/l**2-o.y*.26)*t,e.altitude+=o.y*t,e.driftX+=o.x*t,e.driftZ+=o.z*t}let x=e.phase,S=i.x+e.driftX,C=i.y+e.altitude,w=i.z+e.driftZ;h&&(this.pin(i,Math.floor(114*a)%5-2,d),S=this.emitter.x,C=this.emitter.y,w=this.emitter.z),p&&(this.inFlight=a+t<l,this.emitter.set(S,C,w),this.emitterAngle=x);let T=y4((1-d)*7);a>=e.nextSound&&(this.audio(p&&!m?`whistle`:`hiss`,S,C,w,(h||g?.34:.87)*u*T*b),_&&y&&this.audio(`crackle`,S,C,w,.37*b),e.nextSound+=.4);let E=g?22:h?623:p?676:1335*b,D=h?6.42:(p?265:544*b)*.053;for(e.bank+=t*E*T;e.bank>=1;e.bank--){if(g){this.cloud(S,C,w,v4()*.41,Q(1.05,2.05),v4()*.38,Q(.055,.185),Q(.33,.86),Q(3.1,6.4),Q(.36,.88),[f[0]*1.2+.08,f[1]*1.2+.08,f[2]*1.2+.08]);continue}h&&(this.pin(i,Math.floor(e.bank+a*E)%5-2,d),S=this.emitter.x,C=this.emitter.y,w=this.emitter.z);let n=p?x-e.rpm*t*Math.random()+Q(-.13,.13)+(e.bank%2<1?Math.PI:0):Q(0,d4),r=_&&Math.random()<.13,o=(h?2.85:p?4.98:7.84)*Q(.39,1.07)*Math.sqrt(u)*(.8+.2*T)*(.62+.38*b),s=o*(h?Q(.5,1):p?.9:r?Q(.17,.43):Q(.012,.245)),c=o*(h?Q(-1.08,1.24):p?Q(0,m?.18:.35):Q(.84,1)),l=Math.random()<.18,O=_?r||v?f:l?m4:Math.random()<.68?f4:p4:l?m4:f,k=new x4(S,C,w,Math.cos(n)*s,c,Math.sin(n)*s,O,Q(.5,1.37)*(h?.25:p?.39:r||v?1.26:.81),Q(.51,1.33)*(h?.00116:p?.00169:r?.0054:.00234),(h?1.98:r?.66:.87)*Q(.81,1.23),h?5.7:6.42),A=t*Math.random();k.x-=k.vx*A,k.y-=k.vy*A,k.z-=k.vz*A,k.grain=!r,k.trail=h?Q(.02,.068):p?Q(.038,.106):Q(.044,.183),k.tail=O,k.glow=r?.089:l?.033:.015,k.bounce=!0,k.intensity=Q(.61,1.72)*(r?1.22:h?1.19:1),k.split=Math.random()<(h?.29:y?.079:.013),k.blink=v&&Math.random()<.36,this.embers.push(k),Math.random()<D/E&&this.cloud(S,C,w,v4()*.58,Q(.55,_?2.98:1.5),v4()*.55,.075,h?.23:.53,Q(1.6,4),h?.18:.39)}return!g&&a>=e.nextLight&&(this.light(S,C,w,h?.43:1.23,f,T*Q(.34,.55)*(h?.49:1)*b,.085),_&&Math.random()<.13&&this.light(S,C+Q(.26,.97),w,.7,f,.41*b,.24),e.nextLight+=1/60),e.time+=t,e.time>=l&&p&&(this.specks(S,C,w,m?74:39,3.1,f,.011,.66,m),this.light(S,C,w,1.4,p4,.54,.38),this.audio(`crackle`,S,C,w,.62)),e.time>=l}pearl({p:e,origin:t,colors:n,phase:r},i){let{x:a,y:o,z:s}=t,c=e.id===`amazon`,l=n[i%n.length],u=1-Math.abs(i%10-5)*.4,d=c?u+v4()*.035:.48*Math.sin(i*.88+r)+v4()*.58,f=c?Q(13.7,15.4)-1.24*Math.abs(d):Q(19.2,30.5),p=new x4(a,o,s,d*(c?7.3:10.1),f,v4()*3.9,l,c?Q(1.3,1.53):Q(.59,.84),c?.044:.027,.62,c?7.7:25.4);p.tail=l,p.trail=c?.83:.32,p.glow=c?1.16:.73,p.intensity=c?1.34:.94,p.wake=c,this.embers.push(p),this.light(a,o,s,c?1.6:.97,l,c?.42:.22,.21),(c||i%4==0)&&(this.audio(`launch`,a,o,s,c?.43:.23),this.cloud(a,o,s,v4()*.75,.91,v4()*.76,.23,.6,Q(1.3,3.5),.33),this.specks(a,o,s,c?12:5,2.93,l,.016,.45,!0))}launch(e,t){let{p:n,origin:r,colors:i}=e,{x:a,y:o,z:s}=r,c=n.kind===`rocket`,l=n.kind===`roman`,u=new x4(a,o,s,0,0,0,n.id===`petra`?i[0]:l?i[t%i.length]:m4,10,c?.038:.031,0,0);u.glow=l||n.id===`petra`?.91:.57,u.fixed=!0,u.trail=c?2.91:1.38,u.intensity=1.7,u.tail=n.id===`carcajada`?_4:l||n.id===`petra`?u.color:f4,this.embers.push(u);let d=n.pattern===`multi`?Math.sin(t*2.25):v4()*.83,f=c?Q(1.11,1.22):Q(.72,1.08);u.vx=c?v4()*.74:d*(l?3.7:5.48)/f,u.vz=c?v4()*.47:v4()*2.9/f,u.vy=c?Q(5.77,6.11):Q(l?5.25:6.42,l?8.23:9.55)/f+4.78*f,this.shells.push({p:n,colors:i,index:t,origin:r,age:0,phase:Q(0,d4),nextSmoke:0,duration:f,centre:r.clone(),lift:c?Q(20.96,21.87):0,spin:Q(.923,1.07),jet:u}),this.audio(`launch`,a,o,s,c?1:.65),n.id===`carcajada`&&this.audio(`laugh`,a,o,s,.92),(n.id===`roncador`||n.id===`volador`)&&this.audio(`scream`,a,o,s,n.id===`volador`?.73:1),this.light(a,o,s,2.57,p4,.64,.29),this.specks(a,o,s,c?177:54,4.47,f4,.006,.76,!0);for(let e=0;e<(c?15:5);e++)this.cloud(a,o,s,v4()*2.7,Q(.2,1.53),v4()*2.3,.15,.55,Q(2.1,4.7),.45)}ascend(e,t,n){let{p:r,duration:i,jet:a,phase:o}=e;e.age+=t;let s=y4(e.age/i),c=r.id===`carcajada`,l=c?.53*Math.sqrt(s):(r.id===`roncador`?.245:.061)*s,u=o+e.spin*(c?29*s+.8*Math.sin(s*15):s*18),d=1-Math.exp(-t*(.31+.023*Math.abs(a.vy)));a.vx+=(n.x*.79-a.vx)*d,a.vz+=(n.z*.79-a.vz)*d;let f=e.lift*Math.max(0,1-(s/.46)**4);a.vy+=(f-9.81-.008*a.vy*Math.abs(a.vy))*t;let p=e.centre;if(p.x+=a.vx*t,p.y+=a.vy*t,p.z+=a.vz*t,a.x=p.x+Math.sin(u)*l,a.y=p.y,a.z=p.z+Math.cos(u)*l,r.kind===`rocket`&&(this.inFlight=s<1,this.emitter.set(a.x,a.y,a.z),this.emitterAngle=-Math.atan2(a.vx,Math.max(3,a.vy))-.11*s*Math.cos(u)),e.age>=e.nextSmoke){if(this.cloud(a.x,a.y,a.z,v4()*.29,Q(-.32,.03),v4()*.28,Q(.09,.24),Q(.19,.42),Q(3.2,5.45),Q(.31,.53)),r.kind===`rocket`)for(let e=0;e<12;e++){let t=new x4(a.x,a.y,a.z,v4()*.48,Q(-.69,.13),v4()*.42,c?_4:e%4?f4:p4,Q(1.02,2.89),Q(.006,.019),1.45,.54);t.grain=!0,t.glow=Q(.041,.15),t.blink=!0,t.intensity=Q(.46,1.43),this.embers.push(t)}e.nextSmoke+=r.kind===`rocket`?.029:.049}return Math.random()<t*48&&this.specks(a.x,a.y,a.z,3,1.22,c?_4:f4,.019,.56,!1),s<1?!1:(a.life=a.age,this.burst(e),!0)}burst(e){let{p:t,index:n,colors:r,jet:{x:i,y:a,z:o}}=e,s=t.kind===`rocket`,c=t.kind===`roman`,l=t.id===`jamaica`?n%5:-1,u=l===4,d=t.id===`trueno-rojo`,f=[`peony`,`willow`,`ring`,`chrysanthemum`,`palm`,`strobe`,`crackle`],p=u?`chrysanthemum`:t.pattern===`multi`?f[n%f.length]:t.pattern,m=s?Math.min(1,t.power):t.power*(c?.28:.7),h=u?f4:r[(l>=0?l:n)%r.length],g=t.id===`color-show`;d?(this.light(i,a,o,13.8,[1,.035,.064],t.power,.79),this.specks(i,a,o,69,6.62,h,.034,.34,!1)):(this.light(i,a,o,10.1*m,c?h:g?g4:p4,m,c?.38:1.65),this.specks(i,a,o,93*m,4.77*m,p4,.028,.82,!1)),this.audio(c?`crackle`:`boom`,i,a,o,d?t.power:m);for(let e=0;e<(s?43:c?3:9);e++)this.cloud(i,a,o,v4()*5.38,v4()*4.22,v4()*4.13,Q(.21,.53),Q(.75,1.67),Q(3.2,6.93),Q(.17,.43));if(c||d)return;if(t.id===`corazon`||l===3){this.figure(e,l===3);return}let _=p===`palm`,v=p===`ring`,y=p===`willow`,b=p===`crackle`,x=p===`chrysanthemum`,S=Q(-.69,.69),C=Q(0,d4),w=Math.round((_?23:v?118:b?143:x?259:201)*(s?1:.62)),T=v?0:Math.round(w*.28);for(let e=0;e<w+T;e++){let n=e>=w,s=n?v4():(e+.5)*2/w-1,c=C+(v?d4*e/w:2.39996323*e+v4()*.134),l=Math.sqrt(1-s*s),u=Math.cos(c)*(v?1:l),d=v?Math.sin(c)*Math.cos(S):_?s*.66+.3:s,f=v?Math.sin(c)*Math.sin(S):l*Math.sin(c),g=11.84*m*(n?Q(.31,.67):v?Q(.98,1.02):Q(.82,1.119)),T=Q(.014,.029)*(n?.65:_?1.54:1),E=(n?.92:y?3.2:b?1.13:1.91)*Q(.69,1.23),D=n?p4:t.id===`petra`?f4:t.kind===`cake`?h:r[e%r.length],O=new x4(i,a,o,u*g,d*g+.77,f*g,D,E,T,Q(1.02,1.29),_||y?4.9:2.58);O.trail=(n?.91:p===`peony`?.31:v?.34:y?2.12:1.54)*Q(.69,1.17),O.tail=_||t.id===`plata`||p===`peony`||v?D:e%4==1?p4:f4,O.intensity=Q(.83,1.76),O.glow=(n?.165:v?.76:.61)*Q(.69,1.41),O.blink=p===`strobe`||y,O.split=!n&&(b||y&&e%9==0),O.fork=_&&!n,O.wake=!n&&(_||y||x&&e%3!=0),t.id===`carcajada`&&(O.trail=.09,O.blink=!0,O.glow*=1.23),O.aerial=!0,this.embers.push(O)}}figure({colors:e,jet:{x:t,y:n,z:r},phase:i},a){let o=a?96:108;for(let s=0;s<o;s++){let c,l,u;if(a){let t=s%3,n=.14+.86*Math.floor(s/3)/(o/3-1),r=i+t*d4/3+n*4.56;c=8.53*n*Math.cos(r),l=8.53*n*Math.sin(r),u=e[t%e.length]}else{let t=d4*s/o,n=t+.17*Math.sin(2*t);c=10.4*Math.sin(n)**3,l=.65*(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n)+2.6),u=e[s%e.length]}let d=new x4(t,n,r,c,l+.83,v4()*.28,u,Q(1.78,2.18),Q(.023,.034),1.18,2.14);d.aerial=!0,d.tail=u,d.trail=a?.43:.21,d.glow=a?.55:.74,d.intensity=Q(.87,1.42),d.spin=a?2.18:0,this.embers.push(d)}}integrate(e,t){let n=0,r=0,i=0,a=0;for(let o=this.embers.length-1;o>=0;o--){let s=this.embers[o];if(s.age>=s.life+s.trail)this.release(s),this.embers[o]=this.embers[this.embers.length-1],this.embers.pop();else{if(s.age<s.life){if(s.trail>0&&s.age>=s.nextKnot){let e=this.knots.pop()??{x:0,y:0,z:0,age:0,noise:0,windX:0,windZ:0};e.x=s.x,e.y=s.y,e.z=s.z,e.age=s.age,e.noise=Math.random(),e.windX=this.windPathX,e.windZ=this.windPathZ,s.history.push(e),s.nextKnot+=s.trail>.3?1/37:1/60}if(!s.fixed){if(s.trail>.3){let t=s.age*21+s.seed;s.vx+=Math.cos(t)*3.1*e,s.vy+=Math.sin(t*1.124)*2.3*e,s.vz+=Math.sin(t)*3.1*e}let o=s.grain?.9+.04*Math.sqrt(s.vx*s.vx+s.vy*s.vy+s.vz*s.vz):s.aerial?1+.42*y4((s.age-.61)*5):1,c=Math.exp(-s.drag*e*o);if(s.spin){let t=s.spin*e*Math.exp(-s.age),n=Math.sin(t),r=Math.cos(t),i=s.vx;s.vx=i*r-s.vy*n,s.vy=i*n+s.vy*r}if(s.vx=s.vx*c+t.x*(1-c)*.46,s.vz=s.vz*c+t.z*(1-c)*.46,s.vy=s.vy*c-s.gravity*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.fork&&s.age>.28+s.seed%.37){s.fork=!1;for(let e=0;e<4;e++){let e=Q(.69,1.14),t=new x4(s.x,s.y,s.z,e*s.vx+v4()*1.14,e*s.vy+v4()*1.27,e*s.vz+v4()*1.14,s.color,Q(.49,1.26),s.width*Q(.29,.64),s.drag,s.gravity);t.trail=Q(.51,.93),t.tail=s.tail,t.glow=Q(.22,.42),t.aerial=!0,this.embers.push(t)}}if(s.wake&&Math.random()<e*(s.trail>1.8?27:18)){let e=new x4(s.x,s.y,s.z,v4()*.39+s.vx*.113,Q(-.36,.18)+s.vy*.113,v4()*.39+s.vz*.113,s.tail,Q(.39,1.24),Q(.003,.017),Q(1.31,2.44),Q(.86,1.91));e.blink=!0,e.grain=!0,e.intensity=Q(.6,1.24),e.glow=Q(.038,.118),this.embers.push(e)}let l=Math.abs(s.x)>7?.155:.015;if(s.y<8&&Math.abs(s.x)>9.7&&s.z>-60&&s.z<48&&(s.x=Math.sign(s.x)*9.7,s.vx*=-.29,s.intensity*=.63),s.y<l&&s.vy<0&&(s.y=l,s.bounce&&s.vy<-.53?(s.vy<-1.6&&s.grain&&Math.random()<.22&&this.fracture(s,!0),s.vy*=-Q(.21,.41),s.vx*=Q(.48,.71),s.vz*=Q(.48,.71),s.intensity*=.57):s.life=s.age),s.split&&s.age+e>=s.life&&s.y>.05){let e=s.aerial;e?this.specks(s.x,s.y,s.z,23,2.48,s.color,.014,.61,!1):this.fracture(s,!1),s.width>8e-4&&this.light(s.x,s.y,s.z,e?.94:.067,s.color,.31,.125),e&&(n++,r+=s.x,i+=s.y,a+=s.z)}}}s.age+=e}}n>0&&Math.random()<e*13&&this.audio(`crackle`,r/n,i/n,a/n,Math.min(.82,.35+n*.11));for(let n=this.fog.length-1;n>=0;n--){let r=this.fog[n];if(r.age+=e,r.age>=r.life){this.fog.splice(n,1);continue}let i=r.seed+this.phase*1.72+r.y*1.15,a=(r.y>4?.31:.19)+Math.cos(i)*.119,o=1-Math.exp(-e*2.28);r.vx+=(t.x*.64+Math.sin(i)*.22-r.vx)*o,r.vz+=(t.z*.64+Math.cos(i*.82)*.22-r.vz)*o,r.vy+=(a-r.vy)*o*.62,r.x+=r.vx*e,r.y=Math.max(.02,r.y+r.vy*e),r.z+=r.vz*e,r.y<8&&Math.abs(r.x)>9.56&&r.z>-60&&r.z<48&&(r.x=Math.sign(r.x)*9.56,r.vy+=Math.abs(r.vx)*.21,r.vx=0)}}draw(){this.flash=0;let e=0;this.lightTint=m4;for(let t of this.lights){let{x:n,y:r,z:i}=t.position,a=t.age/t.life,o=t.power*((1-a)**2*.31+.69*Math.exp(-a*21));o>e&&(e=o,this.flashPosition.copy(t.position),this.lightTint=t.tint,this.lightRange=t.radius*.73);let s=t.radius>3.6&&r>3;s&&t.tint===g4&&this.particles.glow(n,r,i,t.radius*1.63,g4,(1-a)*.32),this.particles.glow(n,r,i,t.radius*(.85+.66*a),t.tint,o*(s?1.64:.74)),this.particles.glow(n,r,i,t.radius*.35,m4,o*2.8,!0),r<1.2&&this.particles.pool(n,i,t.radius*1.48,t.tint,o*(this.day?.29:.92))}this.flash=Math.min(1,e);let t=this.lightTint;this.flashColor.setRGB(t[0],t[1],t[2]).convertSRGBToLinear();let n=this.view;this.fog.sort((e,t)=>(t.x-e.x)*n.x+(t.y-e.y)*n.y+(t.z-e.z)*n.z);for(let e of this.fog){let t=e.age/e.life,n=e.radius+e.growth*e.age/(1+e.age*.2),r=e.opacity*(1-t)**1.39;this.particles.puff(e.x,e.y,e.z,n,e.tint,r,e.seed+e.spin*Math.log1p(e.age),e.seed+e.age*.41)}for(let e of this.embers){if(e.age>=e.life)continue;let t=e.age/e.life,n=e.blink?.18+.82*Math.sin(e.seed+e.age*(16+e.seed%9))**2:.916+.084*Math.sin(e.seed+e.age*(37+e.seed%41)),r=(e.grain?Math.sqrt(y4((1-t)*1.23)):y4((1-t)*2.89))*(e.aerial?y4((e.y-.24)*.63):1),i=e.intensity*r*n,a=e.grain?y4((t-.13)*1.25):y4((t-.71)*2.13),o=(this.day?.014:.023)*(.79+.51*(e.seed%1)),s=Math.min(e.age,e.grain?o:o*1.17),{x:c,y:l,z:u}=e;this.particles.streak(c-e.vx*s,l-e.vy*s,u-e.vz*s,c,l,u,e.width*(e.grain?1.12:1.41),e.color,i*(e.grain?1.64:1.77),e.grain?-2:-1,a),e.glow>0&&(this.particles.glow(c,l,u,e.glow,e.color,i*(e.grain?.38:.5),!0,a),e.glow>.27&&(this.particles.glow(c,l,u,e.glow*2.46,e.color,i*.132,!1,a),this.particles.glow(c,l,u,e.width*3.35,m4,i*.74,!0,a)))}for(let e of this.embers){let t=e.x,n=e.y,r=e.z;if(!e.history.length)continue;let i=e.trail>.3,a=.27*e.age/Math.max(.001,e.life),o=e.tail[2]>.75&&e.tail[1]>.8,s=e.grain?.69:.96;for(let c=e.history.length-1;c>=0;c--){let l=e.history[c],u=e.age-l.age,d=u/e.trail;if(d>=1)break;let f=e.aerial?y4((l.y-.24)*.63):1,p=1-d,m=p*Math.sqrt(Math.sqrt(p))*e.intensity*(1.16-.58*l.noise)*f,h=e.width*(1-.57*d),g=i?u/(u+.37):0,_=l.x+(this.windPathX-l.windX)*.53*g,v=l.y-.39*g*u,y=l.z+(this.windPathZ-l.windZ)*.53*g,b=y4(d*.81+a)*(o?.44:1);if(e.age>=e.life&&c===e.history.length-1&&(t+=_-l.x,n+=v-l.y,r+=y-l.z),this.particles.streak(_,v,y,t,n,r,h,e.tail,m*s,0,b),e.trail>.45&&l.noise>.42){let t=Math.cos(e.seed+c*57.3+e.age*31),n=(l.noise-.72)*Math.min(.67,d);this.particles.glow(_+n,v-Math.abs(n)*1.4-d*d*.26,y+n*.34,h*2.76,l.noise>.72?p4:e.tail,m*(.74+.61*t),!0,b)}t=_,n=v,r=y}}this.particles.draw(this.day,this.flashPosition,t,t===g4?Math.sqrt(e)*1.82:e*.92,this.lightRange)}},C4=new J;function w4(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;C4.copy(t),C4[r]=0,C4.normalize();let l=.5*o/(o+s),u=1-C4.angleTo(e)/c;return Math.sign(C4[n])===1?u*l:s/(o+s)+l+l*(1-u)}var T4=class e extends id{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new J,c=new J,l=new J(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new J,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=w4(m,c,`z`,`y`,i,n),f[a+1]=1-w4(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-w4(m,c,`z`,`y`,i,n),f[a+1]=1-w4(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-w4(m,c,`x`,`z`,i,e),f[a+1]=w4(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-w4(m,c,`x`,`z`,i,e),f[a+1]=1-w4(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-w4(m,c,`x`,`y`,i,e),f[a+1]=1-w4(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=w4(m,c,`x`,`y`,i,e),f[a+1]=1-w4(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},{sin:E4,cos:e3,exp:t3,PI:n3}=Math,r3=2*n3;function i3(e,t=!1,n=!1){let r=n?[[.96,-.032,.38,0],[.994,-.028,.77,.1],[1,-.002,1,.04],[.992,.007,1,.06],[.967,.012,.81,.04],[.958,.008,.42,0],[.95,-.016,.26,0]]:[[.976,-.113,.32,.11],[1,-.094,.61,.29],[1.003,-.085,.84,.26],[1,.014,.99,.42],[.993,.035,1,.53],[.979,.045,.84,.67],[.955,.046,1,.76],[.943,.044,.6,.87],[.925,.038,.93,1],[.906,.032,.87,1.3],[.877,.026,.64,1.5],[.856,.015,.43,1.69],[.845,-.007,.22,.85],[.82,-.013,.14,.08]],i=new dp(r.map(([t,n])=>new q(e*t,n*e)),256),a=i.attributes.position,o=[];for(let t=0;t<a.count;t++){let[n,i,s,c]=r[t%r.length],l=r3*Math.floor(t/r.length)/256,u=l*27+E4(l*9)*.74+e3(l*13)*.75+n*6,d=Math.max(0,e3(u))**4,f=Math.max(0,-E4(u+.91))**8,p=E4(l*6)*.004+e3(l*17)*.002+e3(l*65)*.0017,m=(.019*d-.012*f+p)*c,h=e*(n+c*p+m*.43);a.setXYZ(t,E4(l)*h,e*(i+m),e3(l)*h);let g=s*(1+c*(d*.09-f*.29)+p*4);o.push(g,g*(1-.062*f),g*(1-.095*f))}return i.setAttribute(`color`,new X(o,3)),i.computeVertexNormals(),t&&i.rotateX(n3),i}var a3=`#100d22`,o3=`#ffde78`,s3=Math.PI*2;function c3(e=768,t=e){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r.scale(e/1e3,t/1e3),r}function l3(e){let t=new ed(e.canvas);return t.colorSpace=ar,t.anisotropy=4,t}function u3(e,t,n){return`#`+new Y(e).lerp(new Y(t),n).getHexString()}function d3(e){let{h:t,s:n}=new Y(e.wrap).getHSL({h:0,s:0,l:0});return n<.1?`#ff4f32`:t<.19&&t>.045?`#ff3941`:t>.5&&t<.8?`#4bf4ff`:`#ffcc31`}function f3(e,t,n){e.fillStyle=t,e.beginPath();for(let t=0;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.closePath(),e.fill()}function p3(e,t,n,r,i,a){e.save(),e.translate(t,n),e.globalCompositeOperation=`screen`;let o=e.createRadialGradient(0,0,0,0,0,r);o.addColorStop(0,`#fff`),o.addColorStop(.13,i),o.addColorStop(1,`#000`),e.fillStyle=o,e.fillRect(-r,-r,2*r,2*r);for(let t=0;t<50;t++){e.rotate(a()*s3);let n=r*(.25+a()),o=r*(.005+.023*a());f3(e,t%4?i:`#fff`,[0,0,n,-o,n,o]),e.fillStyle=`#fff`,e.beginPath(),e.arc(n,0,o*1.3,0,s3),e.fill()}e.restore()}function m3(e,t,n,r,i,a,o,s){e.save(),e.translate(n,r),e.rotate(o),e.font=`900 160px "Arial Black", "Arial", sans-serif`,e.textAlign=`center`,e.lineJoin=`round`;let c=t.toUpperCase(),l=e.measureText(c),u=l.actualBoundingBoxAscent||116;e.transform(i/l.width,0,-.13*a/u,a/u,0,0);let d=e.createLinearGradient(0,-u/2,0,u/2);d.addColorStop(0,`#fffef9`),d.addColorStop(.46,`#fff8cb`),d.addColorStop(.49,s),d.addColorStop(1,u3(s,`#ffe894`,.4)),e.strokeStyle=a3,e.lineWidth=34,e.strokeText(c,0,u/2+11),e.strokeStyle=`#fff`,e.lineWidth=19,e.strokeText(c,0,u/2),e.strokeStyle=a3,e.lineWidth=13,e.strokeText(c,0,u/2),e.fillStyle=d,e.fillText(c,0,u/2),e.restore()}function h3(e,t=!1){let{kind:n,id:r,label:i,wrap:a}=e,o=function(e){let t=17;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return()=>((t=Math.imul(t,1664525)+0x3c6ef35f|0)>>>0)/4294967296}(r),s=d3(e),c=n===`fountain`,l=n===`cake`||n===`chain`,u=t?c3(1280,l?960:1280):c3(768,l?576:768),d=u.createLinearGradient(0,20,250,950);d.addColorStop(0,u3(a,`#fff`,.13)),d.addColorStop(.3,a),d.addColorStop(.68,u3(a,a3,.72)),d.addColorStop(1,a),u.fillStyle=d,u.fillRect(0,0,1e3,1e3);let f=c?322:530;u.save(),u.translate(500,f);for(let e=0;e<29;e++)u.rotate(s3/29),u.globalAlpha=.08+o()*.37,f3(u,e%3?a3:s,[0,0,-96,950,56,950]);u.restore();for(let e of[-189,611])f3(u,a3,[e,1e3,e+330,0,e+463,0,e+180,1e3]),f3(u,s,[e+2,1e3,e+334,0,e+364,0,e+43,1e3]),f3(u,`#fff`,[e+54,1e3,e+380,0,e+389,0,e+66,1e3]);if(n===`smoke`)for(let t=0;t<28;t++){let n=340+o()*300,r=110+o()*750,i=30+o()*100,c=u.createRadialGradient(n,r,0,n,r,i);c.addColorStop(0,t%2?a:e.colors[0]||s),c.addColorStop(1,`transparent`),u.fillStyle=c,u.fillRect(n-i,r-i,i*2,i*2)}else p3(u,l?175:632,l?300:732,l?346:184,s,o),p3(u,l?814:390,288,l?310:143,e.colors[0]||o3,o),c&&p3(u,500,377,205,o3,o);for(let e=0;e<137;e++){let t=1e3*o(),n=1e3*o(),r=3+o()*16;f3(u,e%3?`#fff`:o3,[t,n-r,t+r*.3,n,t,n+r,t-r*.3,n])}for(let e of[0,958])u.fillStyle=a3,u.fillRect(0,e,1e3,42),u.fillStyle=s,u.fillRect(0,e+8,1e3,26),u.fillStyle=o3,u.fillRect(0,e+24,1e3,4);if(l||c||n===`smoke`){let e=i.trim().split(/\s+/),t=l?e.length>1?219:335:e.length>1?128:Math.min(181,1420/i.length),n=l?774:288,r=c?680:523,a=t*1.24;e.forEach((i,o)=>{let c=r+(o-(e.length-1)/2)*a;m3(u,i,500,c,n,t,l?-.114:-.055,o%2?o3:s)})}else{let e=i.length>=8;m3(u,i,502,499,e?788:734,e?139:176,-Math.PI/2,s)}if(t){u.save(),l||(u.translate(305,500),u.rotate(-Math.PI/2),u.fillStyle=a3,u.globalAlpha=.76,u.fillRect(-191,-12,382,24),u.globalAlpha=.85,u.fillStyle=`#eee4ce`,u.font=`700 14px Arial,sans-serif`,u.textAlign=`center`,u.fillText(`A F T E R F L A R E    •    `+e.label.toUpperCase(),0,5,346),u.resetTransform(),u.scale(u.canvas.width/1e3,u.canvas.height/1e3));for(let e=0;e<6300;e++){let t=o()*1e3,n=o()*1e3,r=Math.min(1,Math.min(n,1e3-n)*.065);u.globalAlpha=(.16+.75*(1-r))*(.15+.81*o()),u.fillStyle=e%4?`#ffe9c9`:`#342218`,u.fillRect(t,n,.21+o()*1.75,.28+o()*(2.45-r))}for(let e=0;e<57;e++){let t=o()*1e3,n=o()*1e3,r=(o()-.5)*67,i=o()*55;u.globalAlpha=o()*.18,u.strokeStyle=e%3?`#fff5ed`:`#392015`,u.lineWidth=.2+o()*1.3,u.beginPath(),u.moveTo(t,n),u.quadraticCurveTo(t+r*.48,n+i*.52,t+r,n+i),u.stroke()}u.restore()}return l3(u)}function g3(e){let t=c3(384,384),n=d3(e);t.fillStyle=a3,t.fillRect(0,0,1e3,1e3),f3(t,e.wrap,[0,412,918,0,806,324,961,691,554,931,0,645]),f3(t,n,[0,470,901,0,567,333,948,176,800,303]),f3(t,n,[0,565,977,650,774,735,879,974]),f3(t,`#fff`,[0,474,738,320,922,385,434,386]);for(let e=0;e<5;e++)t.fillStyle=e%2?a3:`#fff`,t.beginPath(),t.arc(643,511,155-33*e,0,s3),t.fill();return l3(t)}var _3=Math.PI,v3=`#e6ae4e`,y3=`#221c2b`,b3=`#b27c50`;function x3(e){return new Tp({map:e,roughness:.42})}var S3=class{detailed;constructor(e){this.detailed=e}group=new oo;palette=new Map;surface(e){if(typeof e!=`string`)return e;if(!this.palette.has(e)){let t=e===v3||e===`#bcc4ce`;this.palette.set(e,new Tp({color:e,metalness:t?.34:.03,roughness:t?.26:.54}))}return this.palette.get(e)}part(e,t,n,r,i){let a=new cu(e,this.surface(t));return a.position.set(n,r,i),a.castShadow=!0,a.receiveShadow=!0,this.group.add(a),a}lip(e,t,n,r=!1,i=!1){if(!this.detailed)return;let a=new Tp({color:n,vertexColors:!0,roughness:i?.39:.67,metalness:i?.52:.036}),o=this.part(i3(t,r,i),a,0,e,0);o.userData.finish=i?.44:.31}card(e,t,n,r=!1){if(!this.detailed)return;let i=new Tp({color:n,vertexColors:!0,roughness:.89}),a=this.part(function(e){let t=[[.001,-.034,.23,0],[.13,-.031,.31,.16],[.27,-.015,.56,.35],[.34,-.012,.73,.46],[.41,-.009,.8,.42],[.52,-.003,.94,.33],[.65,.002,.96,.25],[.73,.004,1,.39],[.814,.004,.89,.41],[.837,.003,.6,.33],[.865,-.009,.42,.3],[.88,-.011,.32,.17],[.91,-.029,.25,.23]],n=new dp(t.map(([t,n])=>new q(t*e,n*e)),128),r=n.attributes.position,i=[];for(let n=0;n<r.count;n++){let[a,o,s,c]=t[n%t.length],l=r3*Math.floor(n/t.length)/128,u=.01*E4(l*22-27*a)+.003*e3(l*51+4*a)+.007*e3(l*11+a),d=s*(1+u*4);r.setY(n,(o+c*u)*e),i.push(d,d,d*.98)}return n.setAttribute(`color`,new X(i,3)),n.computeVertexNormals(),n}(t),i,0,e,0);a.userData.finish=.34,r&&(a.rotation.x=Math.PI)}tube(e,t,n,r,i=n,a=!1){let o=this.detailed&&a?Math.max(28,Math.ceil(t*74)):1,s=new ad(i,n,t,this.detailed?a?156:96:48,o,a,-_3);return this.detailed&&a&&function(e){let{position:t,uv:n}=e.attributes,{radiusTop:r,radiusBottom:i,height:a,heightSegments:o,radialSegments:s}=e.parameters,c=r3;for(let e=0;e<t.count;e++){let o=n.getX(e),s=n.getY(e),l=(o-.5)*c,u=t3(-19*Math.min(s,1-s)),d=E4(21*l+3*E4(s*9)+.39*E4(l*9))*e3(11*l-s*2.7),f=o-.358+s*.025-.0013*E4(s*7),p=t3(-Math.abs(f)*36)*Math.tanh(290*f),m=.0039*E4(7*l+3*s)+.0023*d+.012*u*E4(32*l-6*s+E4(l*12))+.0027*E4(13*l+4*s)+.008*p,h=(i+(r-i)*s)*(1+m),g=a*(s-.5)+Math.min(89e-5,.0045*a)*E4(l*13+2*s);t.setXYZ(e,E4(l)*h,g,e3(l)*h),n.setXY(e,o+.0016*d+.0011*p,s+7e-4*d+9e-4*u*E4(l*19))}e.computeVertexNormals();let l=e.attributes.normal;for(let e=0;e<=o;e++){let t=e*(s+1),n=t+s,r=new J().fromBufferAttribute(l,t).add(new J().fromBufferAttribute(l,n)).normalize();l.setXYZ(t,r.x,r.y,r.z),l.setXYZ(n,r.x,r.y,r.z)}}(s),this.part(s,r,0,e+t/2,0)}box(e,t,n,r,i){return this.part(new T4(n,t,r,2,.016),i,0,e+t/2,0)}cord(e,t=.019){let n=new gd(e.map(e=>new J(...e))),r=n.getLength()/(t*6.4),i=this.detailed?Math.min(384,Math.ceil(r*81)):26,a=new hp(n,i,t,this.detailed?60:9);if(this.detailed){let{position:e,normal:n,uv:i}=a.attributes,o=new J,s=new J;for(let a=0;a<e.count;a++){let c=i.getX(a),l=i.getY(a),u=12*_3*(l+c*r),d=12*_3*(l-c*r*.84),f=.5+.5*Math.cos(u*.5)*Math.cos(d*.5),p=f*Math.cos(u)+(1-f)*Math.cos(d),m=.013*Math.sin(16*_3*l-c*13)+.011*Math.cos(8*_3*l+c*31),h=t*(.065*p+.012*Math.sin(42*_3*l+56*c)+m);o.fromBufferAttribute(e,a).addScaledVector(s.fromBufferAttribute(n,a),h),e.setXYZ(a,o.x,o.y,o.z)}a.computeVertexNormals()}if(this.part(a,this.detailed?`#208054`:`#15ab66`,0,0,0),this.detailed){let e=[],o=[],s=[],c=68197,l=()=>(c=Math.imul(c,16807)>>>0)/4294967296,u=new J,d=new J,f=new J;for(let c=0;c<Math.round(r*53);c++){let r=l(),c=l()*_3*2,p=(.57+l()*1.8)*t/n.getLength(),m=.14+l()*.32,h=l()-.34,g=.014+.033*l();for(let l=0;l<=6;l++){let _=l/6,v=Math.min(1,r+_*p),y=Math.min(i-1,Math.floor(v*i)),b=v*i-y;u.lerpVectors(a.normals[y],a.normals[y+1],b),d.lerpVectors(a.binormals[y],a.binormals[y+1],b);let x=c+h*_;for(let r of[-1,1]){let i=x+r*g*(1-.98*_),a=t*(.945+m*Math.sin(_*2.35));n.getPointAt(v,f).addScaledVector(u,-Math.cos(i)*a).addScaledVector(d,Math.sin(i)*a),e.push(...f.toArray()),o.push(v,i/(_3*2))}if(l>0){let t=e.length/3-4;s.push(t,t+1,t+3,t,t+3,t+2)}}}let p=new fc;p.setAttribute(`position`,new X(e,3)),p.setAttribute(`uv`,new X(o,2)),p.setIndex(s),p.computeVertexNormals(),this.part(p,`#73bc72`,0,0,0).userData.threads=!0}let o=n.getPoint(1),s=new pp(t,this.detailed?36:10,this.detailed?20:8);if(this.detailed){let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=.93+.064*Math.sin(e.getX(t)*1917+e.getY(t)*1377+e.getZ(t)*1889);e.setXYZ(t,n*e.getX(t),n*e.getY(t),n*e.getZ(t))}s.computeVertexNormals()}let c=this.part(s,this.detailed?`#463c29`:b3,o.x,o.y,o.z);if(c.userData.terminal=!0,this.detailed){let e=new cu(function(e){let t=[],n=[],r=[],i=[],a=41235,o=()=>(a=Math.imul(a,16807)>>>0)/4294967296;for(let a=0;a<73;a++){let s=r3*o(),c=o()**.34,l=(o()-.34)*.42,u=(o()-.5)*.51,d=.32+o()**2*1.52,f=Math.sqrt(1-c*c)*.8-.22,p=o()*.041+.014,m=new Y(c>.78?a%3?`#5c7935`:`#b4b96c`:a%2?`#a29872`:`#544b38`);for(let a=0;a<4;a++){let o=a/3,h=c+l*o,g=f+o*d;for(let n of[-1,1]){let a=n*p*(1-o*.94)+u*o*o;t.push(e*(h*E4(s)+a*e3(s)),e*g,e*(h*e3(s)-a*E4(s))),r.push(o,n*.5+.5),i.push(m.r,m.g,m.b)}if(a){let e=t.length/3-4;n.push(e,e+1,e+3,e,e+3,e+2)}}}let s=new fc;return s.setAttribute(`position`,new X(t,3)),s.setAttribute(`uv`,new X(r,2)),s.setAttribute(`color`,new X(i,3)),s.setIndex(n),s.computeVertexNormals(),s}(t),new Tp({vertexColors:!0,roughness:.89}));e.userData.finish=3.24,c.add(e),c.scale.y=.39,c.quaternion.setFromUnitVectors(new J(0,1,0),n.getTangentAt(1))}}};function C3(e,t,n){let r=Math.max(1,Math.floor(Math.sqrt(n))),i=Math.ceil(n/r),a=.54+.18*i,o=.38+.17*r,s=(a-.04)/i,c=(o-.04)/r;if(e.box(0,.95,a,o,t),e.box(.94,.027,a,o,y3),e.detailed){let t=-a*.34,n=o*.5;e.cord([[t,.83,n-.025],[t,.843,n+.044],[t-.06,.902,n+.098],[t-.11,.874,n+.17]],.017)}let l=[[.124,0],[.124,.044],[.12,.05],[.096,.05],[.093,.044],[.093,0]],u=Math.min(s,c)/.26,d=new dp(l.map(([e,t])=>new q(e*u,t)),24);if(e.detailed){let e=d.attributes.position;for(let t=0;t<e.count;t++){let n=t/6,r=e.getX(t),i=e.getZ(t);e.setXYZ(t,r*(1+.012*Math.sin(5.1*n)),e.getY(t)+.0018*Math.cos(n*1.3),i*(1+.01*Math.sin(8.7*n)))}d.computeVertexNormals()}let f=[b3,b3,`#ebbd80`,`#ffe2b5`,`#684435`,`#0b090f`],p=[];for(let e=0;e<d.attributes.position.count;e++)p.push(...new Y(f[e%l.length]).toArray());d.setAttribute(`color`,new X(p,3));let m=new yu(d,new Tp({vertexColors:!0}),n);for(let e=0;e<n;e++){let t=(e%i-(i-1)/2)*s,n=(Math.floor(e/i)-(r-1)/2)*c;m.setMatrixAt(e,new ra().makeTranslation(t,.962,n))}m.userData.ports=!0,m.userData.finish=.34,e.group.add(m)}function w3(e,t,n){let r=e.part(new T4(.035,.7,.033,2,e.detailed?.002:.016),`#deb073`,-.049,.35,-.075);r.userData.finish=.23,e.cord([[0,.405,0],[.008,.338,.008],[.061,.308,.03],[.079,.268,.03]],.012),e.tube(.367,.058,.084,y3,.105),e.tube(.39,.418,.111,t,.111,!0),e.tube(.379,.019,.114,v3),e.tube(.783,.035,.114,y3),e.tube(.797,.023,.15,v3),e.tube(.819,.202,.154,n,.005).userData.finish=.274,e.tube(.835,.014,.145,`#fff3cc`,.134),e.lip(.379,.1154,`#c38f48`,!0),e.card(.367,.092,`#a77848`,!0),e.lip(.801,.15,`#dfa04e`)}function T3(e,t,n){e.tube(0,.082,.463,y3,.441),e.tube(.032,.024,.469,n),e.tube(.079,.816,.444,t,.055,!0),e.tube(.891,.035,.058,v3,.052),e.lip(.926,.053,`#d99c57`),e.card(.927,.053,`#b08260`),e.cord([[0,.923,0],[-.023,.975,0],[-.106,.996,0],[-.165,.981,0]])}function E3(e,t,n){if(t.id===`ojos-locos`){e.detailed&&e.cord([[-.423,.49,.032],[-.512,.52,.039],[-.57,.607,.07],[-.675,.615,.101]],.02);let t=e.part(new ad(.49,.49,.15,48),n,0,.49,0);t.rotation.x=Math.PI/2;let r=e.part(new mp(.466,.033,10,48),v3,0,.49,.067);r.rotation.z=.2;for(let t of[-1,1]){let n=e.part(new pp(.192,24,16),`#ffffef`,t*.188,.51,.092);n.scale.z=.3;let r=e.part(new pp(.104,24,16),y3,t*.15,.51+t*.055,.146);r.scale.z=.22,e.part(new pp(.036,12,12),`#ffffff`,t*.15-.028,.54+t*.055,.165)}return}let r=new cp(new rf().moveTo(0,.31).lineTo(.61,.036).quadraticCurveTo(.95,-.055,.88,.342).bezierCurveTo(1.13,.975,.99,1.17,.55,.9).lineTo(0,.67).lineTo(0,.31),{depth:.039,bevelEnabled:!1}),i=x3(g3(t));for(let t of[-1,1]){let n=e.part(r,i,0,.06,-.01);n.scale.set(t*.924,.82,1),n.rotation.y=-t*.32}e.tube(.044,.78,.154,n,.154,!0),e.tube(0,.074,.158,v3),e.lip(.002,.1595,`#ca9255`,!0),e.card(-.005,.154,`#a67850`,!0),e.detailed&&(e.tube(-.008,.01,.031,y3).userData.finish=.39),e.tube(.814,.167,.159,d3(t),.004),e.cord([[0,.016,.03],[0,-.061,.055],[-.089,-.125,.058]])}function e6(e,t,n){e.cord([[0,0,0],[0,.93,0],[.06,1.01,0],[.15,1.017,.03]]);let r=t.shots,i=.78/Math.ceil(r/2),a=Math.min(.047,i*.41),o=new yu(new ad(a,a,.258,18),e.surface(t.wrap),r),s=new yu(new ad(a*1.03,a*1.03,.036,18),e.surface(v3),r);for(let e=0;e<r;e++){let t=e%2?1:-1,n=new ra().makeRotationZ(t*1.02),r=.104+i*Math.floor(e/2);o.setMatrixAt(e,n.setPosition(t*.113,r,0)),s.setMatrixAt(e,n.setPosition(t*.21,r-.059,0))}o.userData.ports=!0,e.group.add(o,s),e.box(.615,.27,.469,.109,n)}function t6(e,t){e.tube(0,.54,.143,t,.143,!0),e.tube(0,.022,.145,v3),e.tube(.519,.031,.146,y3),e.lip(.549,.147,`#845438`);let n=new ad(.016,.017,.5,e.detailed?20:6,e.detailed?98:26),r=n.attributes.position;for(let t=0;t<r.count;t++){let n=Math.atan2(r.getX(t),r.getZ(t)),i=r.getY(t),a=Math.sin(Math.round(r.getX(t)*1e5)+Math.round(r.getZ(t)*1e5)*19+i*251.31)*12857.24,o=e.detailed?1+.067*Math.sin(7*n+i*298)+.27*(a-Math.floor(a)-.5)+.048*Math.sin(i*121):1+.16*Math.sin(t*1234);r.setXYZ(t,o*r.getX(t),i,o*r.getZ(t))}n.computeVertexNormals();let i=new Tp({color:`#b5ae9f`,flatShading:!e.detailed});for(let t=-2;t<3;t++){let r=e.part(n,i,t*.11,.747-Math.abs(t)*.026,t%2*.018);if(r.rotation.z=-t*.22,e.detailed&&Math.abs(t)===2){let e=n.clone(),i=e.attributes.position;for(let e=0;e<i.count;e++){let n=oi.smoothstep(-i.getY(e),.13,.221);i.setX(e,i.getX(e)-t*n*.018)}e.computeVertexNormals(),r.geometry=e}}}function n6(e,t){e.tube(0,.05,.308,`#bcc4ce`),e.tube(.048,.7,.302,t,.302,!0),e.tube(.744,.04,.308,`#bcc4ce`),e.tube(.782,.044,.289,y3,.17).userData.finish=.44,e.tube(.824,e.detailed?.041:.044,.109,v3),e.lip(.784,.309,`#bbbdc4`,!1,!0),e.lip(.868,.111,`#bc8f5a`),e.card(.87,.111,`#a07352`),e.cord([[0,.862,0],[.026,.95,.041],[.144,.97,0],[.239,.942,0]],.023)}function r6(e,t,n){let r=n?.102:.213,i=n?.863:.786;e.tube(0,.052,r,y3),e.tube(.048,i-.049,r,t,r,!0),e.tube(i-.012,.03,r*(e.detailed?1.003:1.008),v3),e.tube(i+.018,e.detailed?.002:.01,r*.89,b3),e.lip(i+.021,r*1.019,`#cd9956`),e.card(i+.026,r,`#be966a`),e.lip(r*.054,r*1.01,`#4e3e39`,!0),e.tube(i+(e.detailed?.023:.027),.009,r*(e.detailed?.32:.36),y3).userData.finish=.39,e.cord([[0,i+.032,0],[.004,.952,.024],[-.087,1.013,0],[-.171,1.019,-.02]],n?.016:.025)}function i6(e,t=!0){let n=new S3(t),r=x3(h3(e,t));switch(e.kind){case`rocket`:w3(n,r,e.wrap);break;case`cake`:C3(n,r,e.shots);break;case`fountain`:T3(n,r,d3(e));break;case`spinner`:E3(n,e,r);break;case`sparkler`:t6(n,r);break;case`chain`:e6(n,e,r);break;case`smoke`:n6(n,r);break;default:r6(n,r,e.kind===`roman`&&e.id!==`rafaga`)}let i=new oo,a=new is().setFromObject(n.group,!0),o=a.max.y-a.min.y;return n.group.scale.setScalar(1/o),n.group.position.y=-a.min.y/o,i.add(n.group),i.name=e.id,i}var a6=(e,t)=>e+Math.random()*(t-e),o6=class{ctx;noise;master;dry;returns;level=.65;speed=1;paused=!1;transport(e,t){this.speed=e,this.paused!==t&&(this.paused=t,this.visibility(document.hidden))}lastTick=-1;voices=new Set;muted=!1;listener;setListener(e){this.listener=e}recording(){if(this.start(),!this.ctx)return;let e=this.ctx.createMediaStreamDestination();return this.master.connect(e),{track:e.stream.getAudioTracks()[0],disconnect:()=>this.master.disconnect(e)}}start(){if(!this.muted&&window.AudioContext){if(!this.ctx){let e=this.ctx=new AudioContext({latencyHint:`interactive`});this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let t=this.noise.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=a6(-1,1);this.master=e.createGain(),this.master.gain.value=this.level,this.dry=e.createGain();let n=e.createDynamicsCompressor();n.threshold.value=-13,n.knee.value=6,n.ratio.value=9,n.attack.value=.002,n.release.value=.3,this.dry.connect(n).connect(this.master).connect(e.destination),this.returns=e.createConvolver(),this.returns.normalize=!1,this.returns.buffer=function(e){let t=e.sampleRate,n=e.createBuffer(2,Math.floor(t*2.45),t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0,a=0;for(let e=0;e<r.length;e++){let n=e/t;i+=(a6(-1,1)-i)*.065,a+=(a6(-1,1)-a)*.3,n>.062&&(r[e]=i*.086*Math.exp(-n*2.9)+a*.024*Math.exp(-n*5.2))}for(let[n,i]of[[.032,.47],[.071,.39],[.128,.33],[.21,.22],[.36,.15],[.59,.094],[.84,.045]]){let a=Math.round((n*a6(.89,1.1)+e*.003)*t);for(let e=0;e<480;e++)r[a+e]+=i*Math.exp(-e/90)*(e===0?1:a6(-.17,.17))}}return n}(e);let r=e.createBiquadFilter();r.frequency.value=3600,this.returns.connect(r).connect(this.dry)}!this.paused&&this.ctx.state!==`running`&&this.ctx.resume()}}toggle(){this.muted=!this.muted,this.muted||this.start(),this.setVolume(this.level)}setVolume(e){this.level=e,this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:this.level,this.ctx.currentTime,.015)}visibility(e){e||this.paused?this.ctx?.suspend():this.muted||this.ctx?.resume()}stop(){if(!this.ctx)return;let e=this.ctx.currentTime;this.dry.gain.cancelScheduledValues(e),this.dry.gain.setTargetAtTime(0,e,.007);for(let t of this.voices)t.stop(e+.03);this.voices.clear(),this.dry.gain.setTargetAtTime(1,e+.04,.018)}track(e){return this.voices.add(e),e.onended=()=>this.voices.delete(e),e}play(e,t,n=1,r=0){let i=this.ctx;if(!i||this.paused||this.muted||!n)return;let a=this.listener,o=t.x-(a?.position.x??0),s=t.y-(a?.position.y??1.65),c=t.z-(a?.position.z??0),l=a?.matrixWorld.elements,u=l?o*l[0]+s*l[1]+c*l[2]:o,d=Math.hypot(o,s,c),f=i.currentTime+r+.004+d/343;if(e===`crackle`){if(f-this.lastTick<.012)return;this.lastTick=f}let p=i.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,1.6*u/Math.max(1,d)));let m=i.createGain();m.gain.value=n*a6(.9,1.07)/(1+d*.023);let h=i.createBiquadFilter();h.type=`lowpass`,h.frequency.value=17800/(1+d*.029);let g=i.createGain();g.gain.value=.26+Math.min(.38,d*.013),m.connect(h).connect(p).connect(this.dry),p.connect(g).connect(this.returns);let _=Math.sqrt(this.speed),v=a6(.88,1.12)*_,y=e===`fuse`||e===`hiss`||e===`flame`?1/this.speed:1/_,b=(t,n,r,a)=>{let o=i.createGain();return o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(a,t+n),e===`hiss`&&r>.5*y?(o.gain.linearRampToValueAtTime(a*.93,t+.4*y),o.gain.linearRampToValueAtTime(0,t+.4*y+n)):o.gain.exponentialRampToValueAtTime(5e-5,t+r),o.connect(m),o},x=(e,t,n,r,a,o=8e-4,s=`lowpass`,c=.7)=>{let l=this.track(i.createBufferSource()),u=i.createBiquadFilter(),d=t;l.buffer=this.noise,l.playbackRate.value=1/y,t*=y,o*=y,u.type=s,u.Q.value=c,u.frequency.setValueAtTime(r*v,e),u.frequency.exponentialRampToValueAtTime(a*v,e+t),l.connect(u).connect(b(e,o,t,n)),l.start(e,a6(0,Math.max(0,2.95-d)),d)},S=(e,t,n,r,a)=>{let o=this.track(i.createOscillator());t*=y,o.frequency.setValueAtTime(r*v,e),o.frequency.exponentialRampToValueAtTime(a*v,e+t),o.connect(b(e,.002,t,n)),o.start(e),o.stop(e+t)},C=(e,t,n,r)=>{for(let i=0;i<t;i++){let t=e+a6(0,n*y);x(t,a6(.016,.09),r*a6(.26,1),a6(3e3,11900),580)}};if(e===`click`)x(f,.022,.49,8100,4100),x(f+.034,.045,.36,4700,870),S(f+.036,.031,.042,2450,820);else if(e===`flame`)x(f,.21,.045,3250,1810,.024,`bandpass`);else if(e===`boom`||e===`bang`){let t=e===`boom`;x(f,t?.115:.064,t?1.32:1.04,14500,850),x(f+.004,t?.57:.27,2.6,1550,160,.0015),S(f+.001,t?.64:.29,.65,t?103:163,37),x(f+.018,t?1.65:.8,3.65,310,65,.016),x(f+.002,t?1.65:.36,1.82,94,46,.024),t||x(f,.041,.88,8100,2250,1e-4,`highpass`);for(let e=0;e<4;e++)x(f+a6(.025,.16),.26,.45,a6(390,1900),97)}else if(e===`paper`)x(f,.036,.2,a6(1600,3700),760,.001,`bandpass`,.72),x(f+a6(.002,.011),.084,.11,8200,2200,.003,`highpass`),x(f+.014,.049,.12,2100,450,.002,`bandpass`);else if(e===`tap`)x(f,.056,.26,4300,800),S(f,.045,.081,570,235);else if(e===`launch`)x(f,.2,1.22,2800,160),S(f,.2,.34,220,70),x(f+.02,.92,.62,800,5500,.1,`bandpass`),x(f+.01,1.1,.5,460,1600,.14),C(f,10,.53,.1);else if(e===`crackle`)x(f,.087,.58,9600,840),C(f,5,.155,.38);else if(e===`fuse`)x(f,.49,.21,5200,2200,.15,`highpass`),C(f,18,.4,.13);else if(e===`hiss`)x(f,.72,.138,5200,7900,.17,`bandpass`),x(f,.75,.26,1300,620,.17),C(f,21,.41,.13);else if(e===`scream`||e===`whistle`||e===`laugh`){let t=e===`whistle`,n=(t?.53:1.09)*y,r=this.track(i.createOscillator()),a=i.createGain(),o=t?480:1700,s=a6(19,31);for(let i=0;i<=100;i++){let c=i/100,l=c*n*s,u=t?1+.08*Math.sin(l*6.28):1+.35*Math.sin(c*3.9),d=c*6.4%1,p=e===`laugh`?.86+.35*d:1,m=e===`laugh`?Math.sin(d*Math.PI)**2:1;r.frequency.linearRampToValueAtTime(o*u*v*a6(.98,1.02)*p,f+c*n),a.gain.linearRampToValueAtTime(m*(t?.058:.048)*Math.sin(Math.PI*c)**.5*(.7+.3*Math.cos(l*6.28)),f+c*n)}r.connect(a).connect(m),r.start(f),r.stop(f+n),x(f,n/y,.108,o,2100,n/y*.42,`bandpass`,1.8)}}},s6=J,c6=Y,l6=Math.PI*2,u6=new s6(0,1,0),d6=new s6(1,0,0),f6=e=>new s6(Math.cos(e),0,Math.sin(e)),p6=(e,t)=>e.clone().multiplyScalar(t),m6=[{x:-7.55,palms:[-42,-14,16,44],oranges:[-28,1,30]},{x:7.55,palms:[-27,3,33],oranges:[-42,-12,18]}],h6=class{xyz=[];rgb=[];normals=[];uv=[];index=[];vertex(e,t,n,r=0,i=0){return this.xyz.push(e.x,e.y,e.z),this.normals.push(t.x,t.y,t.z),this.rgb.push(n.r,n.g,n.b),this.uv.push(r,i),this.xyz.length/3-1}quad(e,t,n,r){this.index.push(e,t,r,t,n,r)}triangle(e,t,n,r){let i=new s6().crossVectors(t.clone().sub(e),n.clone().sub(e)).normalize();this.index.push(this.vertex(e,i,r,0,0),this.vertex(t,i,r,.35,.48),this.vertex(n,i,r,.25,1))}branch(e,t,n,r,i=1){let a=new s6().subVectors(e[1],e[0]).normalize(),o=new s6().crossVectors(a,Math.abs(a.y)>.85?d6:u6).normalize(),s=0;for(let a=0;a<e.length;a++){let c=e[a];a>0&&(s+=c.distanceTo(e[a-1])/i);let l=new s6().subVectors(e[Math.min(a+1,e.length-1)],e[Math.max(a-1,0)]).normalize(),u=new s6().crossVectors(l,o).normalize();o.crossVectors(u,l).normalize();let d=p6(n,a===0?.68:a===e.length-1?.82:1);for(let e=0;e<=r;e++){let n=l6*e/r,i=o.clone().multiplyScalar(Math.cos(n)).addScaledVector(u,Math.sin(n)),l=this.vertex(c.clone().addScaledVector(i,t[a]),i,d,e/r,s);a>0&&e>0&&this.quad(l-r-2,l-r-1,l,l-1)}}}add(e,t,n,r=!1){let i=new fc;for(let[e,t]of Object.entries({position:this.xyz,normal:this.normals,color:this.rgb,uv:this.uv}))i.setAttribute(e,new X(t,e===`uv`?2:3));i.setIndex(this.index),r&&(n.wrapS=n.wrapT=fe);let a=new cu(i,new em({vertexColors:!0,map:n,side:2,alphaTest:r?.39:0}));a.name=t,a.castShadow=a.receiveShadow=!0,e.add(a)}};function g6(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new ed(r);return i.colorSpace=ar,i.wrapS=i.wrapT=de,i.anisotropy=4,i}function _6(e){return`hsl(47 8% `+e+`%)`}function v6(e,t){return g6(512,512,n=>{n.fillStyle=`#c9c4b9`,n.fillRect(0,0,512,512);for(let t=0;t<3100;t++){let t=e(0,512),r=e(0,512),i=e(1,7);n.fillStyle=_6(e(38,89)),n.globalAlpha=e(.16,.57),n.fillRect(t,r,i,e(6,102))}if(n.globalAlpha=1,t)for(let t=-1;t<=12;t++){let r=512*t/12;for(let i=-1;i<11;i++){let a=(i+t%2*.5)*51.2,o=n.createLinearGradient(a,r-20,a,r+18);o.addColorStop(0,_6(e(73,95))),o.addColorStop(.72,_6(e(52,78))),o.addColorStop(1,_6(24)),n.fillStyle=o,n.beginPath(),n.moveTo(a-3,r),n.lineTo(a+12,r-19),n.lineTo(a+43,r-17),n.lineTo(a+54,r-2),n.lineTo(a+29,r+26),n.lineTo(a+20,r+23),n.fill()}}for(let t=0;t<21e3;t++)n.fillStyle=_6(e(10,99)),n.globalAlpha=e(.1,.6),n.fillRect(e(0,512),e(0,512),e(1,3),e(1,6))})}var y6=[0,0,1,1],b6=(e,t)=>new Y(e).multiplyScalar(t),x6=Math.PI*2,S6=36,C6=336,w6=2048,T6=4,E6=class{pixels=new Uint8Array(w6*C6*T6).fill(255);map=new uu(this.pixels,w6,C6*T6,lt);constructor(){this.map.channel=1,this.map.magFilter=_e,this.map.minFilter=ve,this.map.generateMipmaps=!0,this.map.needsUpdate=!0}section(e,t){let n=e=>S6*(e-t)+48,r=t=>e*C6+12+S6*t;return{shadow:(t,i,a,o,s,c)=>{let l=n(t),u=r(i),d=n(t+a),f=r(i+o),p=S6*s,m=Math.max(e*C6,Math.floor(u-p)),h=Math.min((e+1)*C6,Math.ceil(f+p));for(let e=m;e<h;e++){let t=Math.max(0,u-e,e-f);for(let n=Math.floor(l-p);n<d+p;n++){let r=Math.max(0,l-n,n-d),i=Math.max(0,1-Math.sqrt(r*r+t*t)/p);this.pixels[e*w6+n]*=1-i*i*c}}},uv:(e,t,i,a)=>i<-.5||a<.99?[0,0]:[n(e)/w6,r(t)/(C6*T6)]}}},eb=class{p=[];uv=[];tint=[];ix=[];scale=1;constructor(e=1){this.scale=e}quad(e,t,n,r,i,a=y6,o){let s=this.p.length/3,[c,l,u,d]=a,f=new Y(i),p=o?new Y(o):f;this.p.push(...e,...t,...n,...r),this.tint.push(f.r,f.g,f.b,f.r,f.g,f.b,p.r,p.g,p.b,p.r,p.g,p.b),this.uv.push(c,l,u,l,u,d,c,d),this.ix.push(s,s+1,s+2,s,s+2,s+3)}face(e,t,n,r,i,a,o,s){let c=this.scale;r<1e-4||i<1e-4||this.quad([e,t,n],[e+r,t,n],[e+r,t+i,n],[e,t+i,n],a,o??[e/c,t/c,(e+r)/c,(t+i)/c],s)}block(e,t,n,r,i,a,o,s=!1){let c=e-r*.5,l=e+r*.5,u=t+i,d=n-a,f=this.scale,p=[d/f,t/f,n/f,u/f],m=[c/f,d/f,l/f,n/f];this.face(c,t,n,r,i,o),this.quad([l,t,n],[l,t,d],[l,u,d],[l,u,n],o,p),this.quad([c,t,d],[c,t,n],[c,u,n],[c,u,d],o,p),this.quad([c,u,n],[l,u,n],[l,u,d],[c,u,d],o,m),this.quad([c,t,d],[l,t,d],[l,t,n],[c,t,n],b6(o,.74),m),s&&this.quad([l,t,d],[c,t,d],[c,u,d],[l,u,d],o,[l/f,t/f,c/f,u/f])}tube(e,t,n,r,i,a,o=8,s=r){for(let c=0;c<o;c++){let l=c/o*x6,u=(c+1)/o*x6,d=Math.cos(l),f=Math.sin(l),p=Math.cos(u),m=Math.sin(u);this.quad([e+s*p,t,n+s*m],[e+s*d,t,n+s*f],[e+r*d,t+i,n+r*f],[e+r*p,t+i,n+r*m],a)}}hoop(e,t,n,r,i,a){let o=(r,i,a)=>[e+Math.cos(r)*i,t+Math.sin(r)*i,n+a];for(let e=0;e<12;e++){let t=e*x6/12,n=(e+1)*x6/12,s=o(t,r,i),c=o(n,r,i);this.quad(o(t,r+i,0),o(n,r+i,0),c,s,a),this.quad(s,c,o(n,r-i,0),o(t,r-i,0),a),this.quad(o(n,r+i,0),o(t,r+i,0),o(t,r,-i),o(n,r,-i),a),this.quad(o(n,r,-i),o(t,r,-i),o(t,r-i,0),o(n,r-i,0),a)}}finish(e,t,n,r=!0,i){if(!this.ix.length)return;let a=new fc;if(a.setIndex(this.ix),a.setAttribute(`position`,new X(this.p,3)),a.setAttribute(`color`,new X(this.tint,3)),a.setAttribute(`uv`,new X(this.uv,2)),a.computeVertexNormals(),i){let e=[],t=a.getAttribute(`normal`);for(let n=0;n<t.count;n++)e.push(...i(this.p[n*3],this.p[n*3+1],this.p[n*3+2],t.getZ(n)));a.setAttribute(`uv1`,new X(e,2))}let o=new cu(a,n);o.name=t,o.castShadow=r,o.receiveShadow=!0,e.add(o)}};function tb(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function nb(e,t=!1){let n=new ed(e.canvas);return n.colorSpace=ar,n.anisotropy=4,t&&(n.wrapS=n.wrapT=de),n}var rb=[`ALMA · CAFÉ`,`LA TAHONA`,`LA PLAZUELA`,`CASA LUNA`,`EL AZAHAR`,`HERMANOS SOLÍS`];function ib(e,t,n,r=.003){let i=e%t/t,a=1-Math.floor(e/t)/n;return[i+r,a-1/n+r,i+1/t-r,a-r]}var{sin:ab,cos:ob,PI:sb,floor:cb,exp:lb}=Math,ub=2*sb,{smoothstep:db,lerp:fb}=oi;function pb(e,t){function n(e,t){let n=Math.imul(e,0x5f356495)^Math.imul(t,0xe336beb9);return(((n=Math.imul(n^n>>>15,0x85ebca77))^n>>>13)>>>0)/4294967296}let r=cb(e),i=cb(t),a=db(e-r,0,1);return fb(fb(n(r,i),n(r+1,i),a),fb(n(r,i+1),n(r+1,i+1),a),db(t-i,0,1))}function mb(e,t){let n=Math.hypot(e,t),r=n+20*(pb(e/43,t/43)-.5),i=(e,t)=>lb(-(((r-e)/t)**2)),a=pb(e/56,t/56)*.63+.25*pb(e/17,t/17)+.12*pb(e/6,t/6),o=14*i(149,39)+30*i(216,32)+51*i(290,35),s=db(n,83,133),c=t<-100?1-.64*(1-db(Math.abs(e),0,17))*(1-db(n,157,191)):1;return-.044+o*(.25+1.07*a)*s*c}var hb=1536,gb=`
  uniform sampler2D occlusion;
  float shadowAt(vec3 p) {
    vec2 st=(p.xz-vec2(.81,.54)*p.y)/vec2(192.,384.)+.5;
    if(any(greaterThan(abs(st-.5),vec2(.499))))return 1.;
    vec2 d=.56/vec2(textureSize(occlusion,0));
    vec4 depths=vec4(texture2D(occlusion,st+d).r,texture2D(occlusion,st-d).r,
                     texture2D(occlusion,st+vec2(-d.x,d.y)).r,texture2D(occlusion,st+vec2(d.x,-d.y)).r);
    return 1.-.145*dot(smoothstep(vec4(.065),vec4(.38),depths*31.875-p.y),vec4(1.));
  }
`,_b=class{positions=[];colors=[];uv=[];trim=[];base=-100;top=100;surface=0;color=new Y;dx=0;dz=0;c=1;s=0;frame(e=0,t=0,n=0){this.dx=e,this.dz=t,this.c=ob(n),this.s=ab(n)}point([e,t,n],r,i,a){this.positions.push(this.dx+this.c*e+this.s*n,t,this.dz+this.c*n-this.s*e);let o=this.color.set(r);this.colors.push(o.r*a,o.g*a,o.b*a),this.uv.push(.25+i*.5,this.surface),this.trim.push(t-this.base,this.top-t)}tri(e,t,n,r,i=0,a=1){this.point(e,r,i,a),this.point(t,r,i,a),this.point(n,r,i,a)}quad(e,t,n,r,i,a=0,o=1){this.tri(e,t,n,i,a,o),this.tri(e,n,r,i,a,o)}box(e,t,n,r,i,a,o,s=0){let c=e-r*.5,l=e+r*.5,u=n+a*.5,d=n-a*.5,f=t+i;i>1.65&&(this.base=t+(i>5.5&&t<-.9?3:0),this.top=f),this.quad([c,t,u],[l,t,u],[l,f,u],[c,f,u],o,s),this.quad([l,t,d],[c,t,d],[c,f,d],[l,f,d],o,s*.24),this.quad([c,t,d],[c,t,u],[c,f,u],[c,f,d],o,s*.56),this.quad([l,t,u],[l,t,d],[l,f,d],[l,f,u],o,s*.35),this.base=-100,this.top=100,this.quad([c,f,u],[l,f,u],[l,f,d],[c,f,d],o,s*.18),this.quad([c,t,d],[l,t,d],[l,t,u],[c,t,u],o,s*.48,.6)}pane(e,t,n,r,i,a,o=0){let s=e-r*.5,c=e+r*.5;this.quad([s,t,n],[c,t,n],[c,t+i,n],[s,t+i,n],a,o)}lathe(e,t,n,r,i=0,a=12,o=0){o&&(this.surface=2);let s=(r,i)=>{let[s,c]=n[i],l=r%a*ub/a,u=c*(1+o*ab(l*3+2.7*i+e*13));return[e+ab(l)*u,s,t+ob(l)*u]};for(let e=0;e<a;e++){let t=i*(.62+.38*ob(ub*(e+.5)/a));for(let i=1;i<n.length;i++){let a=s(e,i-1),o=s(e+1,i-1),c=s(e+1,i),l=s(e,i);n[i-1][1]&&this.tri(a,o,c,r,t),n[i][1]&&this.tri(a,c,l,r,t)}}this.surface=0}addTo(e,t,n){let r=new fc;r.setAttribute(`position`,new X(this.positions,3)),r.setAttribute(`color`,new X(this.colors,3)),r.setAttribute(`trim`,new X(this.trim,2)),r.setAttribute(`uv`,new X(this.uv,2)),r.computeVertexNormals();let i=new cu(r,n);i.name=t,e.add(i)}};function vb(e,t,n,r,i,a){let o=[-n,t,r],s=[n,t,r],c=[n,t,-r],l=[-n,t,-r],u=[-n*.56,t+i,0],d=[n*.56,t+i,0];e.surface=1,e.quad(o,s,d,u,a,.05),e.tri(s,c,d,a),e.quad(c,l,u,d,a),e.tri(l,o,u,a),e.surface=0}var yb=[0xc9bb9e,0xdacdbb,0xdcd6cf,0xe8dbc4,0xb69172,0xc0ad9d,0xc1bbb1],bb=[8799538,7946028,9655614,8408383,0xa56845],xb=[0xffde9d,0xffbb60,0xfe993f,0xffdaa1,0xffe6c6];function Sb(e,t,n,r,i,a,o=!1){e.frame(r,i,a),t.frame(r,i,a);let s=e=>e[cb(n()*e.length)],c=mb(r,i),l=5.8+n()*3.2,u=6+n()*2,d=1+cb(n()*(o||i<-125&&Math.abs(r)<17?2:2.55)),f=d*(2.84+n()*.45),p=s(yb),m=s(bb),h=o?.1+n()*.12:n()*.07;if(e.box(0,c-3,0,l,f+3,u,p,h),e.box(0,c+f-.12,0,l+.36,.19,u+.36,5978416,h),vb(e,c+f+.07,l*.5+.19,u*.5+.19,l*.17,m),n()<.41){let t=(n()-.5)*l*.7;e.box(t,c+f+.13,0,.68,1.9,.68,p,.04),e.box(t,c+f+2.03,0,.85,.14,.85,6832698)}for(let p=0;p<2;p++){let m=p?u:l,g=m>7?3:2,_=a+(p?r>0?-sb/2:sb/2:0),v=(p?l:u)*.5;e.frame(r,i,_),t.frame(r,i,_);for(let r=0;r<d;r++)for(let i=0;i<g;i++){let a=((i+.5)/g-.5)*m,l=!p&&!r&&i===1,u=c+r*f/d+(l?-.15:.91);if(l){if(e.pane(a,u,v+.02,1.37,2.52,4797227),o){e.box(a,u+2.48,v+.08,1.78,.13,.28,e8,h);for(let t of[-1,1]){e.box(a+t*.744,u,v+.06,.13,2.48,.21,Eb,h);for(let n=0;n<3;n++)e.pane(a+t*.32,u+.26+n*.69,v+.06,.51,.56,6441784)}}}else{if(e.pane(a,u-.12,v+.024,1.27,1.72,0xae916f,h),e.pane(a,u,v+.067,.98,1.39,3222569),n()<.31){let e=s(xb);t.pane(a,u+.1,v+.12,.78,.65+n()*.56,e)}if(!p||o){if(e.pane(a,u+.86,v+.17,1.04,.073,4469547),o&&r>0){e.box(a,u-.17,v+.21,1.64,.13,.61,e8,h),e.pane(a,u+.31,v+.54,1.6,.083,3353123);for(let t=-4;t<=4;t++)e.pane(a+t*.19,u-.04,v+.54,.037,.39,3353123)}e.pane(a,u-.12,v+.17,1.28,.13,0xe1caaa,h),e.pane(a,u,v+.17,.064,1.45,3944488)}}}}}function Cb(e,t,n,r,i=mb(t,n)){let a=r*.125;e.lathe(t,n,[[i-.8,.17],[i+r*.3,.13]],4797218,0,5),e.lathe(t,n,[[i+r*.1,0],[i+r*.16,a*.74],[i+r*.38,a],[i+r*.74,a*.66],[i+r*.91,a*.33],[i+r,0]],ab(t*.7+n)>.15?2700572:3423779,0,8,.13)}function wb(e,t,n,r){let i=mb(t,n),a=1.6+r()*1.7;e.lathe(t,n,[[i-.7,.27],[i+a,.2]],4665892,0,5);for(let o=0;o<3;o++){let s=ub*o/3,c=i+a*.87+r()*.83,l=1+r()*.65;e.lathe(t+ob(s)*.95,n+ab(s)*.95,[[c-l*.77,0],[c-l*.31,l],[c+l*.45,l*.83],[c+l*.93,0]],o===1?5595191:4805686,0,6,.22)}}var Tb=0xf2e5ca,Eb=0xc08d54,e8=0xd7b992,t8=5849140;function n8(e,t,n,r,i,a,o,s,c=!1){function l(e,i,a=0){let o=e*sb/18;return[t+ob(o)*i,n+ab(o)*i,r-a]}for(let u=0;u<18;u++){let d=l(u,i),f=l(u+1,i),p=l(u+1,i+a),m=l(u,i+a);e.quad(d,m,p,f,o,s,u%2?.94:1),c?(e.quad(d,f,l(u+1,i,.42),l(u,i,.42),e8,s*.24),e.quad(m,[m[0],n+i+a,r],[p[0],n+i+a,r],p,Tb,s*.78)):e.tri(d,f,[t,n,r],4139553,.08)}}function r8(e,t,n,r){let i=r<0?61:49,a=r<0?87:80;e.frame(),t.frame();for(let o of[-1,1]){let s=o*9.14,c=r*(a+i)*.5;e.box(s,-.1,c,.46,1.08,a-i,e8,.1),e.box(s,.98,c,.55,.09,a-i,8668973,.09),e.box(o*8,-.1,c,2,.19,a-i,8813424,.05);for(let n=0;n<5;n++){let o=r*fb(i,a,n/4);e.box(s,-.1,o,.7,1.5,.7,Tb,.27),e.box(s,1.4,o,.81,.12,.81,Eb,.24),n%2==0&&(e.box(s,1.52,o,.08,.28,.08,3156513),t.box(s,1.8,o,.28,.4,.28,0xffd489),e.box(s,2.2,o,.45,.07,.45,3156513),e.lathe(s,o,[[2.27,.26],[2.5,0]],3156513,0,4))}for(let t=0;t<7;t++){let s=r*(i+2+t*(a-i-4)/6);t%3==0?Cb(e,o*(11+n()),s,4.2+n()*3):wb(e,o*(11+n()),s,n)}for(let a=0;a<3;a++){let s=r*(i+5+a*10);Sb(e,t,n,o*(18+n()),s,-o*sb/2,!0)}e.frame(),t.frame()}if(r<0)for(let t of[-1,1])for(let n=0;n<11;n++){let r=t*(4.4+n*.91);Cb(e,r,-114+3.46*ab(r*2),3.7+1.6*ob(n*1.17))}if(r>0){e.box(0,-.17,87.6,32,.19,7.8,8944747,.065);for(let r=-1;r<=1;r++)Sb(e,t,n,9.3*r,95+n(),sb,!0)}for(let i=0;i<7;i++)for(let a=-8;a<=8;a++){let o=a*10.4+n()*1.5-1,s=r*(96+i*11+n()*2);if(!(Math.abs(a)<=1&&(r<0?i<3:i<1))){if(i<1||n()<.66)Sb(e,t,n,o,s,(r<0?0:sb)+.14*(n()-.5),i<2);else{e.frame();for(let t=0;t<3;t++){let r=o+n()*7-3.5,i=s+n()*7-3.5;t===1?Cb(e,r,i,4+n()*4):wb(e,r,i,n)}}}}}function i8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new fc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?W:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cs(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);async function o8(e,t){let n=new nh,[r,i,a,o,s,c,l,u,d]=await Promise.all([`white_stucco_02_diff`,`white_sandstone_bricks_diff`,`roof_tiles_diff`,`asphalt_03_diff`,`asphalt_03_nor_gl`,`asphalt_03_rough`,`aerial_asphalt_01_diff`,`concrete_pavement_02_diff`,`concrete_pavement_02_nor_gl`].map(async e=>{let r=await n.loadAsync(le(`surfaces/`+e+`.webp`));return r.wrapS=r.wrapT=de,r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),e.endsWith(`diff`)&&(r.colorSpace=ar),r})),f=new dg(0),p=new dg(new J),m=new dg(0),h=function(e,t){let n=new cu(new pp(480,40,24),new Cp({uniforms:{day:t},side:1,depthWrite:!1,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      uniform float day;
      varying vec3 ray;
      float hash(vec2 p) {
        vec3 h=fract(vec3(p.xyx)*.1031);
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      float starfield(vec2 d) {
        vec2 cell=floor(d);
        vec2 pos=.15+.70*vec2(hash(cell+97.),hash(cell+39.));
        float r=length(fract(d)-pos);
        return step(.945,hash(cell))*exp(-r*r*200.)*(.25+.48*hash(cell+30.));
      }
      void main(){
        vec3 v=normalize(ray);
        float h=max(.001,v.y);
        float sun=max(0.,dot(v,normalize(vec3(21.,26.,14.))));
        float moon=max(0.,dot(v,normalize(vec3(-.72,.45,-1.))));
        vec3 dusk=mix(vec3(.016,.029,.087),vec3(.195,.29,.492),exp(-5.3*h));
        dusk+=vec3(.115,.065,.016)*exp(-17.*h);
        vec3 light=mix(vec3(.116,.397,.756),vec3(.89,.928,.98),exp(-3.85*h));
        vec2 uv=1.19*(v.xz/(h+.025)*(1.-cameraPosition.y*.0028)+cameraPosition.xz*.0028);
        float cloud=0., amp=.51;
        for(int i=0;i<6;i++) {
          cloud+=amp*noise(uv); uv=mat2(1.63,1.14,-1.14,1.63)*uv+19.81; amp*=.51;
        }
        float cover=smoothstep(.48,.82,cloud)*smoothstep(.0,.13,h);
        vec2 st=v.xz/(1.+h)*216.;
        dusk+=vec3(.82,.9,1.)*smoothstep(.08,.38,h)*(starfield(st)+.52*starfield(st*1.41));
        dusk+=vec3(.48,.63,.94)*(.092*pow(moon,22.)+.15*pow(moon,400.)+1.5*smoothstep(.99989,.99993,moon));
        dusk=mix(dusk,vec3(.162,.221,.38),cover*.34);
        light=mix(light,vec3(.93,.956,.993)+(cloud-.56)*.32,cover);
        light+=vec3(1.,.884,.71)*(.33*pow(sun,9.)+.52*pow(sun,102.)+2.*pow(sun,4000.));
        vec3 col=mix(dusk,light,day)+(hash(gl_FragCoord.xy)-.5)*.006;
        gl_FragColor=sRGBTransferEOTF(vec4(col,1.));
      }
    `}));return n.renderOrder=990,n.name=`Atmósfera`,n.frustumCulled=!1,e.add(n),n}(e,f),g=function(e,t,n,r){let i=75219,a=()=>(i=Math.imul(i,1664525)+0x3c6ef35f>>>0)/4294967296,o=e=>e[Math.floor(a()*e.length)],s=(e,t=0,n=.91)=>new Tp({vertexColors:!0,roughness:n,...e?{map:e}:{},...t?{bumpMap:e,bumpScale:t}:{}}),c=function(e){let t=tb(1024,1024);for(let n=0;n<8;n++){t.save(),t.translate(n%4*256,Math.floor(n/4)*512),t.beginPath(),t.rect(0,0,256,512),t.clip();let r=t.createRadialGradient(50+e()*150,92+e()*180,4,125,179,340);r.addColorStop(0,`#fff9e6`),r.addColorStop(.33,`#ddd1bd`),r.addColorStop(.85,`#887764`),r.addColorStop(1,`#655549`),t.fillStyle=r,t.fillRect(0,0,256,512);let i=e()*145;t.fillStyle=`#372c2380`,t.fillRect(i,291,170,230),t.fillStyle=`#271f1a66`,t.fillRect(i-7,286,180,11),t.fillRect(43,133,67,84),t.fillStyle=`#ffc98750`,t.fillRect(47,137,59,76);for(let e=0;e<256;e++){let r=n%3!=1&&e>64&&e<192?.115:.42,i=Math.cos(e*.235)+.25*Math.sin(.53*e)+Math.sin(.113*e);t.fillStyle=i>0?`#fffbdc`:`#3e2e22`,t.globalAlpha=Math.min(.74,Math.abs(i)*r),t.fillRect(e,0,1,512)}if(t.globalAlpha=1,n%2){let e=[0,44,0,213,0,146,0,328][n];t.fillStyle=`#473e36`,t.fillRect(0,0,256,e);for(let n=0;n<e;n+=9)t.fillStyle=`#92867a`,t.fillRect(0,n,256,6),t.fillStyle=`#cbc1ae`,t.fillRect(0,n,256,1)}let a=t.createLinearGradient(0,0,0,512);a.addColorStop(0,`#130d0a99`),a.addColorStop(.12,`#00000000`),a.addColorStop(.88,`#00000000`),a.addColorStop(1,`#0c090730`),t.fillStyle=a,t.fillRect(0,0,256,512),t.restore()}return nb(t)}(a),l=s(t,.014),u=s(n,.024),d=s(r,.038),f=new E6;l.aoMap=u.aoMap=f.map,l.shadowSide=d.shadowSide=2;let p=s(t,.004),m=s(function(e){let t=tb(256,512);t.fillStyle=`#ded5c9`,t.fillRect(0,0,256,512);for(let n=0;n<256;n++)t.fillStyle=`rgba(62,41,20,`+(.03+e()*.22)+`)`,t.fillRect(n,0,1,512);for(let n=0;n<850;n++){let n=e()*256,r=e()*680-170;t.beginPath(),t.moveTo(n,r),t.quadraticCurveTo(n+e()*6,r+52,n,r+74+e()*91),t.lineWidth=e()*2,t.strokeStyle=`rgba(58,38,19,`+e()*.25+`)`,t.stroke()}return nb(t,!0)}(a),.003,.66),h=s(void 0,0,.43);h.metalness=.29;let g=s(function(){let e=tb(1024,1024);e.fillStyle=`#e6e1d0`,e.fillRect(0,0,1024,1024);for(let t=0;t<32;t++){let n=t%8*128,r=Math.floor(t/8)*128;e.strokeStyle=`#1f405a`,e.fillStyle=`#1f405a`,e.lineWidth=5,e.strokeRect(n+8,r+8,112,112),e.lineWidth=2,e.strokeRect(n+14,r+14,100,100),e.textAlign=`center`,e.font=`bold 69px Georgia, serif`,e.fillText(String(t+1),n+64,r+86)}for(let t=0;t<8;t++){let n=t%2*512,r=512+Math.floor(t/2)*128;e.fillStyle=[`#24382d`,`#6d3025`,`#233c53`,`#74573b`][t%4],e.fillRect(n,r,512,128),e.strokeStyle=`#e3c484`,e.lineWidth=2,e.strokeRect(n+10,r+10,492,108),e.fillStyle=`#ffefd2`,e.font=t<6?`bold 42px Georgia, serif`:`bold 43px Georgia, serif`,e.fillText(rb[t]??(t===6?`CALLE DEL SOL`:`CALLE DEL OLIVO`),n+256,r+80,446)}return nb(e)}(),0,.52),_=s(c,0,.28);_.color.setHex(3753561),_.emissiveMap=c;let v=_.clone();v.emissive.setHex(0xffa245);let y=_.clone();y.emissive.setHex(0xffcc92);let b=s();b.emissive.setHex(0xff9a41);let x=s();x.side=2;let S=new oo;S.name=`Barrio del Olivo`,e.add(S);let C=`#f6ead7`,w=`#2d2b2a`,T=`#181719`,E=`#bf9043`;for(let e of[-1,1])for(let t=0;t<2;t++){let n=new oo;n.name=`Manzana `+e+`/`+t,n.rotation.y=-e*Math.PI/2,n.position.set(e*9.9,.14,-6),S.add(n);let r=new eb(3),i=new eb(3.2),s=new eb(2),c=new eb,D=new eb(.96),O=new eb,k=new eb,A=new eb,j=new eb,M=new eb,N=new eb,ee=new eb,P=t?0:-54,{shadow:F,uv:I}=f.section(t+(e>0?2:0),P),L=[0,9.5+a()*1.8,17.6+a()*1.6,26.2+a()*2,34.6+a()*2,44.8+a()*1.6,54];for(let n=0;n<6;n++){let l=n+6*t+(e>0?12:0),u=P+L[n],d=P+L[n+1],f=d-u,p=(u+d)*.5,m=-a()*.34,h=6.9+a()*1.05+(l%7==1?.58:0),g=8+a()*2.9,_=h+1.25+a()*.61,v=o([`#f8f2e6`,`#e2c29e`,`#f2dcbc`,`#fbf4df`,`#eee2cc`,`#f6eddb`,`#f8e4c8`,`#f1e7d6`,`#e2c49a`]),y=o([`#e4d7bd`,`#aea498`,`#c09a74`,`#ebe3d5`,`#c6bdab`]),b=o([C,`#c7ac82`,`#ddd1be`,`#b8a78d`]),x=o([`#825136`,`#653e2c`,`#674430`,`#546653`,`#485e59`,`#543729`,`#814839`]),S=o([`#c8b596`,`#f6e8d2`,`#c9a179`,C]),I=o([`#f1d2b4`,`#efceb7`,`#eabe9f`,`#eddfc9`,`#e2bd9c`]),te=3.45+a()*.33,R=.53+a()*.37,z=f>9.6?4:f>7.05?3:2,B=f/z,V=o([0,z-1,Math.floor(z*.5)]),ne=a()<.64,re=a()<.55,H=(l+ +(e>0))%4==2,ie=a()<.58,ae=b6(v,.87);F(u,0,f,.028,.37,.45),F(u,R-.07,f,.06,.12,.43),F(u,h-.23,f,.23,.55,.42),F(u+.083,.04,.089,h-.19,.17,.55),(re||H)&&F(u,te-.198,f,.123,.176,.52);let oe=(e,t,n,a)=>{if(a<=t)return;if(t<R){let r=Math.min(R,a),o=Math.min(r,.16);o>t&&i.face(e,t,m+.033,n,o-t,b6(y,.43),void 0,y),r>Math.max(o,t)&&i.face(e,Math.max(o,t),m+.033,n,r-Math.max(o,t),y),a>R&&c.block(e+n/2,R-.05,m+.066,n,.063,.078,y)}let o=Math.max(t,R);a>o&&r.face(e,o,m,n,a-o,v)};for(let e of[-1,1]){let t=e===1?d:u,n=e===1?m:m-g,i=e===1?m-g:m;r.quad([t,-.15,n],[t,-.15,i],[t,h,i],[t,h,n],ae,[0,0,g/3,h/3]),r.quad([t,h-.01,n],[t,h-.01,i],[t,_,m-g*.5],[t,_,m-g*.5],ae,[0,0,g/3,.55])}r.quad([d,-.15,m-g],[u,-.15,m-g],[u,h,m-g],[d,h,m-g],ae,[0,0,f/3,h/3]),(re||H)&&c.block(p,te-.19,m+.085,f,.115,.109,S),r.face(u,h-.61,m,f,.53,v,void 0,b6(v,.39)),c.block(p,h-.18,m+.19,f,.14,.21,S),D.block(p,h-.068,m+.4,f,.134,.46,x),D.block(p,h-.064,m-g+.014,f,.222,.31,b6(x,.75),!0);for(let e=u+.25;e<d-.14;e+=.535)D.block(e,h-.254,m+.37,.11,.203,.39,x);let se=u-.011,ce=d+.011,le=m-g*.5,ue=m+.44,de=m-g-.3,fe=h+.045;D.block(p,h+.014,m+.432,f,.042,.65,b6(x,.66));for(let e of[se,ce]){let t=e===se?-1:1,n=t<0?de:ue,r=t<0?ue:de;c.quad([e,fe-.207,n],[e,_-.207,le],[e,_,le],[e,fe,n],b6(v,.73)),c.quad([e,_-.207,le],[e,fe-.207,r],[e,fe,r],[e,_,le],b6(v,.73))}s.quad([se,fe,ue],[ce,fe,ue],[ce,_,le],[se,_,le],I,[se/2,0,ce/2,g*.265]),s.quad([ce,fe,de],[se,fe,de],[se,_,le],[ce,_,le],I,[se/2,0,ce/2,g*.265]),c.block(p,_-.084,le+.096,f+.04,.159,.192,`#975339`,!0);let pe=Math.ceil(f/.216);for(let e=0;e<pe;e++){let t=u+(e+.5)*f/pe,n=b6(`#b76542`,.66+a()*.6);for(let e=0;e<4;e++){let r=e*Math.PI/4,i=r+Math.PI/4,a=t+Math.cos(r)*.083,o=t+Math.cos(i)*.083,s=fe+Math.sin(r)*.083,l=fe+Math.sin(i)*.083;c.quad([a,s,ue+.025],[a,s+.092,ue-.34],[o,l+.092,ue-.34],[o,l,ue+.025],n),c.quad([a,fe-.02,ue],[a,s,ue],[o,l,ue],[o,fe-.02,ue],b6(n,.25))}}if(l%3!=0){let e=p-f*.24,t=le-.32;r.block(e,_-.42,t,.62,1.3,.54,v,!0),c.block(e,_+.8,t+.06,.74,.1,.66,`#b77754`,!0);for(let n of[-1,1])c.block(e+n*.226,_+.88,t-.04,.088,.277,.44,v,!0);if(c.block(e,_+1.15,t+.05,.78,.073,.64,`#ac6548`,!0),l%2==1){O.tube(e+.38,_-.43,t-.1,.018,2.38,`#555452`,6),O.block(e+.38,_+1.86,t-.1,1.15,.016,.018,w,!0);for(let n=0;n<4;n++)O.block(e+n*.265,_+1.84,t+.162,.013,.044,.52,w,!0)}}let me=u+.13;O.tube(me,0,m+.087,.054,h-.11,`#63544a`,9);for(let e=.4;e<h-.25;e+=1.75)O.tube(me,e,m+.087,.065,.044,w);if(!H&&l%3!=1){let e=te-.258,t=u+.286,n=b6(`#847c6e`,1.18);O.block(t,e-.127,m+.079,.184,.236,.086,n,!0),O.block(t,e-.112,m+.093,.16,.212,.023,b6(n,1.24)),O.tube(t+.013,R,m+.019,.016,e-R,b6(w,1.6),6),F(t-.07,e-.15,.19,.243,.16,.61);for(let n=0;n<10;n++){let r=t+n*(d-t)/10,i=t+(n+1)*(d-t)/10,a=t=>e-.055*Math.abs(Math.sin(t*.63));O.quad([r,a(n),m+.025],[i,a(n+1),m+.025],[i,a(n+1)+.018,m+.025],[r,a(n)+.018,m+.025],w)}}for(let e=0;e<z;e++){let t=u+B*e,n=t+B*.5;for(let r of[!1,!0]){let i=!r&&e===V,s=H&&!r&&!i,u=r&&(ie?e===V:e%2==0),d=!i&&!s&&!u&&ne&&a()>.27,f=r?te:0,p=f+(i?.025:s?.33:u?.04:r?.714:.925),g=r?h-.952:te-.537,_=Math.min(B*(d?.44:.65),i?1.37:s?1.97:u?1.18:1.04+a()*.11),v=g-p,y=n-_*.5,P=n+_*.5,I=m-.193,L=i?.145:.09,R=r?h-.61:te;oe(t,f,y-t,R),oe(P,f,t+B-P,R),oe(y,f,_,p),oe(y,g,_,R);let z=i||re||s,ae=i&&!H?!1:s||a()<.49,se=ae?N:c,ce=b6(b,.47);z&&F(y-L,p,_+L*2,v+.124,.14,.53),d&&F(n-_-.099,p,_*2+.198,v,.215,.65),s&&F(y-.146,g-.275,_+.292,.325,.378,.42),u?F(y-.33,p-.224,_+.66,.25,.5,.68):F(y-.124,p-.075,_+.248,.073,.237,.62),i&&F(P+.217,1.79,.215,.22,.07,.37);for(let e of[-1,1]){let t=n+_*.5*e,r=e===1?I:m,i=e===1?m:I;se.quad([t,p,r],[t,p,i],[t,g,i],[t,g,r],ce,y6,b6(ce,.5)),z&&c.block(t+e*L*.5,p,m+.052,L,v,.086,b)}if(se.quad([y,p,m],[P,p,m],[P,p,I],[y,p,I],b),se.quad([y,g,I],[P,g,I],[P,g,m],[y,g,m],ce),z&&(c.block(n,g,m+.055,_+L*2,.124,.084,b),i||u)&&c.block(n,g+.114,m+.126,_+L*2+.154,.087,.15,S),c.block(n,p-.065,m+(i?.24:.141),_+.268,.084,i?.471:.345,S),i){let e=l+1;k.face(P+.214,1.79,m+.023,.22,.22,`#fff`,ib(e-1,8,8)),c.block(P+.265,1.365,m+.03,.091,.14,.045,w),O.block(P+.265,1.399,m+.047,.054,.047,.03,E),(l===3||l===20)&&k.face(n-.59,g+.269,m+.019,1.18,.295,`#fff`,ib(l===3?14:15,2,8))}if(i&&!H){let e=b6(x,1.31);D.face(y,p,I,_,v,x);let t=(v-.49)/3;for(let r of[-1,1]){let i=n+r*_*.25;D.block(i,p+.046,I+.043,_*.5-.013,v-.404,.065,x);for(let n=0;n<3;n++){let r=p+.142+n*t;D.block(i,r,I+.055,_*.5-.163,t-.119,.019,b6(x,.6)),D.block(i,r+.046,I+.071,_*.5-.242,t-.21,.021,e)}let a=n+r*.109,o=l%2?E:`#946d48`;O.block(a,1.059,I+.096,.05,.193,.038,o),O.block(a,1.193,I+.145,.033,.031,.071,o,!0),O.hoop(a,1.145,I+.137,.061,.012,o),O.block(a,1.078,I+.099,.011,.029,.006,w),r===-1&&(O.block(i,.866,I+.089,.316,.102,.034,o),O.block(i,.899,I+.093,.272,.038,.009,T))}if(D.block(n,g-.386,I+.073,_,.078,.084,x),j.face(y,g-.304,I+.022,_,.302,`#abb9d5`,ib(2,4,2)),l%3!=1){let e=g-.308,t=_*.5,r=(r,i,a)=>[n+(t+i)*Math.cos(r),e+(.309+i)*Math.sin(r),a];for(let t=0;t<22;t++){let i=t*Math.PI/22,a=(t+1)*Math.PI/22,o=r(i,0,m+.061),s=r(a,0,m+.061),l=r(i,.132,m+.061),u=r(a,.132,m+.061);if(c.quad(o,l,u,s,b6(b,t%4<2?.92:1.04)),c.quad(s,r(a,0,I+.03),r(i,0,I+.03),o,b6(b,.39)),c.quad(l,[l[0],g+.136,l[2]],[u[0],g+.136,u[2]],u,b),t%2==1&&t<21){let t=I+.06;O.quad([n+.011,e,t],r(i-.018,0,t),r(i+.018,0,t),[n-.011,e,t],w)}}for(let r of[-1,1])c.block(n+r*(t+.072),e-.04,m+.108,.204,.077,.131,S);c.block(n,g-.023,m+.099,.116,.174,.07,S)}else for(let e=1;e<6;e++)O.block(y+e*_/6,g-.314,I+.078,.03,.349,.036,T)}else{let t=o(ae?[`#ffeed9`,`#fff6ec`,`#f2c07f`,`#e0c49d`]:[`#aebaca`,`#b2cded`,`#8799a6`]),c=s?o([w,x]):x;(ae?(l+e+ +!!r)%3==0?M:A:j).face(y,p,I,_,v,t,ib(Math.floor(a()*8),4,2));for(let e of[y+.035,P-.035,n])D.block(e,p,I+.084,.071,v,.097,c);for(let e of[p,g-.087,p+v*.7])D.block(n,e,I+.067,_,.089,.073,c);if(!s&&l%3==0&&D.block(n,p+v*.38,I+.056,_,.043,.052,c),d)for(let e of[-1,1]){let t=n+e*(_*.75+.104),r=m+.117;D.block(t,p,r,_*.47,v,.062,x,!0);let i=Math.floor((v-.18)/.067);for(let e=0;e<i;e++){let n=p+.087+e*.067;D.quad([t-_*.186,n,r+.032],[t+_*.186,n,r+.032],[t+_*.186,n+.055,r+.001],[t-_*.186,n+.055,r+.001],b6(x,1.37),[0,0,.39,.066])}for(let e of[p+.065,g-.12])O.block(t,e,r+.041,_*.365,.043,.039,w)}if(!r&&!s&&!i&&l%3!=2){for(let e=0;e<9;e++)O.block(y+.028+e*(_-.056)/8,p,m+.129,.019,v,.022,w,!0);if(l%3==0)for(let e=1;e<=7;e+=2)O.hoop(y+.028+e*(_-.056)/8,g-.279,m+.143,.111,.008,w);for(let e of[p+.14,g-.16,p+v*.59])O.block(n,e,m+.151,_+.09,.035,.038,w,!0)}}if(u){let e=m+.811,t=_*.5+.322,r=p+.019;c.block(n,p-.159,e+.078,t*2+.117,.178,.923,b6(S,.93),!0),c.block(n,p-.223,e+.021,t*2,.068,.852,b6(S,.73),!0);for(let i of[-1,1]){let a=n+i*t;for(let t of[0,.83])O.block(a,r+t,e+.023,.041,.039,.84,w,!0);for(let t=1;t<=7;t++)O.block(a,r,e+.02-.108*t,.021,.84,.022,w,!0);let o=a-i*.182;O.block(o,r-.289,e,.058,.056,.824,w,!0),O.block(o,r-.614,m+.055,.058,.361,.056,w);for(let t of[-1,1]){let n=o+t*.022,i=o-t*.022;O.quad([n,r-.59,m],[n,r-.296,e-.13],[i,r-.296,e-.13],[i,r-.59,m],w),O.quad([n,r-.635,m],[n,r-.34,e-.13],[n,r-.296,e-.13],[n,r-.59,m],w)}}for(let i of[.025,.683,.839])O.block(n,r+i,e+.026,t*2+.068,i===.839?.047:.033,.051,w,!0);let i=2*Math.ceil(t/.119);for(let a=0;a<=i;a++){let o=n-t+a*2*t/i,s=a===0||a===i||a===i/2;if(O.block(o,r,e+.016,s?.042:.018,.879,s?.045:.028,w,!0),s)O.block(o,r+.886,e+.033,.069,.056,.068,w,!0);else if(a%2==1&&(O.block(o,r+.301,e+.023,.043,.105,.044,w,!0),l%3!=0))for(let t=0;t<8;t++){let n=t*x6/8,i=(t+1)*x6/8,a=(t,n)=>[o+Math.sin(t)*.098*n,r+.362+Math.cos(t)*.222*n,e+.021];O.quad(a(n,1),a(i,1),a(i,.88),a(n,.88),w)}}let s=o([`#d3314c`,`#d65479`,`#db492f`,`#fff7db`]);for(let e of[-1,1]){if(a()>.72)continue;let i=n+e*(t-.232),l=m+.523,u=o([`#b7512e`,`#995839`,`#a25437`,`#e8d5b9`]);c.tube(i,r,l,.163,.264,u,9,.111),c.tube(i,r+.226,l,.177,.054,b6(u,1.14),9);for(let e=0;e<9;e++){let t=e*x6/9,n=t+x6/9,a=[i,r+.264,l];c.quad(a,[i+Math.cos(n)*.165,r+.264,l+Math.sin(n)*.165],[i+Math.cos(t)*.165,r+.264,l+Math.sin(t)*.165],a,`#3f2a1e`)}let d=o([`#3f6026`,`#476732`,`#41663b`,`#52714c`]);for(let e=0;e<52;e++){let t=e*2.39,n=Math.cos(t),o=Math.sin(t),c=.088+.257*a(),u=.72-c*.98+a()*.22,f=[i+n*.059,r+.254,l+o*.059],p=i+c*n,m=l+c*o,h=.026+.052*a(),g=.74*c,_=[i+n*g+o*h,r+u-.035,l+o*g-n*h],v=[i+n*g-o*h,r+u-.045,l+o*g+n*h];if(ee.quad(f,_,[p,r+u,m],v,b6(d,.42),y6,b6(d,.48+1.53*a())),e%5==0){let e=b6(s,.63+a()*.8);ee.quad([p-.029,r+u,m],[p+.025,r+u-.013,m+.019],[p+.046,r+u+.035,m],[p-.011,r+u+.069,m-.024],e)}}}}if(s){let e=m+.918,t=g+.08,r=g-.308,i=o([`#7f3023`,`#243f38`,`#334454`,`#997344`]),a=_+.296;for(let o=0;o<11;o++){let s=n-a*.5+o*a/11,l=s+a/11,u=o%2?C:i,d=[s,r,e],f=[l,r,e],p=[l,t,m+.024],h=[s,t,m+.024];c.quad(d,f,p,h,u),c.quad(h,p,f,d,b6(u,.59)),c.face(s,r-.137,e,l-s,.137,u)}for(let t of[-1,1])O.block(n+t*(a*.5-.026),r-.036,e-.002,.026,.032,.913,w,!0);O.block(n,r-.036,e-.014,a,.027,.039,w,!0)}if(H&&i){let e=Math.min(2.16,B-.111);D.block(n,g-.043,m+.173,e,.403,.196,x),k.face(n-e*.5+.029,g-.02,m+.179,e-.058,.357,`#fff`,ib(8+Math.floor(l/4),2,8))}}}}r.finish(n,`Revoco`,l,!0,I),i.finish(n,`Zócalos`,u,!0,I),s.finish(n,`Tejados`,d),c.finish(n,`Cornisas, aleros y toldos`,p),D.finish(n,`Carpintería`,m),O.finish(n,`Forja`,h),k.finish(n,`Azulejos y comercios`,g,!1),j.finish(n,`Cristales`,_,!1),A.finish(n,`Interiores`,v,!1),M.finish(n,`Visillos`,y,!1),N.finish(n,`Dinteles iluminados`,b,!1),ee.finish(n,`Geranios`,x)}let D=e=>{let t=(1-e)**2;v.emissiveIntensity=.017+1.52*t,y.emissiveIntensity=.015+.93*t,b.emissiveIntensity=.126*t};return D(0),D}(e,r,i,a),_=function(e){let t=[];function n(e,n,r,i,a=12){t.push(new ad(e,n,r,a).translate(0,i,0))}n(.205,.25,.13,.205),n(.118,.17,.82,.67),n(.1,.175,.1,1.12),n(.056,.097,3.015,2.664);for(let[e,t]of[[.35,.187],[.96,.14],[1.17,.109],[1.24,.104],[3.91,.083],[4.05,.112]])n(t,t,.055,e);n(.195,.056,.14,4.21,6),n(.2,.2,.04,4.285,6),n(.35,.323,.044,4.83,6),n(.05,.355,.235,4.97,6),n(.014,.071,.165,5.15,8);for(let e=0;e<6;e++)t.push(new id(.025,.56,.022).rotateX(.21).translate(0,4.56,.242).rotateY(e*Math.PI/3));let r=new yu(i8(t),new Tp({color:3424321,roughness:.48,metalness:.21}),14),i=new yu(new ad(.293,.179,.52,6),new Tp({color:0xb1b1aa,emissive:0xffe6a3}),14);r.castShadow=r.receiveShadow=i.receiveShadow=!0;let a=document.createElement(`canvas`);a.width=a.height=128;let o=a.getContext(`2d`),s=o.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.08,.82],[.14,.42],[.25,.18],[.5,.054],[.75,.014],[1,0]])s.addColorStop(e,`rgba(255,255,255,`+t+`)`);o.fillStyle=s,o.fillRect(0,0,128,128);let c=new Cc({map:new ed(a),transparent:!0,color:0xffb043,depthWrite:!1,blending:2}),l=0;for(let t of[-7.55,7.55])for(let n=-51;n<=39;n+=15){r.setMatrixAt(l,new ra().makeTranslation(t,0,n)),i.setMatrixAt(l++,new ra().makeTranslation(t,4.56,n));let a=new ul(c);a.position.set(t,4.56,n),a.scale.setScalar(5.3),a.renderOrder=1,e.add(a)}return e.add(r,i),e=>{i.material.emissiveIntensity=2.7*(1-e)**2,c.opacity=(1-e)**2*.79}}(e);(function(e){let t=new oo;t.name=`Palmeras, naranjos y alcorques`,e.add(t);let n=94201,r=(e=0,t=1)=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0,e+(t-e)*n/4294967296),i=new h6,a=new h6,o=new h6,s=new h6,c=new h6,l=[],u=[4677686,5864246,7640383,9478735,4349738,7048508,5269809].map(e=>new c6(e)),d=()=>u[Math.floor(r(0,u.length))],f=new c6(7824465);function p(e){let t=r(6.7,7.8),n=r(.157,.195),o=f6(r(0,l6)).multiplyScalar(r(.14,.41)),s=[],c=[];for(let i=0;i<=37;i++){let a=i/37;s.push(e.clone().addScaledVector(u6,t*a).addScaledVector(o,a*a)),c.push(n*(1+.79*Math.exp(-32*a)+.64*a**19)*r(.97,1.035))}let l=s[37];i.branch(s,c,new c6(0xb69b77),15,1.05);for(let e=0;e<78;e++){let t=e/78,n=f6(e*2.39996),a=new s6(-n.z,0,n.x),o=l.clone().addScaledVector(n,.2).addScaledVector(u6,t*.54-.53),s=o.clone().addScaledVector(a,-.087),c=o.clone().addScaledVector(a,.087),u=o.clone().addScaledVector(n,r(.09,.23)).addScaledVector(u6,r(-.035,.13)),d=o.clone().addScaledVector(u6,.17),f=new c6(0xa87239).multiplyScalar(r(.55,1.06));i.triangle(u,s,c,p6(f,.52)),i.triangle(d,s,u,f),i.triangle(d,u,c,p6(f,.78))}for(let e=0;e<530;e++){let n=(e+1)/586*37,r=Math.floor(n),a=s[r].clone().lerp(s[r+1],n-r),o=oi.lerp(c[r],c[r+1],n-r),l=f6(e*2.39996+t+.13*Math.sin(e*3.712)),u=new s6(-l.z,0,l.x),d=a.addScaledVector(l,o-.022),f=d.clone().addScaledVector(u,-.068).addScaledVector(u6,.031*Math.sin(e*2.101)),p=d.clone().addScaledVector(u,.068).addScaledVector(u6,.036*Math.cos(e*1.641)),m=d.clone().addScaledVector(l,.029+.009*Math.sin(e*17)).addScaledVector(u6,.021),h=d.clone().addScaledVector(u6,.126+.037*Math.sin(e*2.713)),g=new c6(0x9e886e).multiplyScalar(.97+.27*Math.sin(e*21));i.triangle(m,f,p,p6(g,.78)),i.triangle(h,f,m,g),i.triangle(h,m,p,p6(g,.86))}let u=r(0,l6),d=r(.9,1.09);for(let e=0;e<36;e++){let t=(e+r(0,.8))/36,n=f6(u+e*2.39996),i=new s6(-n.z,0,n.x),o=.12+1.43*t+r(-.17,.18),s=1.72-.92*t+r(-.22,.26),c=r(-.13,.14),f=r(-.74,.74),p=r(2.84,3.54)*d*(1-Math.max(0,.24-t)*1.78),m=l.clone().addScaledVector(u6,t*.16-.045),h=new c6(t<.09?0xae9747:t<.63?6455339:0x9ca645).multiplyScalar(r(.77,1.19)),g=r(.37,.53);for(let e=0;e<=13;e++){let t=e/13,r=o-s*t,l=n.clone().multiplyScalar(Math.cos(r)).addScaledVector(u6,Math.sin(r)).addScaledVector(i,c*t).normalize();e>0&&m.addScaledVector(l,p/13);let u=i.clone().applyAxisAngle(l,f*t),d=new s6().crossVectors(u,l).normalize(),_=p6(h,.5+.61*t);for(let n=-1;n<=1;n++){let r=m.clone().addScaledVector(u,g*n).addScaledVector(d,-Math.abs(n)*(.06+.16*t)),i=d.clone().addScaledVector(u,n*.58).normalize(),o=a.vertex(r,i,_,(n+1)/2,t);e>0&&n>-1&&a.quad(o-4,o-3,o,o-1)}}}}function m(e){let t=e.clone().addScaledVector(u6,r(1.46,1.74)).addScaledVector(f6(r(0,l6)),.11),n=e.clone().lerp(t,.43).addScaledVector(d6,r(-.07,.07));o.branch([e,e.clone().lerp(n,.25),n,t],[.215,.145,.116,.107],f,13,.81);let i=t.clone().addScaledVector(u6,1.53),a=r(1.39,1.7),c=r(0,l6);for(let e=0;e<8;e++){let n=f6(c+e*l6/8+r(-.17,.17)),u=t.clone().addScaledVector(n,a*r(.27,.57)).addScaledVector(u6,r(.61,1.13)),p=t.clone().lerp(u,.52).addScaledVector(n,r(.08,.27)).addScaledVector(f6(e*5.2),.17),m=t.clone().addScaledVector(u6,e%3*-.066).addScaledVector(n,.038);o.branch([m,p,u],[.072,.051,.035],f,8,.69);for(let t=0;t<3;t++){let n=c+e*l6/8+r(-.36,.36),p=[-.61,.05,.79][t]+r(-.17,.16),m=f6(n),h=i.clone().addScaledVector(m,a*r(.72,.93)*Math.sqrt(1-p*p)).addScaledVector(u6,p*1.17),g=u.clone().lerp(h,.7).addScaledVector(f6(r(0,l6)),.21);o.branch([u,g,h],[.035,.023,.013],f,6,.47);for(let e=0;e<4;e++){let e=h.clone().addScaledVector(f6(r(0,l6)),.32).addScaledVector(u6,r(-.21,.46));if(o.branch([h,e],[.013,.003],f,3,.37),r()>.63){let t=e.clone().addScaledVector(u6,-.11).addScaledVector(m,.04);o.branch([e,t],[.003,.002],f,3,.37),l.push(t)}for(let t=0;t<11;t++){let t=r(0,l6),n=f6(t).addScaledVector(u6,r(-1.32,1.2)).normalize(),a=e.clone().addScaledVector(n,r(.04,.31)),o=f6(t+Math.PI/2).applyAxisAngle(n,r(-1.3,1.3)),c=new s6().crossVectors(o,n).normalize(),l=a.clone().sub(i).normalize(),u=c.clone().multiplyScalar(.45).addScaledVector(l,.55).normalize(),f=r(.19,.35),p=.95+.52*l.y+.25*r(),m=p6(d(),p);for(let e=0;e<=2;e++)for(let t=0;t<=1;t++){let r=a.clone().addScaledVector(n,(e-1)*f).addScaledVector(o,(t*2-1)*f);e===2&&(r.y-=.11);let i=s.vertex(r,u,p6(m,.66+.24*e),t,e/2);t&&e&&s.quad(i-3,i-2,i,i-1)}}}}}}let h=m6.reduce((e,t)=>e+t.palms.length+t.oranges.length,0),g=new yu(new id(1,1,1),new Tp({roughness:.89}),h*5),_=0;function v(e,t,n,r,i,a,o){g.setMatrixAt(_,new ra().makeScale(r,i,a).setPosition(e,t,n)),g.setColorAt(_++,new c6(o))}function y(e,t){v(e,.15,t,.86,.019,1.16,5258023);for(let n of[-1,1])v(e+n*.456,.176,t,.067,.08,1.28,0xe5dac6),v(e,.176,t+n*.605,.84,.08,.066,0xf5ebd6);for(let n=0;n<65;n++){let n=r(0,l6),i=f6(n),a=new s6(e,.159,t).addScaledVector(i,r(.22,.38)),o=f6(n+1.57),s=a.clone().addScaledVector(u6,r(.07,.22)).addScaledVector(i,r(-.034,.095));c.triangle(a.clone().addScaledVector(o,-.015),a.clone().addScaledVector(o,.015),s,d())}return new s6(e,.15,t)}for(let e of m6){for(let t of e.palms)p(y(e.x,t));for(let t of e.oranges)m(y(e.x,t))}let b=v6(r,!0),x=v6(r,!1);g.material.map=x,i.add(t,`Troncos y bases de las hojas`,b),o.add(t,`Ramas del naranjo`,x),a.add(t,`Palmas de dátil`,function(e){return g6(512,1024,t=>{t.fillStyle=`#ffed94`,t.beginPath(),t.moveTo(244,1024),t.lineTo(256,0),t.lineTo(268,1024),t.fill();for(let n of[-1,1])for(let r=0;r<76;r++){let i=(r+e(-.21,.21))/76,a=935-i*881,o=e(.76,1.05)*Math.sin(Math.PI*(.03+.965*i))**.55,s=o*n*233,c=256+s,l=Math.max(2,a-e(69,143)*o*(.6+i)),u=256+s*.52,d=(l+a)/2+e(-26,18),f=e(7,18)*(.42+.64*o),p=e(52,87),m=t.createLinearGradient(256,a,c,l);m.addColorStop(0,_6(p*.78)),m.addColorStop(.6,_6(p)),m.addColorStop(1,_6(p+9)),t.fillStyle=m,t.beginPath(),t.moveTo(256,a-3),t.quadraticCurveTo(u,d-f,c,l),t.quadraticCurveTo(u,d+f,256,a+4),t.fill(),t.strokeStyle=_6(p+15),t.lineWidth=1.6,t.beginPath(),t.moveTo(256,a),t.quadraticCurveTo(u,d,c,l),t.stroke()}})}(r),!0),s.add(t,`Copa de naranjos`,function(e){return g6(512,512,t=>{t.lineWidth=3,t.strokeStyle=`#d5bc8e`;for(let n=0;n<5;n++){let r=(n-2)*92,i=256+r,a=69+Math.abs(r)*.62+e(-15,22);t.beginPath(),t.moveTo(255,482),t.quadraticCurveTo(249+r*.84,305,i,a),t.stroke();for(let n=1;n<13;n++){let i=n/13,o=256+r*(1.68*i-.68*i*i),s=482+(a-482)*i,c=r*.002+(n%2==0?1:-1)*e(.55,1.65),l=e(.74,1.31),u=e(56,86);t.save(),t.translate(o,s),t.rotate(c),t.scale(l,l);let d=t.createLinearGradient(-18,1,17,-4);d.addColorStop(0,_6(u*.75)),d.addColorStop(.4,_6(u+9)),d.addColorStop(.58,_6(u-11)),d.addColorStop(1,_6(u)),t.fillStyle=d,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-20,-14,-22,-48,3,-78),t.bezierCurveTo(13,-63,31,-31,0,0),t.fill(),t.strokeStyle=_6(u+14),t.lineWidth=.97,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(-1,-30,3,-74),t.stroke(),t.restore()}}})}(r),!0),c.add(t,`Bordura`,x),g.castShadow=g.receiveShadow=!0,g.name=`Alcorques`,t.add(g);let S=new yu(new up(1,1),new Tp({roughness:.63}),l.length);l.forEach((e,t)=>{let n=r(.034,.051);S.setMatrixAt(t,new ra().makeScale(n,n*1.06,n).setPosition(e)),S.setColorAt(t,new c6(0xff820e).multiplyScalar(r(.6,1.12)))}),S.name=`Naranjas`,S.castShadow=S.receiveShadow=!0,t.add(S)})(e);let v=(t,n,r,i,a)=>{let o=new cu(t,n);return o.receiveShadow=!0,o.position.set(r,i,a),e.add(o),o},y=(e,t)=>new fp(e,t).rotateX(-Math.PI/2);v(y(680,680),new em({color:7366482}),0,-.055,0);let b=new Tp({map:o,normalMap:s,normalScale:new q(.82,.82),roughnessMap:c,roughness:.92});for(let e of[o,s,c])e.repeat.set(14/2.55,180/2.55);b.onBeforeCompile=e=>{Object.assign(e.uniforms,{patches:{value:l},contact:p,radius:m}),e.fragmentShader=`uniform sampler2D patches; uniform vec3 contact; uniform float radius;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec3 worldPos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec2 p=worldPos.xz;
      vec3 old=texture2D(patches,p/26.+.31).rgb;
      float grain=diffuseColor.g;
      diffuseColor.rgb=diffuseColor.rgb*vec3(.78,1.15,1.67)*(.21+old*4.55);
      // Resolve a fine second layer of chips on close approaches to the asphalt.
      float scale=1.-smoothstep(.0,.004,length(fwidth(p)));
      float fleck=texture2D(map,p*2.15).g;
      diffuseColor.rgb*=1.+scale*clamp((fleck-.065)*19.,-.36,.68);
      float side=abs(p.x);
      float line=abs(side-5.22);
      float edge=1.-smoothstep(.043,.061+fwidth(p.x),line);
      float end=abs(p.y+6.);
      float stripe=abs(fract(p.x*.91)-.5);
      float zebra=(1.-smoothstep(.22,.24+fwidth(p.x),stripe))*(1.-smoothstep(1.48,1.56,abs(end-46.)))*(1.-smoothstep(5.,5.1,side));
      float paint=max(zebra,edge*smoothstep(1.89,2.,abs(end-46.)));
      diffuseColor.rgb+=vec3(.53,.524,.456)*paint*smoothstep(.03,.087,grain)*smoothstep(.045,.15,old.g);
      float wear=1.-smoothstep(.0,.49,abs(side-1.11));
      diffuseColor.rgb*=1.-.2*wear-.58*smoothstep(6.6,7.,side);
      vec2 offset=(p-contact.xz)/max(radius,.001);
      offset.y*=1.33;
      if(radius>.0)diffuseColor.rgb*=1.-.86*exp(-dot(offset,offset)*1.62);
    `)},v(y(14,180),b,0,0,-5);for(let e of[u,d])e.repeat.set(2,90);let x=new Tp({map:u,normalMap:d,roughness:.92}),S=new yu(new id(.265,.193,.986),new Tp({map:i,roughness:.94}),360),C=0;for(let e of[-1,1]){v(y(4,180),x,9*e,.14,-5);for(let t=-94.5;t<85;t++)S.setMatrixAt(C,new ra().makeTranslation(7.13*e,.053,t)),S.setColorAt(C++,new Y().setScalar(.69+.19*Math.sin(t*1.14)))}S.receiveShadow=S.castShadow=!0,e.add(S);let w=function(e,t,n){let r=new yh(-1.32,1.32,1.32,-1.32,.08,9);r.layers.set(3);let i=new ea(384,384,{generateMipmaps:!0,minFilter:1008}),a=new ra,o=new dg(0),s=n.onBeforeCompile.bind(n);n.onBeforeCompile=(e,t)=>{s(e,t),Object.assign(e.uniforms,{silhouette:{value:i.texture},groundView:{value:a},shadowStrength:o}),e.fragmentShader=`uniform sampler2D silhouette; uniform mat4 groundView; uniform float shadowStrength;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        vec2 st=(groundView*vec4(worldPos,1.)).xy*.5+.5;
        if(shadowStrength>.001&&all(lessThan(abs(st-.5),vec2(.497)))){
          float s=textureLod(silhouette,st,.7).a*.39+
                  textureLod(silhouette,st,1.85).a*.38+
                  textureLod(silhouette,st,3.8).a*.23;
          outgoingLight*=1.-s*shadowStrength;
        }
        #include <opaque_fragment>
      `)};let c=new J,l=!1;return(n,s,u)=>{if(!n.visible||n.position.y>1.8){o.value=0,l=!1;return}if(o.value=(.39+.29*s)*oi.clamp(1.3-n.position.y,0,1),!u&&l&&c.x===n.position.x&&c.z===n.position.z)return;c.copy(n.position).setY(0),r.position.copy(c).add(new J(2.1,2.6,1.4)),r.lookAt(c),r.updateMatrixWorld(),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);let d=e.getClearAlpha(),f=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1,e.setClearAlpha(0),e.setRenderTarget(i),e.render(t,r),e.setRenderTarget(null),e.setClearAlpha(d),e.shadowMap.needsUpdate=f,l=!u}}(t,e,b);{let t=f,n=new Set;e.traverse(e=>{if(!(e instanceof cu))return;let r=e.material;if(!(r instanceof Tp||r instanceof em||r instanceof Ep)||n.has(r))return;n.add(r);let i=r.onBeforeCompile.bind(r),a=r.customProgramCacheKey();r.customProgramCacheKey=()=>a+`-lamp`,r.onBeforeCompile=(e,n)=>{i(e,n),e.uniforms.streetDay=t,e.fragmentShader=`uniform float streetDay;
`+e.fragmentShader.replace(`#include <lights_fragment_end>`,`
        #include <lights_fragment_end>
        if(streetDay<.999){
          vec3 pos=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz);
          vec3 V=normalize(cameraPosition-pos);
          float lampStart=floor((pos.z+51.)/15.)*15.-51.;
          vec3 gold=vec3(1.,.436,.132)*(1.-streetDay);
          float diffuseLamp=0.,specLamp=0.;
          for(int i=0;i<4;i++){
            vec3 source=vec3(i<2?-7.55:7.55,4.56,lampStart+float(i%2)*15.);
            vec3 L=source-pos;
            float d2=dot(L,L);
            if(d2<208. && source.z>=-51. && source.z<=39.){
              L*=inversesqrt(max(d2,.001));
              float amount=(1.-smoothstep(68.,208.,d2))/(1.+d2);
              float ndl=max(0.,dot(N,L));
              diffuseLamp+=ndl*amount*(1.-smoothstep(-.05,.81,-L.y)*.87);
              specLamp+=pow(max(0.,dot(N,normalize(L+V))),38.)*amount*ndl;
            }
          }
          reflectedLight.directDiffuse+=gold*(23.*diffuseColor.rgb*diffuseLamp+1.8*specLamp);
        }
      `)}})}let T=function(e){let t=41267;function n(){return(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}let r=function(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=4*(t*256+n),i=pb(n,t),a=pb(n/12,t/12)*.58+pb(n/35,t/35)*.42;e[r]=77+i*74+a*102;let o=pb(cb(n/16),cb(t/16)),s=Math.max(0,ob(ub*(n+2)/16));e[r+1]=(t%16<2?.57:1)*(41+o*56+s*111+i*36),e[r+2]=Math.min(255,pb(n/5,t/5)*157+i*125),e[r+3]=24+pb(n/7,t/7)*97+i*61+a*72}let t=new uu(e,256,256);return t.wrapS=t.wrapT=de,t.generateMipmaps=!0,t.minFilter=ve,t.magFilter=_e,t.needsUpdate=!0,t}(),i=new uu(new Uint8Array(hb*3072),hb,3072,lt);i.magFilter=i.minFilter=_e,e.add(function(e,t){let n=[],r=[],i=[],a=new Y(4541489),o=new Y(9732452),s=new Y(3295592),c=new Y;for(let e=0;e<=77;e++)for(let t=0;t<324;t++){let l=ub*(t+.24*ab(61*t+e))/324,u=76+3.47*e+ab(71*t+e),d=u*ob(l),f=u*ab(l),p=mb(d,f);n.push(d,p,f);let m=pb(d/11,f/11)*.63+pb(d/33,f/33)*.37;if(c.copy(a).lerp(o,db(m,.26,.88)).lerp(s,db(u,133,273)),c.multiplyScalar(.63+pb(d/5,f/5)*.51),r.push(c.r,c.g,c.b),e<77){let n=e*324+t,r=e*324+(t+1)%324;i.push(n,r,n+324,r,r+324,n+324)}}let l=new fc;l.setAttribute(`position`,new X(n,3)),l.setAttribute(`color`,new X(r,3)),l.setIndex(i),l.computeVertexNormals();let u=new cu(l,new em({vertexColors:!0}));return u.material.onBeforeCompile=n=>{n.uniforms.details={value:e},n.uniforms.occlusion={value:t},n.fragmentShader=gb+`uniform sampler2D details;
`+n.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 p=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec2 st=p.xz*.043+vec2(.44,-.17)*p.y*.05;
      diffuseColor.rgb*=(.22+1.57*texture2D(details,st).a)*shadowAt(p);
    `)},u.name=`Sierra`,u}(r,i));let a=new uu(new Uint8Array([0,0,0,255,255,111,38,255]),2,1);a.magFilter=a.minFilter=_e,a.needsUpdate=!0;let o=function(e,t,n){let r=new em({vertexColors:!0,lightMap:e,side:2});return r.onBeforeCompile=e=>{e.uniforms.details={value:t},e.uniforms.occlusion={value:n},e.vertexShader=`attribute vec2 trim; varying vec2 ledge;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      ledge=trim;
    `),e.fragmentShader=gb+`uniform sampler2D details; varying vec2 ledge;
`+e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      vec3 p=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec3 n=abs((vec4(normal,0.)*viewMatrix).xyz);
      vec2 uv=vec2(p.x+.62*p.z,p.y-.57*p.z);
      float surface=vLightMapUv.y;
      float shade=1.;
      if(surface<.5) {
        vec2 st=n.y>.8?p.xz:vec2(n.z>n.x?p.x:p.z,p.y);
        shade=.43+texture2D(details,st*.28).r*.74;
        shade*=.47+.53*smoothstep(.04,.71,ledge.y);
        shade*=.42+.58*smoothstep(-.15,1.52,ledge.x);
        shade*=.75+.25*smoothstep(0.,2.8,p.y);
        // Uplight pools soften into each other across the church façade.
        if(p.z< -90.&&p.z> -110.&&abs(p.x)<9.) {
          vec2 lightPos=vec2(min(abs(abs(p.x)-2.34),abs(p.x-6.1)),p.y-2.85);
          vec2 tower=vec2(p.x-6.,p.y-10.8);
          float lamp=1.6*exp(-dot(lightPos*lightPos,vec2(.65,.079)))+1.3*exp(-dot(tower*tower,vec2(.3,.18)));
          shade*=mix(1.,.53+lamp,lightMapIntensity*.31);
        }
      } else if(surface<1.5) {
        vec2 st=n.z>n.x?p.xz:p.zx;
        shade=.25+texture2D(details,st/vec2(3.25,4.2)).g*1.57;
      } else {
        float leaves=texture2D(details,uv*.25).b*.67+texture2D(details,p.zy*.21).b*.33;
        if(leaves<.36)discard;
        shade=.09+2.57*pow(leaves,2.5);
      }
      vec3 worldN=(vec4(normal,0.)*viewMatrix).xyz;
      shade*=mix(shadowAt(p+.175*worldN),1.,lightMapIntensity*.31);
      diffuseColor.rgb*=shade;
    `)},r}(a,r,i),s=new _l({vertexColors:!0,side:2}),c=new _b,l=new _b;(function(e,t){e.box(0,-.12,-103,26,.92,25,e8,.21);for(let t=0;t<5;t++)e.box(0,-.1,-88.88-.36*t,11-t*.28,.26+.16*t,.365,e8,.34);for(let t of[-1,1]){e.box(t*8.98,.8,-90.88,7.7,.53,.74,Tb,.28);for(let n of[5.36,12.55])e.box(t*n,.8,-90.88,.93,.95,.93,Eb,.47),e.box(t*n,1.75,-90.88,1.07,.16,1.07,Tb,.56)}e.frame(0,-102.1),e.box(0,.8,0,8.4,6.43,16.2,Tb,.54),e.box(-5.65,.8,-.81,3.12,3.86,14.58,Tb,.47),e.frame(-5.65,-102.91),vb(e,4.64,1.73,7.51,.94,9195317),e.frame(0,-102.1);for(let n of[-1,1]){let r=8.1*n;e.tri([-4.2,7.23,r],[4.2,7.23,r],[0,9.52,r],Tb,.57),e.quad([0,9.56,8.32],[4.55*n,7.13,8.32],[4.55*n,7.13,-8.32],[0,9.56,-8.32],9652526,.09);for(let t=0;t<20;t++){let r=t*.226*n,i=9.59-t*.12;e.lathe(r,8.31,[[i-.108,.112],[i,.105]],0xa95831,.22,6),e.quad([r,i,8.31],[r+n*.07,i-.03,8.31],[r+n*.07,i-.03,-8.31],[r,i,-8.31],0xb46643,.14)}e.quad([0,9.57,8.42],[4.5*n,7.15,8.42],[4.5*n,6.84,8.42],[0,9.26,8.42],Eb,.72),e.quad([0,9.25,8.39],[4.34*n,6.92,8.39],[4.34*n,6.82,8.39],[0,9.15,8.39],Tb,.62);for(let t of[1.73,3.88])e.box(t*n,1.24,8.19,.47,5.51,.28,Eb,.79),e.box(t*n,.8,8.14,.65,.69,.5,e8,.55),e.box(t*n,6.34,8.14,.65,.31,.5,Tb,.76);e.box(n*1.12,.8,8.21,.22,2.42,.26,e8,.81),e.box(n*1.11,3.11,8.22,.44,.16,.36,Eb,.72),e.pane(n*2.83,2.04,8.16,.82,1.51,t8,.09),n8(e,n*2.83,3.55,8.18,.41,.13,Eb,.71),t.frame(0,-102.1),t.pane(n*2.83,2.15,8.2,.62,1.37,0xffac55),e.pane(n*2.83,2.14,8.21,.06,1.4,t8,.35),e.pane(n*2.83,3.05,8.21,.7,.07,t8,.35)}e.box(0,6.65,8.23,8.86,.18,.46,Eb,.53),e.box(0,6.83,8.23,8.93,.13,.5,Tb,.82),e.pane(0,.8,8.16,2.04,2.42,4072472,.16),n8(e,0,3.22,8.32,1,.25,Eb,.83);for(let t of[-1,1])for(let n=0;n<3;n++)e.box(t*.49,1.04+n*.72,8.2,.76,.57,.055,t8,.18);for(let t=0;t<24;t++){let n=(e,t)=>[t*ob(e*ub/24),5.58+t*ab(e*ub/24),8.2];if(e.tri(n(t,.62),n(t+1,.62),n(t,0),2959652,.03),e.quad(n(t,.62),n(t,.82),n(t+1,.82),n(t+1,.62),Eb,.72),t%3==0){let n=(e,t)=>[t*ob(e*ub/24),5.58+t*ab(e*ub/24),8.23];e.tri(n(t,.63),n(t+.67,.63),n(t,0),e8,.47)}}e.box(0,9.42,8.24,.103,1.01,.12,Eb,.62),e.box(0,10.03,8.24,.62,.094,.12,Eb,.65),function(e){e.frame(6,-95.4),e.box(0,.8,0,3.8,8.52,3.8,Tb,.72),e.box(0,.79,0,4,.68,4,e8,.39);for(let t of[4.57,8.43,9.13,13.07])e.box(0,t,0,4.07,.15,4.07,Eb,.46),e.box(0,t+.15,0,4.23,.1,4.23,Tb,.78);for(let t of[-1,1])for(let n of[-1,1])e.box(t*1.76,1.42,n*1.76,.42,7.61,.42,Eb,.64),e.box(t*1.39,9.32,n*1.39,.9,3.75,.9,Tb,.9),e.box(t*1.44,9.37,n*1.44,.96,.32,.96,e8,.6),e.box(t*1.44,11.06,n*1.44,.98,.18,.98,Eb,.52),e.box(t*1.7,13.32,n*1.7,.45,.44,.45,Eb,.44),e.lathe(t*1.7,n*1.7,[[13.75,.14],[13.93,.23],[14.12,.14],[14.48,0]],Tb,.79,8);for(let t=0;t<4;t++){let n=[.94,.37,.31,.52][t];e.frame(6,-95.4,t*sb*.5),n8(e,0,11.24,1.845,.94,.18,Eb,n,!0),e.box(0,12.36,1.59,2,.72,.5,Tb,n);for(let t of[-1,1])e.box(t*1.43,9.69,1.88,.18,1.36,.16,Eb,n*.88),e.box(t*1.43,11.26,1.88,.18,1.71,.16,Eb,n*.88);for(let t of[2.67,6.42]){e.pane(0,t,1.932,.55,1.15,2169882),n8(e,0,t+1.15,1.936,.275,.16,Eb,n);for(let r of[-1,1])e.box(.352*r,t,1.93,.16,1.15,.12,Eb,n);e.box(0,t-.12,1.93,1,.12,.19,e8,n)}}e.frame(6,-95.4),e.box(0,11.42,0,2.77,.25,.25,t8),e.lathe(0,0,[[10.03,.82],[10.18,.79],[10.54,.56],[11.03,.44],[11.25,.25],[11.42,.19]],9728568,.48),e.lathe(0,0,[[9.73,0],[9.89,.12],[10.14,.09]],t8),e.lathe(0,0,[[13.31,1.82],[13.56,1.79],[13.56,1.48],[14.22,1.48],[14.34,1.62]],e8,.66,8);let t=[[14.34,1.56],[14.84,1.41],[15.25,1.15],[15.59,.78],[15.86,.31],[15.95,0]];e.lathe(0,0,t,3434370,.56,24);for(let n=0;n<8;n++){let r=n*sb/4;for(let n=1;n<t.length;n++){let i=(e,n)=>[ab(r+n)*(t[e][1]+.025),t[e][0],ob(r+n)*(t[e][1]+.025)];e.quad(i(n-1,-.04),i(n-1,.04),i(n,.04),i(n,-.04),Tb,.83)}}e.lathe(0,0,[[15.78,.24],[16,.24],[16.18,.12],[16.28,.21],[16.45,0]],Eb,1),e.box(0,16.33,0,.105,1.13,.1,t8,.84),e.box(0,17.04,0,.73,.106,.1,t8,.84)}(e),e.frame();for(let[t,n,r]of[[-8.6,-95,7.3],[-10.4,-98,8.2],[9.3,-96,5.6],[11.6,-99,7.6],[-11.3,-93,4.2]])Cb(e,t,n,r,.8)})(l,c),l.addTo(e,`Iglesia y campanario`,o);for(let t of[-1,1]){let r=new _b;r8(r,c,n,t),r.addTo(e,t<0?`Barrio alto`:`Barrio bajo`,o);let i=new _b;for(let e=0;e<4;e++)for(let r=-8;r<=8;r++){let a=t*(27+e*11+n()),o=10*r+n()*1.3;n()<.72?Sb(i,c,n,a,o,-t*sb*.5+(n()-.5)*.11):(i.frame(),wb(i,a,o,n),Cb(i,a+2,o+2,4+n()*4))}i.addTo(e,t<0?`Azoteas de poniente`:`Azoteas de levante`,o)}(function(e,t,n){let r=n.image.data;for(let n of e.children){if(!(n instanceof cu)||n.material!==t)continue;let e=n.geometry.attributes.position.array;for(let t=0;t<e.length;t+=9){let n=hb/2+8*(e[t]-.81*e[t+1]),i=1536+8*(e[t+2]-.54*e[t+1]),a=8*(e[t+3]-e[t]-.81*(e[t+4]-e[t+1])),o=8*(e[t+5]-e[t+2]-.54*(e[t+4]-e[t+1])),s=8*(e[t+6]-e[t]-.81*(e[t+7]-e[t+1])),c=8*(e[t+8]-e[t+2]-.54*(e[t+7]-e[t+1])),l=a*c-o*s;if(Math.abs(l)<.01)continue;let u=Math.max(0,cb(n+Math.min(0,a,s))),d=Math.min(1535,cb(n+Math.max(0,a,s))),f=Math.max(0,cb(i+Math.min(0,o,c))),p=Math.min(3071,cb(i+Math.max(0,o,c)));for(let m=f;m<=p;m++)for(let f=u;f<=d;f++){let u=((f+.5-n)*c-(m+.5-i)*s)/l,d=((m+.5-i)*a-(f+.5-n)*o)/l;if(u<0||d<0||u+d>1)continue;let p=e[t+1]*(1-u-d)+e[t+4]*u+e[t+7]*d,h=m*hb+f;r[h]=Math.max(r[h],Math.min(255,p*8))}}}n.needsUpdate=!0})(e,o,i),c.addTo(e,`Ventanas del pueblo`,s);let u=e=>{let t=1-db(e,0,.7);o.lightMapIntensity=sb*t,s.color.setScalar(.046+t*1.6)};return u(0),u}(e),E=new Y(`#22345d`),D=new Y(`#d4dfef`),O=e.fog=new ho(E,.0039),k=new xh(`#9dbff5`,.3),A=new ih(`#8394da`,`#af8263`,.41),j=k.color.clone(),M=new Y(`#fff1d2`),N=A.color.clone(),ee=new Y(`#e3f2ff`),P=A.groundColor.clone(),F=new Y(`#c6b294`);k.position.set(42,52,21),k.target.position.z=-7,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,k.castShadow=!0;let I=innerWidth<750?2048:4096;k.shadow.mapSize.set(I,I),Object.assign(k.shadow.camera,{left:-58,right:58,top:45,bottom:-45,near:1,far:147}),k.shadow.camera.updateProjectionMatrix(),k.shadow.bias=-15e-5,k.shadow.normalBias=.027,k.shadow.radius=1.6,e.add(k,k.target,A);let L=-1;return{daytime:f,contact:p,radius:m,update:function(e){h.position.copy(e);let t=f.value;t!==L&&(L=t,O.color.copy(E).lerp(D,t),O.density=.0039+6e-4*t,k.intensity=.3+3.12*t,A.intensity=.41+1.91*t,k.color.copy(j).lerp(M,t),A.color.copy(N).lerp(ee,t),A.groundColor.copy(P).lerp(F,t),g(t),_(t),T(t))},shadow:w}}var s8=m6.flatMap(e=>[...e.palms,...e.oranges,-51,-36,-21,-6,9,24,39].map(t=>({x:e.x,z:t}))),{clamp:c8,smoothstep:l8,lerp:u8}=oi,d8=new bc(new J(0,1,0),0),f8=class{changed;eye=new gh(56,1,.045,600);keys=new Set;target=new J;closeEye=new J;closeLook=new J;inspect(e,t){this.view=`ignite`,this.keys.clear(),this.zoom=1,this.closeLook.copy(e);let n=(t===`chain`?.51:t===`cracker`?.32:t===`spinner`?.44:.42)*Math.max(1,Math.min(1.45,.79/this.eye.aspect));this.closeEye.set(t===`cracker`?.115:-.075,n*.48,n).add(e),this.eye.position.copy(this.closeEye),this.eye.lookAt(e),this.eye.zoom=1,this.eye.updateProjectionMatrix(),this.eye.updateMatrixWorld(),this.changed(`ignite`),this.motion=!0}goal=new J;mouse=new q;ray=new pg;yaw=0;pitch=.114;motion=!0;zoom=1;phase=0;reversed=!1;angle=0;view=`home`;constructor(e){this.changed=e,this.eye.position.set(0,1.65,0),this.eye.rotation.order=`YXZ`}get moving(){return this.motion||this.keys.size>0||this.view===`orbit`}set(e,t){e===`walk`&&this.view!==`walk`&&(this.pitch=this.eye.rotation.x,this.yaw=this.eye.rotation.y),(e===`follow`||e===`orbit`)&&(this.reversed=this.eye.position.z<t.z,this.angle=Math.atan2(this.eye.position.x-t.x,this.eye.position.z-t.z),this.phase=0),(e===`home`||this.view===`ignite`)&&(this.zoom=1),this.keys.clear(),this.view=e,this.motion=!0,this.changed(e)}look(e,t,n){this.view!==`walk`&&this.set(`walk`,this.target),this.yaw-=e*2.15/n/this.eye.zoom,this.pitch=c8(this.pitch-t*1.65/n/this.eye.zoom,-1.52,1.54),this.motion=!0}wheel(e){this.zoom=c8(this.zoom*Math.exp(-e*.001),.69,3.8),this.motion=!0}placement(e,t=.5,n=.5){let r=this.eye.position;this.mouse.set(t*2-1,1-n*2),this.ray.setFromCamera(this.mouse,this.eye);let i=new J;return(!this.ray.ray.intersectPlane(d8,i)||e&&n<.595||t===.5&&n===.5)&&i.copy(this.ray.ray.direction).setY(0).normalize().multiplyScalar(e?24:5.3).add(r),e&&this.view===`home`&&i.z>-17&&(i.z=-22),i.set(c8(i.x,-6.43,6.43),0,c8(i.z,-54,42))}update(e,t,n,r,i,a,o){let s=this.eye,c=1-Math.exp(-e*9),l=this.target.copy(t),u=this.goal,d=this.yaw,f=this.pitch,p=r?Math.min(1,s.aspect/.77):1;if(this.view===`ignite`)u.copy(this.closeEye),l.copy(this.closeLook),p=1;else if(this.view===`walk`){let t=e=>Number(this.keys.has(e)),n=t(`KeyW`)-t(`KeyS`),r=t(`KeyD`)-t(`KeyA`),i=e*(t(`ShiftLeft`)||t(`ShiftRight`)?8.2:3.85)/Math.max(1,Math.hypot(n,r));u.copy(s.position);let a=e=>.14*l8(Math.abs(e),6.87,7.23);if(u.x=c8(u.x+i*(r*Math.cos(d)-n*Math.sin(d)),-9.04,9.04),u.z=c8(u.z-i*(n*Math.cos(d)+r*Math.sin(d)),-47,34),u.y<9){for(let e of s8){let t=u.x-e.x,n=u.z-e.z,r=Math.hypot(t,n);r<.58&&r>1e-4&&(u.x=e.x+.58*t/r,u.z=e.z+.58*n/r)}u.y>2.42&&(u.x=c8(u.x,-8.65,8.65))}u.y=c8(u.y+i*(t(`KeyE`)-t(`KeyQ`))+a(u.x)-a(s.position.x),.28+a(u.x),16),s.position.copy(u),s.rotation.set(f,d,0)}else if(this.view===`home`)u.set(0,1.65,0),d=0,f=r?.114:-.193;else{let o=this.view===`orbit`,s=this.reversed?-1:1;this.phase+=e;let c=l8(a,.02,1.34),d=l8(a,.49,2.1),f=l8(a,3.7,5.75),p=n===`rocket`,m=n===`spinner`,h=p?d*(1-f):1;if(r?!o&&p&&a>=0?(l.lerp(i.emitter,1-f),l.y=Math.max(.48,l.y)):l.y=o||!p?5.8:.48:m&&i.inFlight?l.copy(i.emitter):l.y=n===`fountain`?1.41:n===`smoke`?1.07:n===`sparkler`?.85:.22,o){if(r)u.set(t.x+6*Math.sin(this.phase*.44+this.angle),3.7+Math.sin(this.phase*.32)*1.6,t.z+s*21);else{let e=this.angle+this.phase*.42,t=n===`fountain`||n===`smoke`?5.4:3.4;u.set(l.x+t*Math.sin(e),1.52+.32*Math.sin(this.phase*.66),l.z+t*Math.cos(e))}}else if(r){let e=p?c*(1-f):.35;u.set(t.x+s*(.86+e*3.1),1.19+e*5.22,t.z+s*u8(3.35,21.8,h))}else u.set(l.x+.94,m?1.54:1.04,l.z+s*(n===`fountain`||n===`smoke`?5.2:2.55));u.x=c8(u.x,-6.51,6.51),u.z=c8(u.z,-72,65)}if(this.view===`walk`&&(p=1),s.zoom=u8(s.zoom,this.zoom*p,c),this.view!==`walk`){if(s.position.lerp(u,c),this.view!==`home`){let e=s.position.x-l.x,t=s.position.z-l.z;d=Math.atan2(e,t),f=Math.atan2(l.y-s.position.y,Math.hypot(e,t))-(this.view===`ignite`?Math.atan(.128*Math.tan(s.fov*Math.PI/360)/s.zoom):r?.122:.073)}let e=d-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(e),Math.cos(e))*c,s.rotation.x=this.view===`ignite`?f:u8(s.rotation.x,f,c)}this.motion=s.position.distanceToSquared(u)>2e-6||Math.abs(s.rotation.x-f)>1e-4||Math.abs(Math.sin(.5*(s.rotation.y-d)))>1e-4||Math.abs(s.zoom-this.zoom*p)>1e-4,s.updateProjectionMatrix(),o>1e-5&&(s.projectionMatrix.elements[8]+=o*(Math.random()*2-1),s.projectionMatrix.elements[9]+=o*(Math.random()*2-1),s.projectionMatrixInverse.copy(s.projectionMatrix).invert()),s.updateMatrixWorld()}},{sin:p8,cos:m8,exp:h8,PI:g8}=Math,{clamp:_8,lerp:v8,smoothstep:y8}=oi,b8=(e,t)=>v8(e,t,Math.random()),x8=()=>b8(0,2*g8),S8=e=>Math.abs(e)>7?.14:0,C8=1024,w8=128,T8=class{scene;impact;smoke;day=new dg(0);material=function(e){let t=new em({side:2});return t.onBeforeCompile=t=>{t.uniforms.daylight=e,t.vertexShader=`attribute float heat, consumed; varying vec4 ash;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        float seed=float(gl_InstanceID)*37.1+float(gl_VertexID)*11.3;
        transformed.xz+=.15*sin(vec2(seed,seed*1.72));
        transformed.y*=1.+.63*cos(seed*.75);
        transformed.y+=consumed*.21*pow(abs(position.z+.2),2.);
        ash=vec4(position.x,position.z,heat,consumed);
        `),t.fragmentShader=`uniform float daylight; varying vec4 ash;
`+t.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float edge=ash.y+.12*sin(ash.x*14.+ash.y*8.)+.07*sin(ash.x*26.);
        float front=edge-.46+ash.w;
        float ember=ash.z*(.33+.67*exp(-abs(front)*11.));
        float fibres=fract(sin(dot(floor(ash.xy*52.),vec2(67.17,28.76)))*535.18);
        diffuseColor.rgb*=(.63+.39*fibres)*(1.-.88*smoothstep(-.23,.37,edge));
        float fissure=.06*sin(42.*ash.x-6.*ash.y)+fibres*.108;
        if(ash.w>.015 && front+fissure>.17) discard;
        float crust=smoothstep(-.23,-.017,front+fissure)*smoothstep(.0,.13,ash.w);
        vec3 carbon=mix(vec3(.012,.008,.005),vec3(.39,.36,.33),fibres*fibres*(1.-ash.z));
        diffuseColor.rgb=mix(diffuseColor.rgb,carbon,crust);
        totalEmissiveRadiance+=vec3(3.9,.55*ember,.035*ember*ember)*ember;
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(.11,.076,.056)*(1.-daylight);
      `)},t}(this.day);trail=new em({map:function(){let e=new Uint8Array(262144),t=Float32Array.from({length:65536},()=>Math.random()),n=(e,n)=>t[(e&255)+256*(n&255)],r=(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;return v8(v8(n(r,i),n(r+1,i),a),v8(n(r,i+1),n(r+1,i+1),a),o)};for(let t=0;t<256;t++)for(let i=0;i<256;i++){let a=4*(t*256+i),o=(i+.5)/128-1,s=(t+.5)/128-1,c=Math.hypot(o,s),l=Math.atan2(o,s),u=r(5*o,5*s)*.47+r(17*o,17*s)*.33+r(49*o,49*s)*.2,d=r(17*m8(l),17*p8(l)),f=n(i,t),p=c+(u-.5)*.49+(d-.5)*.3+(f-.5)*.14,m=1-y8(p,.09,.75),h=y8(u*f,.32,.7)*(1-y8(p,.37,.87)),g=f>.986&&p<.86,_=g?b8(4,143):5+f*6+h*103;e[a]=_,e[a+1]=_*.94,e[a+2]=_*.91,e[a+3]=255*Math.max(.88*m,.77*h,g?.92:0)*(1-y8(c,.87,1))}let i=new uu(e,256,256);return i.colorSpace=ar,i.generateMipmaps=!0,i.minFilter=ve,i.magFilter=_e,i.anisotropy=4,i.needsUpdate=!0,i}(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});plane=new fp(2,2).rotateX(-g8*.5);clouds=[];marks=[];moving=[];transform=new ao;color=new Y;settling=0;constructor(e,t,n){this.scene=e,this.impact=t,this.smoke=n}get active(){return this.moving.length>0}clear(){this.settling=0,this.moving.length=0;for(let e of[...this.clouds,...this.marks])e.count=0,e.visible=!1}batch(e=!1){var t;let n=e?this.marks:this.clouds,r=e?w8:C8,i=n.find(e=>e.count<r);if(!i&&n.length>=8){let e=n.findIndex(e=>!this.moving.some(t=>t.mesh===e));e>=0&&(i=n.splice(e,1)[0],i.count=0,n.push(i))}return i||(i=new yu(e?this.plane:((t=new fc).setAttribute(`position`,new X([-.45,.06,-.44,.14,.13,-.31,.49,0,-.52,-.39,0,.03,.04,.23,.09,.48,.05,-.08,-.53,.13,.47,-.11,.07,.39,.31,.01,.58],3)),t.setIndex([0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8]),t.computeVertexNormals(),t.setAttribute(`heat`,new du(new Float32Array(r),1).setUsage(dr)),t.setAttribute(`consumed`,new du(new Float32Array(r),1).setUsage(dr)),t),e?this.trail:this.material,r),i.count=0,i.name=e?`Hollín en el asfalto`:`Cenizas y papel chamuscado`,i.frustumCulled=!1,e||i.instanceMatrix.setUsage(dr),n.push(i),this.scene.add(i)),i.visible=!0,i}mark(e,t){if(t<=0)return;let n=this.batch(!0),r=this.transform;r.position.set(e.x,S8(e.x)+.001,e.z),r.rotation.set(0,x8(),0),r.scale.set(t*b8(1.16,1.56),1,t*b8(.91,1.36)),r.updateMatrix(),n.setMatrixAt(n.count++,r.matrix),n.instanceMatrix.needsUpdate=!0}emit(e,t,n,r){let i=_8(r,0,1),a=e.y>4;for(let r=0;r<t;r++){let t=this.batch(),r=t.count++,o=Math.random()<i*.29,s=!o&&Math.random()<.54,c=(s?b8(.004,.016):o?b8(.018,.051):b8(.01,.033))*(i<.04?.153:.62+i*.52),l=x8(),u=(.24+7.5*i*i)*b8(.16,1.35)*(a?1.8:1),d=a?u*b8(-.76,.66):b8(.24,1.32)*(1+i*3.1),f={mesh:t,slot:r,position:e.clone(),velocity:new J(m8(l)*u,d,p8(l)*u),scale:new J(c*b8(.53,1.12),c*b8(.33,1.25),c*(o?b8(1,2.1):b8(.61,1.28))),age:0,glow:Math.random()<(o?.46:.34)?b8(.28,o?3.28:1.68):0,burn:o?b8(.31,.91):b8(.04,.31),drag:a?b8(.62,1.76):s?b8(4,7.2):b8(1.48,3.8),lift:a?0:s||i===0?b8(7,18):b8(0,4),phase:l,spin:b8(-16,16),yaw:x8(),landed:!1};f.position.y=Math.max(S8(e.x)+.013,f.position.y),o?this.color.set(n).multiplyScalar(b8(.34,.95)):s?this.color.set(Math.random()<.51?0xccbfb0:7564643).multiplyScalar(b8(.51,1.12)):this.color.set(Math.random()<.77?2236188:6441015).multiplyScalar(b8(.42,1.06)),t.setColorAt(r,this.color),t.instanceColor.needsUpdate=!0,this.moving.push(f),this.write(f)}}write(e){let t=this.transform,n=e.age*e.spin+e.phase;t.position.copy(e.position),t.scale.copy(e.scale),t.rotation.set(e.landed?0:n,e.yaw,e.landed?0:p8(n*.74)*1.13,`YXZ`),t.updateMatrix(),e.mesh.setMatrixAt(e.slot,t.matrix),e.mesh.instanceMatrix.needsUpdate=!0;let r=e.mesh.geometry.getAttribute(`heat`),i=e.glow>e.age?(1-e.age/e.glow)*(.94+.1*p8(e.age*29+e.phase)):0;if(r.setX(e.slot,i),r.needsUpdate=!0,e.glow||!e.age){let t=e.mesh.geometry.getAttribute(`consumed`);t.setX(e.slot,e.glow?e.burn*y8(e.age,0,e.glow):0),t.needsUpdate=!0}}update(e,t,n){this.day.value=Number(n),this.settling-=e;let r=0,i;for(let n=this.moving.length-1;n>=0;n--){let a=this.moving[n],o=a.velocity,s=a.position;for(let n=e;n>0;){let e=Math.min(n,1/60);if(n-=e,a.age+=e,a.burn>.3&&a.glow>a.age&&a.scale.z>.025&&Math.random()<e*4.3&&this.smoke?.(s,1-a.age/a.glow),a.landed)continue;let c=p8(a.age*a.spin+a.phase),l=1-h8(-e*a.drag*(1+c*.3)),u=.61*y8(s.y,.018,1.8)+.09;o.x+=(t.x*u+c*.45-o.x)*l,o.z+=(t.z*u+m8(a.age*7+a.phase)*.39-o.z)*l,o.y+=(a.lift*h8(-a.age*2.35)-9.81)*e,o.y*=1-l,s.addScaledVector(o,e),s.y<8&&Math.abs(s.x)>9.73&&s.z>-60&&s.z<48&&(s.x=Math.sign(s.x)*9.73,o.x*=-.26,o.y*=.82),a.yaw+=a.spin*e*.56;let d=S8(s.x)+.002;if(s.y<=d){if(s.y=d,this.settling<=0&&a.scale.z>.027&&o.y<-.67){let e=Math.min(1,-o.y*a.scale.z*4);e>r&&(r=e,i=s)}o.y<-1.7&&a.drag<3?(o.y*=-.19,o.x*=.43,o.z*=.43,a.spin*=.48):a.landed=!0}}this.write(a),a.landed&&a.age>=a.glow&&(this.moving[n]=this.moving[this.moving.length-1],this.moving.pop())}i&&(this.impact?.(i,r),this.settling=b8(.022,.054))}},E8=24,ex=44,tx=1056,nx=E8*tx,rx=11.5,{min:ix,max:ax,sqrt:ox,cos:sx,sin:cx}=Math,lx=()=>new Float32Array(nx);function ux(e,t,n,r,i){let a=t+tx,o=(e[t]*(1-n)+e[t+1]*n)*(1-r)+(e[t+E8]*(1-n)+e[t+E8+1]*n)*r,s=(e[a]*(1-n)+e[a+1]*n)*(1-r)+(e[a+E8]*(1-n)+e[a+E8+1]*n)*r;return o*(1-i)+s*i}var dx=class{vx=lx();vy=lx();vz=lx();heat=lx();dye=lx()},fx=class{cells=new dx;scratch=new dx;pressure=lx();divergence=lx();curl=lx();clock=Math.random()*100;pulse=1;swayX=0;swayZ=0;brightness=1;lighter;constructor(e){this.lighter=e}clear(){for(let e of Object.values(this.cells))e.fill(0);this.pressure.fill(0),this.swayX=this.swayZ=0,this.brightness=this.pulse=1}step(e,t){this.clock+=1/60;let n=this.clock,r=this.lighter,i=r?.53:1;this.pulse+=.31*(1+(Math.random()-.5)*.49*i-this.pulse),this.swayX+=.18*((Math.random()-.5)*.81-this.swayX),this.swayZ+=.18*((Math.random()-.5)*.81-this.swayZ);let a=this.pulse+i*(.072*cx(n*34)+.046*cx(n*18.87)+.037*sx(n*49.7)),o=e*(r?.36:.29),s=t*(r?.36:.29),c=this.scratch,l=this.cells,{vx:u,vy:d,vz:f,heat:p,dye:m}=c,h=(this.swayX+.21*sx(n*15.3)+.09*cx(n*26.7))*i,g=(this.swayZ+.18*cx(n*16.1)+.09*sx(n*31.2))*i,_=(r?.116:.086)/a,v=0;for(let e=1;e<23;e++)for(let t=1;t<43;t++){let n=ix(1,t*.14),r=o*n,i=s*n;for(let n=1,o=e*tx+t*E8+1;n<23;n++,o++){let s=ix(22.999,ax(0,n-.5*(l.vx[o]+r))),c=ix(42.999,ax(0,t-.5*l.vy[o])),y=ix(22.999,ax(0,e-.5*(l.vz[o]+i))),b=s|0,x=c|0,S=y|0,C=b+x*E8+S*tx,w=s-b,T=c-x,E=y-S,D=ix(22.999,ax(0,n-ux(l.vx,C,w,T,E)-r)),O=ix(42.999,ax(0,t-ux(l.vy,C,w,T,E))),k=ix(22.999,ax(0,e-ux(l.vz,C,w,T,E)-i)),A=D|0,j=O|0,M=k|0,N=A+j*E8+M*tx,ee=D-A,P=O-j,F=k-M,I=ux(l.vx,N,ee,P,F)*.962,L=ux(l.vy,N,ee,P,F)*.981,te=ux(l.vz,N,ee,P,F)*.962,R=ax(0,ux(l.heat,N,ee,P,F)*.985-.021),z=ax(0,ux(l.dye,N,ee,P,F)*.916-.084);if(t<5){let t=n-rx,r=e-rx,i=t*t+r*r;if(i<42){let e=Math.exp(-_*i);R=ax(R,e*ix(1.12,a)),z=ax(z,e),L+=(2.3*a-L)*e,I+=(h+.073*r-I)*e,te+=(g-.073*t-te)*e}}d[o]=L+.207*R,u[o]=I,f[o]=te,v+=R,p[o]=R,m[o]=z}}let y=v/(r?425:560);this.brightness+=.34*(ax(.42,ix(1.42,a*.59+y*.41))-this.brightness),this.scratch=l,this.cells=c,this.confine(),this.project()}confine(){let{vx:e,vy:t,vz:n}=this.cells,{vx:r,vy:i,vz:a}=this.scratch,o=this.curl;for(let s=1;s<23;s++)for(let c=1;c<43;c++)for(let l=s*tx+c*E8+1,u=l+E8-2;l<u;l++){let s=.5*(n[l+E8]-n[l-E8]-t[l+tx]+t[l-tx]),c=.5*(e[l+tx]-e[l-tx]-n[l+1]+n[l-1]),u=.5*(t[l+1]-t[l-1]-e[l+E8]+e[l-E8]);r[l]=s,i[l]=c,a[l]=u,o[l]=ox(s*s+c*c+u*u)}let s=this.lighter?.058:.139;for(let c=1;c<23;c++)for(let l=1;l<43;l++)for(let u=c*tx+l*E8+1,d=u+E8-2;u<d;u++){if(o[u]<.006)continue;let c=o[u+1]-o[u-1],l=o[u+E8]-o[u-E8],d=o[u+tx]-o[u-tx],f=s/ox(c*c+l*l+d*d+2e-4);e[u]+=f*(l*a[u]-d*i[u]),t[u]+=f*(d*r[u]-c*a[u]),n[u]+=f*(c*i[u]-l*r[u])}}project(){let{vx:e,vy:t,vz:n}=this.cells,r=this.pressure,i=this.divergence;for(let r=1;r<23;r++)for(let a=1;a<43;a++)for(let o=r*tx+a*E8+1,s=o+E8-2;o<s;o++)i[o]=e[o]-e[o-1]+t[o]-t[o-E8]+n[o]-n[o-tx];for(let e=0;e<6;e++)for(let e=1;e<23;e++)for(let t=1;t<43;t++)for(let n=e*tx+t*E8+1,a=n+E8-2;n<a;n++){let e=r[n-1]+r[n+1]+r[n-E8]+r[n+E8]+r[n-tx]+r[n+tx];r[n]+=(e-i[n]-6*r[n])*.226}for(let i=1;i<23;i++)for(let a=1;a<43;a++)for(let o=i*tx+a*E8+1,s=o+E8-2;o<s;o++)e[o]+=r[o]-r[o+1],t[o]+=r[o]-r[o+E8],n[o]+=r[o]-r[o+tx]}},px,mx=`
  precision highp sampler3D;
  uniform sampler3D heat, detail;
  uniform float intensity, clock, lighter;
  varying vec3 local,eye;
  void main(){
    vec3 d=normalize(local-eye);
    vec3 p=local+.5;
    vec3 limits=mix(p,1.-p,step(vec3(0.),d))/max(vec3(.000001),abs(d));
    float extent=min(min(limits.x,limits.y),limits.z);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 result=vec3(0.);
    float optical=1.;
    for(int i=0;i<64;i++){
      vec3 q=p+d*extent*(float(i)+jitter)/64.;
      float y=q.y;
      float grow=smoothstep(.04,.44,y);
      q.xz=.5+(q.xz-.5)*(1.+lighter*.86*(1.-smoothstep(.0,.32,y)));
      vec3 v=q*vec3(.39,.21,.39)-vec3(.011,.339,.022)*clock;
      vec2 n=texture(detail,v).rg-.5;
      vec2 m=texture(detail,2.38*v.yzx+vec3(.0,-.1,.23)*clock).rg-.5;
      vec2 warp=(n+.31*m)*mix(.011,.097,grow)*(1.-.36*lighter);
      q.xz+=warp;
      vec2 f=texture(heat,q).rg;
      float limit=smoothstep(.74,.975,y)+smoothstep(.37,.491,max(abs(q.x-.5),abs(q.z-.5)));
      float h=f.x-.36*limit+(.034*m.x+.046*n.y)*grow;
      if(h<.042)continue;
      float fresh=lighter*smoothstep(.04,.22,f.y*.68+.34*h+.159-y*.84);
      float core=smoothstep(.63,.91,h)*fresh;
      float strength=smoothstep(.185,.299,h);
      float rim=exp2(-186.*(h-.205)*(h-.205));
      float ribbon=exp2(-70.*(h-.49)*(h-.49));
      float blue=smoothstep(.117,.44,h)*(1.-.92*core);
      vec3 cold=vec3(.016,.101,.67)*blue+vec3(.033,.472,1.18)*ribbon+vec3(.12,.052,.77)*rim;
      vec3 hot=mix(vec3(1.38,.118,.004),vec3(3.21,1.54,.22),smoothstep(.18,.61,h));
      hot=hot*(strength+.151*rim)+vec3(.43,.16,.006)*ribbon;
      hot*=mix(.71,.32+.61*grow,lighter);
      vec3 radiation=mix(hot,cold,fresh);
      result+=radiation*(.052*extent)*optical;
      optical*=1.-.026*strength*extent;
    }
    gl_FragColor=vec4(result*intensity,1.);
  }`,hx=class{mesh;plume;bytes=new Uint8Array(2*nx);field=new na(this.bytes,E8,ex,E8);age=0;clock=Math.random()*24;previous=new J;wind=new J;constructor(e,t=`wick`){this.plume=new fx(t===`lighter`);let n=this.field;n.format=dt,n.minFilter=n.magFilter=_e,n.unpackAlignment=1,n.needsUpdate=!0;let r=new Cp({transparent:!0,depthWrite:!1,side:0,blending:2,uniforms:{heat:{value:n},detail:{value:function(){if(px)return px;let e=new Uint8Array(65536),t=6843519;for(let n=0;n<e.length;n++)t=Math.imul(t,16807)>>>0,e[n]=t>>>24;return px=new na(e,32,32,32),px.wrapS=px.wrapT=px.wrapR=de,px.format=dt,px.minFilter=px.magFilter=_e,px.needsUpdate=!0,px}()},intensity:{value:1},clock:{value:this.clock},lighter:{value:+(t===`lighter`)}},vertexShader:`
        varying vec3 local,eye;
        void main(){
          local=position;
          eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:mx});this.mesh=new cu(new id(1,1,1),r),this.mesh.renderOrder=33,this.mesh.visible=!1,e.add(this.mesh)}get brightness(){return this.plume.brightness}contact(e,t){if(!this.mesh.visible)return 0;let n=e.position,r=t.clone().sub(n).normalize(),i=this.mesh.scale,a=this.mesh.position.clone().sub(n),o=a.dot(r),s=0;for(let e=-16;e<=16;e++){let t=o+e*i.z/26,n=Math.floor(E8*(.5+(r.x*t-a.x)/i.x)),c=Math.floor(ex*(.5+(r.y*t-a.y)/i.y)),l=Math.floor(E8*(.5+(r.z*t-a.z)/i.z));if(!(l<0||l>=E8||c<0||c>=ex||n<-4||n>=28))for(let e=-4;e<=4;e++){if(n+e<0||n+e>=E8)continue;let t=this.plume.cells.heat[n+e+E8*c+1056*l];s=Math.max(s,t*(1-Math.abs(e)*.086))}}return oi.smoothstep(s,.024,.24)}off(){this.mesh.visible&&(this.plume.clear(),this.mesh.visible=!1,this.age=0)}burn(e,t,n,r,i=1){let a=this.mesh.visible?.69/ax(.001,t):0;for(this.wind.copy(this.previous).sub(e).multiplyScalar(a).clampLength(0,1.2).add(r),this.previous.copy(e),this.mesh.visible=!0,this.mesh.scale.set(t*.64,t,t*.64),this.mesh.position.copy(e).y+=t*.467,this.age+=Math.min(.06,n);this.age>0;)this.age-=1/60,this.clock+=1/60,this.plume.step(this.wind.x,this.wind.z);let{heat:o,dye:s}=this.plume.cells;for(let e=0;e<nx;e++)this.bytes[2*e]=Math.min(255,255*o[e]),this.bytes[2*e+1]=Math.min(255,255*s[e]);this.mesh.material.uniforms.intensity.value=i,this.mesh.material.uniforms.clock.value=this.clock,this.field.needsUpdate=!0}},gx=new WeakMap;function _x(e,t,n){let r=new Ti(0,0,n,0),i=new J().random().multiplyScalar(15),a=new Set,o=new Set,s=[];e.traverse(e=>{e instanceof cu&&e.material instanceof Tp&&s.push(e)});let c=s.find(e=>e.geometry instanceof hp);c&&gx.set(e,{cord:c,run:t===`chain`?.17:1});let l=c?.geometry instanceof hp?c.geometry.parameters:null,u=l?l.path.getLength()/(l.radius*6.4):1,d=s.find(e=>e.userData.terminal),f=l?new Ti(...l.path.getPoint(0).toArray(),l.radius):new Ti(0,-2,0,.01),p=new J(0,1,0),m=new J,h=new J;for(let e of s){o.has(e.geometry)&&(e.geometry=e.geometry.clone());let n=e.geometry;o.add(n),e.updateMatrix();let s=n.attributes.position,l=new Float32Array(s.count*4);for(let r=0;r<s.count;r++){h.fromBufferAttribute(s,r);let i=e.userData.finish??0;n instanceof ad&&n.parameters.openEnded?i=.125:e===c||e.userData.threads?i=1+n.attributes.uv.getX(r):e===d?i=3:t===`sparkler`&&n instanceof ad&&n.parameters.heightSegments>=26&&(i=4+(.25-h.y)/.45),h.applyMatrix4(e.matrix),h.toArray(l,r*4),l[r*4+3]=i}n.setAttribute(`afSurface`,new Cs(l,4));let p=e.material;a.has(p)||(a.add(p),p.side=2,p.customProgramCacheKey=()=>`paper-`+t,p.onBeforeCompile=e=>{e.uniforms.afState={value:r},e.uniforms.afSeed={value:i},e.uniforms.afPitch={value:u},e.uniforms.afSocket={value:f};let n=`#define AF_`+t.toUpperCase()+`

  // x: wick progress, y: effect progress, z: shot count, w: flicker clock
  uniform vec4 afState;
  uniform vec3 afSeed;
  uniform float afPitch;
  uniform vec4 afSocket;
  varying vec2 afWeave;
  varying vec4 afPoint;
  varying float afIndex;
`;e.vertexShader=n+`attribute vec4 afSurface;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>

  afWeave = uv;
  afPoint = afSurface;
  afIndex = -1.;
  #ifdef USE_INSTANCING
    afPoint.xyz = (instanceMatrix * vec4(position, 1.)).xyz;
    afIndex = float(gl_InstanceID);
  #endif
  if (afState.y > .0) {
    vec3 loc = afPoint.xyz;
    // Paper wrinkles travel down the sleeve. The lower edge remains grounded.
    if(afPoint.w>.08 && afPoint.w<.2){
      float a=atan(loc.z,loc.x);
      float crinkle=.48*sin(6.*a+loc.y*19.+afSeed.x)
                   +.34*sin(17.*a-loc.y*10.)+.18*sin(8.*a+37.*loc.y);
      float spent=smoothstep(.04,.31,afState.y+loc.y-.87+crinkle*.094);
      float collapse=smoothstep(.83,1.,afState.y);
      #ifdef AF_ROCKET
        spent=0.;
      #endif
      #ifdef AF_SPARKLER
        spent*=.36;
      #endif
      #ifdef AF_SMOKE
        spent*=.42;
      #endif
      transformed.xz*=1.+spent*(.089*crinkle-.061*collapse);
      #if defined(AF_FOUNTAIN) || defined(AF_ROMAN)
        transformed.y-=spent*loc.y*(.031*crinkle+.092*collapse);
      #endif
    }
    #if defined(AF_SPARKLER)
      if (afPoint.w >= 4.) {
        // Most of the coating falls away. A slender warped wire remains.
        float spent = smoothstep(.01,.13,afState.y - (afPoint.w-4.));
        transformed.xz *= 1.-.73*spent;
        transformed.x += spent*.009*sin(18.*loc.y+13.*loc.x);
        transformed.z -= spent*.017*pow(max(.0,loc.y),3.);
      }
    #elif defined(AF_FOUNTAIN) || defined(AF_ROMAN)
      if (afPoint.w <.5) {
        float sink = smoothstep(.74,1.,afState.y)*smoothstep(.19,.89,loc.y);
        float fold = sin(89.*loc.x + 123.*loc.z);
        transformed.y -= sink*(.088+.036*fold);
        transformed.xz *= 1.+sink*(.13*fold-.18);
      }
    #elif defined(AF_CHAIN)
      #ifdef USE_INSTANCING
        float spent=smoothstep(.04,1.3,afState.y*afState.z - (afState.z-1.-afIndex));
        transformed.xz *= 1.-.67*spent;
      #endif
    #endif
  }
`),e.fragmentShader=n+`
  float afHash(vec3 p) {
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yxz+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float afNoise(vec3 p) {
    vec3 i=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(
      mix(mix(afHash(i),afHash(i+vec3(1,0,0)),u.x),
          mix(afHash(i+vec3(0,1,0)),afHash(i+vec3(1,1,0)),u.x),u.y),
      mix(mix(afHash(i+vec3(0,0,1)),afHash(i+vec3(1,0,1)),u.x),
          mix(afHash(i+vec3(0,1,1)),afHash(i+vec3(1,1,1)),u.x),u.y),u.z);
  }
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>

  vec3 loc=afPoint.xyz;
  float role=afPoint.w;
  float footprint=length(fwidth(loc));
  float grainWeight=1.-smoothstep(.0012,.0052,footprint);
  float relief=0.;
  float fibre=afNoise(loc*vec3(276.,493.,243.));
  float tooth=afNoise(loc*983.);
  float flecks=afNoise(loc*1782.);
  float grit=.53*fibre+.32*tooth+.15*flecks;
  if(role>=1. && role<=2.001){
    // Countertwisted rows alternate above and below each other. Each
    // carries a finer bundle of threads and irregular patches of dye.
    float turn = afWeave.x*afPitch;
    float a=37.6991118*(afWeave.y+turn);
    float b=37.6991118*(afWeave.y-turn*.84);
    float lay=.5+.5*cos(.5*a)*cos(.5*b);
    float aa=1.-smoothstep(.9,3.8,max(fwidth(a),fwidth(b)));
    float lint=afNoise(loc*51.+vec3(.39,1.,.51));
    float layer=mix(cos(b),cos(a),lay)*aa;
    float strand=mix(cos(4.*b+1.5*tooth),cos(5.*a+1.5*tooth),lay)*
                  (1.-smoothstep(.52,3.4,4.*fwidth(a)));
    float worn=smoothstep(.64,.94,.46*lint+.54*tooth);
    float down=.46+.64*smoothstep(-.8,.62,layer);
    vec3 dyed=diffuseColor.rgb*vec3(1.,.9,.76)*(.46+1.04*lint);
    diffuseColor.rgb=mix(dyed,vec3(.27,.294,.159),.51*worn);
    diffuseColor.rgb*=down*(1.+strand*.21+grainWeight*(grit-.5)*.81);
    diffuseColor.rgb*=.6+.4*smoothstep(.0,.13,afWeave.x);
    roughnessFactor=.68+.22*grit;
    relief=.000091*strand+.00029*grit;
  }
  if(role<.5){
    float contact=1.-smoothstep(afSocket.w*.85,afSocket.w*2.7,distance(loc,afSocket.xyz));
    float grain=afNoise(loc*vec3(83.,129.,107.));
    float freckles=afNoise(loc*vec3(207.,35.,483.));
    float linen=.62*grit+.38*freckles;
    float rough=.64*grain+.36*freckles;
    float patina=afNoise(loc*19.);
    float ink=1.+(linen-.5)*.62*grainWeight+(rough-.5)*.16;
    diffuseColor.rgb*=ink*(1.-.7*contact);
    relief=.00017*linen+.00038*rough;
    if(role>.08 && role<.20){
      // Long crease, exposed cut edge and the shadow from the lip.
      float u=afWeave.x-.358+.025*afWeave.y-.0013*sin(7.*afWeave.y);
      float seam=1.-smoothstep(.0,.0011+fwidth(u),abs(u-.00073));
      float side=1.-smoothstep(.0,.0027+fwidth(u),abs(u+.00134));
      float edge=1.-smoothstep(.0,.017,min(afWeave.y,1.-afWeave.y));
      float ridges=afNoise(loc*vec3(66.,8.,80.));
      float creased=pow(1.-abs(2.*ridges-1.),8.);
      float abrasion=smoothstep(.62,.85,.66*tooth+.34*patina);
      float scrape=smoothstep(.83,.974,freckles);
      float rub=abrasion*(.12+edge*.83+.13*side)+scrape*.17;
      diffuseColor.rgb*=.907-.37*side+.16*ridges-.078*creased;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.683,.462),grainWeight*min(1.,rub+.59*seam));
      roughnessFactor=.29+.21*linen+.16*patina+.15*side;
      relief+=.00029*creased+.00045*ridges+.00011*seam;
    }else if(role>.21&&role<.26){
      // Grain follows the length of the wooden strip even as it turns.
      float bend=afNoise(loc*vec3(22.,7.,37.));
      vec3 wood=loc*vec3(338.,4.,378.)+bend*1.2;
      float line=afNoise(wood);
      float hair=afNoise(wood*vec3(3.43,5.,3.1));
      float pores=pow(max(0.,1.-line),3.);
      diffuseColor.rgb*=vec3(1.,.92,.78)*(.52+.56*line+.34*hair-.54*pores);
      diffuseColor.rgb*=1.-.53*smoothstep(.28,.38,loc.y);
      roughnessFactor=.76+.12*hair;
      relief=.00013*line+.000068*hair;
    }else if(role>.26&&role<.30){
      float a=atan(loc.z,loc.x);
      float ridge=1.-smoothstep(.0,.028+fwidth(a),abs(a-1.42-.27*grain));
      float grooves=.5+.5*sin(a*22.+patina*.87);
      float scuff=smoothstep(.71,.95,tooth);
      diffuseColor.rgb*=1.-.20*ridge-.058*grooves;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.58,.40),scuff*.26*grainWeight);
      roughnessFactor=.42+.17*tooth;
      relief+=.00023*ridge+.00027*grooves;
    }else if(role>.30&&role<.36){
      // Pressed pulp with darker flecks, concentric plies and chalky fibres.
      float radius=length(loc.xz);
      float turn=atan(loc.z,loc.x);
      float crumb=afNoise(loc*vec3(328.,102.,461.));
      float pit=smoothstep(.60,.82,grit*.44+crumb*.56);
      float fine=(.25+.75*grainWeight)*(.59+1.18*grit+.34*crumb);
      float ply=.5+.5*sin(radius*940.+1.2*grain+2.6*patina+.58*sin(turn*8.));
      float rings=mix(.5,ply,(1.-smoothstep(.0012,.0048,fwidth(radius)))*(role<.33?.61:.086));
      float v=.62+.4*grain+.17*rings+.15*patina;
      diffuseColor.rgb*=v*(.53+.344*fine)*(1.-pit*.67);
      roughnessFactor=.81+.16*linen;
      relief+=.00027*rings+.00026*crumb-.00042*pit;
    }else if(role>.37&&role<.41){
      diffuseColor.rgb*=.41+.97*grit;
      diffuseColor.rgb+=vec3(.034,.024,.016)*smoothstep(.42,.82,grain+grit*.31);
      roughnessFactor=.88;
      relief+=.00081*grit+.00076*grain;
    }else if(role>.42){
      float a=atan(loc.z,loc.x);
      float rim=length(loc.xz);
      float scratches=sin(1233.*rim+grain*.38)*(1.-smoothstep(.0008,.0028,footprint));
      float sheen=pow(.5+.5*cos(a*3.+.81),8.);
      diffuseColor.rgb*=.91+.14*sheen+.09*scratches;
      metalnessFactor=.3+.3*tooth;
      roughnessFactor=.24+.31*grit;
      relief+=.000067*scratches;
    }else{
      roughnessFactor=clamp(roughnessFactor+.11*linen,.2,1.);
    }
  }
  if(role>=4.){
    float dust=afNoise(loc*232.);
    float spot=pow(1.-dust,4.);
    float glint=smoothstep(.72,.97,tooth);
    diffuseColor.rgb*=.22+.79*grit+.17*dust-.41*spot;
    metalnessFactor=.065+.31*glint;
    roughnessFactor=.77-.34*glint;
    relief=.00062*grit+.00033*dust;
  }
  // Recover the perturbation from derivatives so details follow the object
  // rather than the view. Fade high frequencies before reaching a pixel.
  vec3 deltaX=dFdx(-vViewPosition),deltaY=dFdy(-vViewPosition);
  vec3 axisX=cross(deltaY,normal),axisY=cross(normal,deltaX);
  float area=dot(deltaX,axisX);
  vec3 slope=axisX*dFdx(relief)+axisY*dFdy(relief);
  normal=normalize(normal-grainWeight*sign(area)*slope/max(1e-10,abs(area)));
  if(afPoint.w>2.5 && afPoint.w<3.5){
    // Jagged plug follows the shrinking, open tube in macro shots.
    float gritty=afNoise((afPoint.xyz+afSeed)*615.);
    diffuseColor.rgb*=.39+gritty;
    if(afState.x>0.){
      float glow=(.43+gritty*.86+.16*sin(afState.w*43.+gritty*22.))*(.53+.63*grit);
      if(role>3.1)glow*=1.33;
      glow*=.58+.42*smoothstep(.28,.76,fibre);
      totalEmissiveRadiance+=vec3(1.42,.19,.003)*glow + vec3(1.,.51,.19)*pow(glow,4.);
    }
  } else if (afState.x > 0. || afState.y > 0.) {
    float fuse=afState.x, burn=afState.y;
    float shot=burn*afState.z;
    vec3 p=afPoint.xyz;
    vec3 q=p+afSeed;
    // Material coordinates are fixed to the unspent paper, including on wings
    // and spinning bodies. Subpixel texture bands are integrated out in the distance.
    float pixel=length(fwidth(p));
    float clump=afNoise(q*6.8);
    float mottling=mix(afNoise(q*23.4),.5,smoothstep(.027,.08,pixel));
    float fibre=mix(afNoise(q*vec3(99.,138.,102.)),.5,smoothstep(.007,.032,pixel));
    float pore=mix(afNoise(q*294.),.5,smoothstep(.002,.011,pixel));
    float rough=(clump-.5)*.24+(mottling-.5)*.11+(fibre-.5)*.045+(pore-.5)*.016;
    float start=smoothstep(.59,1.,fuse);
    float phase=1.-smoothstep(.91,1.,burn);
    float pulse=sin(afState.w*43.+q.x*22.+p.y*75.)*.12+sin(afState.w*69.+q.z*17.)*.09;
    float d=-1.;  // signed distance to the glowing front
    float loss=-1.;
    float glow=0.;
    float width=.021;
    float ignition=.9;
    float mineralCover=1.;
    if (afPoint.w >= 1. && afPoint.w <= 2.001) {
      // The unburnt cord shortens from the loose end to the casing.
      float path=afPoint.w-1.;
      #ifdef AF_CHAIN
        d=path-1.+.17*fuse+.86*burn;
      #else
        d=path-1.+fuse;
        if(fuse>=1.)discard;
      #endif
      d=d*max(.7,afPitch*.51)+.034*(fibre-.5)+.026*(pore-.5)+.009*sin(18.84956*afWeave.y);
      loss=d-.048;
      width=.019;
      ignition=.79+.71*fibre;
      float cinder=smoothstep(-.13,-.014,d+.013*mottling);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.038,.018,.012),cinder);

      #ifdef AF_CHAIN
        phase=1.-smoothstep(.98,1.,burn);
      #endif
    } else {
      #ifdef AF_SPARKLER
        if(afPoint.w>=4.){
          d=(burn-(afPoint.w-4.))*.45+.011*(pore-.5);
          width=.027;
          ignition=2.6;
          phase*=start;
        }else{
          d=p.y-.66+burn*.24+rough+.53*smoothstep(.78,1.,burn);
          ignition=.045;
        }
      #elif defined(AF_CHAIN)
        if (afIndex>=0.) {
          float after=shot-(afState.z-1.-afIndex);
          d=clamp(after,-1.,1.)*.22 + rough*.45;
          loss=d-.165+.045*(fibre-.5);
          ignition=1.5;
        }else{
          d=p.y-.94+.89*burn+rough;
          loss=d-.21+.17*(clump-.5);
        }
        phase*=start;
      #elif defined(AF_CAKE)
        // Each opening goes from clean to incandescent to spent independently.
        float rows=floor(sqrt(afState.z)), cols=ceil(afState.z/rows);
        vec2 grid=vec2(cols,rows);
        vec2 span=vec2(.5,.34)+vec2(.18,.17)*grid;
        vec2 cell=clamp(p.xz/span+.5,vec2(0),vec2(.99999))*grid;
        float id=floor(cell.y)*cols+floor(cell.x);
        if(afIndex>=0.)id=afIndex;
        float after=shot-id;
        float top=smoothstep(.927,.96,p.y);
        float central=1.-smoothstep(.29,.57,length(fract(cell)-.5));
        float hot=step(.0,after)*exp(-max(.0,after)*1.9)*step(id,afState.z-.5);
        float outside=p.y-1.15+.81*burn+rough*1.69+.51*smoothstep(.71,1.,burn);
        float prior=clamp(after,-1.,1.)*.29+rough;
        d=mix(outside,max(min(outside,-.13),prior),top);
        mineralCover=mix(.82,.43*(1.-central),top);
        glow=hot*top*(.31+central*2.35);
        loss=outside-1.19+.078*(fibre-.5);
        phase*=start;
        ignition=.21;
      #elif defined(AF_ROCKET)
        d=.284+start*.131+burn*.64-p.y+rough*.68;
        // The narrow guide behind the sleeve only collects a little soot.
        if (role>.21&&role<.26) {
          d=burn*.26+rough*.36-abs(p.y-.385)-.12;
          ignition=.072;
        }
        // The airborne sleeve stays connected to the guide until the burst.
        loss=-1.;
        phase*=start;
      #elif defined(AF_CRACKER)
        d=p.y-.922+.159*start+.9*burn+rough*.42;
        phase*=start;
        ignition=.66;
      #elif defined(AF_SPINNER)
        d=.034*start+burn*1.31-length(p.xy*vec2(.72,1.))+rough;
        loss=d-.88-.47*smoothstep(.15,.55,length(p.xy));
        phase*=start;
      #elif defined(AF_SMOKE)
        d=p.y-1.014+.163*start+.72*burn+rough*1.88+.34*smoothstep(.65,1.,burn);
        mineralCover=.07+.46*mottling;
        // The rim and base remain intact, blackened by the plume.
        ignition=.26;
        phase*=start;
        glow=.31*step(.82,p.y)*(1.-smoothstep(.0,.13,length(p.xz)))*start;
      #else
        d=p.y-1.052+.169*start+.98*burn+rough*1.31;
        phase*=start;
        // A connected, ragged rim. Its cut height only varies with azimuth,
        // so no isolated pieces of the shell are left hanging in the air.
        float angle=6.2831853*afWeave.x;
        vec3 ring=vec3(cos(angle),sin(angle),.0);
        float fray=.193*(afNoise(ring*6.4+afSeed)-.5)
                    +.059*(afNoise(ring*28.3+afSeed)-.5)
                    +.038*(afNoise(ring*73.9+afSeed)-.5);
        loss=p.y-1.572+.169*start+.98*burn+fray;
        #ifdef AF_ROMAN
          glow=step(.73,p.y)*exp(-fract(shot)*7.)*.79*start;
        #endif
      #endif
    }

    // Blistered varnish, black brittle char, pale mineral flakes and fissures.
    if(afPoint.w<1. || afPoint.w>=4.){
      // During ignition, preheating stays in the immediate vicinity of the plug.
      d=mix(-.51,d,start);
      loss=mix(-.51,loss,start);
    }
    float browning=smoothstep(-.138,-.015,d);
    float black=smoothstep(-.065,.017,d);
    float ash=smoothstep(.057,.28,d+.18*(mottling-.5));
    float grit=.43*fibre+.32*pore+.25*mottling;
    float cracks=1.-smoothstep(.012,.077,abs(mottling-.51+.14*(fibre-.5)));
    cracks*=1.-smoothstep(.006,.026,pixel);
    float chalk=smoothstep(.31,.77,grit+.42*(clump-.5));
    vec3 carbon=vec3(.013,.009,.007)*(.6+1.6*grit);
    vec3 mineral=vec3(.42,.398,.359)*chalk*mineralCover*(1.-.84*cracks);
    float cavity=.43+.72*clump+.15*mottling;
    vec3 residue=carbon+ash*mineral*cavity;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.52,.22,.07),browning);
    diffuseColor.rgb=mix(diffuseColor.rgb,residue,black);
    roughnessFactor=mix(roughnessFactor,.97,black);
    metalnessFactor*=1.-black;
    // Use the surface derivatives to perturb the normal of charred patches.
    float blister=black*(fibre*.0027+pore*.002+cracks*.003);
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    if(afPoint.w>.08 && afPoint.w<.2 && length(cross(dx,dy))>1e-12){
      vec3 facet=normalize(cross(dx,dy));
      normal=normalize(mix(normal,facet,.58*black));
    }
    vec3 rx=cross(dy,normal),ry=cross(normal,dx);
    float area=dot(dx,rx);
    vec3 slope=rx*dFdx(blister)+ry*dFdy(blister);
    normal=normalize(normal-sign(area)*slope/max(1e-8,abs(area)));

    float band=max(width,min(.045,pixel*.57));
    float front=exp(-abs(d)/band);
    float embers=exp(-abs(d-.068)*13.)*cracks*smoothstep(.27,.75,fibre);
    float fissure=exp(-abs(d-.117)*7.)*smoothstep(.45,.88,grit)*cracks;
    embers+=fissure*.63;
    float heat=(glow+ignition*(front+embers*.73))*phase*(.54+grit+pulse);
    totalEmissiveRadiance+=vec3(1.86,.023,.002)*heat+
      vec3(1.,.51,.025)*heat*heat+vec3(.39,.55,.49)*pow(max(.0,heat-.78),3.);
    if(loss>.0)discard;
  }
`)},p.needsUpdate=!0)}return(e,a,o=0)=>{if(r.x===0&&e>0&&i.random().multiplyScalar(15),r.set(oi.clamp(e,0,1),oi.clamp(a,0,1),n,o),d&&l){let e=1-(t===`chain`?.17*r.x+.86*r.y:r.x);if(d.visible=e>0,d.visible){let t=Math.min(1,e+.027/Math.max(.7,u*.51));l.path.getPointAt(t,d.position),d.quaternion.setFromUnitVectors(p,l.path.getTangentAt(t,m))}}}}var vx={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},yx={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},bx=class e extends g2{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ea(i,a,{type:Te,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ea(i,a,{type:Te,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ea(i,a,{type:Te,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=yx;this.highPassUniforms=bp.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Cp({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bp.clone(vx.uniforms),this.blendMaterial=new Cp({uniforms:this.copyUniforms,vertexShader:vx.vertexShader,fragmentShader:vx.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new _l,this._fsQuad=new y2(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Cp({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Cp({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};bx.BlurDirectionX=new q(1,0),bx.BlurDirectionY=new q(0,1);var xx=Math.PI*2,{sin:Sx,cos:Cx}=Math,wx=class{audio;eye;meter;layer=new go;pointer=new q(.29,-.18);lighter=function(){let e=new oo,t=new oo;e.name=`Afterflare · mechero`,e.add(t),t.rotation.set(.293,.345,.419,`ZXY`),t.scale.setScalar(.001);let n=function(){let e=new Uint16Array(524288),t=_g.toHalfFloat,n=(e,t)=>Math.exp(-((e/t)**2));for(let r=0;r<256;r++){let i=r/256-.5;for(let a=0;a<512;a++){let o=a/512,s=oi.smoothstep(i,-.026,.03),c=.15+s*.62+.7*n(i,.083),l=1-.86*oi.smoothstep(Math.abs(i),.03,.22),u=n(i-.118,.175)*(6.6*n(o-.26,.036)+2.4*n(o-.702,.065)+8*n(o-.608,.009)),d=n(i+.019,.128)*(3.1*n(o-.81,.035)+11*n(o-.94,.012)),f=l*(.78*n(o-.48,.033)+.83*n(o-.73,.029)+.97*n(o-.881,.044)),p=(r*512+a)*4;e[p]=t(c*(1-f)*(.89-.21*s)+u*.82+d),e[p+1]=t(c*(1-f)*(.73+.08*s)+u*.95+d*.8),e[p+2]=t(c*(1-f)*(.52+.48*s)+u+d*.57),e[p+3]=t(1)}}let r=new uu(e,512,256,ot,Te);return r.mapping=303,r.magFilter=r.minFilter=_e,r.needsUpdate=!0,r}(),r=function(){let e=3819,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=new Uint8Array(1048576);for(let e=0;e<512;e++){let r=113+t()*84;for(let i=0;i<512;i++){let a=r+t()*48,o=(e*512+i)*4;n[o]=n[o+1]=n[o+2]=a,n[o+3]=255}}let r=new uu(n,512,512);return r.wrapS=r.wrapT=de,r.magFilter=_e,r.minFilter=ve,r.generateMipmaps=!0,r.needsUpdate=!0,r}(),i=(e,t,r,i=.78)=>new Tp({color:e,metalness:t,roughness:r,envMap:n,envMapIntensity:i}),a=i(0xffffff,.08,.23,.47);a.map=function(){let e=document.createElement(`canvas`);e.width=768,e.height=1792;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,1792);n.addColorStop(0,`#10151d`),n.addColorStop(.055,`#243248`),n.addColorStop(.55,`#1b2433`),n.addColorStop(1,`#101520`),t.fillStyle=n,t.fillRect(0,0,768,1792),t.save(),t.translate(384,281),t.fillStyle=`#ffb126`;for(let e=0;e<8;e++){t.rotate(Math.PI/4);for(let[e,n]of[[0,115],[.38,84]])t.save(),t.rotate(e),t.beginPath(),t.moveTo(0,-26),t.lineTo(-8,-n),t.arc(0,-n,8,Math.PI,xx),t.fill(),e===0&&(t.beginPath(),t.arc(0,-144,8,0,xx),t.fill()),t.restore()}t.restore(),t.save(),t.translate(384,467),t.rotate(Math.PI/2),t.textBaseline=`middle`,t.font=`italic 800 223px "Barlow Condensed", "Arial Narrow", sans-serif`;let r=t.measureText(`AFTER`).width;t.scale(1007/(r+t.measureText(`FLARE`).width),1),t.fillStyle=`#fff9e6`,t.fillText(`AFTER`,0,0),t.fillStyle=`#ffb126`,t.fillText(`FLARE`,r,0),t.restore();for(let e=0;e<3;e++)t.fillStyle=e===0?`#d18b30`:`#8c602e`,t.fillRect(0,1682+e*19,768,e===0?10:4);let i=new ed(e);return i.colorSpace=ar,i.anisotropy=8,i}();let o=i(0xb9bec5,.91,.345,.59);o.roughnessMap=o.bumpMap=r,o.bumpScale=15e-6;let s=i(0xebe4da,.96,.16,.71),c=i(6053990,.81,.39),l=i(1513500,.055,.51,.42),u=i(3486777,.08,.66,.42),d=i(0xff9a0f,.12,.29,.45),f=i(526346,.08,.85,.1),p=new Map;function m(e,n,r=0,i=0,a=0,o=t){p.has(o)||p.set(o,new Map);let s=p.get(o);s.has(n)||s.set(n,[]);let c=e.index?e.toNonIndexed():e;c.translate(r,i,a),s.get(n).push(c)}let h=(e,t,n,r)=>new T4(e,t,n,2,r),g=(e,t)=>new ad(e,e,t,40).rotateX(Math.PI/2),_=(e,t,n,r,i,a)=>m(function(e,t,n,r){let i=[],a=[],o=[],s=t/2,c=e/2-s,l=(t,r)=>{for(let o=0;o<50;o++){let s=o<=24,l=s?o*Math.PI/24:Math.PI+(o-24-1)*Math.PI/24,u=(s?c:-c)+r*Sx(l);i.push(u,t,r*Cx(l)),a.push(u/e+.5,t/n+.5)}};for(let e of[-1,1])for(let t=0;t<=4;t++){let i=(e===-1?4-t:t)*Math.PI/8;l(e*(n/2-r+r*Sx(i)),s-r+r*Cx(i))}for(let e=0;e<9;e++)for(let t=0;t<50;t++){let n=e*50+t,r=e*50+(t+1)%50;o.push(n,r,r+50,n,r+50,n+50)}for(let e=1;e<49;e++)o.push(0,e+1,e,450,450+e,450+e+1);let u=new fc;return u.setAttribute(`position`,new X(i,3)),u.setAttribute(`uv`,new X(a,2)),u.setIndex(o),u.computeVertexNormals(),u}(e,t,n,i),a,9,r);_(38,19,89.7,-68.5,1.19,a),_(36.8,18,3.8,-114,.82,l),_(37.3,18.3,.63,-113.45,.16,c),_(37,18.35,.86,-23.8,.18,l),_(38.1,19.1,1.26,-22.87,.22,s),_(37.9,18.9,3.55,-20.69,.55,l),m(new dp([[8.559999999999999,-19.93],[8.559999999999999,-.69],[8.639999999999999,-.33],[8.799999999999999,-.18],[9.049999999999999,-.27],[9.19,-.47],[9.19,-19.52],[9.07,-19.84],[8.78,-19.93]].map(([e,t])=>new q(e,t)).reverse(),44,-Math.PI,Math.PI),o);let v=new rf;v.moveTo(.01,-19.86),v.lineTo(15.1,-19.86),v.quadraticCurveTo(16.22,-19.86,16.22,-18.54),v.lineTo(16.22,-14.91),v.bezierCurveTo(16.22,-12.1,14.4,-12.1,14.4,-9.41),v.lineTo(14.4,-6.34),v.quadraticCurveTo(14.4,-3.54,11.86,-3.54),v.lineTo(9.71,-3.54),v.bezierCurveTo(8.15,-3.54,7.89,-.39,5.91,-.39),v.lineTo(.01,-.39),v.closePath();for(let e=0;e<3;e++){let t=new nf,n=2.3+e*3.48;t.absarc(n,-11.63,.98,0,Math.PI,!1),t.absarc(n,-15.31,.98,Math.PI,xx,!1),t.closePath(),v.holes.push(t)}let y=new cp(v,{depth:.38,bevelThickness:.112,bevelSize:.108,bevelSegments:2,curveSegments:9}),b=y.getAttribute(`position`),x=y.getAttribute(`uv`);for(let e=0;e<b.count;e++)x.setXY(e,b.getX(e)/23,b.getY(e)/23);m(y.clone(),o,0,0,8.69),m(y,o,0,0,-9.07),m(h(16.8,12.79,15.8,1.36),f,6.35,-14.05),m(new ad(8.41,8.41,16.32,48),f,0,-10.07),m(new ad(7.96,7.96,.21,48),f,0,-1.84);let S=(e,t,n,r)=>m(new mp(e,t,8,48).rotateX(Math.PI/2),r,0,n);S(7.96,.46,-1.23,s),S(4.23,.54,-1.12,o),S(2.2,.43,-.66,c);let C=new oo;C.position.set(11.45,-6.04,0),t.add(C);let w=new rf;for(let e=0;e<96;e++){let t=xx*e/96,n=e%3==0?5.03:5.63;e?w.lineTo(Cx(t)*n,Sx(t)*n):w.moveTo(n,0)}w.closePath(),m(g(4.78,10.43),c,0,0,0,C);for(let e of[-1,1])m(new cp(w,{depth:2.55,bevelSize:.071,bevelThickness:.093,bevelSegments:1}),o,0,0,e===1?4.7:-7.25,C),m(new mp(4.46,.21,6,40),s,0,0,e*7.31,C),m(g(3.21,.51),c,0,0,e*7.62,C),m(g(1.86,.34),c,11.45,-6.04,e*9.19),m(new mp(1.53,.21,8,28),s,11.45,-6.04,e*9.35),m(g(1.25,.25),o,11.45,-6.04,e*9.37),m(g(.51,.16),c,11.45,-6.04,e*9.48);for(let e=0;e<38;e++){let t=e*xx/38;m(new id(.23,.48,9.43).rotateZ(t),o,-4.76*Sx(t),4.76*Cx(t),0,C)}m(new ad(5.73,5.73,3.11,40,1,!0,-1.29,3.72).rotateX(-Math.PI/2),s,11.45,-6.04);let T=new oo;T.position.set(16.41,-10.86,0),t.add(T),m(h(10.27,5.63,13.7,1.17),l,20.72,-17.07),m(h(10.7,7.71,12.42,1.14),l,5.11,-3.65,0,T),m(h(12.16,4.27,15.1,1.8),d,5.77,.86,0,T),m(h(11.74,2.01,13.1,.95),l,5.94,2.35,0,T);for(let e=0;e<5;e++)m(h(.88,.7,10.13,.34),u,2.39+1.79*e,3.31,0,T);for(let[e,t]of p)for(let[n,r]of t){let t=i8(r);e.add(new cu(t,n))}e.userData.press=e=>{let t=oi.clamp(e,0,1);T.rotation.z=-.106-t*.217,T.position.y=-10.86-t*.73,C.rotation.z=-Math.min(1,t*1.72)*2.31};let E=[a,o,s,c,l,u,d,f].map(e=>({material:e,level:e.envMapIntensity}));return e.userData.setDay=e=>{let t=.36+.64*oi.clamp(e,0,1);for(let{material:e,level:n}of E)e.envMapIntensity=n*t},e.userData.press(0),e}();fire=new hx(this.layer,`lighter`);flameLight=new vh(0xffbb60,0,.24);hit=new J;flameAt=new J;clock=0;next=0;heat=0;pressed=!1;breeze=new J;constructor(e,t,n){this.audio=e,this.eye=t,this.meter=n;let r=new ih(`#ebf0ff`,`#bc8c69`,1.22),i=new xh(`#fff1cd`,2.2);i.position.set(1,2,2),this.layer.add(this.lighter,this.flameLight,r,i)}day(e){this.lighter.userData.setDay?.(e)}aim(e,t){this.pointer.set(e*2-1,1-t*2)}press(e){e&&!this.pressed&&(this.audio.start(),this.audio.play(`click`,this.eye.position,.64)),this.pressed=e}reset(){this.pressed=!1,this.heat=0,this.next=0,this.fire.off(),this.meter(0)}tick(e,t,n,r){let i=this.eye;this.clock+=e;let a=.2*Math.tan(i.fov*Math.PI/360)/i.zoom;this.lighter.position.set(this.pointer.x*a*i.aspect,this.pointer.y*a-.01239,-.2),i.localToWorld(this.lighter.position),this.lighter.quaternion.copy(i.quaternion),this.lighter.userData.press?.(+!!this.pressed),this.hit.copy(t).project(i);let o=0;if(this.pressed){this.breeze.copy(n).multiplyScalar(.26),this.flameAt.copy(this.lighter.position),this.fire.burn(this.flameAt,.035,e,this.breeze,1.52),this.flameLight.position.copy(this.flameAt).y+=.018,this.flameLight.intensity=.0048*this.fire.brightness;let a=(this.hit.x-this.pointer.x)*i.aspect,s=this.hit.y-this.pointer.y,c=Math.hypot(a,s*.78);o=(1-oi.smoothstep(c,.092,.183))*this.fire.contact(i,t),r.color.setHex(0xffae38),r.position.copy(t),r.position.z+=.029,r.intensity=.003+.012*o,this.clock>=this.next&&(this.audio.play(`flame`,this.flameAt,.45),this.next=this.clock+.153)}else this.flameLight.intensity=0,r.intensity=0,this.fire.off();return this.heat=oi.clamp(this.heat+e*(o*3.1-1.08),0,1),this.meter(this.heat),this.heat>=1}},Tx={rocket:1.04,cracker:.31,cake:.73,roman:.95,smoke:.43,fountain:.51,chain:1.42,spinner:.34,sparkler:.88},Ex=oi.clamp,e5=()=>Math.random()-.5,$=e=>document.querySelector(e),t5=e=>$(e),n5=(e,t)=>$(e).textContent=String(t),r5=$(`#scene`),i5=t5(`#launch`),a5=$(`.rack`),o5=$(`#info`),s5=$(`#library`),c5=$(`#breeze`),l5=$(`#cameras`),u5=$(`#hint`),d5=$(`#aim`),f5=$(`#stick`),p5=`home`,m5,h5,g5=!1,_5;function v5(e,t=3200){clearTimeout(m5),u5.hidden=!e,u5.textContent=e,t&&(m5=window.setTimeout(()=>u5.hidden=!0,t))}function y5(e){l5.hidden=!e,$(`#camera`).setAttribute(`aria-expanded`,String(e))}function b5(e){p5=e;let t=p5===`ignite`;n5(`#viewname`,{home:`Cámara`,walk:`Libre`,follow:`Seguimiento`,orbit:`Órbita`,ignite:`Mechero`}[p5]),s7($(`#ignite`),t),r5.classList.toggle(`closeup`,t),d5.hidden=!t,f5.hidden=p5!==`walk`;for(let e of document.querySelectorAll(`[data-view]`))s7(e,e.dataset.view===p5);t?v5(se[t7].kind===`sparkler`?`Mantén pulsado sobre la varilla central hasta que prenda.`:`Mantén pulsado sobre la punta de la mecha hasta que prenda.`,0):v5(p5===`walk`?matchMedia(`(pointer:coarse)`).matches?`Arrastra para mirar y usa el mando para caminar.`:`WASD para caminar · Q / E para bajar y subir · R para volver`:``)}function x5(e){e===`ignite`&&d7&&m7(!1),o7?.mode(e),y5(!1)}$(`#camera`).onclick=()=>y5(!!l5.hidden);for(let e of document.querySelectorAll(`[data-view]`))e.onclick=()=>x5(e.dataset.view);$(`#ignite`).onclick=()=>x5(p5===`ignite`?`home`:`ignite`);var S5=$(`#record`);function C5(e){g5=!1,clearTimeout(_5),o7?.record(!1),h5=void 0,w5.disabled=!1,$(`#recstop`).hidden=!0,n5(`#record span`,`Grabar vídeo`),v5(e?`Grabación terminada`:`Este navegador no ha podido guardar el vídeo.`)}S5.hidden=!(`MediaRecorder`in window&&`captureStream`in r5),S5.onclick=()=>{if(y5(!1),o7){if(h5)h5();else try{h5=ue(r5,o7.audio,se[t7].id,C5),w5.disabled=!0,o7.record(!0),$(`#recstop`).hidden=!1,n5(`#record span`,`Guardar vídeo`)}catch{C5(!1)}}},$(`#recstop`).onclick=()=>h5?.();var w5=t5(`#demo`);w5.hidden=S5.hidden,w5.onclick=()=>{o7&&!h5&&(o7.stop(),x5(`follow`),S5.click(),h5&&(g5=!0,o7.launch()))};var T5=$(`#velocity`),E5=se.length,e7=!1,t7=0,n7=0,r7=0,i7=!1,a7=0,o7;I({icons:{Pause:T,Play:E,StepForward:A,Video:M,Orbit:w,Focus:g,Footprints:_,Scan:O,CircleDot:m,Move:C,Rocket:D,ArrowUpRight:e,ChevronDown:t,ChevronLeft:n,ChevronRight:r,LayoutGrid:y,Wind:P,Sun:j,Moon:S,Volume2:N,VolumeX:ee,Maximize:b,Minimize:x,Flame:h,Info:v,X:F,Square:k}});var s7=(e,t)=>e.setAttribute(`aria-pressed`,String(t)),c7=t5(`#pause`),l7=t5(`#advance`),u7=t5(`#rate`),d7=!1,f7=0,p7=[1,.5,.25,.1];function m7(e,t=!1){if(!o7)return;let n=d7!==e;d7=e;let r=p7[f7];o7.transport(r,d7,t),s7(c7,d7),c7.replaceChildren(f(d7?E:T));let i=d7?`Reanudar`:`Pausar`;c7.title=i+` (P)`,c7.setAttribute(`aria-label`,i),l7.hidden=!d7,u7.textContent=r.toLocaleString(`es-ES`)+`×`,u7.classList.toggle(`slow`,r!==1),u7.setAttribute(`aria-label`,`Velocidad de simulación `+u7.textContent),n&&(d7?v5(p5===`ignite`?`Pausa · Usa la rueda para acercarte a la mecha`:`Pausa · Arrastra para mirar o pulsa O para orbitar`,2350):p5===`ignite`&&!i7?b5(p5):v5(``))}c7.onclick=()=>m7(!d7),l7.onclick=()=>m7(!0,!0),u7.onclick=()=>{f7=(f7+1)%p7.length,m7(d7)};var h7=e=>(e+E5)%E5,g7=e=>le(`icons/`+se[e].id+`.png`);function _7(e,t=0){let n=document.createElement(`button`);return n.type=`button`,n.className=`card`,n.dataset.id=se[e].id,n.title=se[e].name+` · `+ce(se[e]),n.innerHTML=(t?`<small aria-hidden="true">`+t+`</small>`:``)+`<img alt="" draggable="false" src="`+g7(e)+`"><span>`+se[e].name+`</span>`,s7(n,e===t7),n.onclick=()=>{s5.open&&s5.close(),b7(e)},n}function v7(){a5.replaceChildren(...Array.from({length:r7},(e,t)=>_7(h7(n7+t),t+1)))}function y7(){let e=innerWidth<470?3:innerWidth<640?4:innerWidth<800?5:innerWidth<1e3?6:innerWidth<1190?7:8;r7!==e&&(r7=e,h7(t7-n7)>=r7&&(n7=t7),v7())}function b7(e){t7=h7(e);let t=se[t7];n5(`#family`,ce(t)),n5(`#current`,t.name),h7(t7-n7)>=r7&&(n7=t7===h7(n7-1)?t7:h7(t7-r7+1),v7());for(let e of a5.children)s7(e,e.dataset.id===t.id);o7?.choose(t),document.activeElement instanceof HTMLElement&&!e7&&document.activeElement.blur()}function x7(e){n7=h7(n7+e),v7()}function S7(){let e=se[t7];n5(`#name`,e.name),n5(`#type`,ce(e)+(e.shots>1?` · `+e.shots+` disparos`:``)),n5(`#description`,e.description),$(`#photo`).src=g7(t7);let t=$(`#source`);t.hidden=!e.reference,t.href=e.reference,e.reference||n5(`#type`,$(`#type`).textContent+` · Afterflare`),o5.showModal()}function C7(e){for(let t of $(`.filters`).children)s7(t,t.dataset.group===(e||``));let t=se.flatMap((t,n)=>!e||t.kind===e?[_7(n)]:[]);$(`.grid`).replaceChildren(...t),$(`.grid`).scrollTop=0,n5(`#total`,t.length)}function w7(){C7(),s5.showModal()}function T7(){i7?o7?.stop():o7?.launch()}function E7(e){o7?.setDay(e),s7($(`#day`),e),s7($(`#night`),!e)}function e9(){if(!o7)return;o7.audio.toggle();let e=o7.audio.muted?`Activar sonido`:`Silenciar`;s7($(`#sound`),!o7.audio.muted),$(`#sound`).title=e+` (M)`,$(`#sound`).setAttribute(`aria-label`,e)}async function t9(){document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}function n9(){n5(`#speed`,T5.value+` km/h`),n5(`#measure`,T5.value+` km/h`),o7?.breeze(+T5.value,a7);for(let e of $(`#directions`).children)s7(e,Number(e.dataset.dir)===a7)}function r9(e){c5.hidden=!e,$(`#wind`).setAttribute(`aria-expanded`,String(e))}for(let[e,t]of[[180,`Izquierda`],[270,`Fondo`],[0,`Derecha`],[90,`Hacia la cámara`]]){let n=document.createElement(`button`);n.dataset.dir=String(e),n.title=t,n.setAttribute(`aria-label`,t),n.onclick=()=>{a7=e,n9()};let r=f(u);r.style.transform=`rotate(`+(e+90)+`deg)`,n.append(r),$(`#directions`).append(n)}T5.oninput=n9,$(`#wind`).onclick=()=>r9(!!c5.hidden),document.addEventListener(`pointerdown`,e=>{e.target.closest(`.cambox`)||(!l5.hidden&&e.target===r5&&(i9=!0),y5(!1)),e.target.closest(`.windbox`)||(!c5.hidden&&e.target===r5&&(i9=!0),r9(!1))});for(let e of[``,...Object.keys(L)]){let t=document.createElement(`button`);t.textContent=e?L[e][1]:`Todos`,t.dataset.group=e,t.onclick=()=>C7(e||void 0),$(`.filters`).append(t)}for(let e of[s5,o5])e.querySelector(`button.close`).addEventListener(`click`,()=>e.close()),e.onclick=t=>{let n=e.getBoundingClientRect();t.target===e&&(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&e.close()};$(`#details`).onclick=S7,$(`#browse`).onclick=w7,$(`#day`).onclick=()=>E7(!0),$(`#night`).onclick=()=>E7(!1),$(`#sound`).onclick=e9,$(`#volume`).oninput=e=>o7?.audio.setVolume(Number(e.target.value)/100),$(`#expand`).hidden=!document.fullscreenEnabled,$(`#expand`).onclick=t9,document.onfullscreenchange=()=>{let e=$(`#expand`);e.classList.toggle(`full`,!!document.fullscreenElement),e.title=document.fullscreenElement?`Salir de pantalla completa (F)`:`Pantalla completa (F)`,e.setAttribute(`aria-label`,e.title)},$(`#previous`).onclick=()=>x7(-r7),$(`#next`).onclick=()=>x7(r7),i5.onclick=T7;var i9=!1,a9;function o9(e){o7?.ignition.aim(e.clientX/innerWidth,e.clientY/innerHeight)}r5.onpointerdown=e=>{!a9&&e.isPrimary&&(i9=!1,c5.hidden&&l5.hidden&&(r5.setPointerCapture(e.pointerId),a9={x:e.clientX,y:e.clientY,id:e.pointerId,looking:!1},p5===`ignite`&&!i7&&(d7&&m7(!1),o9(e),o7?.ignition.press(!0))))},r5.onpointermove=e=>{if(p5===`ignite`&&!i7&&o9(e),!a9||a9.id!==e.pointerId||p5===`ignite`)return;let t=e.clientX-a9.x,n=e.clientY-a9.y;!a9.looking&&Math.hypot(t,n)<5||(a9.looking=!0,r5.classList.add(`looking`),o7?.rig.look(t,n,innerHeight),a9.x=e.clientX,a9.y=e.clientY)},r5.oncontextmenu=e=>e.preventDefault(),r5.onpointerup=e=>{a9&&e.pointerId===a9.id&&(i9||a9.looking||p5===`ignite`||i7||(e.button===2||e.shiftKey?(o7?.place(e.clientX/innerWidth,e.clientY/innerHeight),v5(`Pieza colocada · L para encender con el mechero`)):e.button===0&&o7?.launch(e.clientX/innerWidth,e.clientY/innerHeight)),a9=void 0,o7?.ignition.press(!1),r5.classList.remove(`looking`))},r5.onlostpointercapture=r5.onpointercancel=()=>{a9=void 0,o7?.ignition.press(!1),r5.classList.remove(`looking`)};var s9=[`KeyW`,`KeyS`,`KeyA`,`KeyD`];function c9(e){let t=f5.getBoundingClientRect(),n=e.clientX-t.x-t.width/2,r=e.clientY-t.y-t.height/2,i=[r<-9,r>9,n<-9,n>9];s9.forEach((e,t)=>o7?.step(e,i[t])),$(`#stick svg`).style.transform=`translate(`+Math.min(18,Math.max(-18,n))+`px,`+Math.min(18,Math.max(-18,r))+`px)`}f5.onpointerdown=e=>{f5.setPointerCapture(e.pointerId),c9(e)},f5.onpointermove=e=>{f5.hasPointerCapture(e.pointerId)&&c9(e)},f5.onlostpointercapture=()=>{s9.forEach(e=>o7?.step(e,!1)),$(`#stick svg`).style.transform=``},window.onkeyup=e=>o7?.step(e.code,!1);var l9=0;a5.ontouchstart=e=>l9=e.touches[0].clientX,a5.ontouchend=e=>{let t=l9-e.changedTouches[0].clientX;Math.abs(t)>42&&x7(Math.sign(t)*r7)},document.addEventListener(`pointerdown`,()=>{e7=!1}),window.onkeydown=e=>{if(e.code===`Tab`&&(e7=!0),!(s5.open||o5.open||e.ctrlKey||e.metaKey||e.altKey)){if(e.key===`Escape`)document.body.classList.contains(`clean`)?document.body.classList.remove(`clean`):l5.hidden?p5===`ignite`&&!i7?x5(`home`):c5.hidden?o7?.stop():(r9(!1),$(`#wind`).focus()):y5(!1);else if(!(e.target instanceof HTMLInputElement||e.repeat)){if([...s9,`KeyQ`,`KeyE`,`ShiftLeft`,`ShiftRight`].includes(e.code))o7?.step(e.code,!0);else if(e.code===`KeyR`)x5(`home`);else if(e.code===`KeyL`)x5(p5===`ignite`?`home`:`ignite`);else if(e.code===`KeyT`)x5(`follow`);else if(e.code===`KeyO`)x5(`orbit`);else if(e.code===`KeyP`)c7.click();else if(e.code===`KeyV`)u7.click();else if(e.code===`Period`)m7(!0,!0);else if(e.code===`KeyH`)document.body.classList.toggle(`clean`);else if(e.code===`Space`){if(e7&&e.target instanceof HTMLButtonElement)return;e.preventDefault(),T7()}else e.key===`ArrowRight`?b7(t7+1):e.key===`ArrowLeft`?b7(t7-1):e.key===`c`||e.key===`C`?w7():e.key===`i`||e.key===`I`?S7():e.key===`m`||e.key===`M`?e9():e.key===`f`&&document.fullscreenEnabled?t9():/^[1-8]$/.test(e.key)&&Number(e.key)<=r7&&b7(n7+Number(e.key)-1)}}},y7(),b7(0),window.addEventListener(`resize`,y7),async function(e,t,n,r,i){let a=new go,o=new h2({canvas:e,powerPreference:`high-performance`}),s=new f8(e=>{_&&!_e&&e!==`home`&&me(),r(e)}),c=s.eye,l=await o8(a,o),u=new o6;u.setListener(c);let d=new vh(0xffbd44,0,20),f=o.extensions.has(`EXT_color_buffer_float`)?new t4(o):void 0,p=function(e,t,n,r,i){let a=e.extensions.has(`EXT_color_buffer_float`),o=new ea(1,1,{type:a?Te:ye,depthTexture:i?new td(1,1,we):null,samples:innerWidth>720&&a?Math.min(4,e.capabilities.maxSamples):0}),s=a?new bx(new q(320,180),.39,.38,1.04):null,c=new q,l={value:o.texture},u=new ea(1,1,{type:o.texture.type}),d={value:.4},f=new y2(new Cp({depthTest:!1,depthWrite:!1,uniforms:{image:{value:o.texture},zmap:{value:o.depthTexture},focus:d,size:{value:c},clip:{value:new q(n.near,n.far)}},vertexShader:`
      varying vec2 v;
      void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,fragmentShader:`
      varying vec2 v;
      uniform sampler2D image,zmap;
      uniform vec2 size,clip;
      uniform float focus;
      float defocus(vec2 uv){
        float z=texture2D(zmap,uv).r;
        return 1.-focus*mix(1./clip.x,1./clip.y,z);
      }
      void main(){
        vec3 base=texture2D(image,v).rgb;
        float delta=defocus(v);
        float radius=min(.011, max(0.,abs(delta)-.075)*.017)*size.y;
        // Transparent, incandescent points need to stay sharp even if the
        // depth buffer stores the road behind them.
        radius*=1.-smoothstep(.72,1.56,max(base.r,max(base.g,base.b)));
        vec3 acc=base;
        float weight=1.;
        if(radius>.48){
          vec2 dir=vec2(1.,0.);
          for(int i=0;i<30;i++){
            dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
            vec2 uv=v+dir*sqrt((float(i)+.5)/30.)*radius/size;
            float w=1.-smoothstep(.10,.24,delta-defocus(uv));
            vec3 c=texture2D(image,uv).rgb;
            w*=1.-smoothstep(.92,1.82,max(c.r,max(c.g,c.b)));
            acc+=c*w; weight+=w;
          }
        }
        gl_FragColor=vec4(acc/weight,1.);
      }
    `})),p=new y2(new Cp({uniforms:{image:l},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 v;
      void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,fragmentShader:`
      varying vec2 v;
      uniform sampler2D image;
      void main(){
        vec3 c=texture2D(image,v).rgb;
        c*=1.02-.33*dot(v-.5,v-.5);
        vec3 excess=max(vec3(0.),c-.67);
        c=min(vec3(.67),c)+.33*(1.-exp(-excess/.33));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.006;
      }
    `}));return function(a,m,h=0){e.getDrawingBufferSize(c),(c.x!==o.width||c.y!==o.height)&&(o.setSize(c.x,c.y),s?.setSize(Math.round(c.x*.67),Math.round(c.y*.67))),e.setRenderTarget(o),e.render(t,n),i?.composite(o,n,a,r);let g=o;h>0&&o.depthTexture&&(d.value=h,u.setSize(c.x,c.y),e.setRenderTarget(u),f.render(e),g=u),m&&(e.autoClear=!1,e.clearDepth(),e.render(m,n),e.autoClear=!0),s&&(s.strength=.42-.25*a,s.threshold=.92+a*.43,s.render(e,g,g,0,!1)),e.setRenderTarget(null),l.value=g.texture,p.render(e)}}(o,a,c,d,f),m=new T8(a,(e,t)=>u.play(`paper`,e,t*.48),(e,t)=>le.wisp(e,t)),h=new hx(a),g=new wx(u,c,i);a.add(d);let _=!0,v=!1,y=!1,b=0,x=0,S=performance.now(),C=!0,w=t,T=!1,E=0,D=!1,O=0,k=0,A=!1,j=0,M=0,N=0,ee=!1,P=-1,F=1.02,I=0,L=0,te=!1,R=i6(w),z=_x(R,w.kind,w.shots),B=new oo;B.rotation.order=`YXZ`,B.add(R),a.add(B);let V=new J(0,0,-24),ne=new J,re=new J,H=new J,ie=new J,ae=new J,oe=new J,se=0,ce=0,le=new S4(a,(e,t,n)=>{if(!_){if(e===`boom`||e===`bang`){b=Math.max(b,n*(e===`bang`?.006:.002));let r=e===`bang`,i=w.kind===`chain`;r&&m.mark(t,i?.157:.48*n),m.emit(t,r?i?12:146:w.kind===`rocket`?95:12,w.wrap,r?Math.min(1,n):.59)}e===`launch`&&m.emit(t,w.kind===`rocket`?21:5,w.wrap,.36),u.play(e,t,n)}});f?.prepare(),le.volume=f;function ue(){let t=e.clientWidth,n=e.clientHeight;c.aspect=t/n,o.setPixelRatio(Math.min(window.devicePixelRatio,2,Math.sqrt(385e4/(t*n)))),o.setSize(t,n,!1),C=!0}let de=()=>(e=>[`rocket`,`cake`,`roman`].includes(e.kind))(w);function fe(){let e=w.kind,t=Tx[e],n=V.x;B.scale.setScalar(t),B.rotation.set(0,e===`cake`?-.41:0,0),e===`chain`&&(B.rotation.z=Math.PI*.5),e===`cracker`&&(B.rotation.z=-Math.PI*.5),(e===`spinner`||e===`chain`)&&(B.rotation.x=-Math.PI*.5),B.position.set(0,0,0),z(0,0,x);let r=new is().setFromObject(B,!0),i=r.getCenter(new J);B.position.set(n-i.x,-r.min.y,V.z-i.z);let a=e===`rocket`?.28:e===`cracker`||e===`chain`||e===`spinner`?.052:r.max.y-r.min.y;ne.set(n,a,V.z),e===`fountain`&&(ne.y*=.905),e===`smoke`&&(ne.y*=.88),e===`roman`&&(ne.y*=.86),B.visible=!_,A=!1,B.traverse(e=>{e.castShadow=!1,e.layers.enable(3)}),l.contact.value.copy(V),l.radius.value=_?0:t*(e===`cake`?1.13:.66),C=!0}function pe(e){return function(e,t,n){let r=gx.get(e);if(!r)return null;let i=1-oi.clamp(t,0,1)*r.run;return r.cord.geometry.parameters.path.getPointAt(i,n),r.cord.localToWorld(n)}(R,e,ae)||ae.copy(ne)}function me(){_=!1,u.stop(),le.clear(),f?.clear(),m.clear(),h.off(),g.reset(),D=T=!1,b=d.intensity=L=0,P=-1,n(!1),s.view===`ignite`&&ee&&he(`follow`),ee=!1,fe()}function he(e){e===`ignite`?(me(),s.inspect(pe(0),w.kind)):(g.reset(),s.set(e,V),e!==`home`||D||A||_||v||(V.set(0,0,de()?-24:-5.3),fe())),C=!0}function ge(e,t,r=!1){if(!D){if(_&&me(),L=0,s.view===`ignite`&&(g.reset(),r||he(`follow`)),ee=r,r&&f?.begin(pe(0),`wick`),N=0,e!==void 0&&t!==void 0&&(v=!1,V.copy(s.placement(de(),e,t)),s.view===`home`&&de()&&(V.x=Ex(V.x,-5.7,5.7))),!v&&!r&&s.view===`home`&&(e===void 0&&V.set(0,0,de()?-24:-5.3),V.x=Ex(V.x+e5()*(de()?.45:.17),-6.4,6.4),V.z=Ex(V.z+e5()*.21,-54,42)),fe(),u.start(),k=w.kind===`cracker`&&!r&&!v&&s.view!==`orbit`&&s.view!==`follow`?.86:0){H.set(.33,-.43,-.65),c.localToWorld(H),H.y=Ex(H.y,.64,2.1),H.x=Ex(H.x,-6.69,6.69);let e=Ex(.54+.015*H.distanceTo(V),.51,.73);ie.copy(V).sub(H).multiplyScalar(1/(e+.081)),ie.y=(.067-H.y)/e+4.905*e,ie.x+=e5()*.34,ie.z+=e5()*.41,M=-Math.PI*.5,j=-(5.82+e5()*1.7)/e,B.rotation.y=e5()*.87}F=(r?2.16:k?1.09:.86)*(.96+Math.random()*.1),P=-1,I=0,T=D=!0,n(!0),E=0,O=w.kind===`rocket`?3.69:w.kind===`cracker`?1.3:w.duration+.78,u.play(`fuse`,pe(0),.78)}}let _e=!1,U=1,ve=0;function be(e){requestAnimationFrame(be);let t=Math.min(.09,Math.max(0,(e-S)/1e3)),r=_e?ve>0?1/60:0:t*U;ve>0&&ve--,S=e;let i=Math.abs(l.daytime.value-Number(y))>5e-4;if(!C&&!r&&!te&&!i&&!s.moving)return;let a=s.view===`follow`&&P>=0&&P<5.89;if(!C&&!D&&!le.active&&!f?.active&&!m.active&&!s.moving&&!te&&s.view!==`ignite`&&!i&&!a&&L<=0&&b<1e-4)return;if(C=!1,r>0){x+=r;let e=1+.09*Math.sin(x*1.7)+.035*Math.sin(x*3.1);re.set(se*e,0,ce*e),P>=0&&(P+=r),D&&function(e){E+=e;let t=w.kind;if(T){N+=e/F*(1+.055*Math.sin(N*19)+.17*(Math.random()-.5)+.011*re.length());let n=Math.min(N,1);if(ee&&s.view===`ignite`&&n>.56&&he(`follow`),k){for(let t=e;t>0;){let e=Math.min(t,1/120);t-=e,ie.y-=9.81*e,ie.x+=re.x*e*.087,ie.z+=re.z*e*.087,H.addScaledVector(ie,e),M+=j*e;let n=.061+.075*Math.abs(Math.cos(M));if(H.y<=n){H.y=n,ie.y<-.9&&u.play(`tap`,H,Math.min(.83,-ie.y*.19));let e=ie.y<-1.65;ie.y=e?-ie.y*.206:0,ie.x*=e?.34:.59,ie.z*=e?.34:.59,j*=e?.21:.73,e||(M=oi.lerp(M,Math.round((M+Math.PI*.5)/Math.PI)*Math.PI-Math.PI*.5,.34))}Math.abs(H.x)>6.7&&(H.x=Math.sign(H.x)*6.7,ie.x*=-.23)}B.rotation.z=M,B.position.set(0,.15,0).applyQuaternion(B.quaternion).multiplyScalar(-1).add(H),V.set(H.x,0,H.z),ne.copy(H),l.contact.value.copy(V),l.radius.value=.24/(1+Math.max(0,H.y-.064)*4)}z(n,0,x);let r=pe(n);h.burn(r,.047,e,re,1.15),le.smoulder(r,e,s.view===`ignite`?.68:1,!0),d.color.setHex(0xffac31),d.position.copy(r).y+=.021,d.intensity=.061*h.brightness,Math.random()<e*17&&m.emit(r,1,w.wrap,.018),E>.45&&Math.floor(E/.4)!==Math.floor((E-e)/.4)&&u.play(`fuse`,r,.38),n>=1&&(T=!1,d.intensity=0,h.off(),(t===`cracker`||t===`rocket`||t===`spinner`)&&(B.visible=!1,l.radius.value=0),[`chain`,`cracker`].includes(t)||m.mark(V,t===`cake`?.85:t===`sparkler`?.13:.355),f?.begin(ne,t),le.fire(w,ne,function(e,t){let n=[];e.updateWorldMatrix(!0,!0);let r=new ra;return e.traverse(e=>{if(e instanceof yu&&e.userData.ports)for(let i=0;i<e.count;i++){e.getMatrixAt(i,r);let a=new J(0,t===`cake`?.044:0,0).applyMatrix4(r).applyMatrix4(e.matrixWorld);n.push(a)}}),t===`chain`&&n.reverse(),n}(R,t)),E=P=0)}else{let r=Math.min(1,E/w.duration);z(1,r,x);let i=[`sparkler`,`spinner`,`smoke`,`fountain`].includes(t),a=t===`sparkler`||t===`spinner`?le.emitter:ne;if(i&&r<1&&E>e){I+=e*(t===`sparkler`?44:31);let n=Math.floor(I);I-=n,n&&m.emit(a,n,w.wrap,t===`fountain`?.39:.13),t!==`smoke`&&h.burn(a,t===`fountain`?.18:.062,e,re,.72)}else h.off();E>=O&&(D=!1,A=!0,z(1,1,x),t===`spinner`&&m.emit(a,92,w.wrap,.52),B.visible&&(L=1.98,m.emit(t===`chain`?V:ne,21,w.wrap,.075)),n(!1))}}(r),L>0&&(L-=r,le.smoulder(ae.copy(ne).setY(ne.y*(w.kind===`sparkler`?.56:.91)),r,L*.45,!1)),le.setView(c.getWorldDirection(oe)),(!_||x>.83)&&le.update(r,re,y),_&&x>3.64&&(_=!1,fe()),f?.update(r,re),m.update(r,re,y),D&&!T&&(w.kind===`spinner`||w.kind===`rocket`)&&(B.visible=le.inFlight,B.visible&&(B.position.copy(le.emitter),w.kind===`rocket`?(B.rotation.z=le.emitterAngle,B.position.y-=.28):(B.rotation.y=le.emitterAngle,B.position.x+=.17*Math.sin(B.rotation.y),B.position.z+=.17*Math.cos(B.rotation.y)))),T||(d.color.copy(le.flashColor),d.intensity=le.flash*(le.flashPosition.y>3?138:4.3),d.position.copy(le.flashPosition),d.position.z+=.18),b*=Math.exp(-r*15)}l.daytime.value=i?oi.lerp(l.daytime.value,Number(y),1-Math.exp(-t*9)):Number(y),s.update(t,V,w.kind,de(),le,P,_e?0:b),l.update(c.position),s.view===`ignite`&&!D&&g.day(l.daytime.value),s.view===`ignite`&&!D&&r>0&&g.tick(r,pe(0),re,d)&&ge(void 0,void 0,!0),l.shadow(B,l.daytime.value,D||i||L>0);let o=s.view===`ignite`,v=o?-pe(T?N:0).applyMatrix4(c.matrixWorldInverse).z:0;p(l.daytime.value,o&&!D?g.layer:void 0,v)}return ue(),fe(),le.fire(w,ne),le.update(1.93,re,!1),s.update(1,V,w.kind,de(),le,-1,0),requestAnimationFrame(be),window.addEventListener(`resize`,ue),window.addEventListener(`blur`,()=>{s.keys.clear(),g.press(!1)}),document.addEventListener(`visibilitychange`,()=>{u.visibility(document.hidden),S=performance.now()}),e.addEventListener(`wheel`,e=>{e.preventDefault(),s.wheel(e.deltaY)},{passive:!1}),e.addEventListener(`webglcontextrestored`,()=>{o.shadowMap.needsUpdate=!0,C=!0}),{transport:function(e,t,n=!1){U=e,_e=t,ve=n?ve+1:0,u.transport(e,t),C=!0},choose:function(e){v=!1,me(),w!==e&&(w=e,B.remove(R),function(e){let t=new Set,n=new Set;e.traverse(e=>{e instanceof yu&&e.dispose(),e instanceof cu&&(n.add(e.geometry),t.add(e.material))});for(let e of n)e.dispose();for(let e of t)e.map?.dispose(),e.dispose()}(R),R=i6(w),B.add(R),z=_x(R,w.kind,w.shots)),s.view===`walk`?V.copy(s.placement(de())):V.set(0,0,de()?-24:-5.3),fe(),s.view===`ignite`?s.inspect(pe(0),w.kind):s.view!==`walk`&&s.set(s.view,V)},place:function(e,t){if(D||s.view===`ignite`)return;let n=s.placement(!1,e,t);me(),V.copy(n),v=!0,fe()},launch:ge,stop:me,breeze:function(e,t){let n=t*Math.PI/180;se=e/3.6*Math.cos(n),ce=e/3.6*Math.sin(n),C=!0},setDay:function(e){y=e,_&&me(),C=!0},audio:u,mode:he,step:function(e,t){t?(s.view!==`walk`&&he(`walk`),s.keys.add(e)):s.keys.delete(e)},ignition:g,rig:s,record:e=>{te=e}}}(r5,se[0],function(e){(i7=e)&&d7&&m7(!1),d5.hidden=i7||p5!==`ignite`,i7?v5(``):g5&&(clearTimeout(_5),_5=window.setTimeout(()=>h5?.(),1550)),i5.classList.toggle(`stop`,i7),n5(`#launchname`,i7?`Detener`:`Lanzar`),r5.classList.toggle(`busy`,i7)},b5,e=>d5.style.setProperty(`--heat`,e*100+`%`)).then(e=>{o7=e,t7!==0&&o7.choose(se[t7]),$(`#day`).getAttribute(`aria-pressed`)===`true`&&o7.setDay(!0),n9(),i5.disabled=!1,$(`#loading`).hidden=!0}).catch(e=>{console.error(e),n5(`#loading`,`No se ha podido abrir la escena. Comprueba que WebGL 2 esté disponible y recarga la página.`)});