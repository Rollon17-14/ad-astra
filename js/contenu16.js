/* ============================================================
   CERTIFICATION ELEX — le cours complet (livret Ad astra)
   S'ajoute à PARTIE_ELEX (contenu14.js) :
   - une partie « Le cours complet » : le livret PDF (langue et
     civilisation, niveau 1 puis niveau 2, exercices, corrigé) ;
   - les deux sujets blancs du livret, en version interactive :
     Vestibulum 5 (Phaethon) et Ianua 5 (la mort de César).
   Les questions sont écrites [énoncé, [choix], rang de la bonne
   réponse] ; la place de la bonne réponse est répartie entre A-D.
   ============================================================ */
(function () {
  if (!window.PARTIE_ELEX) return;
  const lien = (id, t) => `<a href="#${id}">${t}</a>`;
  const CIBLES = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2, 1, 3, 3, 1, 2, 0];
  let rang = 0;
  const tourner = ([q, choix, bon, expl]) => { const d = (bon - CIBLES[rang++ % CIBLES.length] + choix.length * 4) % choix.length; return { q, choix: choix.map((x, k) => choix[(k + d) % choix.length]), bon: (bon - d + choix.length) % choix.length, expl: expl || "" }; };
  const SECT = ["I. Morphologie", "II. Syntaxe", "III. Compréhension et vocabulaire", "IV. Civilisation"];
  const texte = lignes => `<ol>${lignes.map(l => `<li lang="la">${l}</li>`).join("")}</ol>`;
  const sujet = (titre, intro, lignes, vocab, m, s, c, v) => ({ t: "examen", titre, intro, texte: texte(lignes), voc: vocab, duree: 45,
    sections: [m, s, c, v].map((l, k) => ({ titre: SECT[k], questions: l.map(tourner) })) });
  const PDF = "elex/ad-astra-preparer-elex.pdf";

  /* ================= LE COURS COMPLET ================= */
  const cours = { id: "c84", borne: "Livret", genre: "Cours,", titre: "Le livret Ad astra : préparer l'ELEX de A à Z", resume: "Tout le cours en un livret : la langue et la civilisation, niveau 1 puis niveau 2, avec exercices et corrigé",
    etapes: [
      { t: "lecon", titre: "Ce que contient le livret",
        texte: `<p>Le livret reprend <strong>point par point le programme officiel</strong> de l'ELEX (Euroclassica, 2026). Chaque chapitre propose une leçon courte, des encadrés « À retenir », « Attention » et « Piège ELEX », puis des exercices dans le format de l'épreuve. Le <strong>corrigé</strong> de tous les exercices est à la fin.</p>
<div class="tab-wrap"><table class="donnees"><caption>La progression du livret</caption><thead><tr><th>Partie</th><th>Chapitres</th><th>Contenu</th></tr></thead><tbody>
<tr><th>0. Découvrir l'ELEX</th><td>0</td><td>le déroulement de l'épreuve, les quatre blocs de questions, la méthode du QCM</td></tr>
<tr><th>1. Vestibulum : la langue</th><td>I à VIII</td><td>les cas et l'ordre des mots, les trois premières déclinaisons, les adjectifs, les pronoms et les nombres, le présent, l'imparfait, le parfait, l'impératif, l'infinitif, les emplois des cas</td></tr>
<tr><th>2. Vestibulum : la civilisation</th><td>IX à XII</td><td>les dieux et leurs noms grecs, Énée, Romulus et Rémus, les Sabines, les Vestales, les édifices ; un sujet blanc (Phaethon)</td></tr>
<tr><th>3. Ianua : la langue</th><td>XIII à XXIII</td><td>les 4e et 5e déclinaisons, les degrés de l'adjectif, les pronoms, le futur et le perfectum, le passif et les déponents, les verbes irréguliers, le subjonctif, les participes et l'ablatif absolu, les infinitifs, le gérondif et l'adjectif verbal, les figures de style</td></tr>
<tr><th>4. Ianua : la civilisation</th><td>XXIV à XXIX</td><td>la vie privée, les institutions, les forums et le Capitole, l'histoire de Rome de 753 à 476, l'extension de l'Empire, les auteurs latins et l'étymologie ; un sujet blanc (la mort de César)</td></tr>
<tr><th>Annexes</th><td>A, B</td><td>les tableaux de déclinaison et de conjugaison, le vocabulaire de base exigé au niveau Ianua, traduit, et le corrigé</td></tr>
</tbody></table></div>
<p class="actions"><a class="btn" href="${PDF}" target="_blank" rel="noopener">Ouvrir le livret (PDF, 93 pages)</a></p>
<p class="muet">Tu peux le lire à l'écran ou l'imprimer : dans les exercices, on répond sur les lignes pointillées ou en cochant les cases.</p>` },
      { t: "lecon", titre: "Comment travailler avec le livret et le site",
        texte: `<ol><li><strong>Une leçon à la fois.</strong> Lis le chapitre du livret, puis fais ses exercices sans regarder le corrigé. Corrige-toi ensuite avec l'annexe.</li>
<li><strong>Le niveau 1 d'abord.</strong> Les chapitres I à XII suffisent pour le <em>Vestibulum</em>. Le niveau <em>Ianua</em> demande tout le niveau 1, plus les chapitres XIII à XXIX.</li>
<li><strong>Le vocabulaire de base.</strong> Au niveau <em>Ianua</em>, ces mots ne sont pas traduits dans le sujet : apprends l'annexe B, une colonne par semaine. Le site propose aussi ${lien("c70", "une page pour s'entraîner sur cette liste")}.</li>
<li><strong>Les sujets en conditions réelles.</strong> Les deux sujets blancs du livret existent aussi sur le site, avec correction automatique : ${lien("c85", "Vestibulum, sujet 5 : Phaethon")} et ${lien("c86", "Ianua, sujet 5 : la mort de César")}. Fais-les en 45 minutes, sans dictionnaire.</li>
<li><strong>Puis les autres sujets du site</strong> : les sujets officiels des années précédentes et les sujets d'entraînement de ${lien("c63", "Vestibulum")} et de ${lien("c68", "Ianua")}.</li></ol>` }
    ] };

  /* ================= LES DEUX SUJETS BLANCS DU LIVRET ================= */
  const avant = (txt) => ({ t: "lecon", titre: "Avant de commencer", texte: txt });
  const vSujet5 = { id: "c85", borne: "Sujet 5", genre: "Vestibulum,", titre: "Sujet d'entraînement 5 : Phaethon", resume: "Le sujet blanc du livret : un récit adapté d'Ovide, 40 questions en 45 minutes",
    etapes: [
      avant(`<p>C'est le sujet blanc du niveau 1 du ${lien("c84", "livret ELEX")}, en version interactive. Le texte est adapté des <em>Métamorphoses</em> d'Ovide (livre II) ; tout le vocabulaire est donné, comme au niveau <em>Vestibulum</em>.</p><p>Lis le texte en entier avant de répondre. Les nombres entre parenthèses renvoient aux lignes. Tu ne vois la correction qu'après avoir rendu ta copie.</p>`),
      sujet("Phaethon et currus Solis", "Phaethon, fils du Soleil et de Clymène, veut prouver à son ami Épaphos qu’il est bien le fils d’un dieu.",
      ["Phaethon filius Solis et Clymenes erat. Olim Epaphus, amicus superbus,", "puero dixit : « Non es filius dei ; mater tua fabulas narrat. »", "Phaethon iratus ad regiam patris properavit. Ibi Sol in solio", "sedebat ; Dies, Menses, Anni circum deum stabant. Puer patrem", "salutavit et clamavit : « O pater, da mihi signum amoris tui ! »", "Sol filio respondit : « Meus filius es ; pete donum, et tibi do. »", "Statim puer currum patris et equos alatos petivit. Sol diu filium", "monebat : « Via caeli ardua et longa est ; equi mei ferociter currunt ;", "tu autem mortalis es. » Sed Phaethon consilia patris non audivit.", "Itaque Sol misero filio habenas dedit. Equi celeriter per caelum", "currebant ; mox puer viam non videbat. Currus nunc ad astra", "ascendebat, nunc ad terram descendebat ; silvae et montes ardebant.", "Tum Terra Iovem imploravit. Iuppiter fulmen in puerum iecit ;", "Phaethon in Eridanum flumen cecidit. Sorores eius diu flebant.", "Sic Phaethon poenam superbiae dedit."],
      "ad (+ acc.) : vers · alatus, a, um : ailé · amicus, i, m : l’ami · amor, amoris, m : l’amour · Annus, i, m : l’Année (personnifiée) · ardeo, es, ere, arsi, arsum : brûler · arduus, a, um : escarpé, difficile · ascendo, is, ere, ascendi, ascensum : monter · astrum, i, n : l’astre · audio, is, ire, ivi, itum : écouter · autem : or, mais · cado, is, ere, cecidi, casum : tomber · caelum, i, n : le ciel · celeriter : rapidement · circum (+ acc.) : autour de · clamo, as, are, avi, atum : crier · Clymenes : génitif de <i class=\"la\">Clymene</i>, Clymène (mère de Phaethon) · consilium, ii, n : le conseil · curro, is, ere, cucurri, cursum : courir · currus, us, m : le char · da : donne (impératif de <i class=\"la\">do</i>) · descendo, is, ere, descendi, descensum : descendre · deus, i, m : le dieu · dico, is, ere, dixi, dictum : dire · Dies, ei, m : le Jour (personnifié) · diu : longtemps · do, das, dare, dedi, datum : donner · donum, i, n : le cadeau · ego, me, mei, mihi, me : je, moi · eius : de lui, ses · Epaphus, i, m : Épaphos (fils de Jupiter) · equus, i, m : le cheval · Eridanus, i, m : l’Éridan (fleuve) · et : et · fabula, ae, f : l’histoire inventée, le conte · ferociter : sauvagement · filius, ii, m : le fils · fleo, es, ere, flevi, fletum : pleurer · flumen, fluminis, n : le fleuve · fulmen, fulminis, n : la foudre · habenae, arum, f pl. : les rênes · iacio, is, ere, ieci, iactum : lancer · ibi : là · imploro, as, are, avi, atum : supplier · in (+ acc.) : vers, contre, dans ; (+ abl.) = dans, sur · iratus, a, um : en colère · itaque : c’est pourquoi · Iuppiter, Iovis, m : Jupiter · longus, a, um : long · mater, matris, f : la mère · Mensis, is, m : le Mois (personnifié) · meus, a, um : mon · miser, misera, miserum : malheureux · moneo, es, ere, monui, monitum : avertir · mons, montis, m : la montagne · mortalis, is, e : mortel · mox : bientôt · narro, as, are, avi, atum : raconter · non : ne… pas · nunc… nunc… : tantôt… tantôt… · o : ô · olim : un jour · pater, patris, m : le père · per (+ acc.) : à travers · peto, is, ere, petivi, petitum : demander · Phaethon, Phaethontis, m : Phaethon · poena, ae, f : la punition ; <i class=\"la\">poenam dare</i> (+ gén.) = être puni (de) · propero, as, are, avi, atum : se hâter · puer, pueri, m : le jeune garçon · regia, ae, f : le palais · respondeo, es, ere, respondi, responsum : répondre · saluto, as, are, avi, atum : saluer · sed : mais · sedeo, es, ere, sedi, sessum : être assis · sic : ainsi · signum, i, n : le signe, la preuve · silva, ae, f : la forêt · Sol, Solis, m : le Soleil (le dieu) · solium, ii, n : le trône · soror, sororis, f : la sœur · statim : aussitôt · sto, as, are, steti, statum : se tenir debout · sum, es, esse, fui : être · superbia, ae, f : l’orgueil · superbus, a, um : orgueilleux · terra, ae, f : la terre ; <i class=\"la\">Terra</i> = la Terre (déesse) · tu, te, tui, tibi, te : tu, toi · tum : alors · tuus, a, um : ton · via, ae, f : la route · video, es, ere, vidi, visum : voir",
      [
        ["<i class=\"la\">erat</i> (l. 1) : quel est le temps ?", ["présent", "imparfait", "parfait", "futur"], 1],
        ["<i class=\"la\">dixit</i> (l. 2) : quelle est la forme de base ?", ["duco", "disco", "do", "dico"], 3],
        ["<i class=\"la\">puero</i> (l. 2) : quel est le cas ?", ["nominatif", "génitif", "datif", "accusatif"], 2],
        ["<i class=\"la\">patris</i> (l. 3) : quel est le nominatif singulier ?", ["pater", "patris", "patrem", "patres"], 0],
        ["<i class=\"la\">properavit</i> (l. 3) : quelle est la personne ?", ["1re personne du singulier", "2e personne du singulier", "3e personne du singulier", "3e personne du pluriel"], 2],
        ["<i class=\"la\">da</i> (l. 5) : quel est le mode ?", ["indicatif", "impératif", "infinitif", "aucun : c’est un nom"], 1],
        ["<i class=\"la\">equos</i> (l. 7) : quel est le cas ?", ["nominatif pluriel", "génitif pluriel", "accusatif pluriel", "ablatif pluriel"], 2],
        ["<i class=\"la\">audivit</i> (l. 9) : quelle est la forme du présent, à la même personne ?", ["audio", "audit", "audiunt", "audiebat"], 1],
        ["<i class=\"la\">currebant</i> (l. 11) : quel est le temps ?", ["présent", "imparfait", "parfait", "infinitif"], 1],
        ["<i class=\"la\">iecit</i> (l. 13) : quelle est la forme de base ?", ["iaceo", "iacio", "eo", "ico"], 1]],
      [
        ["<i class=\"la\">Solis</i> (l. 1) : quel est l’emploi de ce génitif ?", ["complément du nom <i class=\"la\">filius</i>", "complément de l’adjectif", "sujet", "COD"], 0],
        ["<i class=\"la\">iratus</i> (l. 3) : avec quel mot s’accorde-t-il ?", ["Phaethon (l. 3)", "regiam (l. 3)", "patris (l. 3)", "Sol (l. 3)"], 0],
        ["<i class=\"la\">ad regiam</i> (l. 3) : qu’exprime ce groupe ?", ["le lieu où l’on est", "le lieu où l’on va", "le moyen", "la cause"], 1],
        ["<i class=\"la\">in solio</i> (l. 3) : qu’exprime ce groupe ?", ["le lieu où l’on est", "le lieu où l’on va", "le temps", "l’accompagnement"], 0],
        ["<i class=\"la\">O pater</i> (l. 5) : quel est le cas de <i class=\"la\">pater</i> ?", ["nominatif", "vocatif", "accusatif", "ablatif"], 1],
        ["<i class=\"la\">mihi</i> (l. 5) : quel est l’emploi de ce datif ?", ["complément d’attribution", "complément du nom", "sujet", "complément de moyen"], 0],
        ["<i class=\"la\">filius</i> (l. 6, <i class=\"la\">Meus filius es</i>) : quelle est sa fonction ?", ["sujet", "attribut du sujet", "COD", "apostrophe"], 1],
        ["<i class=\"la\">ferociter</i> (l. 8) : quelle est la nature de ce mot ?", ["un adjectif", "un nom", "un adverbe", "un verbe"], 2],
        ["<i class=\"la\">misero</i> (l. 10) : avec quel mot s’accorde-t-il ?", ["Sol (l. 10)", "filio (l. 10)", "habenas (l. 10)", "caelum (l. 10)"], 1],
        ["<i class=\"la\">Itaque</i> (l. 10) : quelle idée ce mot introduit-il ?", ["l’opposition", "la cause", "la conséquence", "le temps"], 2]],
      [
        ["Qui est le père de Phaethon (l. 1) ?", ["Jupiter", "le Soleil", "Épaphos", "Mars"], 1],
        ["Que dit Épaphos à Phaethon (l. 2) ?", ["Ta mère est une déesse.", "Tu es le fils de Jupiter.", "Ta mère raconte des histoires inventées.", "Ton père est mort."], 2],
        ["Pourquoi Phaethon se rend-il chez son père (l. 3-5) ?", ["pour lui demander de l’argent", "pour obtenir une preuve qu’il est son fils", "pour se plaindre de sa mère", "pour lui annoncer une guerre"], 1],
        ["Qui entoure le Soleil sur son trône (l. 4) ?", ["les Muses", "les dieux de l’Olympe", "le Jour, les Mois, les Années", "les chevaux ailés"], 2],
        ["Que promet le Soleil à son fils (l. 6) ?", ["de l’emmener au ciel", "de lui donner le cadeau qu’il demandera", "de punir Épaphos", "de le rendre immortel"], 1],
        ["Que demande Phaethon (l. 7) ?", ["le char et les chevaux de son père", "le trône de son père", "la foudre de Jupiter", "un palais"], 0],
        ["Pourquoi le Soleil met-il son fils en garde (l. 8-9) ?", ["Les chevaux sont fatigués.", "La route est difficile et Phaethon est mortel.", "Le ciel est plein d’ennemis.", "Jupiter est en colère."], 1],
        ["Que se passe-t-il quand le char s’approche de la terre (l. 12) ?", ["Il pleut sur la terre.", "La nuit tombe.", "Les forêts et les montagnes brûlent.", "Les fleuves débordent."], 2],
        ["Qui demande l’aide de Jupiter (l. 13) ?", ["le Soleil", "les sœurs de Phaethon", "la Terre", "Épaphos"], 2],
        ["Quelle leçon le texte tire-t-il de l’histoire (l. 15) ?", ["Il faut obéir aux dieux de la mer.", "Phaethon est puni de son orgueil.", "Les chevaux sont dangereux.", "Il ne faut pas croire ses amis."], 1]],
      [
        ["Quel est le nom grec de Jupiter ?", ["Arès", "Hermès", "Zeus", "Héphaïstos"], 2],
        ["Quelle déesse protège le foyer et le feu sacré de Rome ?", ["Junon", "Minerve", "Diane", "Vesta"], 3],
        ["Sur quel domaine règne Neptune ?", ["les Enfers", "la mer", "le ciel", "les moissons"], 1],
        ["Quel dieu romain correspond à Dionysos ?", ["Mercure", "Bacchus", "Pluton", "Vulcain"], 1],
        ["Quel héros a fui Troie en portant son père sur ses épaules ?", ["Ulysse", "Achille", "Énée", "Romulus"], 2],
        ["Quel animal a allaité Romulus et Rémus ?", ["une chèvre", "une biche", "une louve", "une ourse"], 2],
        ["Pourquoi les Romains ont-ils enlevé les Sabines ?", ["pour obtenir une rançon", "parce que Rome manquait de femmes", "pour venger Rémus", "sur l’ordre de Jupiter"], 1],
        ["Où se déroulaient les combats de gladiateurs ?", ["au théâtre", "au cirque", "à l’amphithéâtre", "au temple"], 2],
        ["Comment appelle-t-on un immeuble collectif à plusieurs étages ?", ["domus", "villa", "insula", "atrium"], 2],
        ["Quel mot français vient de <i class=\"la\">mater</i> ?", ["maternel", "matinal", "matelas", "mâture"], 0]])
    ] };

  const iSujet5 = { id: "c86", borne: "Sujet 5", genre: "Ianua,", titre: "Sujet d'entraînement 5 : la mort de César", resume: "Le sujet blanc du livret : un texte adapté de Suétone, 40 questions en 45 minutes",
    etapes: [
      avant(`<p>C'est le sujet blanc du niveau 2 du ${lien("c84", "livret ELEX")}, en version interactive. Le texte est adapté de Suétone (<em>Vie de César</em>, 81-82 et 88). Comme à l'examen, les mots du ${lien("c70", "vocabulaire de base")} ne sont pas traduits.</p><p>Lis le texte en entier avant de répondre. Les nombres entre parenthèses renvoient aux lignes. Tu ne vois la correction qu'après avoir rendu ta copie.</p>`),
      sujet("Mors Caesaris", "Le 15 mars 44 av. J.-C., Jules César se rend à la séance du sénat, malgré les avertissements.",
      ["Idibus Martiis Caesar, quamquam multa prodigia ei nuntiata erant,", "in senatum venire constituit. Spurinna haruspex eum monuerat ne ante", "Idus Martias domo exiret ; Calpurnia quoque uxor, somnio territa,", "virum domi manere voluit. Sed Caesar, Decimo Bruto hortante, profectus", "est. In itinere libellum, quo coniuratio indicabatur, a quodam acceptum", "non legit. Cum in curiam intravisset, coniurati sellam eius circumsteterunt.", "Statim Cimber, quasi aliquid rogaturus, propius accessit et togam eius", "prehendit ; deinde Casca Caesarem a tergo vulneravit. Caesar, cum undique", "strictis pugionibus se peti videret, toga caput obvolvit, quo honestius", "caderet. Ita tribus et viginti plagis confossus est. Dicitur Marco Bruto", "irruenti dixisse : « Tu quoque, mi fili ? » Omnibus fugientibus, corpus", "diu iacuit, donec tres servi id domum rettulerunt. Senatus postea eum", "inter deos referendum esse censuit, et populus eum Divum Iulium appellavit."],
      "Idus, Iduum, f pl. : les Ides (le 15 du mois de mars) · Martius, a, um : de mars · quamquam : bien que · prodigium, ii, n : le prodige, le présage · nuntio, as, are, avi, atum : annoncer · in senatum : à la séance du sénat · Spurinna, ae, m : Spurinna · haruspex, haruspicis, m : l’haruspice (devin) · ne (+ subj.) : de ne pas · somnium, ii, n : le rêve · Calpurnia, ae, f : Calpurnia, l’épouse de César · Decimus Brutus, i, m : Décimus Brutus, un des conjurés · hortor, aris, ari, hortatus sum : encourager · proficiscor, eris, proficisci, profectus sum : partir · libellus, i, m : le billet · coniuratio, onis, f : la conjuration · indico, as, are, avi, atum : révéler, dénoncer · quidam, quaedam, quoddam : un certain, quelqu’un · curia, ae, f : la curie, la salle du sénat · coniuratus, i, m : le conjuré · sella, ae, f : le siège · circumsto, as, are, circumsteti : entourer · Cimber, Cimbri, m : (Tillius) Cimber, un conjuré · quasi : comme si · aliquis, aliquid : quelqu’un, quelque chose · accedo, is, ere, accessi, accessum : s’approcher · toga, ae, f : la toge · prehendo, is, ere, prehendi, prehensum : saisir · Casca, ae, m : Casca, un conjuré · tergum, i, n : le dos · vulnero, as, are, avi, atum : blesser · undique : de tous côtés · stringo, is, ere, strinxi, strictum : dégainer · pugio, pugionis, m : le poignard · obvolvo, is, ere, obvolvi, obvolutum : envelopper · honeste : avec dignité · viginti : vingt · plaga, ae, f : le coup, la blessure · confodio, is, ere, confodi, confossum : percer de coups · Marcus Brutus, i, m : Marcus Brutus, un conjuré · irruo, is, ere, irrui : se précipiter · Tu quoque, mi fili ? : formule traditionnelle (Suétone la donne en grec) · iaceo, es, ere, iacui : être étendu, gisant · donec : jusqu’à ce que · refero, refers, referre, rettuli, relatum : rapporter ; <i class=\"la\">inter deos referre</i> : mettre au rang des dieux · senatus, us, m : le sénat · censeo, es, ere, censui, censum : décider · divus, a, um : divin · appello, as, are, avi, atum : appeler",
      [
        ["<i class=\"la\">Idibus</i> (l. 1) : quel est le cas ?", ["nominatif", "génitif", "accusatif", "ablatif"], 3],
        ["<i class=\"la\">nuntiata erant</i> (l. 1) : quels sont le temps et la voix ?", ["parfait actif", "imparfait passif", "plus-que-parfait passif", "futur antérieur passif"], 2],
        ["<i class=\"la\">monuerat</i> (l. 2) : quelle est la forme de base ?", ["moveo", "maneo", "moneo", "munio"], 2],
        ["<i class=\"la\">exiret</i> (l. 3) : quels sont le mode et le temps ?", ["indicatif imparfait", "subjonctif imparfait", "subjonctif présent", "infinitif présent"], 1],
        ["<i class=\"la\">territa</i> (l. 3) : quelle est la forme ?", ["participe présent actif", "participe parfait passif", "participe futur actif", "adjectif verbal"], 1],
        ["<i class=\"la\">intravisset</i> (l. 6) : quels sont le mode et le temps ?", ["indicatif plus-que-parfait", "subjonctif parfait", "subjonctif plus-que-parfait", "futur antérieur"], 2],
        ["<i class=\"la\">rogaturus</i> (l. 7) : quel participe est-ce ?", ["présent actif", "parfait passif", "futur actif", "aucun : c’est un adjectif verbal"], 2],
        ["<i class=\"la\">peti</i> (l. 9) : quelle est la forme ?", ["infinitif présent passif", "parfait actif", "génitif d’un nom", "impératif"], 0],
        ["<i class=\"la\">caderet</i> (l. 10) : quelle est la forme de base ?", ["caedo", "cedo", "cado", "cieo"], 2],
        ["<i class=\"la\">plagis</i> (l. 10) : quel est le singulier, au même cas ?", ["plagae", "plagam", "plaga", "plagarum"], 2]],
      [
        ["<i class=\"la\">domi</i> (l. 4) : qu’exprime ce mot ?", ["le lieu où l’on va", "le lieu où l’on est", "le lieu d’où l’on vient", "la possession"], 1],
        ["<i class=\"la\">Decimo Bruto hortante</i> (l. 4) : quelle construction ?", ["ablatif absolu", "proposition infinitive", "complément d’agent", "ablatif de moyen"], 0],
        ["<i class=\"la\">quo</i> (l. 5) : quelle est la nature de ce mot ?", ["adverbe interrogatif", "pronom relatif", "conjonction de but", "pronom démonstratif"], 1],
        ["<i class=\"la\">acceptum</i> (l. 5) : avec quel mot s’accorde-t-il ?", ["itinere (l. 5)", "libellum (l. 5)", "quo (l. 5)", "quodam (l. 5)"], 1],
        ["<i class=\"la\">Cum in curiam intravisset</i> (l. 6) : de quelle proposition s’agit-il ?", ["circonstancielle (<i class=\"la\">cum</i> + subjonctif)", "relative", "infinitive", "finale"], 0],
        ["<i class=\"la\">se peti</i> (l. 9) : quelle construction ?", ["ablatif absolu", "proposition infinitive", "nominatif + infinitif", "gérondif"], 1],
        ["<i class=\"la\">quo honestius caderet</i> (l. 9-10) : qu’exprime cette proposition ?", ["la cause", "la conséquence", "le but", "la condition"], 2],
        ["<i class=\"la\">Dicitur… dixisse</i> (l. 10-11) : quelle construction ?", ["proposition infinitive", "nominatif + infinitif", "ablatif absolu", "adjectif verbal"], 1],
        ["<i class=\"la\">mi</i> (l. 11) : quel est le cas ?", ["nominatif", "vocatif", "datif", "ablatif"], 1],
        ["<i class=\"la\">referendum esse</i> (l. 13) : quel est l’emploi de l’adjectif verbal ?", ["emploi adjectival", "avec <i class=\"la\">esse</i>, il exprime l’obligation", "gérondif à l’accusatif", "participe futur"], 1]],
      [
        ["Pourquoi César aurait-il dû se méfier (l. 1) ?", ["Il était malade.", "De nombreux présages lui avaient été annoncés.", "Le sénat l’avait condamné.", "Ses soldats l’avaient abandonné."], 1],
        ["Que lui avait conseillé l’haruspice Spurinna (l. 2-3) ?", ["de convoquer le sénat", "de partir pour la guerre", "de ne pas sortir de chez lui avant les Ides de mars", "de faire un sacrifice"], 2],
        ["Pourquoi Calpurnia veut-elle que son mari reste chez lui (l. 3-4) ?", ["Elle est malade.", "Un rêve l’a effrayée.", "Elle connaît les conjurés.", "Il pleut."], 1],
        ["Qui pousse César à se rendre au sénat (l. 4) ?", ["Calpurnia", "Spurinna", "Décimus Brutus", "Casca"], 2],
        ["Que révélait le billet remis à César (l. 5) ?", ["un présage favorable", "la conjuration", "une lettre de Calpurnia", "un projet de loi"], 1],
        ["Que fait César de ce billet (l. 5-6) ?", ["Il le lit au sénat.", "Il le déchire.", "Il ne le lit pas.", "Il le donne à Brutus."], 2],
        ["Que fait Cimber (l. 7-8) ?", ["Il frappe César au visage.", "Il saisit la toge de César.", "Il s’enfuit.", "Il défend César."], 1],
        ["Pourquoi César se couvre-t-il la tête de sa toge (l. 9-10) ?", ["pour se protéger des coups", "pour se cacher", "pour tomber avec dignité", "pour prier les dieux"], 2],
        ["<i class=\"la\">id</i> (l. 12) : à quoi ce pronom renvoie-t-il ?", ["à la toge", "au sénat", "au corps de César", "au poignard"], 2],
        ["Que décide le sénat après la mort de César (l. 12-13) ?", ["de punir les conjurés", "de le placer au rang des dieux", "de nommer Brutus consul", "de détruire la curie"], 1]],
      [
        ["À quelle date tombent les Ides de mars ?", ["le 1er mars", "le 5 mars", "le 7 mars", "le 15 mars"], 3],
        ["En quelle année César a-t-il été assassiné ?", ["509 av. J.-C.", "146 av. J.-C.", "44 av. J.-C.", "14 apr. J.-C."], 2],
        ["Où le sénat se réunissait-il habituellement sur le Forum ?", ["aux Rostres", "dans la Curie", "dans la basilique Julia", "au temple de Saturne"], 1],
        ["Quel fils adoptif de César devint le premier empereur ?", ["Marc Antoine", "Brutus", "Octave, devenu Auguste", "Tibère"], 2],
        ["Quelle région César a-t-il conquise entre 58 et 51 av. J.-C. ?", ["l’Égypte", "la Bretagne", "la Gaule", "la Dacie"], 2],
        ["Quelle était la plus haute magistrature de la République ?", ["le consulat", "la préture", "la questure", "l’édilité"], 0],
        ["Quel auteur a écrit les <i class=\"la\">Vies des douze Césars</i> ?", ["Tite-Live", "Tacite", "Suétone", "Cicéron"], 2],
        ["Que signifie l’abréviation <i class=\"la\">C.</i> dans <i class=\"la\">C. Iulius Caesar</i> ?", ["Cornelius", "Claudius", "Gaius", "Caesar"], 2],
        ["Quelle phrase César aurait-il prononcée en franchissant le Rubicon ?", ["Veni, vidi, vici.", "Alea iacta est.", "Vae victis !", "Carpe diem."], 1],
        ["Quel mot français dérive de <i class=\"la\">caput</i> ?", ["capital", "captif", "capter", "capuche"], 0]])
    ] };

  /* ================= RANGEMENT DANS LA PARTIE ELEX ================= */
  const P = id => PARTIE_ELEX.find(p => p.id === id);
  const iPres = PARTIE_ELEX.findIndex(p => p.id === "p11");
  PARTIE_ELEX.splice(iPres + 1, 0, { id: "p14", elex: true, court: "Le cours complet", titre: "Le cours complet : le livret Ad astra",
    sous: "Tout le programme de l'ELEX en un livret à lire ou à imprimer : la langue et la civilisation, le niveau 1 puis le niveau 2, avec exercices, sujets blancs et corrigé.", chapitres: [cours] });
  if (P("p12")) { P("p12").chapitres.push(vSujet5); P("p12").sous = P("p12").sous.replace("puis quatre sujets d'entraînement (les deux derniers sont plus exigeants en compréhension).", "puis cinq sujets d'entraînement (les sujets 3 et 4 sont plus exigeants en compréhension ; le sujet 5 est le sujet blanc du livret)."); }
  if (P("p13")) { P("p13").chapitres.push(iSujet5); P("p13").sous = P("p13").sous.replace("puis quatre sujets d'entraînement (les deux derniers sont adaptés de Tite-Live et de Pline le Jeune).", "puis cinq sujets d'entraînement (les sujets 3 et 4 sont adaptés de Tite-Live et de Pline le Jeune ; le sujet 5, de Suétone, est le sujet blanc du livret)."); }
})();
