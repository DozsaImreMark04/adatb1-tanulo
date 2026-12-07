window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'adatkezeles',
  number: 1,
  title: 'Adatkezelési alapok',
  shortTitle: '1. Adatkezelés',
  description: 'Állománykezelés rétegei, fájlstruktúrák, C / Java / C# fájl API, indexelés, B-fa, hashing, virtuális hash, DBMS felépítése.',
  topics: [
    {
      id: 't1',
      num: '1',
      title: 'Állománykezelés jellemzése',
      summary: 'Az állománykezelés az adatok háttértárolón (perzisztensen) történő logikai és fizikai megszervezése, elérése és karbantartása.',
      keyPoints: [
        '<strong>Állomány (file) fogalma:</strong> Összetartozó adatok (rekordok vagy bájtok) névvel ellátott, háttértárolón tárolt, tartós (perzisztens) gyűjteménye.',
        '<strong>Két fő nézőpont:</strong> <em>Logikai szerkezet</em> (amit a program/felhasználó lát: mezők, rekordok, sorok) és <em>fizikai szerkezet</em> (ahogyan a lemezen blokkokban, szektorokban tárolódik).',
        '<strong>Alapműveletek (CRUD + vezérlés):</strong> létrehozás, megnyitás, olvasás, írás, módosítás, törlés, pozicionálás (seek), lezárás.',
        '<strong>Hagyományos állománykezelés korlátai:</strong> adatredundancia, inkonzisztencia veszélye, adat-program függőség (ha változik a rekord szerkezete, a programot is módosítani kell), nehézkes konkurens hozzáférés és jogosultságkezelés — ezek vezettek a DBMS-ek megjelenéséhez.'
      ],
      examTip: 'Gyakori beugró kérdés: miért nem elég a sima állománykezelés nagy rendszerekhez? Sorold fel az adat-program függőséget, redundanciát, konkurencia- és integritáshiányt!',
      flashcard: {
        q: 'Mi a különbség az állomány logikai és fizikai szerkezete között, és mik a hagyományos fájlkezelés fő hátrányai?',
        a: 'Logikai: rekordok/mezők a program nézőpontjából; fizikai: blokkok/szektorok a háttértárolón. Hátrányok: adat-program függőség, redundancia, inkonzisztencia, gyenge konkurencia- és biztonságkezelés.'
      }
    },
    {
      id: 't2',
      num: '2',
      title: 'Állománykezelés rétegei',
      summary: 'Az alkalmazástól a fizikai lemezig tartó absztrakciós szintek, amelyek elrejtik a hardver részleteit.',
      keyPoints: [
        '<strong>1. Alkalmazási / Felhasználói réteg:</strong> A program logikai műveleteket ad ki (pl. rekord olvasása, <code>fread</code>, <code>StreamReader</code>).',
        '<strong>2. Logikai fájlrendszer (hozzáférési módszerek):</strong> Kezeli a fájlneveket, könyvtárszerkezetet, jogosultságokat, logikai rekordokat és elérési módokat (szekvenciális, közvetlen, indexelt).',
        '<strong>3. Fájlszervezési / Blokkszintű modul (pufferkezelés):</strong> A logikai rekordokat fizikai blokkokra/klaszterekre képezi le, kezeli a szabad helyeket (FAT, inode, bitmap) és a memóriapuffereket (cache).',
        '<strong>4. Alap fájlrendszer és eszközvezérlő (driver):</strong> Logikai blokkszámokat fizikai lemezcímekre (CHS/LBA) fordít, és hardverparancsokat küld a vezérlőnek.',
        '<strong>5. Fizikai réteg (hardver):</strong> HDD/SSD mágneses vagy flash tárolófelület, szektorok és blokkok tényleges írása/olvasása.'
      ],
      table: {
        headers: ['Réteg', 'Egység', 'Fő feladat'],
        rows: [
          ['Alkalmazási réteg', 'Logikai rekord / mező', 'Üzleti logika, API hívások'],
          ['Logikai fájlrendszer', 'Fájl, könyvtár, rekord', 'Névfeloldás, jogosultság, elérési mód'],
          ['Fájlszervezési réteg', 'Blokk / lap / klaszter', 'Blokkleképezés, pufferelés, szabad terület'],
          ['Eszközvezérlő (Driver)', 'Szektor / LBA cím', 'I/O parancsok, megszakításkezelés'],
          ['Fizikai hardver', 'Bit / bájt a lemezen', 'Tartós fizikai tárolás']
        ]
      },
      examTip: 'A réteges modell lényege az absztrakció: minden réteg csak az alatta lévő szolgáltatásait használja, így a lemez cseréje nem érinti az alkalmazást.',
      flashcard: {
        q: 'Sorold fel fentről lefelé az állománykezelés rétegeit!',
        a: '1. Alkalmazási réteg → 2. Logikai fájlrendszer → 3. Fájlszervezési / blokk- és pufferkezelő réteg → 4. Eszközvezérlő (driver) → 5. Fizikai háttértároló.'
      }
    },
    {
      id: 't3',
      num: '3',
      title: 'File struktúra típusok',
      summary: 'A rekordok fizikai és logikai elrendezési módjai az állományon belül az elérési minta függvényében.',
      keyPoints: [
        '<strong>Kupac (Heap / rendezetlen szekvenciális):</strong> Az új rekord egyszerűen a fájl végére kerül. Beszúrás O(1), keresés lineáris O(N). Kis vagy ritkán keresett táblákhoz jó.',
        '<strong>Rendezett szekvenciális (Sorted):</strong> Rekordok egy kulcs szerint rendezve. Keresés bináris kereséssel O(log N), tartomány-lekérdezés gyors, de a beszúrás/törlés költséges (átrendezés vagy túlcsordulási terület kell).',
        '<strong>Relatív / Közvetlen (Direct / Relative):</strong> Fix hosszúságú rekordok, ahol a rekord sorszámából közvetlenül kiszámítható a bájt-eltolás (<code>offset = i * rekord_hossz</code>). Elérés O(1).',
        '<strong>Indexelt / Index-szekvenciális (ISAM):</strong> Az adatfájl mellett külön indexstruktúra (kulcs → cím párok) gyorsítja a keresést. Támogatja a közvetlen és a rendezett szekvenciális feldolgozást is.',
        '<strong>Hasított (Hash):</strong> Hasítófüggvény számítja ki a kulcsból a tároló kosár (bucket) címét. Pontos kulcskeresés O(1), tartománykeresésre viszont alkalmatlan.'
      ],
      table: {
        headers: ['Struktúra', 'Keresés (=)', 'Tartomány (<, >)', 'Beszúrás'],
        rows: [
          ['Kupac (Heap)', 'O(N)', 'O(N)', 'O(1)'],
          ['Rendezett', 'O(log N)', 'Gyors', 'O(N) (költséges)'],
          ['Indexelt (B-fa)', 'O(log N)', 'Gyors', 'O(log N)'],
          ['Hash', 'O(1) átlag', 'O(N) (rossz)', 'O(1) átlag']
        ]
      },
      examTip: 'Vizsgán gyakran kérik a típusok összehasonlítását pontos keresés, tartománykeresés és beszúrás költsége szerint!',
      flashcard: {
        q: 'Melyik fájlstruktúra a legjobb pontos kulcskeresésre, és melyik tartománykeresésre?',
        a: 'Pontos kulcskeresésre a Hash (O(1)), tartománykeresésre (BETWEEN, <, >) a Rendezett vagy az Indexelt (B-fa, ISAM) struktúra.'
      }
    },
    {
      id: 't4',
      num: '4',
      title: 'C API szövegfile',
      summary: 'A C szabványos könyvtár (<stdio.h>) pufferelt, karakter- és sororientált szöveges fájlkezelő függvényei.',
      keyPoints: [
        '<strong>Alapadatstruktúra:</strong> <code>FILE *fp</code> mutató (fájl-leíró + I/O puffer + pozíciómutató + EOF/hiba jelzők).',
        '<strong>Megnyitás és lezárás:</strong> <code>fopen("adat.txt", "r")</code> (módok: <code>"r"</code> olvasás, <code>"w"</code> új/felülírás, <code>"a"</code> hozzáfűzés, <code>"r+"</code>/<code>"w+"</code> vegyes), lezárás: <code>fclose(fp)</code> (kiüríti a puffert!).',
        '<strong>Karakter- és sorolvasás/írás:</strong> <code>fgetc</code>/<code>fputc</code>, <code>fgets(buf, meret, fp)</code> / <code>fputs(str, fp)</code>.',
        '<strong>Formázott I/O:</strong> <code>fprintf(fp, "%s %d\\n", nev, kor)</code> és <code>fscanf(fp, "%s %d", nev, &kor)</code>.',
        '<strong>Jellemzők:</strong> Ember által olvasható ASCII/UTF-8 karakterek, változó sorhossz, sortörés-konverzió (Windows-on <code>\\n</code> ↔ <code>\\r\\n</code>). Fájl vége ellenőrzés: <code>feof(fp)</code> vagy visszatérési érték (<code>NULL</code> / <code>EOF</code>).'
      ],
      code: {
        lang: 'c',
        content: `#include <stdio.h>

FILE *fp = fopen("hallgatok.txt", "r");
if (fp != NULL) {
    char sor[256];
    while (fgets(sor, sizeof(sor), fp) != NULL) {
        printf("%s", sor);
    }
    fclose(fp);
}`
      },
      examTip: 'Mindig ellenőrizd a <code>fp == NULL</code> esetet, és ne felejtsd el említeni a <code>fclose(fp)</code> pufferürítő szerepét!',
      flashcard: {
        q: 'Milyen függvényekkel kezelünk szövegfájlt C-ben, és mi a különbség az fgets és az fscanf között?',
        a: 'fopen/fclose, fgetc/fputc, fgets/fputs, fprintf/fscanf. Az fgets egy teljes sort olvas biztonságos pufferhosszal, míg az fscanf formátumstring alapján szóköz/elválasztó mentén parsol.'
      }
    },
    {
      id: 't5',
      num: '5',
      title: 'C API bináris file',
      summary: 'A C nyelv bájt- és rekordorientált bináris fájlkezelése konverzió nélkül, közvetlen pozicionálással.',
      keyPoints: [
        '<strong>Megnyitási módok:</strong> A <code>b</code> módosító jelzi a bináris módot: <code>"rb"</code>, <code>"wb"</code>, <code>"ab"</code>, <code>"r+b"</code>, <code>"w+b"</code>. Nincs sortörés-konverzió, a memóriakép közvetlenül íródik ki.',
        '<strong>Blokk/rekord olvasás és írás:</strong> <code>size_t fread(void *ptr, size_t size, size_t count, FILE *fp)</code> és <code>fwrite(ptr, size, count, fp)</code>. Visszatérési értékük a sikeresen olvasott/írt elemek száma.',
        '<strong>Közvetlen pozicionálás (Random Access):</strong> <code>fseek(fp, offset, whence)</code>, ahol <code>whence</code> lehet <code>SEEK_SET</code> (elejétől), <code>SEEK_CUR</code> (aktuálistól), <code>SEEK_END</code> (végétől). Aktuális pozíció: <code>ftell(fp)</code>, elejére ugrás: <code>rewind(fp)</code>.',
        '<strong>Előnyök vs. hátrányok:</strong> Kompaktabb, gyorsabb (nincs szöveges konverzió), O(1) ugrás az i-edik fix méretű rekordra (<code>i * sizeof(Rekord)</code>), viszont nem ember által olvasható és architektúra-függő lehet (endianness, struct padding).'
      ],
      code: {
        lang: 'c',
        content: `typedef struct { int id; char nev[30]; double atlag; } Hallgato;

FILE *fp = fopen("adat.bin", "r+b");
Hallgato h;
// Ugrás a 3. rekordra (0-tól indexelve a 2-es):
fseek(fp, 2 * sizeof(Hallgato), SEEK_SET);
fread(&h, sizeof(Hallgato), 1, fp);
fclose(fp);`
      },
      examTip: 'A <code>fseek</code> + <code>sizeof(struct)</code> képlet az alapja a direkt/relatív fájlelérésnek — ezt írásbelin gyakran kérik!',
      flashcard: {
        q: 'Hogyan ugrunk közvetlenül a k-adik fix méretű rekordra egy bináris fájlban C-ben?',
        a: 'fseek(fp, k * sizeof(Rekord), SEEK_SET); majd fread(&rek, sizeof(Rekord), 1, fp);'
      }
    },
    {
      id: 't6',
      num: '6',
      title: 'Java/C# API filekezelés elvi modellje',
      summary: 'Objektumorientált adatfolyam (Stream) alapú, rétegezhető (Decorator minta) fájlkezelési architektúra.',
      keyPoints: [
        '<strong>Adatfolyam (Stream) elv:</strong> A fájl, hálózati kapcsolat és memóriapuffer egységes absztrakción (bájt- vagy karakterfolyamon) keresztül kezelhető.',
        '<strong>Két fő hierarchia:</strong> <em>Bájt-orientált folyamok</em> (Java: <code>InputStream</code>/<code>OutputStream</code>, C#: <code>Stream</code>/<code>FileStream</code>) és <em>karakter-orientált (szöveges) olvasók/írók</em> (Java: <code>Reader</code>/<code>Writer</code>, C#: <code>TextReader</code>/<code>TextWriter</code>, <code>StreamReader</code>/<code>StreamWriter</code>).',
        '<strong>Dekorátor (Decorator / láncolás) tervezési minta:</strong> Az alap folyam köré funkcionális rétegek csomagolhatók (pl. pufferelés, kódolás, adattípus-olvasás, tömörítés): <code>new BufferedReader(new FileReader("a.txt"))</code>.',
        '<strong>Különválasztott metaadat-kezelés:</strong> A fájlrendszeri műveleteket (létezés, méret, könyvtárak, másolás) külön osztályok végzik (Java: <code>java.nio.file.Path</code>, <code>Files</code>; C#: <code>File</code>, <code>FileInfo</code>, <code>Directory</code>).',
        '<strong>Automatikus erőforrás-felszabadítás:</strong> Java <code>try-with-resources</code>, C# <code>using</code> blokk garantálja a fájl lezárását kivétel esetén is.'
      ],
      code: {
        lang: 'java',
        content: `// Java: Dekorátor minta + try-with-resources
try (BufferedReader br = new BufferedReader(new FileReader("adat.txt"))) {
    String sor;
    while ((sor = br.readLine()) != null) {
        System.out.println(sor);
    }
}`
      },
      examTip: 'A kulcsszavak itt: <strong>Stream absztrakció</strong>, <strong>bájt vs. karakter folyam</strong>, <strong>Decorator (rétegezés) minta</strong> és <strong>try-with-resources / using</strong>!',
      flashcard: {
        q: 'Mi a Java és C# fájlkezelésének közös elvi modellje?',
        a: 'Stream (adatfolyam) absztrakció, bájt- és karakterfolyamok szétválasztása, Decorator mintával egymásba csomagolható rétegek (pl. pufferelés), külön metaadat API (Path/Files) és automatikus lezárás (try-with-resources / using).'
      }
    },
    {
      id: 't17',
      num: '17',
      title: 'Index szerepe, felépítése',
      summary: 'Az adatállománytól független segédstruktúra, amely kulcsértékek alapján gyorsítja a rekordok megtalálását.',
      keyPoints: [
        '<strong>Szerepe:</strong> A teljes tábla átvizsgálása (Full Table Scan, O(N)) helyett gyors, tipikusan O(log N) vagy O(1) keresést biztosít. Felgyorsítja a <code>WHERE</code>, <code>JOIN</code>, <code>ORDER BY</code> és egyediség-ellenőrzési műveleteket.',
        '<strong>Felépítése:</strong> Rendezett <code>(keresési kulcs, rekord-mutató / RID)</code> bejegyzésekből áll. Mivel az indexbejegyzések sokkal kisebbek a teljes rekordnál, több fér egy lemezblokkba → kevesebb lemez I/O.',
        '<strong>Sűrű (Dense) index:</strong> Az adatfájl minden rekordjához (vagy minden kulcsértékéhez) tartozik indexbejegyzés.',
        '<strong>Ritka (Sparse) index:</strong> Csak az egyes adatblokkok első rekordjához tartozik bejegyzés — megköveteli, hogy az adatfájl a kulcs szerint rendezve legyen!',
        '<strong>Elsődleges (Primary / Clustered) vs. Másodlagos (Secondary) index:</strong> Elsődlegesnél az adatok fizikai sorrendje megegyezik az index sorrendjével (egy táblán max. 1 lehet). Másodlagosból több is lehet, de mindig sűrűnek kell lennie.',
        '<strong>Többszintű index:</strong> Ha maga az index túl nagy, az indexre újabb index épül → fastruktúra (pl. B-fa / B+-fa). <strong>Ára:</strong> tárhelyigény és lassabb <code>INSERT/UPDATE/DELETE</code> (minden módosításkor az indexet is frissíteni kell).'
      ],
      examTip: 'Fontos különbség: ritka index CSAK rendezett (elsődleges) adatra építhető; másodlagos index mindig sűrű!',
      flashcard: {
        q: 'Mi a különbség a sűrű (dense) és a ritka (sparse) index között?',
        a: 'A sűrű index minden rekordhoz/kulcshoz tartalmaz bejegyzést (bármilyen sorrendű adatra jó). A ritka index csak blokkonként egy bejegyzést tárol, ezért az adatfájlnak rendezettnek kell lennie.'
      }
    },
    {
      id: 't18',
      num: '18',
      title: 'B-fa struktúra, elembeszúrás algoritmusa',
      summary: 'Kiegyensúlyozott, többágú keresőfa háttértárolókhoz optimalizálva (egy csomópont ≈ egy lemezblokk).',
      keyPoints: [
        '<strong>Struktúra (d rendű / fokszámú B-fa):</strong> Minden nem gyökér csomópontban legalább <code>d</code> és legfeljebb <code>2d</code> kulcs van (gyökérben min. 1, max. <code>2d</code>). Egy <code>k</code> kulcsot tartalmazó belső csomópontnak <code>k+1</code> gyermeke van.',
        '<strong>Kiegyensúlyozottság:</strong> Minden levél csomópont pontosan azonos szinten (mélységben) helyezkedik el → a keresési idő garantáltan <code>O(log_d N)</code>, nagyon alacsony famagassággal (3–4 szinten milliók tárolhatók).',
        '<strong>B+ fa eltérés (DBMS-ekben gyakori):</strong> A tényleges rekordmutatók csak a levelekben vannak, a belső csomópontok csak irányító kulcsokat tárolnak, és a levelek láncolt listában kapcsolódnak egymáshoz (szupergyors tartománykeresés).',
        '<strong>Elembeszúrás algoritmusa:</strong><br>1. Megkeressük a kulcs helyét a megfelelő <em>levél</em> csomópontban.<br>2. Beszúrjuk a kulcsot rendezett sorrendbe a levélbe.<br>3. Ha a levélben a kulcsok száma ≤ <code>2d</code> → <strong>KÉSZ</strong>.<br>4. Ha túlcsordulás (overflow, <code>2d+1</code> kulcs) történt → <strong>Csomópont vágás (split)</strong>: a középső kulcs felkerül a szülő csomópontba, a maradék két <code>d</code> elemű részre szakad.<br>5. Ha a szülő is túlcsordul, a vágás rekurzívan felfelé terjed. Ha a gyökér szakad ketté, új gyökér jön létre (csak ekkor nő a fa magassága!).'
      ],
      examTip: 'Kovács László mintavizsgájában visszatérő feladat egy 4–5 kulcsos B-fa beszúrási lépéseinek lerajzolása! Mindig a levélbe szúrj be, és túlcsorduláskor a középső elemet emeld fel!',
      flashcard: {
        q: 'Mi történik B-fába történő elembeszúráskor túlcsordulás (2d+1 kulcs) esetén?',
        a: 'A csomópont kettéválik (split) két d-elemű csomópontra, a középső kulcs pedig felkerül a szülőbe. Ez felfelé terjedhet; a fa magassága csak a gyökér kettéválásakor nő 1-gyel.'
      }
    },
    {
      id: 't19',
      num: '19',
      title: 'Hashing algoritmusok jellemzése, összevetés az index struktúrával',
      summary: 'Kulcs → cím direkt leképezés hasítófüggvénnyel, ütközéskezeléssel, összevetve a B-fa indexszel.',
      keyPoints: [
        '<strong>Alapelv:</strong> Egy <code>h(k)</code> hasítófüggvény a rekord <code>k</code> kulcsából közvetlenül kiszámítja a tároló kosár (bucket) címét (pl. maradékos osztás: <code>h(k) = k mod M</code>, ahol <code>M</code> prímszám).',
        '<strong>Ütközés (Collision):</strong> Két különböző kulcs azonos kosárba kerül (<code>h(k1) = h(k2)</code>).',
        '<strong>Ütközéskezelési technikák:</strong><br>• <em>Nyílt címzés (Open addressing):</em> lineáris vagy kvadratikus próbálkozás, dupla hasítás (következő szabad hely keresése).<br>• <em>Láncolás / Túlcsordulási lánc (Chaining):</em> minden kosárhoz túlcsordulási blokkok láncolt listája tartozik.',
        '<strong>Jó hasítófüggvény tulajdonságai:</strong> Gyorsan számítható, determinisztikus, egyenletesen szórja szét a kulcsokat a kosarak között.',
        '<strong>Összevetés az indexszel (B-fa):</strong> A hash pontos egyezésnél (<code>=</code>) O(1) (általában 1 I/O), míg a B-fa O(log N). Viszont a hash NEM rendezett, ezért tartomány-lekérdezésre (<code>&lt;, &gt;, BETWEEN</code>), prefix keresésre (<code>LIKE "ab%"</code>) és <code>ORDER BY</code>-ra alkalmatlan — ezekre a B-fa index való.'
      ],
      table: {
        headers: ['Szempont', 'Hash struktúra', 'B-fa Index'],
        rows: [
          ['Pontos keresés (=)', 'O(1) (nagyon gyors)', 'O(log N) (gyors)'],
          ['Tartománykeresés (<, >, BETWEEN)', 'Alkalmatlan (O(N))', 'Kiváló (rendezett levelek)'],
          ['Rendezett bejárás (ORDER BY)', 'Nem támogatja', 'Közvetlenül támogatja'],
          ['Méretezhetőség', 'Statikusnál újraszervezés kell', 'Dinamikusan kiegyensúlyozott']
        ]
      },
      examTip: 'Mindig emeld ki: egyenlőség-keresésben a hash gyorsabb, de relációs DBMS-ekben az alapértelmezett index a B+-fa, mert a tartománykeresést és rendezést is tudja!',
      flashcard: {
        q: 'Mikor jobb a hashing az indexnél, és mikor jobb a B-fa index a hashingnél?',
        a: 'Hashing jobb pontos egyenlőség-keresésnél (O(1)). B-fa index jobb tartománykeresésnél (<, >, BETWEEN), prefix keresésnél és rendezett bejárásnál.'
      }
    },
    {
      id: 't20',
      num: '20',
      title: 'Virtuális hash',
      summary: 'Dinamikus hasítási módszer, amely a fájlméret növekedésekor a teljes állomány átszervezése nélkül bővíti a kosarak számát.',
      keyPoints: [
        '<strong>Probléma a statikus hash-sel:</strong> Fix <code>M</code> kosárszám esetén ha megtelik a fájl, nőnek a túlcsordulási láncok és romlik a teljesítmény; ha megváltoztatjuk <code>M</code>-et, az összes rekordot újra kell hasítani (drága leállás).',
        '<strong>Virtuális (dinamikus) hash lényege:</strong> A kosarak száma dinamikusan nő (vagy csökken) az adatok mennyiségével, és egyszerre csak egy kosarat (vagy kis részhalmazt) kell szétosztani, nem az egész fájlt.',
        '<strong>Két fő megvalósítási elv:</strong><br>• <em>Bővíthető (Extendible) hashing:</em> Egy könyvtár (directory) mutat a kosarakra, a hash-érték első <code>d</code> bitjét használva. Ha egy kosár túlcsordul, csak azt a kosarat osztjuk ketté (szükség esetén a könyvtár duplázódik).<br>• <em>Lineáris hashing:</em> Könyvtár nélkül, egy hasítófüggvény-családdal (<code>h_i(k) = k mod (2^i * M)</code>) és egy <code>split</code> mutatóval sorban, fokozatosan osztja ketté a kosarakat.',
        '<strong>Előnye:</strong> Folyamatosan fenntartja az O(1) közeli elérési időt növekvő adatbázisnál is, anélkül hogy le kellene állítani a rendszert teljes újrahasításra.'
      ],
      examTip: 'A lényeg a statikus vs. dinamikus/virtuális különbség: statikusnál az egész fájlt újra kell hasítani, virtuálisnál fokozatosan, kosaranként történik a bővítés!',
      flashcard: {
        q: 'Milyen problémát old meg a virtuális (dinamikus) hash a statikus hash-hez képest?',
        a: 'Elkerüli a teljes állomány költséges újrahasítását az adatok növekedésekor: dinamikusan, kosaranként bővíti a címtartományt (pl. extendible vagy linear hashing).'
      }
    },
    {
      id: 't21',
      num: '21',
      title: 'Adatbázis és DBMS fogalma',
      summary: 'Az adatbázis strukturált, integrált, tartós adatgyűjtemény; a DBMS az azt kezelő és védő szoftverrendszer.',
      keyPoints: [
        '<strong>Adatbázis (Database, DB):</strong> Egy adott szakterülethez (minivilághoz) tartozó, egymással logikai kapcsolatban álló, strukturált, minimális redundanciájú, perzisztens adatok és az őket leíró metaadatok (séma/adatszótár) gyűjteménye.',
        '<strong>DBMS (Database Management System – Adatbázis-kezelő rendszer):</strong> Általános célú szoftverrendszer, amely lehetővé teszi az adatbázis definiálását (DDL), manipulálását (DML), lekérdezését (DQL), védelmét, konkurens elérését és hibák utáni helyreállítását.',
        '<strong>Adatbázis-rendszer (DBS):</strong> Adatbázis + DBMS + alkalmazások + felhasználók.',
        '<strong>DBMS fő előnyei a fájlkezeléssel szemben:</strong><br>• <em>Adatfüggetlenség</em> (fizikai és logikai — ANSI/SPARC 3-szintű architektúra: külső, koncepcionális, belső séma).<br>• <em>Redundancia csökkentése és integritás biztosítása.</em><br>• <em>Tranzakciókezelés (ACID)</em>, konkurencia-vezérlés, mentés/helyreállítás.<br>• <em>Jogosultságkezelés és biztonság.</em>'
      ],
      examTip: 'Mindig említsd meg az <strong>ANSI/SPARC háromszintű architektúrát</strong> (belső / koncepcionális / külső séma) és a fizikai + logikai adatfüggetlenséget!',
      flashcard: {
        q: 'Mi a különbség az adatbázis és a DBMS között, és mi a kétféle adatfüggetlenség?',
        a: 'Az adatbázis maga az integrált adatgyűjtemény (+metaadatok), a DBMS pedig a kezelőszoftver. Fizikai adatfüggetlenség: a belső tárolás módosítása nem érinti a logikai sémát; logikai adatfüggetlenség: a koncepcionális séma változása nem érinti a külső nézeteket/alkalmazásokat.'
      }
    },
    {
      id: 't23',
      num: '23',
      title: 'DBMS belső struktúrája',
      summary: 'A DBMS fő alrendszerei a lekérdezésfeldolgozótól a tranzakció- és tároláskezelőig.',
      keyPoints: [
        '<strong>1. Lekérdezés-feldolgozó (Query Processor):</strong><br>• <em>DDL fordító:</em> feldolgozza a sémadefiníciókat és frissíti az adatszótárat.<br>• <em>DML/SQL fordító és elemző (Parser):</em> szintaktikai és szemantikai ellenőrzés.<br>• <em>Lekérdezés-optimalizáló (Query Optimizer):</em> költségalapú vagy heurisztikus végrehajtási tervet (execution plan) választ.<br>• <em>Végrehajtó motor (Execution Engine):</em> lefuttatja a tervet.',
        '<strong>2. Tároláskezelő (Storage Manager):</strong><br>• <em>Pufferkezelő (Buffer Manager):</em> a lemezblokkok memóriabeli gyorsítótárazása.<br>• <em>Fájl- és indexkezelő:</em> fizikai rekordok, B-fák, szabad helyek kezelése.<br>• <em>Adatszótár (Data Dictionary / System Catalog):</em> a táblák, oszlopok, indexek, jogosultságok metaadatai.',
        '<strong>3. Tranzakció- és védelmi kezelő:</strong><br>• <em>Konkurencia-vezérlő:</em> zárak (locking), izoláció.<br>• <em>Helyreállítási (Recovery) modul:</em> naplófájl (WAL/redo/undo log) kezelése.<br>• <em>Jogosultság- és integritás-ellenőrző:</em> hozzáférési szabályok és megszorítások betartatása.'
      ],
      examTip: 'Ha blokkvázlatot kérnek: felül a felhasználók/alkalmazások → középen Lekérdezés-feldolgozó (Parser, Optimizer, Executor) + Tranzakciókezelő → alul Tároláskezelő (Buffer, File, Catalog) → legalul a Fizikai adatbázis (Adatok + Indexek + Napló + Adatszótár).',
      flashcard: {
        q: 'Melyik a DBMS három fő belső komponenscsoportja?',
        a: '1. Lekérdezés-feldolgozó (DDL/DML fordító, optimalizáló, végrehajtó), 2. Tároláskezelő (pufferkezelő, fájl/indexkezelő, adatszótár), 3. Tranzakció- és biztonságkezelő (konkurencia, naplózás/helyreállítás, jogosultságok).'
      }
    },
    {
      id: 't24',
      num: '24',
      title: 'DB felépítés fázisai',
      summary: 'Az adatbázis tervezésének és létrehozásának lépései a követelményelemzéstől a fizikai megvalósításig.',
      keyPoints: [
        '<strong>1. Követelményelemzés (Igényfelmérés):</strong> A minivilág feltérképezése, felhasználói igények, adatigények és tranzakciós/funkcionális követelmények összegyűjtése.',
        '<strong>2. Koncepcionális tervezés:</strong> DBMS-független, magas szintű szemantikai adatmodell készítése (tipikusan <strong>ER / EER diagram</strong> vagy UML osztálydiagram). Fókusz: mi a tárolandó adat és milyen kapcsolatok vannak.',
        '<strong>3. Logikai tervezés (Adatmodell leképezés):</strong> A koncepcionális modell átalakítása a választott adatmodellre (pl. <strong>relációs séma</strong>: táblák, elsődleges és idegen kulcsok), majd <strong>normalizálás</strong> (BCNF/3NF) az anomáliák megszüntetésére.',
        '<strong>4. Fizikai tervezés:</strong> Konkrét DBMS-re optimalizálás: adattípusok, indexek (B-fa/hash), particionálás, tárolási paraméterek, nézetek és jogosultságok meghatározása.',
        '<strong>5. Implementáció, tesztelés és üzemeltetés:</strong> <code>CREATE TABLE</code> / DDL szkriptek futtatása, adatfeltöltés, teljesítményhangolás (tuning), mentés és karbantartás.'
      ],
      examTip: 'A három klasszikus tervezési szint sorrendjét soha ne keverd össze: <strong>Koncepcionális (ER) → Logikai (Relációs + Normalizálás) → Fizikai (Indexek, DBMS-specifikus)</strong>!',
      flashcard: {
        q: 'Sorold fel az adatbázis felépítésének fő tervezési fázisait!',
        a: '1. Követelményelemzés → 2. Koncepcionális tervezés (ER/EER) → 3. Logikai tervezés (relációs séma + normalizálás) → 4. Fizikai tervezés (indexek, tárolás) → 5. Implementáció és karbantartás.'
      }
    }
  ]
});
