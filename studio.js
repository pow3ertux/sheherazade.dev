const apps=[
 ['bocal','Bocal','Cuisine','Un coup d’œil dans ta réserve, des menus pour la semaine et la liste des courses qui se remplit au fil des repas.','Prévois tes repas à partir de ce que tu as déjà. Bocal ajoute les ingrédients manquants à tes courses. Une fois le plat cuisiné, confirme pour mettre ta réserve à jour.',''],
 ['passe-la-vague','Passe la vague','Habitudes','Un carnet privé pour suivre une habitude que tu veux réduire ou arrêter, à ton rythme.','Note tes envies et tes écarts, prépare un plan pour les moments difficiles et retrouve ton parcours jour par jour. Tes notes restent sur ton téléphone.',''],
 ['planetsnake','PlanetSnake','Arcade','Attrape les fruits roses, évite ta queue et fais le tour de la Terre. Jusqu’où iras-tu ?','Maintiens le doigt à gauche ou à droite de la planète pour tourner. Ton meilleur score reste sur ton téléphone.','planetsnake'],
 ['ville-mystere','Ville mystère','Géographie','Une ville de France, six essais. Chaque flèche te rapproche de la réponse du jour.','Commence par une ville que tu connais. Suis ensuite la distance et la direction indiquées. Retrouve aussi les défis passés et les parties libres.','villemystere'],
 ['panne-seche','Panne sèche','Course','Les rouges te collent au pare-chocs. Attrape les bidons avant eux pour rester en course.','Choisis la couleur de ta voiture et lance un niveau ou une course libre. Un bidon remplit 30 % de ton réservoir.','pile_up'],
 ['faience','Faïence','Logique','Une grille, quelques chiffres et un motif qui se révèle carreau par carreau.','Noircis les cases en suivant les indices de chaque ligne et colonne. Pose les carreaux terminés pour composer tes murs.','faience'],
 ['souffleur','Souffleur','Vidéo','Regarde l’objectif. Ton texte défile juste à côté pendant que tu te filmes.','Écris ton texte ou essaie un exemple. Règle la vitesse de défilement et la taille des lettres avant de filmer. Les vidéos restent sur ton téléphone.','souffleur']
]
const $=s=>document.querySelector(s)
const detail=$('#detail')
const defaultExtras=$('.extras p').textContent
const total=$('#total')
const presentation=$('#presentation')
if(total)total.textContent=String(apps.length).padStart(2,'0')
let selected=0
function select(i){
 selected=(i+apps.length)%apps.length
 const [id,name,kind,desc,more,play]=apps[selected]
 $('.hero').dataset.key=id
 $('#icon').src='images/catalogue/'+id+'.png'
 $('#name').textContent=name
 $('#kind').textContent=kind
 $('#description').textContent=desc
 $('#num').textContent=String(selected+1).padStart(2,'0')
 $('#detailKind').textContent=kind+' · Android'
 $('#detailName').textContent=name
 $('#detailText').textContent=more
 const bocal=id==='bocal'
 const vague=id==='passe-la-vague'
 $('#soon').hidden=Boolean(play)
 $('#soon').textContent=vague?'En cours d’examen sur Google Play':'Bientôt sur Google Play'
 $('#menusView').hidden=$('#coursesView').hidden=!bocal
 $('#homeView').textContent=bocal?'Réserve':'Accueil'
 $('#supportView').textContent=bocal?'Bilan':vague?'Historique':'Soutien'
 if(presentation)presentation.hidden=!vague
 detail.classList.toggle('bocal',bocal)
 $('.extras p').textContent=bocal?
  'Sans compte ni publicité. Tes données restent sur ton téléphone. Disponible en six langues.'+(play?'':' Bientôt sur Google Play.'):
  vague?'Gratuite, sans compte et sans publicité. La version Android est en cours d’examen pour la France.':defaultExtras
 $('#screen').alt='Écran de '+name
 $('#privacy').href=id+'/confidentialite/index.html'
 $('#feedback').href='mailto:support@sheherazade.dev?subject='+encodeURIComponent('Une idée pour '+name)
 for(const link of [$('#play'),$('#store')]){
  link.hidden=!play
  if(play)link.href='https://play.google.com/store/apps/details?id=dev.sheherazade.'+play
  else link.removeAttribute('href')
 }
 Array.from($('#choices').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===selected))
}
const views={app:$('#homeView'),menus:$('#menusView'),courses:$('#coursesView'),don:$('#supportView')}
function displayShot(view){
 const [id,name]=apps[selected]
 const image=id==='passe-la-vague'&&view==='don'?'historique':view
 $('#screen').src='images/catalogue/'+id+'-'+image+'.png'
 $('#screen').alt=name+' · '+views[view].textContent
 for(const [key,button] of Object.entries(views))button.setAttribute('aria-pressed',String(key===view))
}
for(const [key,button] of Object.entries(views))button.onclick=()=>displayShot(key)
const openDetail=()=>{
 displayShot('app')
 detail.showModal()
 detail.scrollTop=0
}
apps.forEach(([id,name,kind],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img width="58" height="58" alt="" src="images/catalogue/'+id+'.png"><span><strong>'+name+'</strong><small>'+kind+'</small></span>'
 b.onclick=()=>{
  if(i===selected){openDetail();return}
  select(i)
  if($('.hero').getBoundingClientRect().top<0)$('.hero').scrollIntoView({block:'start'})
 }
 $('#choices').append(b)
})
$('#prev').onclick=()=>select(selected-1)
$('#next').onclick=()=>select(selected+1)
$('#preview').onclick=openDetail
$('.close').onclick=()=>detail.close()
detail.onclick=e=>{if(e.target===detail)detail.close()}
document.addEventListener('keydown',e=>{
 if(detail.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')select(selected+(e.key==='ArrowRight'?1:-1))
})
let x,y
$('.hero').addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
$('.hero').addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)select(selected+(dx<0?1:-1))
},{passive:true})
select(Math.max(0,apps.findIndex(a=>a[0]===location.hash.slice(1))))
