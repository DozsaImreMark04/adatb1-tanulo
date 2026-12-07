window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'db_objektumok',
  number: 5,
  title: 'Adatbázis objektumok',
  shortTitle: '5. Objektumok & Védelem',
  description: 'Indexkezelés SQL-ben, származtatott táblák, VIEW kezelés/módosítás/CHECK opció, MERGE/ROWNUM/CASE, DBMS védelem, GRANT, REVOKE, ROLE.',
  topics: [
    {
      id: 't73',
      num: '73',
      title: 'Indexkezelés SQL-ben, automatikus index generálás',
      summary: 'Indexek létrehozása és törlése DDL parancsokkal, valamint az automatikusan létrejövő indexek esetei.',
      keyPoints: [
        '<strong>Létrehozás:</strong> <code>CREATE [UNIQUE] INDEX idx_nev ON tabla (oszlop1 [ASC|DESC], oszlop2);</code>',
        '<strong>Törlés:</strong> <code>DROP INDEX idx_nev;</code>',
        '<strong>Automatikus index generálás:</strong> A legtöbb DBMS (pl. Oracle, SQLite, PostgreSQL) <strong>automatikusan</strong> létrehoz egy egyedi (B-fa) indexet minden <code>PRIMARY KEY</code> és <code>UNIQUE</code> megszorításhoz, hogy gyorsan tudja ellenőrizni az egyediséget. (Fontos: <code>FOREIGN KEY</code>-re sok DBMS – pl. Oracle – NEM generál automatikusan indexet, azt érdemes kézzel létrehozni!)',
        '<strong>Összetett (kompozit) index és prefix szabály:</strong> <code>(a, b, c)</code> index gyorsítja az <code>a</code>-ra, az <code>(a, b)</code>-re és az <code>(a, b, c)</code>-re szűrő lekérdezéseket, de önmagában a <code>b</code>-re vagy <code>c</code>-re szűrőket általában nem.',
        '<strong>Mikor érdemes / nem érdemes indexelni?</strong> Érdemes: nagy táblák, nagy szelektivitású (sok különböző érték) <code>WHERE</code> / <code>JOIN</code> / <code>ORDER BY</code> oszlopok. Nem érdemes: nagyon kis táblák, nagyon gyakran módosított oszlopok, alacsony szelektivitás (pl. igen/nem mező — ott inkább bitmap index).'
      ],
      code: {
        lang: 'sql',
        content: `CREATE INDEX idx_hallgato_nev ON Hallgato(nev);
CREATE UNIQUE INDEX idx_hallgato_email ON Hallgato(email);
DROP INDEX idx_hallgato_nev;`
      },
      examTip: 'Mindig említsd meg: <code>PRIMARY KEY</code> és <code>UNIQUE</code> esetén a DBMS automatikusan generál indexet, <code>FOREIGN KEY</code>-nél jellemzően nem!',
      flashcard: {
        q: 'Milyen megszorításoknál generál a DBMS automatikusan indexet, és hogyan hozunk létre kézzel indexet SQL-ben?',
        a: 'Automatikusan: PRIMARY KEY és UNIQUE megszorításoknál. Kézzel: CREATE [UNIQUE] INDEX nev ON tabla(oszlop1, ...); törlés: DROP INDEX nev;'
      }
    },
    {
      id: 't74',
      num: '74',
      title: 'Származtatott táblák szerepe, működése',
      summary: 'Alaptáblákból lekérdezéssel (SELECT) előállított virtuális vagy ideiglenes relációk (VIEW, inline view, CTE, materializált nézet).',
      keyPoints: [
        '<strong>Fogalma:</strong> Olyan reláció, amelynek tartalma más (alap- vagy származtatott) táblákból egy lekérdezés eredményeként áll elő.',
        '<strong>Típusai:</strong><br>• <em>Nézet (VIEW):</em> Az adatszótárban névvel eltárolt lekérdezés (virtuális tábla — nem tárol saját adatot, minden eléréskor újra kiértékelődik).<br>• <em>Inline View (beágyazott származtatott tábla):</em> A <code>FROM (SELECT ...) alias</code> részben csak az adott lekérdezés idejére létező tábla.<br>• <em>CTE (Common Table Expression – WITH):</em> Elnevezett ideiglenes lekérdezés a fő <code>SELECT</code> előtt.<br>• <em>Materializált nézet (Materialized View):</em> Fizikailag is eltárolja a lekérdezés eredményét gyorsítás céljából (frissíteni/refresh-elni kell).',
        '<strong>Szerepe:</strong> Logikai adatfüggetlenség (külső séma), bonyolult lekérdezések egyszerűsítése/modularizálása, adatvédelem (csak bizonyos sorok/oszlopok láthatók).'
      ],
      examTip: 'Különböztesd meg a <strong>virtuális nézetet</strong> (csak a SELECT definíció tárolódik, mindig friss) és a <strong>materializált nézetet</strong> (fizikailag tárolt eredmény, gyorsabb olvasás, frissítést igényel)!',
      flashcard: {
        q: 'Mi a különbség a hagyományos VIEW és a materializált nézet között?',
        a: 'A hagyományos VIEW virtuális (csak a SELECT definíció tárolódik az adatszótárban, minden lekérdezéskor fut, mindig naprakész). A materializált nézet fizikailag is eltárolja az eredményt (gyorsabb olvasás, de frissíteni kell).'
      }
    },
    {
      id: 't75',
      num: '75',
      title: 'VIEW kezelés parancsai',
      summary: 'Nézetek létrehozása, felülírása, használata és törlése SQL-ben.',
      keyPoints: [
        '<strong>Létrehozás / módosítás:</strong><br><code>CREATE [OR REPLACE] VIEW nezet_nev [(oszlop1, oszlop2, ...)] AS SELECT ... [WITH READ ONLY | WITH CHECK OPTION];</code>',
        '<strong>Használat:</strong> A lekérdezésekben pontosan úgy használható, mint egy valódi tábla: <code>SELECT * FROM nezet_nev WHERE ...;</code>',
        '<strong>Törlés:</strong> <code>DROP VIEW nezet_nev;</code> — csak a nézet definícióját törli az adatszótárból, az alaptáblák adatai <strong>érintetlenek</strong> maradnak!',
        '<strong>Opciók:</strong><br>• <code>OR REPLACE</code>: meglévő nézet újradefiniálása a jogosultságok elvesztése nélkül.<br>• <code>WITH READ ONLY</code>: megtilt minden DML (INSERT/UPDATE/DELETE) műveletet a nézeten keresztül.<br>• <code>WITH CHECK OPTION</code>: ellenőrzi, hogy a módosított/beszúrt sorok megfelelnek-e a nézet <code>WHERE</code> feltételének.'
      ],
      code: {
        lang: 'sql',
        content: `CREATE OR REPLACE VIEW Aktiv_Hallgatok AS
SELECT neptun, nev, evfolyam
FROM Hallgato
WHERE aktiv = 1
WITH CHECK OPTION;

DROP VIEW Aktiv_Hallgatok;`
      },
      examTip: 'Hangsúlyozd: <code>DROP VIEW</code> NEM töröl adatot az alaptáblából!',
      flashcard: {
        q: 'Mi a VIEW létrehozásának és törlésének SQL szintaktikája, és mi történik az alaptábla adataival DROP VIEW esetén?',
        a: 'CREATE [OR REPLACE] VIEW nev AS SELECT ... [WITH CHECK OPTION | WITH READ ONLY]; és DROP VIEW nev; Az alaptábla adatai érintetlenek maradnak.'
      }
    },
    {
      id: 't76',
      num: '76',
      title: 'VIEW használata védelemben és összetett aggregációban',
      summary: 'A nézetek két kiemelt gyakorlati felhasználási területe: finomszemcsés jogosultságkezelés és többszintű összesítések.',
      keyPoints: [
        '<strong>1. Használat adatvédelemben (hozzáférés-szabályozás):</strong><br>• <em>Vertikális védelem (oszlopszűrés):</em> pl. elrejtjük a <code>fizetes</code> vagy <code>TAJ</code> oszlopot, és a felhasználónak csak a nézetre adunk <code>SELECT</code> jogot (az alaptáblára nem!).<br>• <em>Horizontális védelem (sorszűrés):</em> a felhasználó csak a saját részlegének vagy saját magának megfelelő sorokat láthatja (pl. <code>WHERE felhasznalo = USER</code>).',
        '<strong>2. Használat összetett (többszintű) aggregációban:</strong><br>• SQL-ben aggregációs függvények közvetlen egymásba ágyazása (pl. <code>MAX(AVG(fizetes))</code>) gyakran nem megengedett vagy nehezen olvasható.<br>• Megoldás: az első szintű összesítést (<code>GROUP BY</code>) egy <code>VIEW</code>-ba tesszük (pl. tanszékenkénti átlagfizetés), majd erre a nézetre futtatjuk a második szintű aggregációt (pl. <code>MAX(atlag_fiz)</code> vagy összehasonlítás az átlaggal).'
      ],
      code: {
        lang: 'sql',
        content: `-- 1. Védelem: fizetés elrejtése
CREATE VIEW Dolgozo_Publikus AS SELECT id, nev, tanszek_id FROM Dolgozo;
GRANT SELECT ON Dolgozo_Publikus TO vendeg;

-- 2. Összetett aggregáció: melyik tanszéken a legnagyobb az átlagfizetés?
CREATE VIEW Tanszek_Atlag AS
SELECT tanszek_id, AVG(fizetes) AS atlag FROM Oktato GROUP BY tanszek_id;

SELECT * FROM Tanszek_Atlag
WHERE atlag = (SELECT MAX(atlag) FROM Tanszek_Atlag);`
      },
      examTip: 'Védelemnél említsd meg mindkettőt: <strong>vertikális</strong> (oszlopok elrejtése) és <strong>horizontális</strong> (sorok szűrése <code>WHERE</code>-rel) védelem!',
      flashcard: {
        q: 'Hogyan segít a VIEW az adatvédelemben és az összetett aggregációban?',
        a: 'Védelem: vertikális (érzékeny oszlopok elrejtése) és horizontális (sorok szűrése) hozzáférés-korlátozás úgy, hogy a user csak a VIEW-ra kap jogot. Aggregáció: az első GROUP BY eredményét elmentve egyszerűen végezhető rajta újabb aggregáció (pl. MAX(atlag)).'
      }
    },
    {
      id: 't77',
      num: '77',
      title: 'VIEW módosítás jellemzése',
      summary: 'Mikor és hogyan hajtható végre INSERT, UPDATE vagy DELETE egy nézeten keresztül az alaptáblára leképezve.',
      keyPoints: [
        '<strong>Alapelv:</strong> A nézeten kiadott DML műveletet a DBMS lefordítja az alaptáblá(k)ra. Ez csak akkor lehetséges, ha a nézet minden sora és oszlopa <strong>egyértelműen visszavezethető</strong> egy alaptábla egyetlen konkrét sorára és oszlopára.',
        '<strong>Mikor NEM módosítható egy VIEW (tiltó feltételek):</strong><br>• Tartalmaz <code>DISTINCT</code>-et, <code>GROUP BY</code>-t, <code>HAVING</code>-et vagy aggregációs függvényt (<code>SUM, AVG, COUNT...</code>).<br>• Tartalmaz halmazműveletet (<code>UNION, INTERSECT, MINUS</code>).<br>• A módosítandó oszlop számított kifejezés (pl. <code>ar * 1.27</code>) vagy konstans.<br>• Több tábla <code>JOIN</code>-ja esetén általában csak korlátozottan (legfeljebb egyetlen "kulcsmegőrzött" tábla módosítható, vagy sehogy).<br>• <code>INSERT</code> esetén az alaptábla összes <code>NOT NULL</code> (és alapérték nélküli) oszlopának szerepelnie kell a nézetben.<br>• Ha <code>WITH READ ONLY</code> opcióval készült.',
        '<strong>Megkerülés (haladó):</strong> Összetett nézetek módosítása <code>INSTEAD OF</code> triggerrel oldható meg.'
      ],
      examTip: 'A vizsgán gyakran adnak egy VIEW definíciót (pl. <code>GROUP BY</code>-jal vagy számított oszloppal) és megkérdezik: módosítható-e, és miért nem!',
      flashcard: {
        q: 'Milyen esetekben NEM módosítható (updatable) egy SQL VIEW?',
        a: 'Ha tartalmaz DISTINCT-et, GROUP BY/HAVING-et, aggregációs függvényt, halmazműveletet (UNION), számított oszlopot, többtáblás JOIN-t (nem kulcsmegőrzött), WITH READ ONLY-t, vagy INSERT-nél hiányzik NOT NULL oszlop.'
      }
    },
    {
      id: 't78',
      num: '78',
      title: 'VIEW CHECK opció működése',
      summary: 'A WITH CHECK OPTION záradék, amely megakadályozza, hogy a nézeten keresztül olyan sor kerüljön be vagy módosuljon, amely kiesne a nézetből.',
      keyPoints: [
        '<strong>Probléma nélküle:</strong> Ha egy nézet pl. <code>WHERE ar > 1000</code> feltételű, <code>WITH CHECK OPTION</code> nélkül beszúrhatunk rajta keresztül <code>ar = 500</code> értékű sort — ez bekerül az alaptáblába, de magában a nézetben azonnal <em>eltűnik</em> (láthatatlanná válik)!',
        '<strong>WITH CHECK OPTION működése:</strong> Minden a nézeten keresztül kiadott <code>INSERT</code> és <code>UPDATE</code> esetén a DBMS ellenőrzi, hogy az új/módosított sor teljesíti-e a nézet <code>WHERE</code> feltételét. Ha <strong>nem</strong>, a műveletet <strong>hibával visszautasítja</strong>!',
        '<strong>Egymásba ágyazott nézeteknél (ANSI SQL):</strong><br>• <code>WITH LOCAL CHECK OPTION</code>: csak az aktuális nézet feltételét ellenőrzi.<br>• <code>WITH CASCADED CHECK OPTION</code> (alapértelmezett): az aktuális és az összes alatta lévő nézet feltételét is ellenőrzi.',
        '<strong>Fontos:</strong> Az <code>alaptáblán</code> közvetlenül végzett módosításokat a VIEW CHECK opció nem blokkolja — csak a nézeten keresztüli DML-t!'
      ],
      code: {
        lang: 'sql',
        content: `CREATE VIEW Draga_Termek AS
SELECT id, nev, ar FROM Termek WHERE ar > 1000
WITH CHECK OPTION;

-- HIBÁT DOB, mert ar = 500 nem teljesíti a WHERE ar > 1000 feltételt!
INSERT INTO Draga_Termek VALUES (10, 'Ceruza', 500);`
      },
      examTip: 'Kovács László mintavizsgájában konkrét feladat szerepel erre! Mindig nézd meg, hogy az <code>INSERT</code>/<code>UPDATE</code> új értéke teljesíti-e a VIEW <code>WHERE</code> feltételét!',
      flashcard: {
        q: 'Mit biztosít a WITH CHECK OPTION egy VIEW-nál?',
        a: 'Megakadályozza, hogy a nézeten keresztül végzett INSERT vagy UPDATE olyan sort hozzon létre/módosítson, amely már nem felel meg a nézet WHERE feltételének (különben hibával elutasítja).'
      }
    },
    {
      id: 't84',
      num: '84',
      title: 'SQL kibővítések: MERGE, ROWNUM, CASE',
      summary: 'Három fontos gyakorlati SQL eszköz: feltételes beszúrás/frissítés (MERGE), sorok számának korlátozása (ROWNUM) és feltételes kifejezés (CASE).',
      keyPoints: [
        '<strong>1. MERGE ("UPSERT" — SQL:2003, Oracle):</strong> Egyetlen atomi utasításban egyesíti az <code>UPDATE</code> és <code>INSERT</code> (opcionálisan <code>DELETE</code>) műveleteket egy forrás- és egy céltábla összevetésével.<br>• <code>WHEN MATCHED THEN UPDATE SET ...</code> (ha már létezik a kulcs)<br>• <code>WHEN NOT MATCHED THEN INSERT (...) VALUES (...)</code> (ha még nem létezik)',
        '<strong>2. ROWNUM (Oracle pszeudo-oszlop — Top-N lekérdezés):</strong><br>• A lekérdezés által visszaadott soroknak ad sorszámot 1-től indulva.<br>• <strong>Kritikus csapda 1:</strong> <code>WHERE ROWNUM > 5</code> mindig <strong>üres</strong> eredményt ad (mert az 1. sor sorszáma 1, nem > 5, eldobódik, a következő megint 1-et kap!). Csak <code>ROWNUM <= N</code> működik közvetlenül.<br>• <strong>Kritikus csapda 2:</strong> A <code>ROWNUM</code> az <code>ORDER BY</code> <strong>előtt</strong> osztódik ki! Ezért Top-N rendezett lekérdezéshez <strong>al-lekérdezésben</strong> kell előbb rendezni, majd kívül szűrni <code>WHERE ROWNUM <= N</code>-nel. (Szabványos/SQLite megfelelője: <code>LIMIT N</code> / <code>FETCH FIRST N ROWS ONLY</code>.)',
        '<strong>3. CASE (feltételes elágazás kifejezésben):</strong><br>• <em>Egyszerű CASE:</em> <code>CASE jegy WHEN 5 THEN "Jeles" ... ELSE "Egyéb" END</code><br>• <em>Keresett (Searched) CASE:</em> <code>CASE WHEN pont >= 90 THEN 5 WHEN pont >= 50 THEN 2 ELSE 1 END</code>'
      ],
      code: {
        lang: 'sql',
        content: `-- MERGE példa
MERGE INTO Cel c USING Forras f ON (c.id = f.id)
WHEN MATCHED THEN UPDATE SET c.ar = f.ar
WHEN NOT MATCHED THEN INSERT (id, ar) VALUES (f.id, f.ar);

-- Top 3 legdrágább termék (Oracle ROWNUM helyesen!)
SELECT * FROM (SELECT nev, ar FROM Termek ORDER BY ar DESC)
WHERE ROWNUM <= 3;

-- CASE példa
SELECT nev, CASE WHEN kor < 18 THEN 'Kiskorú' ELSE 'Felnőtt' END AS kat
FROM Szemely;`
      },
      examTip: 'Kovács László mintavizsgájában van <code>MERGE</code> példa! A <code>ROWNUM</code>-nál pedig a két csapda (<code>ROWNUM > N</code> üres + előbb <code>ORDER BY</code> al-SELECT-ben) biztos pontszerző!',
      flashcard: {
        q: 'Mire való a MERGE, a ROWNUM és a CASE, és mi a ROWNUM fő csapdája?',
        a: 'MERGE: feltételes UPDATE+INSERT (UPSERT). CASE: feltételes IF-THEN-ELSE kifejezés. ROWNUM: sorszám (Top-N), csapdája: az ORDER BY előtt osztódik ki (al-SELECT kell) és csak <= N feltétellel működik.'
      }
    },
    {
      id: 't85',
      num: '85',
      title: 'DBMS védelmi feladatkörök',
      summary: 'Az adatbázis-biztonság (CIA-hármas: bizalmasság, sértetlenség, rendelkezésre állás) megvalósítása a DBMS-ben.',
      keyPoints: [
        '<strong>1. Azonosítás és hitelesítés (Authentication):</strong> A felhasználó kilétének ellenőrzése (felhasználónév + jelszó, tanúsítvány, OS/LDAP integráció).',
        '<strong>2. Jogosultságkezelés / Hozzáférés-vezérlés (Authorization):</strong> Annak szabályozása, ki milyen objektumon milyen műveletet végezhet:<br>• <em>DAC (Discretionary Access Control – tetszőleges/önálló):</em> Objektum-tulajdonosok adnak/vonnak meg jogokat (<code>GRANT / REVOKE</code>).<br>• <em>RBAC (Role-Based Access Control – szerepköralapú):</em> Jogok szerepkörökhöz (<code>ROLE</code>) kötve.<br>• <em>MAC (Mandatory Access Control – kötelező):</em> Biztonsági szintek (titkos, szigorúan titkos) alapján.',
        '<strong>3. Nézetekkel történő finom védelem:</strong> Sor- és oszlopszintű elrejtés (<code>VIEW</code>).',
        '<strong>4. Naplózás és auditálás (Auditing):</strong> Ki, mikor, milyen adatot olvasott vagy módosított (utólagos visszakövethetőség).',
        '<strong>5. Titkosítás (Encryption):</strong> Adatok védelme tároláskor (at rest) és hálózaton (in transit — TLS).',
        '<strong>6. Mentés, helyreállítás és integritásvédelem:</strong> Adatvesztés és sérülés elleni védelem (backup/recovery, ACID).'
      ],
      examTip: 'A védelmi feladatköröknél említsd a <strong>hitelesítés → jogosultságkezelés (DAC/RBAC/MAC) → nézetek → audit/naplózás → titkosítás</strong> láncot!',
      flashcard: {
        q: 'Melyek a DBMS legfontosabb védelmi feladatkörök és hozzáférés-vezérlési modelljei?',
        a: 'Feladatkörök: hitelesítés, jogosultságkezelés, nézetalapú védelem, auditálás/naplózás, titkosítás, mentés/helyreállítás. Modellek: DAC (GRANT/REVOKE), RBAC (ROLE), MAC (biztonsági szintek).'
      }
    },
    {
      id: 't86',
      num: '86',
      title: 'GRANT parancs szintaktikája',
      summary: 'Rendszer- és objektumszintű jogosultságok, illetve szerepkörök átadása felhasználóknak vagy szerepköröknek (DCL).',
      keyPoints: [
        '<strong>Objektum-jogosultság adása:</strong><br><code>GRANT { jog1 [, jog2] | ALL [PRIVILEGES] } ON objektum_nev TO { felhasznalo | szerepkor | PUBLIC } [WITH GRANT OPTION];</code>',
        '<strong>Tipikus objektumjogok:</strong> <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE [(oszlop1, ...)]</code>, <code>DELETE</code>, <code>REFERENCES</code>, <code>ALTER</code>, <code>INDEX</code>.',
        '<strong>Rendszerjogosultság adása:</strong><br><code>GRANT CREATE TABLE, CREATE VIEW TO felhasznalo [WITH ADMIN OPTION];</code>',
        '<strong><code>WITH GRANT OPTION</code> (objektumjognál):</strong> A kedvezményezett továbbadhatja a kapott jogot más felhasználóknak is.<br><strong><code>WITH ADMIN OPTION</code> (rendszerjognál / szerepkörnél):</strong> A jogosultság/szerepkör továbbadható.',
        '<strong><code>PUBLIC</code>:</strong> Minden jelenlegi és jövőbeni felhasználónak megadja a jogot.'
      ],
      code: {
        lang: 'sql',
        content: `GRANT SELECT, UPDATE (fizetes) ON Dolgozo TO hr_user WITH GRANT OPTION;
GRANT CREATE VIEW TO hallgato_role;`
      },
      examTip: 'Figyelj a különbségre: objektumjognál <code>WITH GRANT OPTION</code>, rendszerjognál/ROLE-nál <code>WITH ADMIN OPTION</code>!',
      flashcard: {
        q: 'Mi a GRANT parancs szintaktikája objektumjogra, és mit jelent a WITH GRANT OPTION?',
        a: 'GRANT jogok ON objektum TO user/role/PUBLIC [WITH GRANT OPTION]; A WITH GRANT OPTION lehetővé teszi, hogy a felhasználó továbbadja a kapott jogot másoknak.'
      }
    },
    {
      id: 't87',
      num: '87',
      title: 'REVOKE parancs szintaktikája',
      summary: 'Korábban kiadott rendszer- és objektumjogosultságok vagy szerepkörök visszavonása (DCL).',
      keyPoints: [
        '<strong>Objektum-jogosultság visszavonása:</strong><br><code>REVOKE { jog1 [, jog2] | ALL [PRIVILEGES] } ON objektum_nev FROM { felhasznalo | szerepkor | PUBLIC } [CASCADE | RESTRICT];</code>',
        '<strong>Rendszerjog / ROLE visszavonása:</strong><br><code>REVOKE szerepkor_nev FROM felhasznalo;</code>',
        '<strong>Továbbadott jogok sorsa (<code>WITH GRANT OPTION</code> esetén):</strong><br>• <code>CASCADE</code> (Oracle-ben alapértelmezett objektumjogra): ha A megadta B-nek, B pedig C-nek, és A visszavonja B-től, akkor <strong>C-től is automatikusan visszavonódik</strong> (kivéve ha C más független forrásból is megkapta).<br>• <code>RESTRICT</code>: hibával megtagadja a visszavonást, ha léteznek továbbadott függő jogok.<br>• <em>Fontos eltérés:</em> <code>WITH ADMIN OPTION</code> (rendszerjog/ROLE) visszavonása <strong>NEM kaszkádol</strong>!'
      ],
      code: {
        lang: 'sql',
        content: `REVOKE UPDATE ON Dolgozo FROM hr_user;
REVOKE SELECT ON Hallgato FROM vendeg CASCADE;`
      },
      examTip: 'Említsd meg a <strong>kaszkádolt visszavonást</strong> (A → B → C láncnál ha A visszavonja B-től, C is elveszíti objektumjog esetén)!',
      flashcard: {
        q: 'Mi a REVOKE parancs szintaktikája, és mi történik a továbbadott objektumjogokkal visszavonáskor?',
        a: 'REVOKE jogok ON objektum FROM user/role [CASCADE | RESTRICT]; CASCADE esetén a WITH GRANT OPTION-nel továbbadott jogok is láncreakcióban visszavonódnak (kivéve ha más forrásból is megvan).'
      }
    },
    {
      id: 't88',
      num: '88',
      title: 'ROLE szerepe',
      summary: 'Szerepkör (jogosultságcsomag), amely leegyszerűsíti a nagy létszámú felhasználók jogosultságainak központi kezelését (RBAC).',
      keyPoints: [
        '<strong>Mi az a ROLE?</strong> Elnevezett jogosultságcsoport (tartalmazhat rendszerjogokat, objektumjogokat, sőt más szerepköröket is — szerepkör-hierarchia).',
        '<strong>Miért hasznos (szerepe)?</strong><br>• Ha 500 hallgatónak kell 20 táblára jogot adni, nem kell 10 000 <code>GRANT</code> parancsot kiadni: létrehozunk egy <code>hallgato_role</code> szerepkört, ahhoz rendeljük a 20 jogot, majd a szerepkört megadjuk a hallgatóknak.<br>• <strong>Dinamikus karbantartás:</strong> ha a szerepkör jogai változnak, az azonnal érvényesül minden tagra.<br>• <strong>Felhasználói munkakör-váltás:</strong> elég egy régi ROLE-t elvenni és egy újat adni.<br>• <strong>Aktív/inaktív szerepkörök:</strong> munkameneten belül <code>SET ROLE</code> paranccsal kapcsolható (akár jelszóval védve), csökkentve a véletlen károkozás kockázatát (legkisebb jogosultság elve).',
        '<strong>Parancsai:</strong> <code>CREATE ROLE nev;</code> → <code>GRANT jog ON tabla TO nev;</code> → <code>GRANT nev TO felhasznalo;</code> → <code>DROP ROLE nev;</code>.'
      ],
      code: {
        lang: 'sql',
        content: `CREATE ROLE oktato_role;
GRANT SELECT, INSERT, UPDATE ON Jegyek TO oktato_role;
GRANT oktato_role TO kovacs_l, nagy_a;`
      },
      examTip: 'A ROLE = <strong>RBAC (Role-Based Access Control)</strong> megvalósítása SQL-ben: felhasználók ↔ szerepkörök ↔ jogosultságok (N:M leképezés köztes réteggel).',
      flashcard: {
        q: 'Mi a ROLE szerepe az adatbázis-védelemben, és hogyan használjuk?',
        a: 'Jogosultságok csoportosítása munkakörök/szerepkörök szerint (RBAC). Egyszerűsíti az adminisztrációt és dinamikus módosítást tesz lehetővé: CREATE ROLE → GRANT jog TO role → GRANT role TO user.'
      }
    }
  ]
});
