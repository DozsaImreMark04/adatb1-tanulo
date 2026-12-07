window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'sql',
  number: 4,
  title: 'SQL',
  shortTitle: '4. SQL',
  description: 'SQL története, parancscsoportok, CREATE/INSERT/UPDATE/DELETE/SELECT, JOIN-ok, aggregáció, al-SELECT, NULL és 3VL, hierarchikus SELECT.',
  topics: [
    {
      id: 't59',
      num: '59',
      title: 'SQL nyelv jellemzése, története',
      summary: 'Structured Query Language — a relációs adatbázis-kezelők nemzetközi szabványos, deklaratív, halmazorientált lekérdező és adatkezelő nyelve.',
      keyPoints: [
        '<strong>Jellemzése:</strong><br>• <em>Deklaratív (nem procedurális):</em> azt írjuk le, <strong>mit</strong> szeretnénk kapni, nem azt, hogyan (a végrehajtási tervet a DBMS optimalizálója választja ki).<br>• <em>Halmazorientált (multihalmaz/bag alapú):</em> egyszerre egész sorhalmazokon hajt végre műveleteket.<br>• <em>Egységes:</em> egyszerre támogatja az adatdefiníciót (DDL), manipulációt (DML), lekérdezést (DQL), jogosultságkezelést (DCL) és tranzakciókezelést (TCL).<br>• <em>Hordozható, de dialektusokkal:</em> szabványosított, mégis minden DBMS-nek van saját kibővítése (Oracle PL/SQL, MS T-SQL, PostgreSQL, SQLite).',
        '<strong>Története:</strong><br>• <em>1970:</em> E. F. Codd cikke a relációs adatmodellről.<br>• <em>1974:</em> IBM System R projekt keretében Chamberlin és Boyce kidolgozza a <strong>SEQUEL</strong> (Structured English Query Language) nyelvet → később átnevezik <strong>SQL</strong>-re.<br>• <em>1979:</em> Első kereskedelmi SQL DBMS (Oracle).<br>• <em>Szabványok:</em> ANSI/ISO <strong>SQL-86</strong>, <strong>SQL-89</strong>, <strong>SQL-92 (SQL2)</strong> (legfontosabb alap), <strong>SQL:1999 (SQL3)</strong> (rekurzív lekérdezések, OO elemek, triggerek), <strong>SQL:2003</strong> (MERGE, ablakfüggvények, XML), későbbi bővítések (SQL:2011, 2016 JSON, 2023).'
      ],
      examTip: 'Említsd meg az <strong>IBM System R / SEQUEL (1974)</strong> eredetet, a <strong>deklaratív</strong> jelleget és az <strong>SQL-92 / SQL:1999</strong> mérföldköveket!',
      flashcard: {
        q: 'Honnan ered az SQL nyelv, és miért nevezzük deklaratívnak?',
        a: 'Az 1974-es IBM System R projekt SEQUEL nyelvéből ered (Codd relációs modelljére építve), 1986 óta ANSI/ISO szabvány. Deklaratív, mert az elvárt eredményt adjuk meg, nem a végrehajtási algoritmust.'
      }
    },
    {
      id: 't60',
      num: '60',
      title: 'SQL parancsok csoportjai',
      summary: 'Az SQL utasítások funkcionális felosztása 5 fő csoportra: DDL, DML, DQL, DCL és TCL.',
      keyPoints: [
        '<strong>DDL (Data Definition Language – Adatdefiníciós nyelv):</strong> Az adatbázis szerkezetének (sémájának) és objektumainak létrehozása, módosítása, törlése: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>.',
        '<strong>DML (Data Manipulation Language – Adatmanipulációs nyelv):</strong> Táblák adatainak (sorainak) módosítása: <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>MERGE</code>.',
        '<strong>DQL (Data Query Language – Adatlekérdező nyelv):</strong> Adatok lekérdezése (gyakran a DML részének is tekintik): <code>SELECT</code>.',
        '<strong>DCL (Data Control Language – Adatvezérlő / jogosultsági nyelv):</strong> Hozzáférési jogosultságok és szerepkörök kezelése: <code>GRANT</code>, <code>REVOKE</code>.',
        '<strong>TCL (Transaction Control Language – Tranzakciókezelő nyelv):</strong> Tranzakciók véglegesítése és visszagörgetése: <code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code>.'
      ],
      table: {
        headers: ['Csoport', 'Magyar név', 'Fő parancsok'],
        rows: [
          ['DDL', 'Adatdefiníciós', 'CREATE, ALTER, DROP, TRUNCATE'],
          ['DML', 'Adatmanipulációs', 'INSERT, UPDATE, DELETE, MERGE'],
          ['DQL', 'Adatlekérdező', 'SELECT'],
          ['DCL', 'Adatvezérlő (védelem)', 'GRANT, REVOKE'],
          ['TCL', 'Tranzakciókezelő', 'COMMIT, ROLLBACK, SAVEPOINT']
        ]
      },
      examTip: 'Gyakori beugró: a <code>DROP</code> (DDL, egész táblát töröl) és a <code>DELETE</code> (DML, csak sorokat töröl, visszagörgethető) megkülönböztetése!',
      flashcard: {
        q: 'Melyek az SQL parancsok fő csoportjai és jellemző parancsaik?',
        a: 'DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE, MERGE), DQL (SELECT), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK, SAVEPOINT).'
      }
    },
    {
      id: 't61',
      num: '61',
      title: 'CREATE TABLE parancs szintaktikája',
      summary: 'Új relációs tábla (oszlopok, adattípusok, alapértékek, oszlop- és táblaszintű integritási megszorítások) létrehozása.',
      keyPoints: [
        '<strong>Alapvető felépítés:</strong> Táblanév, zárójelben az oszlopdefiníciók (<code>név típus [DEFAULT érték] [oszlop-megszorítások]</code>), majd opcionálisan a táblaszintű megszorítások (<code>CONSTRAINT név ...</code>).',
        '<strong>Gyakori adattípusok:</strong> <code>INT / INTEGER</code>, <code>NUMBER(p,s) / DECIMAL(p,s)</code>, <code>CHAR(n)</code>, <code>VARCHAR2(n) / VARCHAR(n)</code>, <code>DATE / TIMESTAMP</code>, <code>BLOB / CLOB</code>.',
        '<strong>Integritási megszorítások (Constraints):</strong><br>• <code>NOT NULL</code> (csak oszlopszinten)<br>• <code>UNIQUE</code><br>• <code>PRIMARY KEY</code> (többoszlopos kulcs csak táblaszinten adható meg!)<br>• <code>FOREIGN KEY (...) REFERENCES masik_tabla(...) [ON DELETE CASCADE | SET NULL]</code><br>• <code>CHECK (feltétel)</code>',
        '<strong>CTAS (Create Table As Select):</strong> Létező lekérdezés eredményéből is létrehozható tábla: <code>CREATE TABLE uj AS SELECT ...</code>.'
      ],
      code: {
        lang: 'sql',
        content: `CREATE TABLE Hallgato (
    neptun   CHAR(6)      PRIMARY KEY,
    nev      VARCHAR2(60) NOT NULL,
    evfolyam INT          DEFAULT 1 CHECK (evfolyam BETWEEN 1 AND 6),
    szak_id  INT,
    CONSTRAINT fk_hallg_szak FOREIGN KEY (szak_id)
        REFERENCES Szak(id) ON DELETE SET NULL
);`
      },
      examTip: 'Ne felejtsd el: összetett elsődleges kulcsot (<code>PRIMARY KEY (a, b)</code>) CSAK táblaszintű megszorításként lehet megadni!',
      flashcard: {
        q: 'Milyen integritási megszorításokat adhatunk meg a CREATE TABLE parancsban?',
        a: 'NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY ... REFERENCES (ON DELETE CASCADE/SET NULL), CHECK és DEFAULT alapérték.'
      }
    },
    {
      id: 't62',
      num: '62',
      title: 'INSERT parancs szintaktikája',
      summary: 'Új sorok (rekordok) beszúrása táblába egyedi értéklistával vagy lekérdezés (SELECT) eredményéből.',
      keyPoints: [
        '<strong>1. Egyedi sor beszúrása (oszloplistával — ajánlott):</strong><br><code>INSERT INTO tabla (oszlop1, oszlop2) VALUES (ertek1, ertek2);</code><br>A kihagyott oszlopok a <code>DEFAULT</code> értéket vagy <code>NULL</code>-t kapnak.',
        '<strong>2. Oszloplista nélkül:</strong><br><code>INSERT INTO tabla VALUES (e1, e2, ..., en);</code><br>Minden oszlophoz pontos sorrendben kell értéket adni.',
        '<strong>3. Több sor beszúrása lekérdezésből (INSERT ... SELECT):</strong><br><code>INSERT INTO cel_tabla (o1, o2) SELECT a1, a2 FROM forras WHERE ...;</code>',
        '<strong>Integritás ellenőrzés:</strong> Beszúráskor a DBMS ellenőrzi az összes <code>NOT NULL</code>, <code>PRIMARY KEY</code>, <code>UNIQUE</code>, <code>FOREIGN KEY</code> és <code>CHECK</code> megszorítást — bármelyik sérülése esetén a parancs hibával meghiúsul.'
      ],
      code: {
        lang: 'sql',
        content: `-- Egy sor beszúrása
INSERT INTO Hallgato (neptun, nev, szak_id)
VALUES ('ABC123', 'Kiss Péter', 2);

-- Tömeges beszúrás lekérdezésből
INSERT INTO Archiv_Hallgato (neptun, nev)
SELECT neptun, nev FROM Hallgato WHERE evfolyam > 5;`
      },
      examTip: 'Írásbelin mindig tüntesd fel az oszloplistát is (<code>INSERT INTO t (o1, o2) VALUES (...)</code>), és említsd meg az <code>INSERT INTO ... SELECT</code> formát!',
      flashcard: {
        q: 'Mi a két fő formája az SQL INSERT parancsnak?',
        a: '1. INSERT INTO tabla (oszlopok) VALUES (értékek); 2. INSERT INTO tabla (oszlopok) SELECT ... FROM ... WHERE ...;'
      }
    },
    {
      id: 't63',
      num: '63',
      title: 'UPDATE parancs szintaktikája',
      summary: 'Meglévő sorok attribútumértékeinek módosítása feltétel alapján (vagy a teljes táblán).',
      keyPoints: [
        '<strong>Szintaktika:</strong><br><code>UPDATE tabla_nev SET oszlop1 = kifejezes1, oszlop2 = kifejezes2 [WHERE feltetel];</code>',
        '<strong>WHERE záradék szerepe:</strong> Csak a feltételnek megfelelő sorokat módosítja. <strong>Vigyázat:</strong> <code>WHERE</code> nélkül a tábla <strong>összes sorát</strong> módosítja!',
        '<strong>Kifejezések és al-lekérdezések:</strong> A <code>SET</code> jobb oldalán állhat konstans, számított kifejezés (pl. <code>fizetes = fizetes * 1.1</code>), <code>DEFAULT</code>, <code>NULL</code>, vagy skalár al-lekérdezés is.',
        '<strong>Integritás:</strong> Ha egy módosítás megsért egy megszorítást (pl. PK duplikáció, FK hivatkozás), a teljes <code>UPDATE</code> utasítás visszagörgetődik.'
      ],
      code: {
        lang: 'sql',
        content: `UPDATE Oktato
SET fizetes = fizetes * 1.10
WHERE tanszek_id = (SELECT id FROM Tanszek WHERE nev = 'IIT');`
      },
      examTip: 'Mindig hangsúlyozd a <code>WHERE</code> elhagyásának következményét (minden sor módosul)!',
      flashcard: {
        q: 'Mi az UPDATE parancs szintaktikája, és mi történik, ha elhagyjuk a WHERE záradékot?',
        a: 'UPDATE tabla SET oszlop1 = kif1, ... WHERE feltetel; Ha elhagyjuk a WHERE-t, a tábla minden egyes sora módosul.'
      }
    },
    {
      id: 't64',
      num: '64',
      title: 'DELETE parancs szintaktikája',
      summary: 'Megadott feltételnek megfelelő sorok (vagy az összes sor) törlése egy táblából, a tábla szerkezetének megtartásával.',
      keyPoints: [
        '<strong>Szintaktika:</strong><br><code>DELETE FROM tabla_nev [WHERE feltetel];</code>',
        '<strong>WHERE nélkül:</strong> Törli a tábla összes sorát, de a tábla sémája, oszlopai, indexei és jogosultságai megmaradnak.',
        '<strong>Hivatkozási épség:</strong> Ha egy törlendő sorra idegen kulcs hivatkozik más táblából, a viselkedést az <code>ON DELETE</code> szabály határozza meg (<code>RESTRICT</code>: hiba, <code>CASCADE</code>: hivatkozó sorok is törlődnek, <code>SET NULL</code>: FK NULL lesz).',
        '<strong>DELETE vs. TRUNCATE vs. DROP:</strong><br>• <code>DELETE</code> (DML): feltételes, soronként naplózott, <code>ROLLBACK</code>-kel visszavonható.<br>• <code>TRUNCATE TABLE</code> (DDL): gyorsan törli az összes sort, általában nem görgethető vissza.<br>• <code>DROP TABLE</code> (DDL): magát a táblát is törli az adatszótárból.'
      ],
      code: {
        lang: 'sql',
        content: `DELETE FROM Hallgato
WHERE evfolyam = 6 AND neptun NOT IN (SELECT neptun FROM Szakdolgozat);`
      },
      examTip: 'A <code>DELETE</code> vs. <code>TRUNCATE</code> vs. <code>DROP</code> hármas összehasonlítása klasszikus vizsgakérdés!',
      flashcard: {
        q: 'Mi a különbség a DELETE, a TRUNCATE és a DROP TABLE között?',
        a: 'DELETE (DML): sorokat töröl WHERE alapján, visszagörgethető. TRUNCATE (DDL): gyorsan üríti az összes sort, a tábla megmarad. DROP TABLE (DDL): törli az adatokat és magát a táblasémát is.'
      }
    },
    {
      id: 't65',
      num: '65',
      title: 'SELECT parancs szintaktikája, komponensei',
      summary: 'Az SQL legfontosabb lekérdező parancsa, amelynek írási sorrendje eltér a logikai végrehajtási sorrendjétől.',
      keyPoints: [
        '<strong>Írási (szintaktikai) sorrend:</strong><br><code>SELECT [DISTINCT] oszlopok / kifejezések</code><br><code>FROM táblák [JOIN ...]</code><br><code>[WHERE sor-szűrő feltétel]</code><br><code>[GROUP BY csoportosító oszlopok]</code><br><code>[HAVING csoport-szűrő feltétel]</code><br><code>[ORDER BY rendezési oszlopok [ASC|DESC]]</code>',
        '<strong>Logikai kiértékelési (végrehajtási) sorrend (NAGYON FONTOS!):</strong><br>1. <code>FROM</code> / <code>JOIN</code> (forrástáblák összekapcsolása)<br>2. <code>WHERE</code> (sorok szűrése)<br>3. <code>GROUP BY</code> (csoportképzés)<br>4. <code>HAVING</code> (csoportok szűrése)<br>5. <code>SELECT</code> (projekció, kifejezések, aliasok, <code>DISTINCT</code>)<br>6. <code>ORDER BY</code> (eredmény rendezése)',
        '<strong>Következmény:</strong> A <code>SELECT</code>-ben megadott oszlop-alias általában használható az <code>ORDER BY</code>-ban, de NEM használható a <code>WHERE</code>-ben (mert a <code>WHERE</code> korábban fut le!).'
      ],
      examTip: 'A <strong>logikai végrehajtási sorrend</strong> (<code>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</code>) az egyik legfontosabb tudás az egész vizsgához!',
      flashcard: {
        q: 'Mi a SELECT utasítás logikai kiértékelési sorrendje?',
        a: '1. FROM/JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT (és DISTINCT) → 6. ORDER BY.'
      }
    },
    {
      id: 't66',
      num: '66',
      title: 'Projekció, szelekció megvalósítása SELECT-ben',
      summary: 'A relációs algebrai π és σ műveletek SQL-beli megfelelői és a duplikációkezelés (DISTINCT) különbsége.',
      keyPoints: [
        '<strong>Projekció (<code>π</code>) megvalósítása:</strong> A <code>SELECT</code> utáni oszloplistával (<code>SELECT nev, kor FROM Hallgato</code>). Az összes oszlop: <code>SELECT *</code>.<br>• <em>Fontos eltérés:</em> Az SQL multihalmaz-alapú, ezért a duplikált sorok kiszűréséhez explicit <code>SELECT DISTINCT</code> kulcsszó szükséges!',
        '<strong>Szelekció (<code>σ</code>) megvalósítása:</strong> A <code>WHERE</code> záradékkal.<br>• Összehasonlítók: <code>=, <>, !=, <, <=, >, >=</code><br>• Logikai operátorok: <code>AND, OR, NOT</code><br>• Tartomány és halmaz: <code>BETWEEN a AND b</code>, <code>IN (v1, v2, ...)</code><br>• Mintaillesztés: <code>LIKE</code> (<code>%</code> = 0 vagy több karakter, <code>_</code> = pontosan 1 karakter)<br>• NULL vizsgálat: <code>IS NULL</code>, <code>IS NOT NULL</code> (soha nem <code>= NULL</code>!)'
      ],
      code: {
        lang: 'sql',
        content: `SELECT DISTINCT nev, varos
FROM Hallgato
WHERE evfolyam BETWEEN 2 AND 4
  AND nev LIKE 'K%'
  AND email IS NOT NULL;`
      },
      examTip: 'Soha ne írj <code>WHERE oszlop = NULL</code>-t — csak <code>IS NULL</code> / <code>IS NOT NULL</code> helyes!',
      flashcard: {
        q: 'Hogyan valósítjuk meg a relációs algebrai projekciót és szelekciót SQL-ben, és mire kell figyelni a projekciónál?',
        a: 'Projekció: SELECT DISTINCT oszlopok (a DISTINCT kell a halmazszerű duplikációszűréshez). Szelekció: WHERE feltétel (=, BETWEEN, IN, LIKE, IS NULL, AND/OR/NOT).'
      }
    },
    {
      id: 't67',
      num: '67',
      title: 'Join típusok megvalósítása SELECT-ben',
      summary: 'Táblák összekapcsolásának ANSI SQL szintaktikái: INNER, LEFT/RIGHT/FULL OUTER, CROSS, NATURAL és Self-join.',
      keyPoints: [
        '<strong>CROSS JOIN (Descartes-szorzat):</strong> <code>SELECT * FROM A CROSS JOIN B;</code> (régi forma: <code>FROM A, B</code>).',
        '<strong>INNER JOIN (belső összekapcsolás):</strong> Csak a feltételnek megfelelő párokat adja vissza: <code>FROM A INNER JOIN B ON A.id = B.a_id</code> (vagy <code>USING (id)</code> azonos oszlopnévnél).',
        '<strong>NATURAL JOIN:</strong> Automatikusan az összes azonos nevű oszlopra egyenlőséggel kapcsol (veszélyes lehet, ha véletlen névegyezés van!).',
        '<strong>OUTER JOIN (külső összekapcsolások):</strong><br>• <code>LEFT [OUTER] JOIN</code>: a bal tábla minden sora megmarad (pár nélkül jobb oldalt <code>NULL</code>).<br>• <code>RIGHT [OUTER] JOIN</code>: a jobb tábla minden sora megmarad.<br>• <code>FULL [OUTER] JOIN</code>: mindkét tábla minden sora megmarad.',
        '<strong>SELF-JOIN:</strong> Ugyanaz a tábla kétszer szerepel eltérő alias-szal (<code>FROM Dolgozo d JOIN Dolgozo f ON d.fonok_id = f.id</code>).'
      ],
      code: {
        lang: 'sql',
        content: `-- Minden tanszék és oktatói (az üres tanszékek is megjelennek!)
SELECT t.nev AS tanszek, o.nev AS oktato
FROM Tanszek t
LEFT JOIN Oktato o ON t.id = o.tanszek_id;`
      },
      examTip: 'Gyakori trükkös kérdés: "Listázd azokat a tanszékeket, ahol nincs oktató!" → <code>LEFT JOIN ... WHERE o.id IS NULL</code> (vagy <code>NOT EXISTS</code>)!',
      flashcard: {
        q: 'Mikor használunk LEFT OUTER JOIN-t INNER JOIN helyett?',
        a: 'Amikor a bal oldali tábla azon sorait is látni akarjuk az eredményben, amelyeknek nincs megfelelő párjuk a jobb oldali táblában (a jobb oldali mezők ekkor NULL értéket kapnak).'
      }
    },
    {
      id: 't68',
      num: '68',
      title: 'Csoportképzés, aggregáció megvalósítása SELECT-ben',
      summary: 'Sorok csoportosítása GROUP BY-jal, összesítő függvények használata és a csoportok utólagos szűrése HAVING-gel.',
      keyPoints: [
        '<strong>Aggregációs függvények:</strong> <code>COUNT(*)</code> (minden sor, NULL-okkal együtt), <code>COUNT(oszlop)</code> (csak nem-NULL értékek), <code>COUNT(DISTINCT oszlop)</code>, <code>SUM(o)</code>, <code>AVG(o)</code>, <code>MIN(o)</code>, <code>MAX(o)</code>. (A <code>COUNT(*)</code> kivételével mind figyelmen kívül hagyják a <code>NULL</code> értékeket!)',
        '<strong>GROUP BY szabálya:</strong> A <code>SELECT</code> listában csak olyan oszlop szerepelhet aggregációs függvényen kívül, amelyik szerepel a <code>GROUP BY</code> záradékban!',
        '<strong>WHERE vs. HAVING:</strong><br>• <code>WHERE</code>: csoportosítás <strong>előtt</strong> szűri az egyedi sorokat (nem tartalmazhat aggregációs függvényt!).<br>• <code>HAVING</code>: csoportosítás <strong>után</strong> szűri a kész csoportokat (tartalmazhat <code>COUNT, AVG, SUM...</code> feltételt).'
      ],
      code: {
        lang: 'sql',
        content: `SELECT tanszek_id, COUNT(*) AS letszam, AVG(fizetes) AS atlag_fiz
FROM Oktato
WHERE aktiv = 1
GROUP BY tanszek_id
HAVING COUNT(*) >= 5 AND AVG(fizetes) > 450000;`
      },
      examTip: 'A <code>COUNT(*)</code> vs. <code>COUNT(oszlop)</code> és a <code>WHERE</code> vs. <code>HAVING</code> különbsége szinte minden vizsgán előjön!',
      flashcard: {
        q: 'Mi a különbség a WHERE és a HAVING, illetve a COUNT(*) és COUNT(oszlop) között?',
        a: 'WHERE a csoportosítás előtt szűr egyedi sorokra (nincs aggregáció), HAVING a GROUP BY után szűr csoportokra (lehet aggregáció). COUNT(*) a NULL-okat is számolja, COUNT(oszlop) csak a nem-NULL értékeket.'
      }
    },
    {
      id: 't69',
      num: '69',
      title: 'Al-SELECT használata, rendezés, alias-ok SELECT-ben',
      summary: 'Beágyazott lekérdezések (skalár, lista, korrelált, inline view), eredményrendezés (ORDER BY) és tábla-/oszlop-aliasok.',
      keyPoints: [
        '<strong>Al-SELECT (Subquery) típusai elhelyezkedés és eredmény szerint:</strong><br>• <em>Skalár al-lekérdezés:</em> 1 sor, 1 oszlop (pl. <code>WHERE fizetes > (SELECT AVG(fizetes) FROM Oktato)</code>).<br>• <em>Többsoros (lista):</em> <code>IN</code>, <code>NOT IN</code>, <code>ANY/SOME</code>, <code>ALL</code> operátorokkal.<br>• <em>Korrelált al-lekérdezés:</em> A belső lekérdezés hivatkozik a külső tábla aktuális sorára (gyakori az <code>EXISTS / NOT EXISTS</code> operátorral).<br>• <em>Inline View (FROM záradékban):</em> Al-lekérdezés mint ideiglenes tábla (kötelező alias-szal!).',
        '<strong>Rendezés (ORDER BY):</strong> <code>ORDER BY o1 ASC, o2 DESC [NULLS FIRST | LAST]</code>. Mindig a legvégén fut le; több oszlop esetén lexikografikus sorrendben rendez.',
        '<strong>Alias-ok:</strong><br>• <em>Oszlop-alias:</em> <code>SELECT fizetes * 12 AS eves_ber</code> (az <code>AS</code> opcionális; szóköz/speciális karakter esetén <code>"Éves bér"</code>).<br>• <em>Tábla-alias:</em> <code>FROM Hallgato h</code> (Oracle-ben tábla-aliasnál NEM írunk <code>AS</code>-t! Kötelező self-joinnál és rövidíti a hivatkozást).'
      ],
      code: {
        lang: 'sql',
        content: `-- Korrelált al-lekérdezés: átlag feletti fizetésűek a saját tanszékükön
SELECT o.nev, o.fizetes
FROM Oktato o
WHERE o.fizetes > (
    SELECT AVG(o2.fizetes) FROM Oktato o2 WHERE o2.tanszek_id = o.tanszek_id
)
ORDER BY o.fizetes DESC;`
      },
      examTip: 'Vigyázz a <code>NOT IN (SELECT ...)</code> csapdára: ha az al-lekérdezés eredményében akár egyetlen <code>NULL</code> is van, a <code>NOT IN</code> <strong>üres halmazt</strong> ad! Használj inkább <code>NOT EXISTS</code>-et!',
      flashcard: {
        q: 'Mi a korrelált al-lekérdezés, és miért biztonságosabb a NOT EXISTS a NOT IN-nél?',
        a: 'Korrelált al-lekérdezésnél a belső SELECT a külső lekérdezés aktuális sorára hivatkozik. A NOT IN üres eredményt ad, ha a belső lista tartalmaz NULL-t (3VL miatt), míg a NOT EXISTS helyesen kezeli a NULL-okat.'
      }
    },
    {
      id: 't71',
      num: '71',
      title: 'NULL érték kezelése, operátorai, 3VL működése, hatása',
      summary: 'Az ismeretlen/hiányzó érték kezelése SQL-ben, a háromértékű logika (TRUE, FALSE, UNKNOWN) és hatása a lekérdezésekre.',
      keyPoints: [
        '<strong>NULL jelentése:</strong> Ismeretlen, nem megadott vagy nem értelmezhető érték. <strong>Nem egyenlő</strong> a <code>0</code>-val és az üres stringgel (<code>""</code>) sem! (Kivétel: Oracle-ben az üres VARCHAR2 stringet NULL-ként kezeli.)',
        '<strong>NULL operátorai és függvényei:</strong><br>• Vizsgálat: <code>IS NULL</code>, <code>IS NOT NULL</code> (mert <code>NULL = NULL</code> eredménye <code>UNKNOWN</code>, nem <code>TRUE</code>!).<br>• Helyettesítés: <code>COALESCE(a, b, ...)</code> (ANSI szabvány, első nem-NULL érték), Oracle: <code>NVL(a, b)</code>, <code>NVL2</code>, <code>NULLIF(a, b)</code>.',
        '<strong>3VL (Háromértékű logika — TRUE, FALSE, UNKNOWN):</strong><br>• Bármely aritmetikai művelet <code>NULL</code>-lal → <code>NULL</code> (pl. <code>5 + NULL = NULL</code>).<br>• Bármely összehasonlítás <code>NULL</code>-lal (<code>=, <>, <, ></code>) → <code>UNKNOWN</code>.<br>• Logikai táblázat: <code>TRUE AND UNKNOWN = UNKNOWN</code>; <code>FALSE AND UNKNOWN = FALSE</code>; <code>TRUE OR UNKNOWN = TRUE</code>; <code>FALSE OR UNKNOWN = UNKNOWN</code>; <code>NOT UNKNOWN = UNKNOWN</code>.',
        '<strong>Gyakorlati hatásai:</strong><br>• A <code>WHERE</code> csak a <code>TRUE</code> sorokat engedi át (a <code>FALSE</code> és <code>UNKNOWN</code> kiesik → <code>WHERE x = 5 OR x <> 5</code> NEM adja vissza a NULL sorokat!).<br>• A <code>CHECK</code> megszorítás csak a <code>FALSE</code>-ot utasítja el (az <code>UNKNOWN</code> átmegy!).<br>• Az aggregációk (<code>SUM, AVG, COUNT(o)</code>) kihagyják a NULL-t; <code>GROUP BY</code> és <code>DISTINCT</code> egy csoportba teszi a NULL-okat.'
      ],
      table: {
        headers: ['A', 'B', 'A AND B', 'A OR B'],
        rows: [
          ['TRUE', 'UNKNOWN', 'UNKNOWN', 'TRUE'],
          ['FALSE', 'UNKNOWN', 'FALSE', 'UNKNOWN'],
          ['UNKNOWN', 'UNKNOWN', 'UNKNOWN', 'UNKNOWN']
        ]
      },
      examTip: 'Aranyszabály vizsgára: <code>WHERE</code> csak a <code>TRUE</code>-t engedi át, <code>CHECK</code> viszont csak a <code>FALSE</code>-t tiltja meg!',
      flashcard: {
        q: 'Mi a 3VL lényege, és miért veszélyes a WHERE x = 5 OR x <> 5 feltétel?',
        a: 'Háromértékű logika (TRUE, FALSE, UNKNOWN). NULL-lal való összehasonlítás UNKNOWN-t ad; a WHERE csak a TRUE sorokat adja vissza, így a NULL értékű sorok kimaradnak mindkét ágból.'
      }
    },
    {
      id: 't72',
      num: '72',
      title: 'Hierarchikus SELECT működése, parancsai',
      summary: 'Fa- vagy gráfszerkezetű (szülő–gyermek rekurzív) adatok bejárása SQL-ben (Oracle CONNECT BY és ANSI WITH RECURSIVE).',
      keyPoints: [
        '<strong>Probléma:</strong> Önhivatkozó táblában (pl. <code>Dolgozo(id, nev, fonok_id)</code>) tetszőleges mélységű alá-/fölérendeltségi lánc lekérdezése (amit az alap relációs algebra nem tud).',
        '<strong>1. Oracle hierarchikus SELECT (Kovács László tananyagában kiemelt!):</strong><br>• <code>START WITH feltétel</code>: meghatározza a gyökéreleme(ke)t (pl. <code>START WITH fonok_id IS NULL</code>).<br>• <code>CONNECT BY [NOCYCLE] PRIOR oszlop1 = oszlop2</code>: megadja a szülő → gyermek lépési irányt. A <code>PRIOR</code> az előző (szülő) sor értékére utal!<br>• <em>Pszeudo-oszlopok és függvények:</em> <code>LEVEL</code> (szintszám, gyökér = 1), <code>CONNECT_BY_ROOT</code>, <code>CONNECT_BY_ISLEAF</code>, <code>SYS_CONNECT_BY_PATH(nev, "/")</code>.<br>• <em>Rendezés testvérek között:</em> <code>ORDER SIBLINGS BY nev</code>.',
        '<strong>2. ANSI SQL szabványos megoldás (SQL:1999+, SQLite, PostgreSQL):</strong><br>• Rekurzív CTE (<code>WITH RECURSIVE</code>): egy <em>alapeset (anchor)</em> <code>UNION ALL</code> egy <em>rekurzív tag</em>, amely önmagára hivatkozik.'
      ],
      code: {
        lang: 'sql',
        content: `-- Oracle hierarchikus SELECT
SELECT LEVEL, LPAD(' ', (LEVEL-1)*2) || nev AS hierarchia
FROM Dolgozo
START WITH fonok_id IS NULL
CONNECT BY PRIOR id = fonok_id
ORDER SIBLINGS BY nev;

-- ANSI SQL / SQLite ekvivalens (WITH RECURSIVE)
WITH RECURSIVE Fa(id, nev, szint) AS (
    SELECT id, nev, 1 FROM Dolgozo WHERE fonok_id IS NULL
    UNION ALL
    SELECT d.id, d.nev, f.szint + 1
    FROM Dolgozo d JOIN Fa f ON d.fonok_id = f.id
)
SELECT * FROM Fa;`
      },
      examTip: 'Nagyon fontos az irány a <code>PRIOR</code>-nál: <code>CONNECT BY PRIOR id = fonok_id</code> → fentről lefelé (főnöktől beosztottakig); <code>CONNECT BY id = PRIOR fonok_id</code> → lentről felfelé!',
      flashcard: {
        q: 'Melyek az Oracle hierarchikus SELECT fő záradékai, és mit jelent a PRIOR kulcsszó?',
        a: 'START WITH (gyökér), CONNECT BY PRIOR (szülő-gyermek kapcsolat), LEVEL (mélység, gyökér=1), ORDER SIBLINGS BY. A PRIOR a szülő (előző szintű) sor oszlopára hivatkozik.'
      }
    }
  ]
});
