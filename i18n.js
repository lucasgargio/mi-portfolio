/* Spanish and British English. Original text is retained for lossless switching. */
(() => {
'use strict';
const translations = {
'Proyectos':'Projects','Sobre mí':'About me','Sobre':'About','mí':'me','Diseños':'Design work','Contacto':'Contact','Saltar al contenido':'Skip to content',
'DISEÑO Y DESARROLLO DE VIDEOJUEGOS · UNIR':'GAME DESIGN AND DEVELOPMENT · UNIR',
'Diseñador de niveles y entornos · Programación y diseño 2D/3D':'Level and Environment Designer · Programming and 2D/3D Design',
'Estudio Diseño y Desarrollo de Videojuegos en UNIR y centro mi interés en el diseño de niveles y entornos. Me gusta dar forma a los espacios, plantear recorridos y trabajar la ambientación para acompañar la experiencia del jugador. Busco aportar ideas y seguir aprendiendo en un equipo profesional.':'I am studying Game Design and Development at UNIR, with a particular interest in level and environment design. I enjoy shaping spaces, planning routes and creating atmosphere to support the player experience. I am keen to contribute ideas and continue learning within a professional team.',
'Trabajo con':'I work with','Unity y Unreal Engine a nivel intermedio':'Unity and Unreal Engine at an intermediate level',
'para diseñar niveles y escenarios. Utilizo':'to design levels and environments. I use','Blender y Krita':'Blender and Krita',
'para mis trabajos 3D y 2D, y complemento el diseño con conocimientos de':'for my 3D and 2D work, and complement my design skills with knowledge of','C#, C++, Python y SQL':'C#, C++, Python and SQL',
'. También utilizo Visual Studio, GitHub y Jira, y estoy familiarizado con metodologías Agile.':'. I also use Visual Studio, GitHub and Jira, and am familiar with Agile methodologies.',
'EXPLORA LO QUE HE CREADO':'EXPLORE MY WORK','05 JUEGOS / ITCH.IO':'05 GAMES / ITCH.IO','EN FORMACIÓN':'STUDENT',
'Diseño y Desarrollo de Videojuegos':'Game Design and Development','DISEÑAR ESPACIOS, CREAR EXPERIENCIAS':'DESIGNING SPACES, CREATING EXPERIENCES',
'Estudio el Grado en':'I am studying for a Degree in','Diseño y Desarrollo de Videojuegos en UNIR':'Game Design and Development at UNIR','y busco prácticas académicas supervisadas.':'and am looking for a supervised student placement.',
'Mi principal interés es el diseño de niveles y entornos: la distribución de los espacios, los recorridos y la ambientación. Quiero seguir aprendiendo a combinar jugabilidad, composición e iluminación para crear escenarios que inviten a explorar. La programación y el diseño 2D/3D complementan mi forma de trabajar.':'My main interest is level and environment design: spatial layout, routes and atmosphere. I want to keep learning how to combine gameplay, composition and lighting to create environments that encourage exploration. Programming and 2D/3D design complement the way I work.',
'He colaborado en proyectos universitarios en equipos de hasta seis personas. Aporto comunicación clara, organización y una actitud abierta al feedback, con compromiso con los plazos y capacidad de adaptación.':'I have worked on university projects in teams of up to six people. I bring clear communication, organisational skills and an openness to feedback, alongside a commitment to deadlines and the ability to adapt.',
'Diseño de niveles y recorridos, con trabajos como Laberinto V2.':'Level and route design, including work such as Laberinto V2.','MOTOR DE JUEGO':'GAME ENGINE','Diseño de entornos':'Environment design',
'Exploración de espacios interiores y exteriores, composición e iluminación.':'Exploring interior and exterior spaces, composition and lighting.','AMBIENTACIÓN Y ESCENARIOS':'ATMOSPHERE AND ENVIRONMENTS','Diseño 2D/3D':'2D/3D design',
'Modelado, dibujos y animaciones con Blender y Krita como complemento al diseño de escenarios.':'Modelling, drawings and animation in Blender and Krita to complement environment design.','RECURSOS VISUALES':'VISUAL ASSETS',
'Creación y ambientación de escenarios, además del desarrollo de They Won’t Retain Me.':'Environment creation and atmosphere, alongside the development of They Won’t Retain Me.',
'NIVELES, RECORRIDOS Y AMBIENTACIÓN':'LEVELS, ROUTES AND ATMOSPHERE','Niveles, entornos y diseño 2D/3D':'Levels, environments and 2D/3D design',
'Una selección de mis trabajos de diseño de niveles y entornos en Unity y Unreal Engine, junto con modelados, dibujos y animaciones realizados con Blender y Krita.':'A selection of my level and environment design work in Unity and Unreal Engine, alongside models, drawings and animations created with Blender and Krita.',
'Diseño de niveles':'Level design','Dibujo Personaje':'Character drawing','Diseño vaqueros':'Cowboy character designs','Animaciones 2D vaqueros':'2D cowboy animations',
'Tu navegador no permite reproducir este vídeo.':'Your browser does not support this video.','Abrir vídeo':'Open video',
'Minipractica Robot y Perro Robot':'Robot and robot dog exercise','Minipractica Coche en Movimiento':'Moving car exercise','Minipractica Dron':'Drone exercise','Minipractica Molino':'Windmill exercise',
'Vista general del nivel':'Level overview','Controles del nivel':'Level controls','Exploración de las oficinas':'Exploring the offices','Zona de salida':'Exit area','Recogida de la llave':'Collecting the key',
'Recorrido del nivel en Unity':'Unity level walkthrough','Escenario exterior en Unreal Engine':'Exterior environment in Unreal Engine','Cabaña e iluminación':'Cabin and lighting','Entrada del edificio':'Building entrance','Interior e iluminación ambiental':'Interior and ambient lighting','Detalles del escenario interior':'Interior environment details','Recorrido del escenario en Unreal Engine':'Unreal Engine environment walkthrough',
'Cerrar ×':'Close ×','IDEAS, PROYECTOS Y NUEVAS OPORTUNIDADES':'IDEAS, PROJECTS AND NEW OPPORTUNITIES','Sigamos en':'Let’s stay in','contacto.':'touch.',
'¿Buscas colaborar en el diseño de niveles o entornos para un videojuego? Contactemos para hablar de proyectos y nuevas oportunidades.':'Looking to collaborate on level or environment design for a game? Get in touch to discuss projects and new opportunities.',
'Volver arriba ↑':'Back to top ↑','Ver proyectos ↗':'View projects ↗','Estudiante de Diseño y Desarrollo de Videojuegos':'Game Design and Development student',
'Sobrevive a hordas infernales y combina habilidades cada vez más poderosas.':'Survive infernal hordes and combine increasingly powerful abilities.',
'Una aventura 2D para un jugador, disponible en navegador.':'A single-player 2D adventure, playable in your browser.',
'Escapa de una pesadilla medieval entre pasadizos y trampas de pinchos.':'Escape a medieval nightmare filled with corridors and spike traps.',
'Pilota un avión y esquiva los picos de piedra en un recorrido infinito.':'Fly a plane and dodge rocky spires on an endless journey.',
'Una aventura narrativa de supervivencia zombi en la que tus decisiones determinan el rumbo de la historia.':'A zombie survival narrative adventure in which your choices shape the story.',
'En desarrollo':'In development','Aventura':'Adventure','Aventura narrativa':'Narrative adventure','PROYECTO / ITCH.IO':'PROJECT / ITCH.IO','Créditos':'Credits',
'Consultar ficha y créditos en itch.io ↗':'View project details and credits on itch.io ↗','Ver vídeo ↗':'Watch video ↗','SIN PORTADA PUBLICADA':'NO COVER AVAILABLE',
'Principal':'Main navigation','Tipo de diseño':'Design category','Mis perfiles':'My profiles','Cerrar proyecto':'Close project',
'Tecnologías y propuestas presentes en mis proyectos':'Technologies and areas covered in my projects',
'Logotipo de Unity':'Unity logo','Logotipo de Unreal Engine':'Unreal Engine logo','Logotipo de HTML5':'HTML5 logo','Icono de mando de videojuegos':'Game controller icon',
'Logotipo LG metálico de Lucas Garcia Giobellina, con iluminación cian':'Lucas Garcia Giobellina’s metallic LG logo with cyan lighting',
'Imagen promocional de Laberinto V2: laberinto medieval entre niebla y antorchas.':'Laberinto V2 promotional image: a medieval maze with mist and torches.',
'Portada de Día Cero: El Colapso publicada en itch.io':'Día Cero: El Colapso cover published on itch.io',
'Lucas Garcia Giobellina — Diseño de niveles y entornos':'Lucas Garcia Giobellina — Level and Environment Design',
'Lucas Garcia Giobellina — Diseño y Desarrollo de Videojuegos':'Lucas Garcia Giobellina — Game Design and Development',
'Sobre mí — Lucas Garcia Giobellina':'About me — Lucas Garcia Giobellina',
'Lucas Garcia Giobellina — Niveles y entornos':'Lucas Garcia Giobellina — Levels and Environments',
'Portfolio de Lucas Garcia Giobellina, estudiante de Diseño y Desarrollo de Videojuegos orientado al diseño de niveles y entornos con Unity y Unreal Engine.':'Lucas Garcia Giobellina’s portfolio: a Game Design and Development student focusing on level and environment design with Unity and Unreal Engine.',
'Portfolio de Lucas Garcia Giobellina, estudiante universitario de Diseño y Desarrollo de Videojuegos. Explora cuatro proyectos y juega en itch.io.':'Lucas Garcia Giobellina’s portfolio: a Game Design and Development student. Explore my projects and play on itch.io.',
'Diseño de niveles y entornos, proyectos en Unity y Unreal Engine y trabajos 2D/3D.':'Level and environment design, Unity and Unreal Engine projects, and 2D/3D work.'
};
function translate(text) {
 if (translations[text]) return translations[text];
 const rules = [/^Diseño pico vista(\d+)$/, /^Proceso Lego(\d+)$/, /^Lego Vista(\d+)$/, /^Diseño torre medieval(\d+)$/, /^Casa Medieval(\d+)$/];
 const names = ['Pickaxe design – view ', 'LEGO modelling process ', 'LEGO view ', 'Medieval tower design ', 'Medieval house '];
 for(let i=0;i<rules.length;i++){const m=text.match(rules[i]);if(m)return names[i]+m[1];}
 if(text.startsWith('Ampliar ')) return 'Enlarge '+translate(text.slice(8));
 if(text.startsWith('Ver proyecto ')) return 'View project '+text.slice(13);
 if(text.includes(': modelado 3D en Blender')) return translate(text.split(':')[0])+': 3D modelling in Blender';
 return text.replace(': imagen publicada en itch.io', ': image published on itch.io').replace(/, imagen (\d+) publicada en itch.io/, ', image $1 published on itch.io');
}
const originals=new WeakMap();
const attrs=new WeakMap();
let language='es';
try { if(localStorage.getItem('portfolio-language')==='en-GB')language='en-GB'; } catch(_) {}
function apply(root=document){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  if(node.parentElement?.closest('script,style,[data-language-picker]'))continue;
  if(!originals.has(node))originals.set(node,node.nodeValue);
  const original=originals.get(node);const key=original.trim();
  const value=language==='es'?original:original.replace(key,translate(key));
  if(node.nodeValue!==value)node.nodeValue=value;
 }
 const elements=root.querySelectorAll?root.querySelectorAll('[alt],[aria-label],[data-title],meta[name="description"],meta[property="og:title"],meta[property="og:description"]'):[];
 elements.forEach(el=>{if(el.closest('[data-language-picker]'))return;let saved=attrs.get(el);if(!saved){saved={};for(const a of ['alt','aria-label','data-title','content'])if(el.hasAttribute(a))saved[a]=el.getAttribute(a);attrs.set(el,saved);}for(const [a,v]of Object.entries(saved)){const next=language==='es'?v:translate(v);if(el.getAttribute(a)!==next)el.setAttribute(a,next);}});
 document.documentElement.lang=language;
 document.querySelectorAll('[data-language-picker] button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
}
const host=document.querySelector('.header-right');
if(host){
 const picker=document.createElement('div');picker.className='language-picker';picker.dataset.languagePicker='';picker.setAttribute('role','group');picker.setAttribute('aria-label','Idioma / Language');
 picker.innerHTML="<button type=\"button\" class=\"language-flag\" data-language=\"es\" aria-label=\"Español\" title=\"Español\" aria-pressed=\"false\"><svg viewBox=\"0 0 36 36\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#AA151B\" d=\"M0 0h36v36H0z\"/><path fill=\"#F1BF00\" d=\"M0 9h36v18H0z\"/></svg></button><button type=\"button\" class=\"language-flag\" data-language=\"en-GB\" aria-label=\"English (UK)\" title=\"English (UK)\" aria-pressed=\"false\"><svg viewBox=\"0 0 36 36\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#012169\" d=\"M0 0h36v36H0z\"/><path stroke=\"#fff\" stroke-width=\"8\" d=\"m0 0 36 36M36 0 0 36\"/><path stroke=\"#C8102E\" stroke-width=\"3\" d=\"m0 0 36 36M36 0 0 36\"/><path stroke=\"#fff\" stroke-width=\"12\" d=\"M18 0v36M0 18h36\"/><path stroke=\"#C8102E\" stroke-width=\"7\" d=\"M18 0v36M0 18h36\"/></svg></button>";
 host.append(picker);
 picker.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{language=button.dataset.language;try{localStorage.setItem('portfolio-language',language);}catch(_){}apply();}));
}
let queued=false;
const observer=new MutationObserver(records=>{if(records.some(r=>r.type==='childList'||r.type==='characterData')&&!queued){queued=true;queueMicrotask(()=>{queued=false;observer.disconnect();apply();observer.observe(document,{subtree:true,childList:true,characterData:true});});}});
apply();observer.observe(document,{subtree:true,childList:true,characterData:true});
})();
