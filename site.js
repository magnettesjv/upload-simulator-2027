{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Journal : uniquement ce qui est noté dans TASKS.md et la fiche du Publieur
const versions=[
 {v:'3.0.1',d:'10/12/2026',t:['Le logiciel ne se fige plus quand un service extérieur met du temps à répondre.']},
 {v:'3.0.0',d:'10/12/2026',n:'Luna',t:['Nouveau look façon Windows XP sur tout le logiciel : fenêtre à barre de titre bleue, boîtes Profil et Tâches, voyant EN LIGNE.','Le moteur, les données et les envois ne changent pas.']},
 {v:'2.9.1',d:'09/12/2026',t:['Un post refusé par Instagram passe tout de suite en « échec ».','Nouvelle alerte rouge « Pas publié » sur la vue d\'ensemble.']},
 {v:'2.9.0',d:'09/12/2026',t:['Carrousels Instagram : de 2 à 10 photos ou vidéos, dans l\'ordre que tu choisis.','Plus de double envoi après une coupure du relais.','Une légende peut partir sans titre.']},
 {v:'2.8.0',d:'07/12/2026',t:['« Supprimer de la plateforme » : efface un post Instagram depuis le logiciel.','Stories Instagram, en photo ou en vidéo.']},
 {v:'2.7.2',d:'03/12/2026',t:['Le planificateur ne s\'arrête plus sur une vidéo supprimée de YouTube.','Le logiciel note un signe de vie chaque minute et explique seul ses arrêts.']},
 {v:'2.7.1',d:'24/11/2026',t:['Carrousel TikTok : les photos sans numéro sont ignorées.']},
 {v:'2.7.0',d:'23/11/2026',t:['Carrousels photo TikTok, sans musique ajoutée.','Les hashtags d\'un carrousel vont sur une ligne à part.']},
 {v:'2.6.0',d:'23/11/2026',t:['Fermer la fenêtre la cache : les envois continuent.','Lancement avec Windows, au choix.','Alerte « Brouillon jamais envoyé ».']},
 {v:'—',d:'11/11/2026',t:['Interrupteur ON / OFF du moteur.','Écran « Bugs » : chaque problème a son compte rendu.','Un seul moteur à la fois, même si on relance le logiciel.','5 hashtags au plus par réseau.']},
 {v:'2.5.0',d:'10/11/2026',t:['Fiche d\'un post : un clic pour voir et changer son texte.','Guide « Connecter tes comptes » au premier lancement.']},
 {v:'2.4.0',d:'10/11/2026',t:['Un texte différent pour chaque réseau.','Bouton « Changer l\'heure » sur un post programmé.','Comptes rangés par réseau.']},
 {v:'2.3.0',d:'10/11/2026',t:['Écran Stats et heures refait : vues, meilleures heures, revenus YouTube.']},
 {v:'2.2.3',d:'10/11/2026',t:['Relais en ligne : les Reels programmés sortent PC éteint.','Réponses automatiques en DM sur un mot-clé.','Écran Comptes avec photo, bio et abonnés.']},
 {v:'2.2.0',d:'09/11/2026',t:['Instagram sans Page Facebook.']},
 {v:'2.1.0',d:'07/11/2026',t:['Un lien de connexion à copier, pour connecter un compte depuis n\'importe quel navigateur.']},
 {v:'2.0.0',d:'07/11/2026',t:['Premiers branchements de TikTok, Instagram et Facebook, à côté de YouTube.']},
 {v:'1.0',d:'06/11/2026',t:['Première version : YouTube, programmation et statistiques.']}
];
const slug=v=>'v'+v.replace(/\./g,'-');
const nets=[
 ['YouTube','Vidéos, Shorts, miniature, titre, description, tags','Oui, YouTube publie à l\'heure','ok','Vérifié en vrai'],
 ['Instagram','Reels, stories, carrousels, réponses en DM','Oui pour les Reels. Stories et carrousels : PC allumé','ok','Vérifié en vrai'],
 ['TikTok','Vidéos et carrousels photo','Non, PC allumé','wait','En attente de validation par TikTok']
];
const feats=[
 ['Publier',[['Un post pour plusieurs réseaux et plusieurs comptes, avec un texte par réseau','ok'],['Publier tout de suite ou à l\'heure choisie','ok'],['Fichier d\'origine envoyé tel quel, sans recompression par le logiciel','ok'],['Changer l\'heure ou le texte d\'un post déjà programmé','ok']]],
 ['Instagram',[['Reels programmés publiés même PC éteint, par le relais en ligne','ok'],['Réponse automatique en DM quand quelqu\'un commente un mot-clé','ok'],['Supprimer un post Instagram depuis le logiciel','ok'],['Stories photo et vidéo','new'],['Carrousels de 2 à 10 photos ou vidéos','new']]],
 ['TikTok',[['Réglages à chaque post : qui peut voir, commentaires, duos, collages, contenu commercial. Rien n\'est coché d\'avance','ok'],['Carrousels photo, sans musique ajoutée','ok'],['Publication publique : quand TikTok aura validé le logiciel','wait']]],
 ['Suivre',[['Vues, j\'aime et partages de tes posts','ok'],['Les meilleures heures pour publier','ok'],['Revenus YouTube lus chez YouTube','ok'],['Alertes : post pas publié, brouillon oublié, compte à reconnecter','ok'],['Journal des bugs, avec la cause et ce qui a été fait','ok']]]
];
const faq=[
 ['Le logiciel me demande-t-il mon mot de passe ?','Non. Tu te connectes sur la page officielle de chaque réseau (Google, Instagram, TikTok). Le logiciel garde seulement le jeton de connexion, sur ton ordinateur.'],
 ['Mes vidéos sont-elles recompressées ?','Le logiciel envoie ton fichier d\'origine, sans le recompresser. Chaque réseau peut ensuite le recompresser de son côté : aucun logiciel ne peut l\'empêcher.'],
 ['Dois-je laisser mon PC allumé ?','Pas pour les vidéos YouTube et les Reels Instagram programmés. Pour les stories, les carrousels et TikTok, le PC doit être allumé à l\'heure de sortie.'],
 ['Sur quel ordinateur ?','Windows. Il n\'y a pas de version Mac ni téléphone pour l\'instant.'],
 ['Où vont mes données ?','Sur ton ordinateur. Seul le relais en ligne (Cloudflare) garde le temps nécessaire ce qu\'il faut pour publier tes Reels PC éteint. Tout est expliqué dans la politique de confidentialité.']
];
const tag=s=>s==='ok'?'<span class="tag ok">vérifiée en vrai</span>':s==='new'?'<span class="tag new">nouveau</span>':'<span class="tag wait">en attente</span>';
const $=id=>document.getElementById(id);
const L=versions[0];
if($('last'))$('last').innerHTML='<b>Nouvelle version : '+esc(L.v)+' du '+esc(L.d)+'</b>'+esc(L.t[0])+' <a href="journal.html#'+slug(L.v)+'">Voir le journal</a>';
if($('nets'))$('nets').innerHTML=nets.map(n=>'<tr><td data-l="Réseau"><b>'+esc(n[0])+'</b></td><td data-l="Ce que tu publies">'+esc(n[1])+'</td><td data-l="PC éteint">'+esc(n[2])+'</td><td data-l="État"><span class="tag '+n[3]+'">'+esc(n[4])+'</span></td></tr>').join('');
if($('feats'))$('feats').innerHTML=feats.map(g=>'<div class="pane"><h3>'+esc(g[0])+'</h3><div class="in"><ul>'+g[1].map(f=>'<li>'+esc(f[0])+' '+tag(f[1])+'</li>').join('')+'</ul></div></div>').join('');
const numbered=versions.filter(x=>x.v!=='—');
if($('facts'))$('facts').innerHTML=[
 ['06/11/2026','première version'],[L.v,'version actuelle'],[String(numbered.length),'versions dans ce journal'],['511','tests automatiques dans la 3.0.1']
].map(f=>'<div class="fact"><b>'+esc(f[0])+'</b>'+esc(f[1])+'</div>').join('');
if($('vers'))$('vers').innerHTML=versions.map(x=>{const id=x.v==='—'?'maj-'+x.d.replace(/\//g,'-'):slug(x.v);return '<article class="ver" id="'+id+'"><div><span class="v">'+(x.v==='—'?'Mise à jour':esc(x.v))+(x.n?' « '+esc(x.n)+' »':'')+'</span><time>'+esc(x.d)+'</time><button class="btn copy" data-id="'+id+'">Copier le lien</button></div><ul>'+x.t.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></article>'}).join('');
if($('faq'))$('faq').innerHTML=faq.map(q=>'<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>').join('');
// copier le lien d'une version (pour un post X)
$('vers')&&$('vers').addEventListener('click',async e=>{const b=e.target.closest('.copy');if(!b)return;const url='https://magnettesjv.github.io/upload-simulator-2027/journal.html#'+b.dataset.id;try{await navigator.clipboard.writeText(url);b.textContent='Lien copié'}catch(_){b.textContent=url}setTimeout(()=>b.textContent='Copier le lien',2500)});
// inscription : la maquette ne fait rien partir
$('f')&&$('f').addEventListener('submit',e=>{e.preventDefault();const m=document.getElementById('mail'),o=document.getElementById('out');if(!m.value||!m.checkValidity()){o.textContent='Écris une adresse mail valide.';m.focus();return}const sub=encodeURIComponent('Nouveautés Upload Simulator 2027');const body=encodeURIComponent('Bonjour,\n\nJe veux recevoir les nouveautés d\'Upload Simulator 2027 à cette adresse : '+m.value+'\n');location.href='mailto:magnettespro@gmail.com?subject='+sub+'&body='+body;o.textContent='Ton logiciel de mail s\'ouvre avec le message prêt : il ne reste qu\'à l\'envoyer. Rien n\'est enregistré sur ce site.'});
}
