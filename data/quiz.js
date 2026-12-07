window.ADATB1_QUIZ = [
  // 1. Adatkezelési alapok
  {
    groupId: 'adatkezeles',
    topicNum: '3',
    q: 'Melyik fájlszervezési struktúra a legalkalmasabb tartomány-lekérdezésekre (pl. kor BETWEEN 20 AND 30) és rendezett bejárásra?',
    options: [
      'Kupac (Heap) állomány',
      'Hasított (Hash) állomány',
      'Indexelt (B-fa / B+-fa) vagy rendezett állomány',
      'Csak a szöveges C fájl'
    ],
    correct: 2,
    explanation: 'A hash struktúra csak pontos egyenlőség-keresésre (=) jó O(1)-ben, míg a B-fa / B+-fa rendezetten tárolja a kulcsokat, így kiváló tartománykeresésre.'
  },
  {
    groupId: 'adatkezeles',
    topicNum: '5',
    q: 'C nyelven bináris fájlban hogyan ugrunk közvetlenül a 0-tól indexelt k-adik fix méretű rekordra?',
    options: [
      'fgets(fp, k, SEEK_SET)',
      'fseek(fp, k * sizeof(Rekord), SEEK_SET)',
      'fread(fp, k, sizeof(Rekord), SEEK_CUR)',
      'rewind(fp, k)'
    ],
    correct: 1,
    explanation: 'A bináris direkt elérés képlete: offset = k * sizeof(Rekord), amelyre fseek(..., SEEK_SET) függvénnyel pozicionálunk.'
  },
  {
    groupId: 'adatkezeles',
    topicNum: '6',
    q: 'Melyik tervezési mintára épül a Java és C# fájlkezelő Stream/Reader rétegezése (pl. BufferedReader(new FileReader(...)))?',
    options: [
      'Singleton minta',
      'Decorator (dekorátor) minta',
      'Observer minta',
      'Factory Method minta'
    ],
    correct: 1,
    explanation: 'A Decorator minta segítségével az alap adatfolyam köré dinamikusan csomagolhatók további funkcionális rétegek (pufferelés, kódolás, tömörítés).'
  },
  {
    groupId: 'adatkezeles',
    topicNum: '17',
    q: 'Melyik állítás IGAZ a ritka (sparse) indexre?',
    options: [
      'Bármilyen rendezetlen adatállományra felépíthető',
      'Minden egyes rekordhoz külön indexbejegyzést tárol',
      'Csak a kulcs szerint fizikailag rendezett adatállományra építhető',
      'Mindig gyorsabb beszúrást eredményez, mint index nélkül'
    ],
    correct: 2,
    explanation: 'A ritka index blokkonként csak egy (az első rekord) kulcsát tárolja, ezért megköveteli, hogy az adatállomány a keresési kulcs szerint rendezve legyen.'
  },
  {
    groupId: 'adatkezeles',
    topicNum: '18',
    q: 'Egy d rendű B-fába történő elembeszúráskor mikor nő meg a fa magassága 1-gyel?',
    options: [
      'Minden levél kettéválásakor (split)',
      'Amikor a gyökér csomópont túlcsordul és kettéválik',
      'Minden 2d-edik elem beszúrásakor',
      'B-fa magassága soha nem változik'
    ],
    correct: 1,
    explanation: 'A B-fa alulról felfelé nő: a levelek vágása felfelé terjed, és a fa magassága kizárólag akkor nő 1-gyel, amikor maga a gyökér szakad ketté.'
  },
  {
    groupId: 'adatkezeles',
    topicNum: '20',
    q: 'Mi a virtuális (dinamikus) hashing legfőbb előnye a statikus hashinggel szemben?',
    options: [
      'Támogatja a tartomány-lekérdezéseket (<, >)',
      'Soha nem fordulhat elő benne kulcsütközés',
      'A fájlméret növekedésekor a teljes állomány újrahasítása nélkül, kosaranként bővíthető',
      'Nem igényel hasítófüggvényt'
    ],
    correct: 2,
    explanation: 'Statikus hash esetén M megváltoztatása az egész fájl újrahasítását igényli; a virtuális (extendible / linear) hash fokozatosan, kosaranként osztja szét a túlcsorduló területeket.'
  },
  // 2. ER / EER / UML
  {
    groupId: 'er_tervezes',
    topicNum: '28',
    q: 'Mi jellemzi a gyenge egyedtípust az ER modellben?',
    options: [
      'Nincs egyetlen attribútuma sem',
      'Nincs saját teljes kulcsa, létezése egy tulajdonos (erős) egyedtől függ, és csak részleges kulcsa van',
      'Csak 1:1 kapcsolatban vehet részt',
      'Nem konvertálható relációs táblává'
    ],
    correct: 1,
    explanation: 'A gyenge egyedtípus azonosítása a tulajdonos erős egyed kulcsából és saját részleges kulcsából (diszkriminátorából) tevődik össze.'
  },
  {
    groupId: 'er_tervezes',
    topicNum: '31',
    q: 'Mit jelent az EER modellben egy "teljes és diszjunkt" specializáció?',
    options: [
      'A szuperosztály minden példánya pontosan egy alosztályhoz tartozik',
      'Egy példány több alosztályhoz is tartozhat, de nem kötelező egyikhez sem',
      'Egyetlen példány sem tartozhat alosztályhoz',
      'Csak több szuperosztály uniójaként létezhet'
    ],
    correct: 0,
    explanation: 'Teljes = minden szuperosztály-egyed legalább egy alosztály tagja; Diszjunkt (d) = legfeljebb egy alosztály tagja. Együtt: pontosan egy alosztályhoz tartozik.'
  },
  {
    groupId: 'er_tervezes',
    topicNum: '32',
    q: 'Mi a különbség az UML osztálydiagram aggregáció (üres rombusz) és kompozíció (teli rombusz) kapcsolata között?',
    options: [
      'Nincs különbség, csak vizuális variáns',
      'Kompozíciónál a rész létezése függ az egésztől (az egész törlésével a rész is megszűnik), aggregációnál a rész önállóan is létezhet',
      'Aggregációnál a rész törlődik az egésszel, kompozíciónál megmarad',
      'A kompozíció az öröklődést jelöli'
    ],
    correct: 1,
    explanation: 'A kompozíció (teli rombusz) erős életciklus-birtoklást jelent (pl. Számla–Számlatétel), míg az aggregáció (üres rombusz) gyenge rész–egész kapcsolat.'
  },
  // 3. Relációs algebra, relációs séma
  {
    groupId: 'relacios_algebra',
    topicNum: '43',
    q: 'Melyik állítás IGAZ a kulcsjelöltre (Candidate Key)?',
    options: [
      'Bármely attribútumhalmaz, amely egyedileg azonosítja a sorokat',
      'Minimális szuperkulcs: egyetlen attribútuma sem hagyható el az egyediség elvesztése nélkül',
      'Lehet benne NULL érték',
      'Egy relációnak legfeljebb egy kulcsjelöltje lehet'
    ],
    correct: 1,
    explanation: 'A kulcsjelölt minimális szuperkulcs. Egy táblának több kulcsjelöltje is lehet, ezek közül egyet választunk elsődleges kulcsnak (PK).'
  },
  {
    groupId: 'relacios_algebra',
    topicNum: '47',
    q: 'Hogyan konvertálunk relációs táblákra egy N:M (több-a-többhöz) ER kapcsolatot?',
    options: [
      'Az egyik tábla kulcsát idegen kulcsként felvesszük a másikba',
      'A két táblát összevonjuk egyetlen táblába',
      'Külön kapcsolótáblát hozunk létre mindkét résztvevő tábla PK-jával (mint FK és összetett PK) + a kapcsolat saját attribútumaival',
      'Többértékű oszlopként tároljuk az egyik táblában'
    ],
    correct: 2,
    explanation: 'Az N:M kapcsolat (és minden ternáris/N-áris kapcsolat) mindig külön kapcsolótáblát eredményez a relációs modellben.'
  },
  {
    groupId: 'relacios_algebra',
    topicNum: '48',
    q: 'Mit mond ki az egyed-integritás (Entity Integrity) szabálya?',
    options: [
      'Az idegen kulcs soha nem lehet NULL',
      'Az elsődleges kulcs egyetlen komponense sem lehet NULL, és értéke egyedi',
      'Minden oszlopnak kötelező DEFAULT értéket adni',
      'Két táblának nem lehet azonos nevű oszlopa'
    ],
    correct: 1,
    explanation: 'Az egyed-integritás biztosítja, hogy minden sor egyértelműen azonosítható legyen: a PRIMARY KEY nem tartalmazhat NULL-t és egyedi.'
  },
  {
    groupId: 'relacios_algebra',
    topicNum: '49',
    q: 'Melyik NEM tartozik a klasszikus relációs algebra 5 minimális alapművelete közé?',
    options: [
      'Szelekció (σ)',
      'Különbség (−)',
      'Metszet (∩)',
      'Descartes-szorzat (×)'
    ],
    correct: 2,
    explanation: 'Az 5 alapművelet: σ, π, ∪, −, ×. A metszet származtatott művelet, mert kifejezhető különbséggel: R ∩ S = R − (R − S).'
  },
  {
    groupId: 'relacios_algebra',
    topicNum: '54',
    q: 'Mi a feltétele az unió (∪), metszet (∩) és különbség (−) műveletek elvégezhetőségének két reláción?',
    options: [
      'Legalább egy közös nevű kulcsoszlop',
      'Azonos sorszám (ugyanannyi sor)',
      'Unió-kompatibilitás: azonos oszlopszám és páronként kompatibilis adattípusok',
      'Nincs semmilyen feltétel'
    ],
    correct: 2,
    explanation: 'A halmazműveletekhez unió-kompatibilitás kell (azonos fokszám és kompatibilis tartományok). A Descartes-szorzat nem igényli ezt.'
  },
  {
    groupId: 'relacios_algebra',
    topicNum: '57',
    q: 'Melyik feladat NEM fejezhető ki a klasszikus relációs algebrával?',
    options: [
      'Két tábla természetes összekapcsolása',
      'Egy dolgozó összes közvetett főnökének megkeresése tetszőleges (ismeretlen) mélységű hierarchiában',
      'Két tábla különbsége',
      'Ön-összekapcsolás (self-join) átnevezéssel'
    ],
    correct: 1,
    explanation: 'A klasszikus relációs algebra fő korlátja, hogy nem tud tranzitív lezártat (tetszőleges mélységű rekurzív/hierarchikus lekérdezést) számolni.'
  },
  // 4. SQL
  {
    groupId: 'sql',
    topicNum: '60',
    q: 'Melyik SQL parancscsoportba tartoznak a GRANT és REVOKE utasítások?',
    options: ['DDL', 'DML', 'DCL', 'TCL'],
    correct: 2,
    explanation: 'A GRANT és REVOKE az adatvezérlő / jogosultságkezelő (DCL – Data Control Language) parancscsoport elemei.'
  },
  {
    groupId: 'sql',
    topicNum: '65',
    q: 'Mi a SELECT utasítás helyes logikai kiértékelési sorrendje?',
    options: [
      'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
      'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
      'FROM → GROUP BY → WHERE → SELECT → HAVING → ORDER BY',
      'WHERE → FROM → SELECT → GROUP BY → HAVING → ORDER BY'
    ],
    correct: 1,
    explanation: 'Először a forrástáblák (FROM/JOIN), majd a sorok szűrése (WHERE), csoportosítás (GROUP BY), csoportok szűrése (HAVING), projekció (SELECT) és végül rendezés (ORDER BY).'
  },
  {
    groupId: 'sql',
    topicNum: '68',
    q: 'Mi történik, ha egy oszlopban 10 sorból 3 értéke NULL, és lefuttatjuk a SELECT COUNT(*), COUNT(oszlop) lekérdezést?',
    options: [
      '10 és 10',
      '7 és 7',
      '10 és 7',
      'Hibaüzenetet ad a NULL miatt'
    ],
    correct: 2,
    explanation: 'A COUNT(*) az összes sort számolja (NULL-okkal együtt = 10), míg a COUNT(oszlop) csak a nem-NULL értékeket számolja (= 7).'
  },
  {
    groupId: 'sql',
    topicNum: '71',
    q: 'A 3VL (háromértékű logika) szerint mi a WHERE x = 5 OR x <> 5 feltétel eredménye egy olyan sorra, ahol x értéke NULL?',
    options: [
      'TRUE — a sor bekerül az eredménybe',
      'FALSE — a sor kimarad',
      'UNKNOWN — és mivel a WHERE csak a TRUE sorokat engedi át, a sor kimarad',
      'Syntax error'
    ],
    correct: 2,
    explanation: 'NULL = 5 → UNKNOWN, NULL <> 5 → UNKNOWN; UNKNOWN OR UNKNOWN = UNKNOWN. A WHERE csak TRUE esetén tartja meg a sort!'
  },
  {
    groupId: 'sql',
    topicNum: '72',
    q: 'Oracle hierarchikus SELECT-ben melyik záradék adja meg a gyökérelem(ek) kiválasztási feltételét?',
    options: [
      'CONNECT BY PRIOR',
      'START WITH',
      'ORDER SIBLINGS BY',
      'LEVEL = 1'
    ],
    correct: 1,
    explanation: 'A START WITH határozza meg a hierarchia gyökerét (pl. START WITH fonok_id IS NULL), a CONNECT BY PRIOR pedig a szülő–gyermek lépést.'
  },
  // 5. Adatbázis objektumok
  {
    groupId: 'db_objektumok',
    topicNum: '73',
    q: 'Mely megszorításokhoz generál a legtöbb DBMS (pl. Oracle, PostgreSQL, SQLite) automatikusan indexet?',
    options: [
      'Csak FOREIGN KEY-hez',
      'PRIMARY KEY és UNIQUE megszorításokhoz',
      'Minden NOT NULL oszlophoz',
      'Minden CHECK megszorításhoz'
    ],
    correct: 1,
    explanation: 'Az egyediség gyors ellenőrzéséhez a DBMS automatikusan egyedi indexet készít PRIMARY KEY és UNIQUE megszorításokhoz.'
  },
  {
    groupId: 'db_objektumok',
    topicNum: '77',
    q: 'Az alábbi nézetek (VIEW) közül melyik NEM módosítható közvetlenül UPDATE/INSERT paranccsal?',
    options: [
      'Egyetlen táblából egyszerű WHERE szűréssel képzett nézet, amely tartalmazza a PK-t',
      'GROUP BY és AVG(fizetes) aggregációt tartalmazó nézet',
      'Oszlop-átnevezést (alias) használó egytáblás nézet',
      'WITH CHECK OPTION-nel ellátott egyszerű egytáblás nézet'
    ],
    correct: 1,
    explanation: 'Aggregációt, GROUP BY-t, DISTINCT-et vagy halmazműveletet tartalmazó VIEW sorai nem feleltethetők meg egyértelműen az alaptábla egy-egy sorának.'
  },
  {
    groupId: 'db_objektumok',
    topicNum: '78',
    q: 'Mit csinál a WITH CHECK OPTION egy VIEW definíciójában?',
    options: [
      'Csak olvashatóvá teszi a nézetet',
      'Megakadályozza a nézeten keresztüli olyan INSERT/UPDATE műveletet, amelynek eredménye nem felel meg a nézet WHERE feltételének',
      'Automatikusan indexet készít a nézetre',
      'Ellenőrzi az alaptáblán közvetlenül kiadott DELETE parancsokat is'
    ],
    correct: 1,
    explanation: 'A WITH CHECK OPTION garantálja, hogy a nézeten keresztül beszúrt/módosított sorok ne "tűnhessenek el" a nézetből (teljesíteniük kell a nézet WHERE feltételét).'
  },
  {
    groupId: 'db_objektumok',
    topicNum: '84',
    q: 'Oracle SQL-ben mit ad vissza a SELECT * FROM Termek WHERE ROWNUM > 3; lekérdezés egy 100 soros táblán?',
    options: [
      '97 sort (a 4. sortól a 100.-ig)',
      '3 sort',
      '0 sort (üres eredményhalmazt)',
      'Mind a 100 sort'
    ],
    correct: 2,
    explanation: 'A ROWNUM 1-től osztódik ki: az első jelölt sor ROWNUM-ja 1, ami nem > 3, így eldobódik; a következő jelölt megint 1-et kap → egyetlen sor sem jut át!'
  },
  {
    groupId: 'db_objektumok',
    topicNum: '84',
    q: 'Melyik SQL parancs képes egyetlen utasításban feltételesen frissíteni a már létező sorokat és beszúrni a még nem létezőket (UPSERT)?',
    options: ['UPSERT INTO', 'MERGE INTO', 'REPLACE VIEW', 'ALTER TABLE'],
    correct: 1,
    explanation: 'A MERGE INTO ... USING ... ON (...) WHEN MATCHED THEN UPDATE ... WHEN NOT MATCHED THEN INSERT ... végzi a feltételes frissítést/beszúrást.'
  },
  {
    groupId: 'db_objektumok',
    topicNum: '87',
    q: 'Ha A felhasználó WITH GRANT OPTION-nel ad SELECT jogot B-nek egy táblára, B pedig továbbadja C-nek, mi történik, ha A kiadja a REVOKE SELECT ON tabla FROM B CASCADE; parancsot?',
    options: [
      'Csak B veszíti el a jogot, C megtartja',
      'B és C is elveszíti a jogot (ha C nem kapta meg más független forrásból is)',
      'A is elveszíti a jogot',
      'A parancs hibával leáll'
    ],
    correct: 1,
    explanation: 'Objektumjogoknál a CASCADE visszavonás láncreakcióban visszavonja a továbbadott jogokat is (C-től is, hacsak nincs másik független forrása).'
  },
  // 6. Normalizálás
  {
    groupId: 'normalizalas',
    topicNum: '91',
    q: 'Funkcionális függőségek (FD) nyelvén mi okozza a redundanciát egy relációs sémában?',
    options: [
      'Triviális függőségek fennállása (pl. AB → A)',
      'Egy nem triviális X → Y függőség, ahol a determináns X nem szuperkulcs',
      'Túl sok idegen kulcs',
      'Ha a táblának több kulcsjelöltje van'
    ],
    correct: 1,
    explanation: 'Ha X → Y nem triviális és X nem szuperkulcs, ugyanaz az X érték több sorban megjelenhet, minden alkalommal redundánsan megismételve Y-t.'
  },
  {
    groupId: 'normalizalas',
    topicNum: '93',
    q: 'Melyik állítás IGAZ a 3NF és a BCNF normálformák kapcsolatára?',
    options: [
      'Minden 3NF reláció BCNF is, de nem minden BCNF reláció 3NF',
      'Minden BCNF reláció 3NF is; BCNF-be mindig van veszteségmentes bontás, de nem mindig függőségmegőrző',
      'BCNF-be mindig van veszteségmentes ÉS függőségmegőrző bontás is',
      'A BCNF gyengébb követelmény a 2NF-nél'
    ],
    correct: 1,
    explanation: 'A BCNF szigorúbb a 3NF-nél (BCNF ⊂ 3NF). 3NF-be mindig van veszteségmentes és függőségmegőrző bontás; BCNF-be veszteségmentes mindig van, függőségmegőrző viszont nem mindig.'
  },
  {
    groupId: 'normalizalas',
    topicNum: '94',
    q: 'Melyik NEM tartozik a 3 alap Armstrong-axióma közé?',
    options: [
      'Reflexivitás (Y ⊆ X ⇒ X → Y)',
      'Bővítés (X → Y ⇒ XZ → YZ)',
      'Tranzitivitás (X → Y és Y → Z ⇒ X → Z)',
      'Kommutativitás (X → Y ⇒ Y → X)'
    ],
    correct: 3,
    explanation: 'A funkcionális függőség NEM kommutatív! A 3 alap axióma: Reflexivitás, Bővítés (Augmentation) és Tranzitivitás.'
  },
  {
    groupId: 'normalizalas',
    topicNum: '95',
    q: 'Mi a helyes lépéssorrend az irreducibilis FD mag (minimális fedés) előállításához?',
    options: [
      '1. Felesleges FD-k törlése → 2. Jobb oldal szétbontása → 3. Bal oldal redukálása',
      '1. Jobb oldalak szétbontása egyeleműre → 2. Bal oldali felesleges attribútumok elhagyása → 3. Felesleges (levezethető) FD-k törlése',
      '1. Bal oldal bővítése → 2. Reflexív FD-k hozzáadása',
      'A lépések sorrendje teljesen tetszőleges'
    ],
    correct: 1,
    explanation: 'Fontos a sorrend: először jobb oldal atomizálása, másodszor bal oldal redukálása, és CSAK utoljára a redundáns FD-k elhagyása!'
  },
  {
    groupId: 'normalizalas',
    topicNum: '98',
    q: 'Mit garantál Heath tétele, ha R(A, B, C) relációban fennáll az A → B funkcionális függőség?',
    options: [
      'Hogy R már BCNF-ben van',
      'Hogy az R1(A, B) és R2(A, C) felbontás veszteségmentes: R = π_(A,B)(R) ⋈ π_(A,C)(R)',
      'Hogy B → A is fennáll',
      'Hogy minden függőség elveszik'
    ],
    correct: 1,
    explanation: 'Heath tétele szerint ha A → B fennáll R(A,B,C)-ben, akkor a közös A attribútum mentén történő R1(A,B), R2(A,C) felbontás veszteségmentes.'
  },
  {
    groupId: 'normalizalas',
    topicNum: '100',
    q: 'Mikor független egy R → {R1, R2} dekompozíció Rissanen tétele szerint?',
    options: [
      'Ha R1 és R2 diszjunkt (nincs közös oszlopuk)',
      'Ha a felbontás egyszerre veszteségmentes ((R1 ∩ R2) szuperkulcs R1-ben vagy R2-ben) ÉS függőségmegőrző ((F1 ∪ F2)+ = F+)',
      'Ha csak veszteségmentes',
      'Ha legalább 3 táblára bontjuk'
    ],
    correct: 1,
    explanation: 'Rissanen tétele pontosan a két feltétel (veszteségmentesség + függőségmegőrzés) együttes teljesülését követeli meg a független dekompozícióhoz.'
  },
  // 7. SQLAPI, SQLite
  {
    groupId: 'sqlapi_sqlite',
    topicNum: '102',
    q: 'Mi a helyes sorrendje a CURSOR kezelő parancsoknak az SQL API-ban?',
    options: [
      'OPEN → DECLARE → FETCH → CLOSE',
      'DECLARE → OPEN → FETCH (ciklusban) → CLOSE',
      'FETCH → DECLARE → OPEN → CLOSE',
      'DECLARE → FETCH → OPEN → CLOSE'
    ],
    correct: 1,
    explanation: 'Előbb deklaráljuk a kurzort (DECLARE), majd megnyitjuk/lefuttatjuk (OPEN), ciklusban olvassuk a sorokat (FETCH), végül lezárjuk (CLOSE).'
  },
  {
    groupId: 'sqlapi_sqlite',
    topicNum: '104',
    q: 'Mi a VDBE (Virtual Database Engine) szerepe az SQLite motorban?',
    options: [
      'A hálózati kliens-szerver kapcsolat titkosítása',
      'A kódgenerátor által előállított bájtkód végrehajtása (ezt lépteti az sqlite3_step)',
      'Csak a .tables parancs futtatása',
      'A felhasználói jelszavak ellenőrzése'
    ],
    correct: 1,
    explanation: 'Az SQLite az SQL-t bájtkódra fordítja, amelyet a belső regiszteralapú virtuális gép (VDBE) hajt végre.'
  },
  {
    groupId: 'sqlapi_sqlite',
    topicNum: '106',
    q: 'Melyik paranccsal kapcsoljuk be az idegen kulcs megszorítások ellenőrzését SQLite-ban?',
    options: [
      '.foreign_keys on',
      'PRAGMA foreign_keys = ON;',
      'SET FOREIGN_KEY_CHECKS = 1;',
      'ALTER DATABASE ENABLE FK;'
    ],
    correct: 1,
    explanation: 'SQLite-ban visszafelé kompatibilitási okokból alapból ki van kapcsolva az FK ellenőrzés; kapcsolatonként a PRAGMA foreign_keys = ON; utasítással aktiválható.'
  },
  {
    groupId: 'sqlapi_sqlite',
    topicNum: '110',
    q: 'SQLite C API-ban melyik visszatérési kód jelzi az sqlite3_step(stmt) hívásnál, hogy új eredménysor olvasható ki, és honnan indexelnek a bind vs. column függvények?',
    options: [
      'SQLITE_OK; mindkettő 0-tól indexel',
      'SQLITE_ROW; sqlite3_bind_* 1-től, sqlite3_column_* 0-tól indexel',
      'SQLITE_DONE; sqlite3_bind_* 0-tól, sqlite3_column_* 1-től indexel',
      'SQLITE_ROW; mindkettő 1-től indexel'
    ],
    correct: 1,
    explanation: 'SQLITE_ROW (100) jelzi az olvasható sort (SQLITE_DONE = 101 a végét). Klasszikus részlet: bind 1-től, column 0-tól indexel!'
  }
];
