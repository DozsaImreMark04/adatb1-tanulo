window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'normalizalas',
  number: 6,
  title: 'Normalizálás',
  shortTitle: '6. Normalizálás',
  description: 'Anomáliák, funkcionális függőség, redundancia, normalizálás célja, BCNF, Armstrong szabályok, irreducibilis FD mag, dekompozíció, Heath- és Rissanen-tétel.',
  topics: [
    {
      id: 't89',
      num: '89',
      title: 'Anomáliák fogalma és típusai',
      summary: 'Rosszul tervezett, redundáns táblákban adatmanipuláció (beszúrás, módosítás, törlés) során fellépő inkonzisztenciák és adatvesztések.',
      keyPoints: [
        '<strong>Fogalma:</strong> Olyan működési rendellenességek, amelyek abból fakadnak, hogy egyetlen táblában több független egyedtípus vagy kapcsolat adatait tároljuk összekeverve (redundánsan).',
        '<strong>1. Módosítási (Update) anomália:</strong> Ha egy ismétlődően tárolt adatot (pl. egy tanszék címét) megváltoztatunk, az összes előfordulást módosítani kell; ha egyet kihagyunk, az adatbázis <em>inkonzisztenssé</em> válik.',
        '<strong>2. Beszúrási (Insertion) anomália:</strong> Nem tudunk új tényt rögzíteni egy másik, még nem létező tény nélkül (pl. nem tudunk felvenni új tanszéket, amíg nincs legalább egy oktatója, mert az oktató ID a PK).',
        '<strong>3. Törlési (Deletion) anomália:</strong> Egy adat törlésével akaratlanul más, még hasznos információt is elveszítünk (pl. az utolsó oktató törlésével a tanszék címe és adatai is eltűnnek a rendszerből).'
      ],
      examTip: 'Mindig hozz egy konkrét 1 soros példát mindhárom típusra (pl. <code>Oktato_Tanszek(okt_id, okt_nev, tansz_id, tansz_cim)</code>) — ettől rögtön 100%-os a válasz!',
      flashcard: {
        q: 'Melyik a három adatbázis-anomália típus, és mi a lényegük?',
        a: '1. Módosítási: redundáns adat részleges frissítése inkonzisztenciát okoz. 2. Beszúrási: önálló egyed nem vihető fel kapcsolódó egyed nélkül. 3. Törlési: egy adat törlésével más független adat is elveszik.'
      }
    },
    {
      id: 't90',
      num: '90',
      title: 'Funkcionális függőség értelmezése és jelölése',
      summary: 'Attribútumhalmazok közötti egyértelmű meghatározottsági (szemantikai) kapcsolat egy relációs sémában.',
      keyPoints: [
        '<strong>Definíció és jelölés:</strong> <code>X → Y</code> (olv.: "X funkcionálisan meghatározza Y-t", vagy "Y funkcionálisan függ X-től"), ahol <code>X, Y ⊆ R</code> attribútumhalmazok. Akkor áll fenn, ha a reláció bármely két <code>t1, t2</code> sorára igaz:<br><code>t1[X] = t2[X]  ⇒  t1[Y] = t2[Y]</code>.',
        '<strong>Szemantikai tulajdonság:</strong> Az FD a valós világ szabályaiból fakad (a <em>sémára</em> vonatkozik, nem egyetlen pillanatnyi táblapéldányból következtethető ki véglegesen — egy példány csak <em>megcáfolni</em> tud egy FD-t!).',
        '<strong>Fontos típusok:</strong><br>• <em>Triviális FD:</em> <code>X → Y</code>, ha <code>Y ⊆ X</code> (mindig igaz, pl. <code>{A, B} → A</code>).<br>• <em>Teljes funkcionális függőség:</em> <code>X → Y</code> teljes, ha <code>X</code>-ből egyetlen attribútum sem hagyható el anélkül, hogy a függőség megsérülne (ellenkező esetben <em>részleges</em> függőség).<br>• <em>Tranzitív függőség:</em> <code>X → Y</code> és <code>Y → Z</code> ⇒ <code>X → Z</code> (ahol <code>Y</code> nem részhalmaza <code>X</code>-nek és <code>Y ↛ X</code>).',
        '<strong>Kapcsolat a kulccsal:</strong> <code>K</code> szuperkulcsa <code>R</code>-nek pontosan akkor, ha <code>K → R</code>.'
      ],
      examTip: 'Ne feledd: <code>X</code> a <strong>determináns</strong> (meghatározó), <code>Y</code> a függő oldal. Kulcsjelölt = minimális <code>K</code>, amelyre <code>K → R</code>!',
      flashcard: {
        q: 'Mit jelent az X → Y funkcionális függőség, és mikor nevezünk egy FD-t triviálisnak?',
        a: 'Bármely két sorban, ha az X attribútumok értékei megegyeznek, akkor az Y értékeinek is meg kell egyezniük. Triviális, ha Y ⊆ X.'
      }
    },
    {
      id: 't91',
      num: '91',
      title: 'Redundancia fogalma, oka és jellemzése',
      summary: 'Ugyanazon információ felesleges, többszöri tárolása, amelynek fő elméleti oka a nem-kulcs determinánsú funkcionális függőség.',
      keyPoints: [
        '<strong>Fogalma:</strong> Adatok (tények) ismétlődő, többszöri tárolása egy relációban vagy adatbázisban, amikor ugyanaz az érték más adatokból már egyértelműen következne.',
        '<strong>Elméleti oka (FD szempontból):</strong> Egy <code>R</code> relációban akkor lép fel <strong>FD-alapú redundancia</strong>, ha fennáll egy nem triviális <code>X → Y</code> funkcionális függőség úgy, hogy <code>X</code> <strong>NEM szuperkulcsa</strong> <code>R</code>-nek! (Ekkor ugyanaz az <code>X</code> érték sok sorban megjelenhet, és minden sorban feleslegesen megismétli a hozzá tartozó <code>Y</code> értéket.)',
        '<strong>Következményei:</strong> Felesleges tárhelyigény, lassabb módosítások, és a 3 klasszikus anomália (módosítási, beszúrási, törlési) megjelenése.',
        '<strong>Megjegyzés (kontrollált redundancia):</strong> Teljesítményoptimalizálás (denormalizálás, pl. OLAP/adattárház) céljából néha tudatosan megtartunk redundanciát, de ekkor a DBMS-nek (pl. triggerrel) vagy az alkalmazásnak kell vigyáznia a konzisztenciára.'
      ],
      examTip: 'Aranymondat: a redundancia matematikai oka a <strong>nem triviális <code>X → Y</code> FD, ahol <code>X</code> nem szuperkulcs</strong> — pontosan ezt szünteti meg a BCNF!',
      flashcard: {
        q: 'Mi a redundancia elméleti oka a relációs modellben (funkcionális függőségek nyelvére lefordítva)?',
        a: 'Egy olyan nem triviális X → Y funkcionális függőség fennállása a relációban, ahol a determináns X nem szuperkulcs.'
      }
    },
    {
      id: 't92',
      num: '92',
      title: 'Normalizálás fogalma és célja',
      summary: 'A relációs sémák szisztematikus, veszteségmentes felbontása (dekompozíciója) szigorúbb normálformákba a redundancia és az anomáliák megszüntetésére.',
      keyPoints: [
        '<strong>Fogalma:</strong> Formális, funkcionális függőségeken alapuló tervezési eljárás, amelynek során egy relációs sémát kisebb, jobban strukturált relációkra bontunk úgy, hogy azok eleget tegyenek az egyre szigorúbb <strong>normálformák</strong> (1NF → 2NF → 3NF → BCNF → 4NF → 5NF) követelményeinek.',
        '<strong>Fő céljai:</strong><br>1. Az adatredundancia minimalizálása.<br>2. A beszúrási, módosítási és törlési anomáliák kiküszöbölése.<br>3. Tiszta, egyértelmű szemantika ("egy tábla egy dolgot írjon le").<br>4. A relációs séma bővíthetőségének javítása.',
        '<strong>Normálformák rövid áttekintése:</strong><br>• <em>1NF:</em> minden mező atomi.<br>• <em>2NF:</em> 1NF + nincs részleges függőség kulcsjelölttől.<br>• <em>3NF:</em> 2NF + nincs nem-kulcs attribútum tranzitív függése kulcstól (minden nem triviális <code>X→A</code>-ra: <code>X</code> szuperkulcs VAGY <code>A</code> kulcsattribútum).<br>• <em>BCNF:</em> minden nem triviális <code>X→A</code>-ra <code>X</code> szuperkulcs.',
        '<strong>Ára:</strong> Több tábla → olvasáskor több <code>JOIN</code> művelet (ezért ritkán, indokolt esetben denormalizálnak).'
      ],
      examTip: 'A normalizálás két kötelező/kívánatos minőségi követelménye: <strong>veszteségmentes összekapcsolás</strong> (kötelező!) és <strong>függőségmegőrzés</strong> (kívánatos).',
      flashcard: {
        q: 'Mi a normalizálás fogalma és két legfőbb célja?',
        a: 'Relációs sémák formális felbontása (dekompozíciója) normálformák (1NF–BCNF) elérésére. Fő céljai: az FD-alapú redundancia csökkentése és a beszúrási/módosítási/törlési anomáliák megszüntetése.'
      }
    },
    {
      id: 't93',
      num: '93',
      title: 'BCNF normálforma',
      summary: 'Boyce–Codd normálforma — a 3NF szigorítása, amely minden FD-alapú redundanciát kiküszöböl.',
      keyPoints: [
        '<strong>Definíció:</strong> Egy <code>R</code> relációs séma <strong>BCNF</strong> (Boyce–Codd normálformájú), ha az <code>R</code>-ben fennálló minden nem triviális <code>X → Y</code> (<code>Y ⊈ X</code>) funkcionális függőségre igaz, hogy <strong><code>X</code> szuperkulcsa <code>R</code>-nek</strong>.',
        '<strong>Különbség a 3NF-hez képest:</strong> A 3NF megengedi azt az esetet, amikor <code>X</code> nem szuperkulcs, de <code>Y</code> kulcsattribútum (része valamelyik kulcsjelöltnek). A BCNF ezt <strong>nem</strong> engedi meg → minden BCNF reláció 3NF is, de nem minden 3NF reláció BCNF!',
        '<strong>Mikor fordul elő "3NF, de nem BCNF"?</strong> Ha a táblának több, egymást <em>átfedő összetett kulcsjelöltje</em> van, és egy nem-kulcs attribútum meghatározza valamelyik kulcs egy részét.',
        '<strong>BCNF dekompozíció tulajdonsága:</strong> Bármely reláció <strong>mindig</strong> felbontható <strong>veszteségmentesen</strong> BCNF relációkra (pl. ha <code>X → Y</code> sérti a BCNF-et: bontsuk <code>R1(X ∪ Y)</code> és <code>R2(R − Y)</code> táblákra). <strong>Viszont</strong> nem mindig létezik <em>függőségmegőrző</em> BCNF felbontás (ellentétben a 3NF-fel, ahol mindig létezik veszteségmentes ÉS függőségmegőrző felbontás!).'
      ],
      examTip: 'Nagyon fontos vizsgatétel: <strong>3NF</strong>-be mindig lehet veszteségmentesen ÉS függőségmegőrzően bontani; <strong>BCNF</strong>-be mindig lehet veszteségmentesen, de nem mindig függőségmegőrzően!',
      flashcard: {
        q: 'Mi a BCNF definíciója, és mi a fő eltérés a 3NF és BCNF dekompozíció között?',
        a: 'BCNF: minden nem triviális X → Y FD-re X szuperkulcs. Eltérés: 3NF-be mindig van veszteségmentes és függőségmegőrző felbontás; BCNF-be mindig van veszteségmentes, de nem mindig függőségmegőrző.'
      }
    },
    {
      id: 't94',
      num: '94',
      title: 'Armstrong szabályok',
      summary: 'Helyes és teljes következtetési axiómarendszer, amellyel egy F funkcionális függőség-halmazból az összes logikailag következő FD (F+) levezethető.',
      keyPoints: [
        '<strong>A 3 alap Armstrong-axióma:</strong><br>1. <strong>Reflexivitás:</strong> Ha <code>Y ⊆ X</code>, akkor <code>X → Y</code>.<br>2. <strong>Bővítés (Augmentation):</strong> Ha <code>X → Y</code>, akkor <code>XZ → YZ</code> (bármely <code>Z</code>-re).<br>3. <strong>Tranzitivitás:</strong> Ha <code>X → Y</code> és <code>Y → Z</code>, akkor <code>X → Z</code>.',
        '<strong>Gyakori származtatott szabályok:</strong><br>• <em>Unió (Egyesítés):</em> <code>X → Y</code> és <code>X → Z</code> ⇒ <code>X → YZ</code>.<br>• <em>Dekompozíció (Felbontás):</em> <code>X → YZ</code> ⇒ <code>X → Y</code> és <code>X → Z</code>.<br>• <em>Pszeudotranzitivitás:</em> <code>X → Y</code> és <code>WY → Z</code> ⇒ <code>WX → Z</code>.',
        '<strong>Két kulcstulajdonság:</strong><br>• <em>Helyesség (Soundness):</em> csak olyan FD-ket vezet le, amelyek valóban igazak.<br>• <em>Teljesség (Completeness):</em> az összes logikailag következő FD (a teljes <code>F+</code> lezárt) levezethető velük.',
        '<strong>Gyakorlati eszköz — Attribútumhalmaz lezártja (<code>X+</code>):</strong> <code>X → Y ∈ F+</code> pontosan akkor, ha <code>Y ⊆ X+</code> (sokkal gyorsabb, mint a teljes <code>F+</code> kiszámítása!).'
      ],
      examTip: 'Tudd mind a 3 alap axiómát (Reflexivitás, Bővítés, Tranzitivitás) ÉS a 3 származtatottat (Unió, Felbontás, Pszeudotranzitivitás), valamint a <strong>helyesség + teljesség</strong> fogalmát!',
      flashcard: {
        q: 'Sorold fel a 3 alap Armstrong-axiómát és a 2 fő matematikai tulajdonságukat!',
        a: '1. Reflexivitás (Y ⊆ X ⇒ X → Y), 2. Bővítés (X → Y ⇒ XZ → YZ), 3. Tranzitivitás (X → Y, Y → Z ⇒ X → Z). Tulajdonságok: helyes (sound) és teljes (complete).'
      }
    },
    {
      id: 't95',
      num: '95',
      title: 'Irreducibilis FD mag és szerepe',
      summary: 'Egy funkcionális függőség-halmaz minimális, redundanciamentes ekvivalens alakja (minimális fedés / kanonikus fedés).',
      keyPoints: [
        '<strong>Definíció (Irreducibilis / Minimális FD halmaz, <code>F_min</code>):</strong> Egy <code>F</code>-fel ekvivalens (<code>F_min+ = F+</code>) függőséghalmaz, amelyre mindhárom feltétel teljesül:<br>1. <strong>Jobb oldal atomi (egyelemű):</strong> minden FD <code>X → A</code> alakú (egyetlen attribútum a jobb oldalon).<br>2. <strong>Bal oldal redukált (nincs felesleges bal oldali attribútum):</strong> semelyik <code>X → A</code> bal oldaláról nem hagyható el egyetlen <code>B ∈ X</code> sem úgy, hogy a lezárt változatlan maradjon.<br>3. <strong>Nincs felesleges FD:</strong> egyetlen <code>X → A</code> sem hagyható el úgy, hogy a maradék halmazból levezethető maradjon.',
        '<strong>Előállítás algoritmusa (pont ebben a sorrendben!):</strong><br>1. Jobb oldalak szétbontása egyeleműre (Dekompozíció szabály).<br>2. Felesleges bal oldali attribútumok elhagyása (<code>(X − {B})+</code> tartalmazza-e <code>A</code>-t?).<br>3. Redundáns FD-k törlése (<code>A ∈ X+</code> a többi FD felhasználásával?).',
        '<strong>Szerepe:</strong> A 3NF/BCNF normalizáló algoritmusok (szintézis/dekompozíció) kiindulópontja; minimális számú és méretű integritási ellenőrzést ad; segíti a kulcsjelöltek megtalálását.'
      ],
      examTip: 'Kovács László mintavizsgájában konkrét számolási feladat az <strong>irreducibilis FD mag</strong> meghatározása! Soha ne cseréld fel a 2. és 3. lépést (előbb bal oldal redukálása, utána felesleges FD törlése)!',
      flashcard: {
        q: 'Mi a 3 feltétele az irreducibilis FD magnak (minimális fedésnek)?',
        a: '1. Minden FD jobb oldala egyetlen attribútum (X → A). 2. Nincs elhagyható attribútum a bal oldalakon. 3. Nincs elhagyható (többiből levezethető) FD a halmazban.'
      }
    },
    {
      id: 't96',
      num: '96',
      title: 'Dekompozíció szerepe',
      summary: 'Egy relációs séma felbontása kisebb relációs sémák halmazára projekciók segítségével a normalizálás megvalósítása érdekében.',
      keyPoints: [
        '<strong>Fogalma:</strong> Az <code>R</code> relációs séma felbontása <code>{R1, R2, ..., Rk}</code> sémákra úgy, hogy <code>R1 ∪ R2 ∪ ... ∪ Rk = R</code>, és az egyes részsémák előfordulásait projekcióval képezzük: <code>r_i = π_Ri(r)</code>.',
        '<strong>Szerepe:</strong> Ez a normalizálás alapvető művelete — a túl sok független adatot és nem-kulcs függőséget tartalmazó nagy táblát kisebb, tiszta táblákra bontjuk.',
        '<strong>A jó dekompozíció két alapvető követelménye:</strong><br>1. <strong>Veszteségmentes összekapcsolás (Lossless Join):</strong> A részek természetes összekapcsolása pontosan az eredeti táblát adja vissza (KÖTELEZŐ — különben fals sorok keletkeznek!).<br>2. <strong>Függőségmegőrzés (Dependency Preservation):</strong> Az eredeti funkcionális függőségek helyben ellenőrizhetők a résztáblákon, drága JOIN-ok nélkül (KÍVÁNATOS).'
      ],
      examTip: 'Jegyezd meg: a dekompozíció önmagában nem garantálja, hogy jó is! Mindig ellenőrizni kell a <strong>veszteségmentességet</strong> (Heath-tétel) és a <strong>függőségmegőrzést</strong> (Rissanen-tétel)!',
      flashcard: {
        q: 'Mi a dekompozíció definíciója és két legfontosabb minőségi követelménye?',
        a: 'R felbontása R1..Rk részekre (∪Ri = R, ri = π_Ri(r)). Követelmények: 1. Veszteségmentes összekapcsolás (kötelező), 2. Függőségmegőrzés (kívánatos).'
      }
    },
    {
      id: 't97',
      num: '97',
      title: 'Veszteségmentes dekompozíció',
      summary: 'Olyan felbontás, amelynél a projekciók természetes összekapcsolása pontosan az eredeti relációt adja vissza, hamis sorok nélkül.',
      keyPoints: [
        '<strong>Formális definíció:</strong> Az <code>R</code> reláció <code>{R1, R2, ..., Rk}</code> felbontása veszteségmentes (lossless join), ha minden érvényes <code>r</code> reláció-előfordulásra igaz:<br><code>r = π_R1(r) ⋈ π_R2(r) ⋈ ... ⋈ π_Rk(r)</code>.',
        '<strong>Miért "veszteséges" a rossz felbontás?</strong> Érdekes módon nem <em>kevesebb</em>, hanem <strong>több</strong> sor keletkezik az összekapcsoláskor (<code>r ⊆ r1 ⋈ r2</code> mindig igaz)! A többlet, valótlan sorokat <strong>hamis (spurious) rekordoknak</strong> nevezzük — az információvesztés abból fakad, hogy már nem tudjuk, melyik sor volt eredetileg is igaz.',
        '<strong>Ellenőrzés 2 részre bontásnál:</strong> <code>(R1 ∩ R2) → R1</code> VAGY <code>(R1 ∩ R2) → R2</code> (ez a <strong>Heath-tétel</strong> — a közös attribútumhalmaz legyen szuperkulcs legalább az egyik résztáblában!).',
        '<strong>Ellenőrzés k részre bontásnál:</strong> Chase (táblázatos) algoritmus.'
      ],
      examTip: 'Gyakori beugró: veszteséges dekompozíciónál kevesebb vagy több sor lesz a JOIN után? <strong>TÖBB!</strong> (Hamis/spurious sorok jelennek meg, így <em>információ</em> vész el!)',
      flashcard: {
        q: 'Mit jelent a veszteségmentes dekompozíció, és mi történik veszteséges felbontásnál?',
        a: 'r = π_R1(r) ⋈ ... ⋈ π_Rk(r), azaz a természetes join pontosan az eredeti sorokat adja vissza. Veszteséges felbontásnál hamis (spurious) többletsorok keletkeznek, ami információvesztést jelent.'
      }
    },
    {
      id: 't98',
      num: '98',
      title: 'Heath tétele',
      summary: 'Elégséges (és két tábla esetén szükséges) feltétel egy reláció két részre történő veszteségmentes felbontásához.',
      keyPoints: [
        '<strong>Tétel kimondása (Heath, 1971):</strong> Legyen <code>R(A, B, C)</code> egy relációs séma (ahol <code>A, B, C</code> diszjunkt attribútumhalmazok). Ha fennáll az <code>A → B</code> funkcionális függőség, akkor <code>R</code> felbontása <code>R1(A, B)</code> és <code>R2(A, C)</code> relációkra <strong>veszteségmentes</strong>:<br><code>R = π_(A,B)(R) ⋈ π_(A,C)(R)</code>.',
        '<strong>Általános (szükséges és elégséges) megfogalmazás 2 táblára:</strong> Az <code>{R1, R2}</code> felbontás pontosan akkor veszteségmentes, ha a közös attribútumhalmaz (<code>R1 ∩ R2</code>) funkcionálisan meghatározza legalább az egyik résztáblát:<br><code>(R1 ∩ R2) → (R1 − R2)</code>  VAGY  <code>(R1 ∩ R2) → (R2 − R1)</code><br>(ekvivalensen: <code>(R1 ∩ R2) → R1</code> vagy <code>(R1 ∩ R2) → R2</code>).',
        '<strong>Gyakorlati szerepe:</strong> Ez adja a BCNF felbontás matematikai alapját — amikor egy <code>X → Y</code> BCNF-sértő függőség mentén <code>R1(X, Y)</code> és <code>R2(X, R−X−Y)</code> táblákra bontunk, Heath tétele garantálja, hogy a bontás veszteségmentes!'
      ],
      examTip: 'Kovács László mintavizsgájában kiemelt tétel! Tudd pontosan felírni a képletet: <code>R(A, B, C)</code> és <code>A → B</code> ⇒ <code>R = π_AB(R) ⋈ π_AC(R)</code>!',
      flashcard: {
        q: 'Mondd ki Heath tételét!',
        a: 'Ha R(A, B, C) relációban fennáll az A → B funkcionális függőség, akkor az R1(A, B) és R2(A, C) felbontás veszteségmentes: R = π_(A,B)(R) ⋈ π_(A,C)(R). (Általánosítva: (R1 ∩ R2) → R1 vagy (R1 ∩ R2) → R2.)'
      }
    },
    {
      id: 't99',
      num: '99',
      title: 'Független dekompozíció',
      summary: 'Függőségmegőrző és veszteségmentes felbontás, ahol a résztáblák módosításai egymástól függetlenül, JOIN nélkül ellenőrizhetők.',
      keyPoints: [
        '<strong>Függőségmegőrzés (Dependency Preservation):</strong> Ha <code>F</code> az eredeti FD-halmaz, és <code>F_i</code> az <code>F+</code>-nak az <code>R_i</code> résztáblára való projekciója (azok az FD-k, amelyeknek mindkét oldala <code>R_i</code>-ben van), akkor a felbontás függőségmegőrző, ha:<br><code>(F_1 ∪ F_2 ∪ ... ∪ F_k)+ = F+</code>.',
        '<strong>Független dekompozíció fogalma:</strong> Egy <code>{R1, R2}</code> felbontás akkor <strong>független</strong>, ha:<br>1. <strong>Veszteségmentes</strong> (<code>R1 ⋈ R2 = R</code>), ÉS<br>2. <strong>Függőségmegőrző</strong> (minden eredeti FD helyben ellenőrizhető <code>R1</code>-en vagy <code>R2</code>-n, vagy azokból következik).',
        '<strong>Gyakorlati előnye:</strong> Ha új sort szúrunk be vagy módosítunk <code>R1</code>-ben, elegendő csak <code>R1</code> helyi megszorításait (kulcsait) ellenőrizni — nem kell drága <code>JOIN</code>-t végezni <code>R2</code>-vel az integritás biztosításához!'
      ],
      examTip: 'A független dekompozíció fogalma közvetlenül kapcsolódik a <strong>100. tételhez (Rissanen tétele)</strong> — a kettőt mindig együtt tanuld!',
      flashcard: {
        q: 'Mit jelent a függőségmegőrző (független) dekompozíció, és mi a gyakorlati haszna?',
        a: 'Olyan veszteségmentes felbontás, amelynél (F1 ∪ ... ∪ Fk)+ = F+. Haszna: a résztáblák módosításakor minden FD helyben, drága táblaösszekapcsolások (JOIN) nélkül ellenőrizhető.'
      }
    },
    {
      id: 't100_rissanen',
      num: '100',
      title: 'Rissanen tétele',
      summary: 'A független (veszteségmentes és függőségmegőrző) kettébontás szükséges és elégséges feltétele.',
      keyPoints: [
        '<strong>Tétel kimondása (Rissanen, 1977):</strong> Az <code>R</code> relációs séma <code>R1</code> és <code>R2</code> részekre való felbontása pontosan akkor <strong>független</strong> (azaz egyszerre <em>veszteségmentes</em> ÉS <em>függőségmegőrző</em>), ha teljesül mindkét alábbi feltétel:<br>1. <strong>Veszteségmentesség (Heath-feltétel):</strong> A közös attribútumhalmaz (<code>R1 ∩ R2</code>) szuperkulcsa <code>R1</code>-nek VAGY <code>R2</code>-nek (<code>(R1 ∩ R2) → R1</code> vagy <code>(R1 ∩ R2) → R2</code>), ÉS<br>2. <strong>Függőségmegőrzés:</strong> Az <code>R</code>-re vonatkozó minden funkcionális függőség levezethető az <code>R1</code>-en és <code>R2</code>-n lokálisan érvényes FD-kből (<code>(F_R1 ∪ F_R2)+ = F+</code>).',
        '<strong>Következménye:</strong> Rissanen tétele megmutatja, hogy a két feltétel külön-külön nem elég: létezik veszteségmentes bontás, amely elveszít függőséget (tipikusan BCNF-nél), és létezik függőségmegőrző bontás, amely veszteséges. A tökéletes (független) bontáshoz <strong>mindkettő</strong> egyszerre kell!'
      ],
      examTip: 'Jegyezd meg a párost: <strong>Heath tétele</strong> = veszteségmentesség; <strong>Rissanen tétele</strong> = független dekompozíció (veszteségmentesség + függőségmegőrzés együtt)!',
      flashcard: {
        q: 'Mit mond ki Rissanen tétele?',
        a: 'Az R → {R1, R2} felbontás pontosan akkor független, ha (1) a közös attribútumhalmaz (R1 ∩ R2) szuperkulcs R1-ben vagy R2-ben (veszteségmentes), ÉS (2) minden FD levezethető a résztáblák lokális FD-iből ((F1 ∪ F2)+ = F+).'
      }
    }
  ]
});
