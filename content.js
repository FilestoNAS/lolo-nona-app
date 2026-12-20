/* LOLO & NONA v0.6 — ontdekkingsvoorwerpen per leerwereld op het eiland.
   Elke tekst staat in de volgorde: [Nederlands, Frans, Engels]. */

/* Het voorwerp waar de camera bij aankomst op inzoomt. Het kind tikt erop om te starten.
   anim: bounce | wiggle | float | sway | spin */
const DISCOVERIES={
 colors:  {emoji:'🍄',anim:'bounce',name:['de paddenstoel','le champignon','the mushroom']},
 numbers: {emoji:'🐞',anim:'wiggle',name:['het lieveheersbeestje','la coccinelle','the ladybird']},
 animals: {emoji:'🦜',anim:'sway',  name:['de papegaai','le perroquet','the parrot']},
 compare: {emoji:'🐘',anim:'bounce',name:['de olifant','l’éléphant','the elephant']},
 food:    {emoji:'🍓',anim:'wiggle',name:['de aardbei','la fraise','the strawberry']},
 feelings:{emoji:'🌞',anim:'spin',  name:['het zonnetje','le petit soleil','the little sun']},
 letters: {emoji:'📖',anim:'float', name:['het boek','le livre','the book']},
 music:   {emoji:'🥁',anim:'bounce',name:['de trommel','le tambour','the drum']},
 memory:  {emoji:'🎁',anim:'wiggle',name:['het cadeautje','le cadeau','the present']},
 logic:   {emoji:'🧩',anim:'sway',  name:['het puzzelstukje','la pièce de puzzle','the puzzle piece']},
 everyday:{emoji:'☂️',anim:'float', name:['de paraplu','le parapluie','the umbrella']},
 seasons: {emoji:'🌈',anim:'float', name:['de regenboog','l’arc-en-ciel','the rainbow']}
};
/* De activiteiten zelf staan sinds v0.6 in js/activities.js (5 per wereld, 2 niveaus). */
