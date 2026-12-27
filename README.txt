OPUS 2.1 — Studio éditorial
=================================
Application web statique, sans dépendance, conçue pour smartphone, tablette
(portrait et paysage) et ordinateur. Données locales uniquement.

INSTALLATION
Décompressez l'archive ; créez un dépôt GitHub nommé opus.
Déposez le CONTENU du dossier opus à la racine (index.html, style.css,
seed.js, app.js, sw.js, manifest.webmanifest, icons/).
Dans Settings > Pages, choisissez Deploy from a branch, main, / (root).
Ouvrez l'adresse HTTPS obtenue dans Chrome ; menu > Installer l'application
ou Ajouter à l'écran d'accueil. Premier chargement en ligne nécessaire.
En local sur ordinateur : python -m http.server 8000, depuis ce dossier,
puis http://localhost:8000. Un double-clic direct sur le HTML ne garantit pas
le stockage ou l'installation PWA.

IMPORTER LE PROGRAMME PERSONNEL (FICHIER SÉPARÉ)
Le code public démarre volontairement avec une base vide afin de protéger
les contenus et projets non publiés. Dans Données > Ajouter / fusionner un JSON, sélectionnez
Opus_Donnees_initiales.json, fourni séparément, puis confirmez.
Cette sauvegarde contient 43 publications principales et un épisode 0 bonus :
- Le Nouvel An : 1
- L'histoire à échelle humaine : 5
- Généalogie des partis : 3
- Anatomie d'une vie : 32 + le pilote facultatif
- Généalogie et IA : 2 (mise en garde, puis test pratique)
Les fiches reprennent les titres du guide de tournage du 23 décembre 2026,
des résumés, des idées de plans et des références à vérifier. Les trois titres
politiques sont des intitulés de travail d'après les sujets envisagés.
L'ordre de départ est proposé (Nouvel An, Histoire à échelle humaine,
Généalogie des partis, Généalogie et IA, Anatomie d'une vie), et modifiable. Aucun statut,
date de publication ni statistique n'a été inventé : tout est à confirmer.
NE PAS DÉPOSER CE JSON NI VOS SAUVEGARDES DANS UN DÉPÔT GITHUB PUBLIC.

FONCTIONS
- Accueil : volumes, prochain calendrier, avancement des séries.
- Fiches épisodes : série/chapitre/numéro, statut, durée, format, plateformes,
  scénario, accroche, voix off, facecam, plans, références, fichiers/liens,
  légende, hashtags, notes et précautions, dates et URL publiée.
- 10 éléments de checklist de production ; tableau en sept colonnes.
- Planning : ordre modifiable, prévisualisation et application d'un rythme
  (par exemple une publication tous les sept jours). Les dates existantes
  sont conservées par défaut ; les publications déjà marquées publiées ne
  sont jamais replanifiées. Bonus exclus par défaut.
- Calendrier mensuel ; export ICS d'événements à la journée (heure indicative
  dans la description), CSV des fiches, impression PDF d'une fiche.
- Statistiques Instagram et TikTok à saisir manuellement (vues,
  likes, commentaires, partages, enregistrements), pas de connexion aux comptes.
- Séries personnalisées, création, modification et suppression des épisodes.
- Sauvegarde JSON complète et restauration après confirmation.

STOCKAGE
La base texte est enregistrée dans localStorage avec une clé propre à
Opus. Elle ne contient pas les fichiers multimédias : référencez-les
par nom ou lien pour ne pas encombrer la tablette et conservez-les séparément.
Les données sont associées à l'origine web et au profil Chrome. Pas de
synchronisation automatique. Sauvegardez régulièrement la bibliothèque et
n'éditez pas simultanément dans plusieurs onglets. Une restauration remplace
les données ; exportez les données existantes avant d'importer.
Les liens externes nécessitent Internet.

VALIDATION
Tests de logique et de structure : 41+1 fiches, filtres, planning hebdomadaire,
conservation des dates, validation JSON et génération des vues/formulaires.
L'installation réelle sur Chrome Android reste à vérifier.

NOUVEAUTÉS V2 — OPUS
- Nouveau nom et icône carnet de production.
- Import additif dans Données > Ajouter / fusionner un JSON.
  Les séries sont rapprochées par nom, les épisodes par titre et série ;
  les correspondances sont ignorées pour préserver les fiches existantes.
  Un identifiant en conflit avec un autre titre crée une fiche distincte.
  Un aperçu du nombre d'éléments ajoutés/ignorés est confirmé avant écriture.
  Les nouveaux épisodes sont ajoutés à la fin ; les numéros et l'ordre
  peuvent être ajustés ensuite. Les titres modifiés peuvent créer des doublons :
  vérifier les fiches après fusion. « Restaurer (remplacer) » reste accessible.
- Cache hors connexion isolé par adresse d'installation.
- Compatibilité des sauvegardes Editorialia v1 (structure version 1) et
  maintien de la clé de stockage locale précédente. Si Editorialia est déjà
  publiée, déposez les fichiers v2 dans son dépôt existant et sauvegardez au
  préalable ; rechargez si nécessaire, ou réinstallez l'icône PWA.
- Le programme personnel est fourni séparément ; ne pas le rendre public.

NOUVEAUTÉS 2.1
- Le programme personnel contient désormais 40 fiches avec script ou trame,
  parmi les 44 fiches (43 publications principales + pilote bonus).
  Les textes retrouvés partiellement sont explicitement reconstitués ;
  les trames du guide de tournage ne sont pas des scripts oraux définitifs.
  Quatre épisodes dont aucun brouillon rédigé n'a été retrouvé restent à écrire.
- Dans Données > Compléter les champs vides (JSON), choisir le programme
  privé actualisé. L'aperçu indique les fiches ajoutées et complétées.
  Les champs de texte déjà renseignés ne sont jamais modifiés. Les dates,
  étapes, checklists, statistiques et ordre des fiches existantes sont conservés.
  Le rapprochement se fait par série et titre ; contrôler les doublons en cas
  de renommage. Ne pas utiliser « Restaurer (remplacer) » pour enrichir une
  base où des modifications personnelles ont été effectuées.
- Filtre Script / trame dans le catalogue et indication sur chaque fiche.
- Les précédentes sauvegardes JSON restent compatibles.
