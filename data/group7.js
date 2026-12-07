window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'sqlapi_sqlite',
  number: 7,
  title: 'SQLAPI, SQLite',
  shortTitle: '7. SQL API & SQLite',
  description: 'SQL API típusai, CURSOR működése, SQLite jellemzése, motor, tárolási mód, vezérlő parancsok, C API (kapcsolat, parancs módok, prepare/step).',
  topics: [
    {
      id: 't100_sqlapi',
      num: '100',
      title: 'SQL API típusai',
      summary: 'A gazdanyelvi (C, Java, C#, Python) alkalmazások és az SQL DBMS összekapcsolásának fő megközelítései.',
      keyPoints: [
        '<strong>Miért kell SQL API?</strong> Az SQL deklaratív és halmazorientált (nem Turing-teljes), míg a gazdanyelvek procedurálisak/OO-k és soronként dolgoznak ("impedance mismatch" áthidalása).',
        '<strong>1. Beágyazott SQL (Embedded SQL, pl. Pro*C, ESQL):</strong> SQL utasítások közvetlenül a forráskódba írva (<code>EXEC SQL ...;</code>), amelyeket egy <em>előfordító (precompiler)</em> fordít át API hívásokra. Lehet statikus vagy dinamikus.',
        '<strong>2. Hívási szintű interfész (CLI – Call Level Interface):</strong> Standard függvénykönyvtárak, ahol az SQL parancsokat stringként adjuk át futásidőben. Példák: <strong>ODBC</strong> (C/C++), <strong>JDBC</strong> (Java), <strong>ADO.NET</strong> (C#), natív C API-k (pl. <strong>SQLite C API</strong>, libpq).',
        '<strong>3. Adatbázis-oldali procedurális nyelvek (Stored Procedures):</strong> A DBMS-en belül futó programok (Oracle <code>PL/SQL</code>, MS <code>T-SQL</code>).',
        '<strong>4. Objektum-relációs leképezők (ORM):</strong> Magasabb szintű réteg, amely a táblákat osztályokra, a sorokat objektumokra képezi le (pl. Hibernate, Entity Framework, SQLAlchemy).'
      ],
      examTip: 'A két legfontosabb klasszikus kategória, amit Kovács László mindig összevet: <strong>Beágyazott SQL</strong> (előfordító kell, fordítási idejű ellenőrzés) vs. <strong>CLI / natív API</strong> (függvényhívások, futásidejű rugalmasság)!',
      flashcard: {
        q: 'Melyek az SQL API fő típusai?',
        a: '1. Beágyazott SQL (Embedded SQL – előfordítóval), 2. CLI / natív függvénykönyvtár (ODBC, JDBC, ADO.NET, SQLite C API), 3. Tárolt eljárások (PL/SQL), 4. ORM keretrendszerek.'
      }
    },
    {
      id: 't102',
      num: '102',
      title: 'CURSOR működési elve az API-nál, CURSOR kezelő parancsok',
      summary: 'A halmazorientált SQL lekérdezés eredményének soronkénti (rekordonkénti) bejárását biztosító mutató mechanizmus.',
      keyPoints: [
        '<strong>Működési elve:</strong> Egy <code>SELECT</code> akár több ezer sort adhat vissza, de a gazdanyelv (C, Java stb.) egyszerre csak <em>egy</em> sort tud változókba olvasni. A <strong>CURSOR (kurzor)</strong> egy eredményhalmazhoz rendelt memóriaterület és egy <em>aktuális sorra mutató pozíciójelző</em>, amellyel sorról sorra léptethetjük az eredményt.',
        '<strong>A kurzor életciklusa és 4 alapvető kezelő parancsa (Beágyazott SQL / PL/SQL):</strong><br>1. <strong><code>DECLARE c_nev CURSOR FOR SELECT ...;</code></strong> — Deklarálás: a lekérdezés hozzárendelése a kurzorhoz (még nem fut le!).<br>2. <strong><code>OPEN c_nev;</code></strong> — Megnyitás: lefut a <code>SELECT</code>, létrejön az eredményhalmaz, a kurzor az 1. sor elé áll.<br>3. <strong><code>FETCH c_nev INTO :v1, :v2;</code></strong> — Olvasás és léptetés: a következő sor mezőit gazdaváltozókba másolja (ciklusban fut, amíg nincs több sor: <code>SQLCODE = 100</code> / <code>NOT FOUND</code>).<br>4. <strong><code>CLOSE c_nev;</code></strong> — Lezárás: felszabadítja az eredményhalmaz memóriáját és zárait.',
        '<strong>Kurzor típusok:</strong> Csak előre léptethető (forward-only) vs. görgethető (<code>SCROLL</code>: FIRST, LAST, PRIOR, NEXT), illetve csak olvasható vs. módosítható (<code>FOR UPDATE</code>, <code>WHERE CURRENT OF</code>).'
      ],
      code: {
        lang: 'sql',
        content: `EXEC SQL DECLARE h_cur CURSOR FOR
    SELECT neptun, nev FROM Hallgato WHERE evfolyam = 2;
EXEC SQL OPEN h_cur;
-- ciklusban amíg SQLCODE == 0:
EXEC SQL FETCH h_cur INTO :neptun_v, :nev_v;
EXEC SQL CLOSE h_cur;`
      },
      examTip: 'A 4 parancs sorrendje kötelező: <strong>DECLARE → OPEN → FETCH (ciklusban) → CLOSE</strong>!',
      flashcard: {
        q: 'Mi a CURSOR feladata, és mi a 4 fő kezelő parancsa sorrendben?',
        a: 'A halmazorientált SELECT eredményének soronkénti bejárása a gazdanyelvben. Parancsok: 1. DECLARE (definiálás), 2. OPEN (végrehajtás), 3. FETCH (következő sor olvasása ciklusban), 4. CLOSE (felszabadítás).'
      }
    },
    {
      id: 't103',
      num: '103',
      title: 'SQLite jellemzése',
      summary: 'Beágyazott, szerver nélküli, egyfájlos, önálló, ACID-kompatibilis, nyílt forráskódú (Public Domain) relációs DBMS.',
      keyPoints: [
        '<strong>Beágyazott és szerver nélküli (Serverless):</strong> Nincs külön adatbázis-szerver folyamat (ellentétben az Oracle/PostgreSQL/MySQL-lel). Az SQLite egy C függvénykönyvtár, amely közvetlenül az alkalmazás folyamatán belül fut.',
        '<strong>Nulla konfiguráció (Zero-configuration):</strong> Nem igényel telepítést, adminisztrációt vagy felhasználókezelést.',
        '<strong>Egyetlen hordozható fájl:</strong> A teljes adatbázis (minden tábla, index, nézet, trigger) egyetlen platformfüggetlen lemezfájlban tárolódik (vagy memóriában: <code>:memory:</code>).',
        '<strong>Teljes ACID tranzakciók:</strong> Áramkimaradás- és összeomlás-biztos (rollback journal vagy WAL naplózással).',
        '<strong>Dinamikus típusosság (Type Affinity):</strong> A típus az <em>értékhez</em> kötődik, nem mereven az oszlophoz (5 tárolási osztály: <code>NULL, INTEGER, REAL, TEXT, BLOB</code>).',
        '<strong>Felhasználási területek:</strong> Mobilalkalmazások (Android, iOS), böngészők, beágyazott rendszerek, asztali appok, prototípusok. (Nagy konkurens írási terhelésű többkiszolgálós rendszerekre kevésbé ideális.)'
      ],
      examTip: 'Sorold fel az 5 fő jelzőt: <strong>beágyazott, szerver nélküli (serverless), egyfájlos, nulla konfigurációs, ACID-kompatibilis</strong>!',
      flashcard: {
        q: 'Melyek az SQLite legfőbb jellemzői?',
        a: 'Beágyazott (C könyvtár), szerver nélküli (serverless), nulla konfigurációs, egyetlen platformfüggetlen fájlban tárol, ACID-kompatibilis, dinamikus típusosságú, Public Domain licencű.'
      }
    },
    {
      id: 't104',
      num: '104',
      title: 'SQLite motor',
      summary: 'Az SQLite belső réteges architektúrája: SQL fordító (Tokenizer, Parser, Code Generator), Virtuális Gép (VDBE) és Háttérrendszer (B-Tree, Pager, OS).',
      keyPoints: [
        '<strong>1. Core / Interfész réteg:</strong> A publikus C API (<code>sqlite3_open</code>, <code>sqlite3_prepare_v2</code>, <code>sqlite3_step</code> stb.) fogadja az alkalmazás hívásait.',
        '<strong>2. SQL fordító (SQL Command Processor):</strong><br>• <em>Tokenizer (Lexikális elemző):</em> karakterlánc → tokenek.<br>• <em>Parser (Szintaktikai elemző – Lemon alapú):</em> szintaxisfa építése.<br>• <em>Code Generator (Kódgenerátor + Optimalizáló):</em> a szintaxisfából bájtkódot (virtuális gépi utasításokat) fordít.',
        '<strong>3. Virtuális Gép — VDBE (Virtual Database Engine):</strong><br>• Regiszteralapú virtuális gép, amely végrehajtja a kódgenerátor által készített bájtkódot (hasonló a JVM-hez). A <code>sqlite3_step()</code> ezt a gépet lépteti!',
        '<strong>4. Háttérrendszer (Backend):</strong><br>• <em>B-Tree modul:</em> táblák (B+-fa) és indexek (B-fa) kezelése lapokon.<br>• <em>Pager (Lapkezelő):</em> fix méretű lapok olvasása/írása, gyorsítótár (cache), fájlzárolás és ACID tranzakciók (Rollback Journal / WAL).<br>• <em>OS Interface (VFS):</em> operációs rendszer független fájlműveletek.'
      ],
      examTip: 'A lényegi folyamatot jegyezd meg: <strong>SQL szöveg → Tokenizer → Parser → Code Generator → VDBE bájtkód → B-Tree → Pager → OS/Fájl</strong>!',
      flashcard: {
        q: 'Melyek az SQLite motor fő rétegei az SQL szövegtől a fájlrendszerig?',
        a: '1. C API interfész → 2. SQL fordító (Tokenizer, Parser, Code Generator) → 3. VDBE (Virtual Database Engine bájtkód-végrehajtó) → 4. Backend (B-Tree, Pager/ACID, OS/VFS interfész).'
      }
    },
    {
      id: 't105',
      num: '105',
      title: 'SQLite DB tárolási mód',
      summary: 'Fix méretű lapokra (page) osztott egyfájlos B-fa tárolás, 5 tárolási osztállyal és naplózásos (Rollback Journal / WAL) tranzakciókezeléssel.',
      keyPoints: [
        '<strong>Egyfájlos, laporientált (paged) felépítés:</strong> A teljes adatbázis egyetlen bináris fájl, amely egyenlő méretű <strong>lapokra (page)</strong> oszlik (alapértelmezetten 4096 bájt). Az 1. lap elején egy 100 bájtos fejléc és a <code>sqlite_schema</code> (régebben <code>sqlite_master</code>) katalógustábla található.',
        '<strong>B-fa alapú tárolás:</strong> Minden tábla és minden index egy vagy több lapból álló B-fa (táblák: 64 bites <code>rowid</code> szerinti B+-fa; indexek: B-fa).',
        '<strong>5 tárolási osztály (Storage Classes):</strong> <code>NULL</code>, <code>INTEGER</code> (1–8 bájt előjeles), <code>REAL</code> (8 bájtos IEEE 754 float), <code>TEXT</code> (UTF-8/16), <code>BLOB</code> (nyers bájtok). (Nincs külön DATE/BOOLEAN típus: számként vagy szövegként tárolódnak.)',
        '<strong>Tranzakciókezelési (naplózási) módok:</strong><br>• <em>Rollback Journal (alapértelmezett):</em> módosítás előtt az eredeti lapokat kimenti egy <code>-journal</code> fájlba.<br>• <em>WAL (Write-Ahead Logging):</em> az új változtatásokat egy külön <code>-wal</code> fájlba fűzi hozzá → az olvasók és az író párhuzamosan is futhatnak!',
        '<strong>Memória-adatbázis:</strong> Speciális <code>":memory:"</code> fájlnévvel csak RAM-ban is létrehozható ideiglenes adatbázis.'
      ],
      examTip: 'Ne felejtsd el a <strong>lapméretet (page)</strong>, az <strong>5 tárolási osztályt</strong> (NULL, INTEGER, REAL, TEXT, BLOB), a <strong>rowid</strong>-t és a <strong>Rollback Journal vs. WAL</strong> módot!',
      flashcard: {
        q: 'Hogyan tárolja az adatokat az SQLite fájlban, és melyik az 5 adattárolási osztálya?',
        a: 'Egyetlen bináris fájlban, fix méretű lapokra (page, pl. 4 KB) osztott B-fákban, Rollback Journal vagy WAL naplózással. Az 5 tárolási osztály: NULL, INTEGER, REAL, TEXT, BLOB.'
      }
    },
    {
      id: 't106',
      num: '106',
      title: 'SQLite vezérlő parancsok',
      summary: 'Az sqlite3 parancssori kliens (CLI) ponttal kezdődő (.dot) meta-parancsai és az SQL-alapú PRAGMA konfigurációs utasítások.',
      keyPoints: [
        '<strong>1. Parancssori pont-parancsok (Dot-commands — pontosvessző NÉLKÜL!):</strong><br>• <code>.help</code> — súgó megjelenítése<br>• <code>.open fajl.db</code> — adatbázisfájl megnyitása<br>• <code>.tables</code> — összes tábla listázása<br>• <code>.schema [tabla]</code> — <code>CREATE TABLE</code> definíciók kiírása<br>• <code>.headers on|off</code> — oszlopfejlécek megjelenítése<br>• <code>.mode column|csv|box|table|line</code> — kimeneti formátum beállítása<br>• <code>.read szkript.sql</code> — SQL fájl lefuttatása<br>• <code>.dump</code> / <code>.output fajl.sql</code> — adatbázis exportálása SQL-be<br>• <code>.import fajl.csv tabla</code> — CSV importálás<br>• <code>.quit</code> vagy <code>.exit</code> — kilépés',
        '<strong>2. PRAGMA parancsok (SQL-ből futtatható motor-vezérlés):</strong><br>• <code>PRAGMA foreign_keys = ON;</code> — idegen kulcs ellenőrzés bekapcsolása (SQLite-ban alapból KI van kapcsolva!)<br>• <code>PRAGMA table_info(tabla);</code> — tábla oszlopainak lekérdezése<br>• <code>PRAGMA journal_mode = WAL;</code> — naplózási mód váltása'
      ],
      code: {
        lang: 'sql',
        content: `.headers on
.mode column
.tables
.schema Hallgato
PRAGMA foreign_keys = ON;`
      },
      examTip: 'Két nagyon fontos részlet: a pont-parancsok végére <strong>NEM</strong> kell pontosvessző, és az SQLite-ban az idegen kulcs ellenőrzést a <code>PRAGMA foreign_keys = ON;</code> paranccsal kell bekapcsolni!',
      flashcard: {
        q: 'Sorolj fel legalább 6 SQLite vezérlő (dot) parancsot és egy fontos PRAGMA parancsot!',
        a: 'Dot-parancsok: .open, .tables, .schema, .headers on, .mode column, .read, .dump, .import, .quit. PRAGMA: PRAGMA foreign_keys = ON; (idegen kulcsok aktiválása).'
      }
    },
    {
      id: 't107',
      num: '107',
      title: 'SQLite API működési modell',
      summary: 'Két központi objektumra (sqlite3 kapcsolat és sqlite3_stmt előkészített utasítás) épülő, folyamatba ágyazott C API életciklus.',
      keyPoints: [
        '<strong>Két központi C objektum:</strong><br>• <code>sqlite3 *db</code> — adatbázis-kapcsolat (connection handle).<br>• <code>sqlite3_stmt *stmt</code> — előkészített SQL utasítás (prepared statement / lefordított VDBE bájtkód + kurzor állapot).',
        '<strong>Általános munkafolyamat (életciklus):</strong><br>1. <strong>Kapcsolat nyitása:</strong> <code>sqlite3_open()</code> / <code>sqlite3_open_v2()</code>.<br>2. <strong>SQL utasítás végrehajtása:</strong><br>   • <em>Egyszerű mód:</em> <code>sqlite3_exec()</code> (callback függvénnyel), VAGY<br>   • <em>Előkészített (prepared) mód:</em> <code>sqlite3_prepare_v2()</code> → opcionális <code>sqlite3_bind_*()</code> → ciklusban <code>sqlite3_step()</code> + <code>sqlite3_column_*()</code> → <code>sqlite3_reset()</code> (újrahasználat) → <code>sqlite3_finalize()</code>.<br>3. <strong>Kapcsolat zárása:</strong> <code>sqlite3_close()</code>.',
        '<strong>Hibakezelés:</strong> Minden API hívás egész visszatérési hibakódot ad (<code>SQLITE_OK = 0</code>, <code>SQLITE_ROW = 100</code>, <code>SQLITE_DONE = 101</code>, <code>SQLITE_ERROR</code> stb.); részletes hibaüzenet: <code>sqlite3_errmsg(db)</code>.'
      ],
      examTip: 'A két fő objektum (<code>sqlite3</code> és <code>sqlite3_stmt</code>) és a 3 kulcs visszatérési kód (<code>SQLITE_OK</code>, <code>SQLITE_ROW</code>, <code>SQLITE_DONE</code>) a tétel gerince!',
      flashcard: {
        q: 'Melyik a két központi objektum az SQLite C API-ban, és mi a teljes végrehajtási életciklus?',
        a: 'sqlite3 (kapcsolat) és sqlite3_stmt (előkészített utasítás). Életciklus: open → prepare_v2 → [bind] → step (+ column_* olvasás ciklusban) → finalize → close.'
      }
    },
    {
      id: 't108',
      num: '108',
      title: 'SQLite API kapcsolat felvétel',
      summary: 'Adatbázisfájl megnyitása/létrehozása és biztonságos lezárása az SQLite C API függvényeivel.',
      keyPoints: [
        '<strong>Alap megnyitás:</strong><br><code>int sqlite3_open(const char *filename, sqlite3 **ppDb);</code><br>Megnyitja a megadott fájlt; ha nem létezik, <strong>automatikusan létrehozza</strong>! Speciális fájlnév: <code>":memory:"</code> (memóriabeli DB).',
        '<strong>Részletes (ajánlott) megnyitás:</strong><br><code>int sqlite3_open_v2(const char *filename, sqlite3 **ppDb, int flags, const char *zVfs);</code><br>Finomhangolható módjelzőkkel (<code>flags</code>):<br>• <code>SQLITE_OPEN_READONLY</code> (csak olvasás)<br>• <code>SQLITE_OPEN_READWRITE</code> (írás-olvasás, hiba ha nincs meg)<br>• <code>SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE</code> (alapértelmezett viselkedés)',
        '<strong>Lezárás:</strong><br><code>int sqlite3_close(sqlite3 *db);</code> (vagy <code>sqlite3_close_v2</code>).<br>Fontos: lezárás előtt minden <code>sqlite3_stmt</code>-et fel kell szabadítani (<code>sqlite3_finalize</code>), különben <code>SQLITE_BUSY</code> hibát ad! Még sikertelen <code>sqlite3_open</code> után is érdemes <code>sqlite3_close(db)</code>-t hívni a memória felszabadítására.'
      ],
      code: {
        lang: 'c',
        content: `sqlite3 *db = NULL;
int rc = sqlite3_open_v2("egyetem.db", &db,
    SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE, NULL);
if (rc != SQLITE_OK) {
    fprintf(stderr, "Hiba: %s\\n", sqlite3_errmsg(db));
    sqlite3_close(db);
    return 1;
}
// ... SQL műveletek ...
sqlite3_close(db);`
      },
      examTip: 'Mindig említsd meg a <code>sqlite3_open</code> vs. <code>sqlite3_open_v2</code> (flags!) különbséget és a <code>":memory:"</code> lehetőséget!',
      flashcard: {
        q: 'Hogyan nyitunk meg és zárunk le adatbázis-kapcsolatot SQLite C API-ban?',
        a: 'sqlite3_open(fajl, &db) vagy sqlite3_open_v2(fajl, &db, flags, NULL) (pl. READONLY / READWRITE | CREATE). Lezárás: sqlite3_close(db) a statement-ek finalize-olása után.'
      }
    },
    {
      id: 't109',
      num: '109',
      title: 'SQLite API parancs módok',
      summary: 'Az SQL utasítások futtatásának két fő módja SQLite-ban: a kényelmi callback-es sqlite3_exec és a többlépcsős prepared statement mód.',
      keyPoints: [
        '<strong>1. Egyszerű / Kényelmi mód — <code>sqlite3_exec()</code>:</strong><br><code>sqlite3_exec(db, sql, callback_fn, arg, &errMsg)</code><br>• Belül egyetlen hívásban elvégzi a <code>prepare → step → finalize</code> lépéseket, akár több pontosvesszővel elválasztott SQL parancsra is.<br>• Eredménysoroknál minden sorra meghívja a megadott <strong>callback függvényt</strong> (minden értéket <code>char*</code> szövegként ad át!).<br>• <em>Előny:</em> rövid kód DDL-hez (<code>CREATE TABLE</code>) vagy egyszerű parancsokhoz.<br>• <em>Hátrány:</em> nincs típusos olvasás, nincs paraméterkötés (SQL injection veszély!), ismételt futtatásnál lassabb.',
        '<strong>2. Előkészített utasítás mód — <code>prepare / bind / step / finalize</code>:</strong><br>• Az SQL egyszer fordul bájtkódra (<code>sqlite3_prepare_v2</code>), paraméterekkel biztonságosan bind-olható (<code>?</code>, <code>:nev</code> → <strong>véd az SQL injection ellen!</strong>).<br>• Típusos oszlopolvasás (<code>sqlite3_column_int</code>, <code>_double</code>, <code>_text</code>, <code>_blob</code>).<br>• Ciklusban újrahasznosítható (<code>sqlite3_reset</code> + új <code>bind</code>) → sokkal gyorsabb tömeges beszúrásnál.',
        '<strong>3. (Régebbi kényelmi mód):</strong> <code>sqlite3_get_table()</code> — az egész eredményt memóriába tölti egy stringtömbbe (ma már elavult/nem ajánlott).'
      ],
      examTip: 'Összevetésnél a két kulcsérv a <code>prepare/step</code> mellett: <strong>típusos adatkezelés + paraméterezhetőség (SQL injection védelem) + jobb teljesítmény ismételt futtatáskor</strong>!',
      flashcard: {
        q: 'Mi a különbség az sqlite3_exec() és a prepare/step parancs mód között?',
        a: 'sqlite3_exec(): egylépéses wrapper, callback-kel csak szövegként adja át az értékeket, nincs paraméter-bind (DDL-hez jó). prepare/step: egyszer fordít, típusos olvasás, paraméterezhető (SQL injection ellen véd) és újrahasználható.'
      }
    },
    {
      id: 't110',
      num: '110',
      title: 'SQLite API prepare és step',
      summary: 'Az előkészített utasítás (prepared statement) fordítása bájtkódra (prepare_v2), paraméterkötése (bind), soronkénti léptetése (step) és felszabadítása (finalize).',
      keyPoints: [
        '<strong>1. Előkészítés — <code>sqlite3_prepare_v2(db, sql, -1, &stmt, NULL)</code>:</strong><br>Lefordítja az SQL szöveget VDBE bájtkódra, és létrehozza a <code>sqlite3_stmt</code> objektumot (még NEM hajtja végre!).',
        '<strong>2. Paraméterkötés (opcionális) — <code>sqlite3_bind_*()</code>:</strong><br>Pl. <code>sqlite3_bind_int(stmt, 1, 20)</code>, <code>sqlite3_bind_text(stmt, 2, "Kiss", -1, SQLITE_TRANSIENT)</code>. <em>Figyelem:</em> a paraméterek indexelése <strong>1-től</strong> indul!',
        '<strong>3. Végrehajtás / Léptetés — <code>sqlite3_step(stmt)</code>:</strong><br>Elindítja vagy továbblépteti a VDBE gépet:<br>• Visszatérési értéke <code>SQLITE_ROW</code> (100): új eredménysor áll rendelkezésre → kiolvassuk a mezőket <code>sqlite3_column_int(stmt, 0)</code>, <code>sqlite3_column_text(stmt, 1)</code> függvényekkel! (<em>Figyelem:</em> az oszlopok indexelése <strong>0-tól</strong> indul!)<br>• Visszatérési értéke <code>SQLITE_DONE</code> (101): a parancs befejeződött (DML-nél azonnal ezt adja, SELECT-nél az utolsó sor után).',
        '<strong>4. Újrahasználat és felszabadítás:</strong><br>• <code>sqlite3_reset(stmt)</code>: alapállapotba állítja a kurzort új paraméterekkel való ismételt futtatáshoz.<br>• <code>sqlite3_finalize(stmt)</code>: felszabadítja a lefordított utasítás memóriáját (kötelező!).'
      ],
      code: {
        lang: 'c',
        content: `sqlite3_stmt *stmt;
const char *sql = "SELECT neptun, nev FROM Hallgato WHERE evfolyam = ?;";

if (sqlite3_prepare_v2(db, sql, -1, &stmt, NULL) == SQLITE_OK) {
    sqlite3_bind_int(stmt, 1, 2); // paraméter index: 1-től!
    while (sqlite3_step(stmt) == SQLITE_ROW) {
        const unsigned char *nep = sqlite3_column_text(stmt, 0); // oszlop: 0-tól!
        const unsigned char *nev = sqlite3_column_text(stmt, 1);
        printf("%s - %s\\n", nep, nev);
    }
    sqlite3_finalize(stmt);
}`
      },
      examTip: 'Klasszikus beugró részlet: <code>sqlite3_bind_*</code> <strong>1-től</strong> indexel, míg <code>sqlite3_column_*</code> <strong>0-tól</strong>! És mindig ellenőrizd: <code>SQLITE_ROW</code> vs. <code>SQLITE_DONE</code>!',
      flashcard: {
        q: 'Mit csinál az sqlite3_prepare_v2 és az sqlite3_step, és mi a két legfontosabb visszatérési kódja a step-nek?',
        a: 'prepare_v2: VDBE bájtkódra fordítja az SQL-t (stmt). step: végrehajtja/lépteti. Kódok: SQLITE_ROW (új sor olvasható column_* függvényekkel) és SQLITE_DONE (befejeződött). Végén finalize kötelező.'
      }
    }
  ]
});
