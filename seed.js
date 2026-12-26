'use strict';
const CHECKS=[
['research','Sujet et recherches réunis'],['sources','Sources, cotes et faits vérifiés'],['privacy','Droits et données privées vérifiés'],['script','Scénario / texte finalisé'],['visuals','Visuels et documents préparés'],['record','Voix off / facecam enregistrée si nécessaire'],['edit','Carrousel ou montage finalisé'],['proof','Relecture, sous-titres et crédits'],['caption','Légende et hashtags prêts'],['schedule','Date et heure confirmées']
];
const STATUSES=['Idée','Recherche','Écriture','Création / tournage','Montage','Prêt à publier','Publié'];
const seriesDefaults=[];
function blankEpisode(id,series,title,order){return {id,series,title,number:'',chapter:'',order,bonus:false,status:'Idée',format:'À définir',platforms:['Instagram','TikTok'],date:'',time:'',publishedDate:'',duration:'',hook:'',summary:'',script:'',shots:'',sources:'',assets:'',caption:'',hashtags:'',notes:'',publicationUrl:'',checks:{},stats:{instagram:{},tiktok:{}},updated:'',created:''}}
function initialEditorial(){return {version:1,series:[],episodes:[]}}
if(typeof module!=='undefined')module.exports={CHECKS,STATUSES,seriesDefaults,blankEpisode,initialEditorial};
