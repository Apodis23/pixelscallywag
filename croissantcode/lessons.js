// Each sentence: tokens "fr|de|en" separated by " · ", plus natural de/en translation.
const L=(id,t,s)=>({id,t,s:s.map(x=>({w:x[0].split(' · ').map(p=>p.split('|')),de:x[1],en:x[2]}))});
const LESSONS=[
L('greet',{de:'Begrüßung',en:'Greetings'},[
 ['Bonjour|Guten-Tag|Good-day · madame|Frau|madam','Guten Tag, Madame.','Hello, madam.'],
 ['Comment|Wie|How · allez|gehen|go · -vous|Sie|you · ?|?|?','Wie geht es Ihnen?','How are you?'],
 ['Je|Ich|I · vais|gehe|go · bien|gut|well · ,|,|, · merci|danke|thanks','Mir geht es gut, danke.','I am fine, thanks.'],
 ['Je|Ich|I · m\'appelle|mich-nenne|myself-call · Paul|Paul|Paul','Ich heiße Paul.','My name is Paul.'],
 ['Enchanté|Bezaubert|Enchanted · !|!|!','Freut mich!','Nice to meet you!']]),
L('cafe',{de:'Im Café',en:'At the café'},[
 ['Un|Einen|A · café|Kaffee|coffee · ,|,|, · s\'il|wenn-es|if-it · vous|Ihnen|you · plaît|gefällt|pleases','Einen Kaffee, bitte.','A coffee, please.'],
 ['Avec|Mit|With · du|vom|of-the · lait|Milch|milk · ?|?|?','Mit Milch?','With milk?'],
 ['Non|Nein|No · ,|,|, · sans|ohne|without · sucre|Zucker|sugar','Nein, ohne Zucker.','No, without sugar.'],
 ['Et|Und|And · un|ein|a · croissant|Croissant|croissant · aussi|auch|also','Und auch ein Croissant.','And a croissant too.'],
 ['L\'addition|Die-Rechnung|The-bill · ,|,|, · s\'il|wenn-es|if-it · vous|Ihnen|you · plaît|gefällt|pleases','Die Rechnung, bitte.','The bill, please.']]),
L('way',{de:'Nach dem Weg fragen',en:'Asking the way'},[
 ['Pardon|Verzeihung|Pardon · ,|,|, · où|wo|where · est|ist|is · la|die|the · gare|Bahnhof|station · ?|?|?','Entschuldigung, wo ist der Bahnhof?','Excuse me, where is the station?'],
 ['Allez|Gehen-Sie|Go · tout|ganz|all · droit|gerade|straight','Gehen Sie geradeaus.','Go straight ahead.'],
 ['Puis|Dann|Then · tournez|drehen-Sie|turn · à|nach|to · gauche|links|left','Dann biegen Sie links ab.','Then turn left.'],
 ['C\'est|Das-ist|It-is · loin|weit|far · ?|?|?','Ist es weit?','Is it far?'],
 ['Non|Nein|No · ,|,|, · cinq|fünf|five · minutes|Minuten|minutes · à|zu|on · pied|Fuß|foot','Nein, fünf Minuten zu Fuß.','No, five minutes on foot.']]),
L('shop',{de:'Einkaufen',en:'Shopping'},[
 ['Je|Ich|I · voudrais|möchte|would-like · du|vom|some · pain|Brot|bread','Ich hätte gern Brot.','I would like some bread.'],
 ['Combien|Wie-viel|How-much · ça|das|that · coûte|kostet|costs · ?|?|?','Wie viel kostet das?','How much does it cost?'],
 ['Deux|Zwei|Two · euros|Euro|euros · cinquante|fünfzig|fifty','Zwei Euro fünfzig.','Two euros fifty.'],
 ['Je|Ich|I · peux|kann|can · payer|zahlen|pay · par|per|by · carte|Karte|card · ?|?|?','Kann ich mit Karte zahlen?','Can I pay by card?'],
 ['Bien|Gut|Well · sûr|sicher|sure','Natürlich.','Of course.']]),
L('travel',{de:'Reisen',en:'Travel'},[
 ['Un|Ein|A · billet|Ticket|ticket · pour|für|for · Paris|Paris|Paris · ,|,|, · s\'il|wenn-es|if-it · vous|Ihnen|you · plaît|gefällt|pleases','Eine Fahrkarte nach Paris, bitte.','A ticket to Paris, please.'],
 ['Aller|Hinfahrt|Going · simple|einfach|simple · ou|oder|or · aller-retour|hin-zurück|go-return · ?|?|?','Einfach oder hin und zurück?','One way or return?'],
 ['Le|Der|The · train|Zug|train · part|fährt-ab|leaves · à|um|at · quelle|welche|which · heure|Stunde|hour · ?|?|?','Wann fährt der Zug ab?','What time does the train leave?'],
 ['À|Um|At · dix|zehn|ten · heures|Uhr|hours','Um zehn Uhr.','At ten o\'clock.'],
 ['Bon|Gute|Good · voyage|Reise|trip · !|!|!','Gute Reise!','Have a good trip!']]),
L('day',{de:'Mein Tag',en:'My day'},[
 ['Je|Ich|I · me|mich|myself · lève|erhebe|raise · à|um|at · sept|sieben|seven · heures|Uhr|hours','Ich stehe um sieben Uhr auf.','I get up at seven.'],
 ['Je|Ich|I · bois|trinke|drink · un|einen|a · café|Kaffee|coffee','Ich trinke einen Kaffee.','I drink a coffee.'],
 ['Puis|Dann|Then · je|ich|I · vais|gehe|go · au|zur|to-the · travail|Arbeit|work','Dann gehe ich zur Arbeit.','Then I go to work.'],
 ['Le|Den|The · soir|Abend|evening · ,|,|, · je|ich|I · lis|lese|read','Abends lese ich.','In the evening I read.'],
 ['Bonne|Gute|Good · nuit|Nacht|night · !|!|!','Gute Nacht!','Good night!']]),
L('rest',{de:'Im Restaurant',en:'Restaurant'},[
 ['Une|Einen|A · table|Tisch|table · pour|für|for · deux|zwei|two · ,|,|, · s\'il|wenn-es|if-it · vous|Ihnen|you · plaît|gefällt|pleases','Einen Tisch für zwei, bitte.','A table for two, please.'],
 ['La|Die|The · carte|Karte|menu · ,|,|, · s\'il|wenn-es|if-it · vous|Ihnen|you · plaît|gefällt|pleases','Die Speisekarte, bitte.','The menu, please.'],
 ['Je|Ich|I · prends|nehme|take · le|den|the · poulet|Hähnchen|chicken','Ich nehme das Hähnchen.','I\'ll have the chicken.'],
 ['Et|Und|And · une|eine|a · carafe|Karaffe|carafe · d\'eau|von-Wasser|of-water','Und eine Karaffe Wasser.','And a jug of water.'],
 ['C\'était|Das-war|It-was · délicieux|köstlich|delicious · !|!|!','Das war köstlich!','That was delicious!']]),
L('hotel',{de:'Im Hotel',en:'Hotel'},[
 ['J\'ai|Ich-habe|I-have · une|eine|a · réservation|Reservierung|reservation','Ich habe eine Reservierung.','I have a reservation.'],
 ['À|Auf|In · quel|welchen|which · nom|Namen|name · ?|?|?','Auf welchen Namen?','Under what name?'],
 ['Au|Auf-den|In-the · nom|Namen|name · de|von|of · Klein|Klein|Klein','Auf den Namen Klein.','Under the name Klein.'],
 ['Le|Das|The · petit-déjeuner|Frühstück|breakfast · est|ist|is · à|um|at · quelle|welche|which · heure|Stunde|hour · ?|?|?','Wann gibt es Frühstück?','What time is breakfast?'],
 ['Voici|Hier-ist|Here-is · votre|Ihr|your · clé|Schlüssel|key','Hier ist Ihr Schlüssel.','Here is your key.']]),
L('me',{de:'Über mich',en:'About me'},[
 ['J\'ai|Ich-habe|I-have · trente|dreißig|thirty · ans|Jahre|years','Ich bin dreißig Jahre alt.','I am thirty years old.'],
 ['J\'habite|Ich-wohne|I-live · en|in|in · Allemagne|Deutschland|Germany','Ich wohne in Deutschland.','I live in Germany.'],
 ['Je|Ich|I · fais|mache|make · des|einige|some · jeux|Spiele|games','Ich mache Spiele.','I make games.'],
 ['J\'apprends|Ich-lerne|I-learn · le|das|the · français|Französisch|French','Ich lerne Französisch.','I am learning French.'],
 ['Je|Ich|I · parle|spreche|speak · un|ein|a · peu|wenig|little','Ich spreche ein bisschen.','I speak a little.']]),
L('weather',{de:'Wetter & Smalltalk',en:'Weather & small talk'},[
 ['Il|Es|It · fait|macht|makes · beau|schön|nice · aujourd\'hui|heute|today','Heute ist schönes Wetter.','The weather is nice today.'],
 ['Il|Es|It · pleut|regnet|rains · ?|?|?','Regnet es?','Is it raining?'],
 ['Non|Nein|No · ,|,|, · il|es|it · fait|macht|makes · chaud|warm|warm','Nein, es ist warm.','No, it is warm.'],
 ['On|Man|One · va|geht|goes · à|an-den|to-the · la plage|Strand|beach · ?|?|?','Gehen wir an den Strand?','Shall we go to the beach?'],
 ['Bonne|Gute|Good · idée|Idee|idea · !|!|!','Gute Idee!','Good idea!']]),
];
