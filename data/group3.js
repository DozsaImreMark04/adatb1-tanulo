window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'relacios_algebra',
  number: 3,
  title: 'Relációs algebra, relációs séma',
  shortTitle: '3. Relációs algebra',
  description: 'Reláció struktúra, idegen kulcs, halmazorientáltság, ER→relációs konverzió, integritási szabályok, relációs algebra műveletei és korlátai.',
  topics: [
    {
      id: 't43',
      num: '43',
      title: 'Reláció struktúra (mező, rekord, reláció, kulcs)',
      summary: 'E. F. Codd (1970) matematikai halmazelméletre épülő táblázatos adatmodelljének alapfogalmai.',
      keyPoints: [
        '<strong>Tartomány (Domain, D):</strong> Atomi (oszthatatlan) értékek megengedett halmaza (pl. egész számok, dátumok).',
        '<strong>Attribútum / Mező (oszlop):</strong> A reláció egy megnevezett tulajdonsága, amely egy adott tartományból veszi fel értékeit.',
        '<strong>Rekord / Sor / Tuple:</strong> Egy egyedet leíró rendezett n-es: <code>t ∈ D1 × D2 × ... × Dn</code>.',
        '<strong>Reláció (tábla):</strong> A tartományok Descartes-szorzatának egy véges részhalmaza: <code>R ⊆ D1 × D2 × ... × Dn</code>. Megkülönböztetjük a <em>relációs sémát</em> (fejléc, struktúra: <code>R(A1, A2, ..., An)</code>) és a <em>reláció előfordulást / példányt</em> (aktuális sorok halmaza).',
        '<strong>Kulcsfogalmak:</strong><br>• <em>Szuperkulcs:</em> attribútumhalmaz, amely egyértelműen azonosít minden sort.<br>• <em>Kulcsjelölt (Candidate Key):</em> <strong>minimális</strong> szuperkulcs (egyetlen attribútuma sem hagyható el az egyediség elvesztése nélkül).<br>• <em>Elsődleges kulcs (Primary Key, PK):</em> a kiválasztott kulcsjelölt (nem lehet <code>NULL</code>, egyedi).<br>• <em>Alternatív kulcs:</em> a nem elsődlegesnek választott kulcsjelöltek.'
      ],
      examTip: 'Mindig emeld ki a <strong>minimalitást</strong> a kulcsjelölt definíciójánál: minden kulcsjelölt szuperkulcs, de nem minden szuperkulcs kulcsjelölt!',
      flashcard: {
        q: 'Mi a különbség a szuperkulcs, a kulcsjelölt és az elsődleges kulcs között?',
        a: 'Szuperkulcs: egyedileg azonosítja a sorokat. Kulcsjelölt: minimális szuperkulcs (nem szűkíthető). Elsődleges kulcs: a tervező által kiválasztott kulcsjelölt (UNIQUE + NOT NULL).'
      }
    },
    {
      id: 't44',
      num: '44',
      title: 'Kapcsolattartás jellemzése (idegen kulcs)',
      summary: 'A relációs modellben a táblák közötti kapcsolatokat nem fizikai mutatók, hanem azonos értékű kulcsattribútumok (idegen kulcsok) valósítják meg.',
      keyPoints: [
        '<strong>Értékalapú kapcsolattartás:</strong> A hierarchikus/hálós modellekkel szemben nincsenek rejtett fizikai pointerek — két rekord akkor kapcsolódik, ha a hivatkozó tábla idegen kulcsának értéke megegyezik a hivatkozott tábla kulcsának értékével.',
        '<strong>Idegen kulcs (Foreign Key, FK) definíciója:</strong> Egy <code>R1</code> reláció <code>FK</code> attribútumhalmaza idegen kulcs, ha <code>R2</code> reláció egy kulcsára (elsődleges vagy egyedi kulcsára) hivatkozik, azonos tartománnyal, és minden <code>R1</code>-beli sorban <code>FK</code> értéke vagy <code>NULL</code>, vagy szerepel <code>R2</code> kulcsértékei között.',
        '<strong>Hivatkozási épség (Referential Integrity) megőrzése törlés/módosítás esetén:</strong><br>• <code>RESTRICT / NO ACTION</code>: megakadályozza a hivatkozott sor törlését.<br>• <code>CASCADE</code>: továbbterjeszti a törlést/módosítást a gyermek sorokra is.<br>• <code>SET NULL</code> / <code>SET DEFAULT</code>: <code>NULL</code>-ra vagy alapértékre állítja az idegen kulcsot.'
      ],
      examTip: 'Fontos: az idegen kulcs <strong>lehet NULL</strong> (ha a kapcsolat opcionális) és <strong>ismétlődhet</strong> (1:N kapcsolat esetén), sőt önmagára is hivatkozhat (rekurzív kapcsolat)!',
      flashcard: {
        q: 'Hogyan valósítja meg a relációs modell a táblák közötti kapcsolatokat, és milyen opciók vannak hivatkozott sor törlésekor?',
        a: 'Értékalapon, idegen kulccsal (FK → PK/UNIQUE). Törléskor: RESTRICT/NO ACTION (tiltás), CASCADE (kaszkádolt törlés), SET NULL vagy SET DEFAULT.'
      }
    },
    {
      id: 't45',
      num: '45',
      title: 'Reláció halmazorientáltságának jelei',
      summary: 'A matematikai halmaz definíciójából fakadó tulajdonságok, amelyek minden szabályos relációra igazak.',
      keyPoints: [
        '<strong>1. Nincsenek azonos (duplikált) sorok:</strong> Mivel a reláció sorok <em>halmaza</em>, minden tuple egyedi (ezért létezik mindig legalább a teljes attribútumhalmaz mint szuperkulcs).',
        '<strong>2. A sorok sorrendje közömbös:</strong> A halmaz elemei rendezetlenek; a tábla két különböző sorrendű megjelenítése ugyanazt a relációt jelenti.',
        '<strong>3. Az oszlopok (attribútumok) sorrendje elvileg közömbös:</strong> Az attribútumokat nevük azonosítja, nem a pozíciójuk (bár a formális tuple-definícióban rögzített a sorrend).',
        '<strong>4. Minden mezőérték atomi (1NF):</strong> Egy cellában csak egyetlen, tovább nem bontható érték állhat (nem lehet beágyazott halmaz vagy lista).',
        '<strong>5. Halmazszintű műveletek:</strong> A lekérdezések és módosítások egyszerre egész sorhalmazokon (relációkon) dolgoznak, nem egyesével rekordokon (szemben a navigációs modellekkel).',
        '<em>Megjegyzés:</em> A gyakorlati SQL táblák teljesítményokokból gyakran <strong>multihalmazként (bag)</strong> működnek (engednek duplikációt <code>SELECT</code>-ben, ha nincs <code>DISTINCT</code>).'
      ],
      examTip: 'A 4 legfontosabb jel: nincs duplikált sor, sorrend közömbös, atomi értékek, halmazszintű műveletek (+ említsd meg, hogy az SQL multihalmazként is működhet!).',
      flashcard: {
        q: 'Melyek a reláció halmazorientáltságának legfontosabb jelei?',
        a: '1. Nincsenek duplikált sorok, 2. Sorok sorrendje lényegtelen, 3. Oszlopok neve azonosít (sorrend lényegtelen), 4. Atomi mezőértékek, 5. Halmazszintű műveletek.'
      }
    },
    {
      id: 't47',
      num: '47',
      title: 'ER modell konverziója relációsra',
      summary: 'Szabályrendszer az ER/EER diagram elemeinek (egyedek, kapcsolatok, többértékű attribútumok, öröklődés) relációs táblákra történő leképezéséhez.',
      keyPoints: [
        '<strong>1. Erős egyedtípus:</strong> Saját tábla, egyszerű attribútumai oszlopok lesznek (összetett attribútumot alkotórészeire bontjuk), kulcsa lesz a <code>PK</code>.',
        '<strong>2. Gyenge egyedtípus:</strong> Saját tábla + átvesszük a tulajdonos <code>PK</code>-ját <code>FK</code>-ként; az összetett <code>PK</code> = (tulajdonos PK + saját részleges kulcs).',
        '<strong>3. 1:1 bináris kapcsolat:</strong> Idegen kulcs bevitele az egyik táblába (célszerű a <em>teljes részvételű</em> oldalba, hogy elkerüljük a sok NULL-t) + <code>UNIQUE</code> megszorítás; teljes-teljes esetén akár össze is vonható egy táblába.',
        '<strong>4. 1:N bináris kapcsolat:</strong> Az <code>1</code>-es oldal elsődleges kulcsa <strong>idegen kulcsként bekerül az N-es oldal táblájába</strong> (a kapcsolat saját attribútumaival együtt).',
        '<strong>5. N:M bináris (és minden N-áris) kapcsolat:</strong> <strong>Külön kapcsolótábla</strong> jön létre, amely tartalmazza a résztvevő táblák <code>PK</code>-it mint <code>FK</code>-kat (együtt alkotják a kapcsolótábla összetett <code>PK</code>-ját), plusz a kapcsolat saját attribútumait.',
        '<strong>6. Többértékű attribútum:</strong> Külön tábla: <code>(egyed_PK [FK], ertek)</code>, ahol mindkettő együtt a <code>PK</code>.',
        '<strong>7. EER öröklődés (3 opció):</strong> (a) Külön tábla szuper- és alosztályoknak (PK=FK); (b) Csak alosztály-táblák (ha teljes és diszjunkt); (c) Egyetlen közös tábla típus-jelző oszloppal és NULL-okkal.'
      ],
      examTip: 'Sose felejtsd el: <strong>1:N</strong>-nél az 1-es kulcsa megy az N-es oldalra; <strong>N:M</strong>-nél és <strong>többértékű attribútumnál</strong> mindig új tábla keletkezik!',
      flashcard: {
        q: 'Hogyan konvertáljuk relációs táblákra az 1:N, az N:M kapcsolatot és a többértékű attribútumot?',
        a: '1:N → az 1-es oldal PK-ja FK-ként kerül az N-es oldalra. N:M → új kapcsolótábla a két PK-val mint összetett PK/FK. Többértékű attribútum → új tábla (tulajdonos PK + attribútumérték).'
      }
    },
    {
      id: 't48',
      num: '48',
      title: 'Integritási elemek a relációs modellnél, szabályok jellemzése',
      summary: 'Az adatok helyességét, konzisztenciáját és érvényességét garantáló megszorítások a relációs modellben.',
      keyPoints: [
        '<strong>1. Tartományi (Domain) integritás:</strong> Minden attribútum csak a saját adattípusának és megengedett értékkészletének (pl. <code>CHECK (kor >= 0)</code>, <code>NOT NULL</code>) megfelelő atomi értéket vehet fel.',
        '<strong>2. Egyed-integritás (Entity Integrity):</strong> Az elsődleges kulcs (<code>PRIMARY KEY</code>) egyetlen komponense sem lehet <code>NULL</code>, és minden sorban egyedi értéket kell felvennie (hogy minden egyed azonosítható legyen).',
        '<strong>3. Hivatkozási integritás (Referential Integrity):</strong> Egy idegen kulcs (<code>FOREIGN KEY</code>) értéke minden sorban vagy <code>NULL</code>, vagy meg kell egyeznie a hivatkozott tábla valamelyik létező kulcsértékével (nincsenek "árva" hivatkozások).',
        '<strong>4. Kulcs-integritás (Unique):</strong> Egy kulcsjelölt / <code>UNIQUE</code> attribútum értékei nem ismétlődhetnek a táblában.',
        '<strong>5. Felhasználói / Szemantikai (üzleti) integritás:</strong> Több oszlopra vagy táblára vonatkozó általános szabályok (SQL-ben: <code>CHECK</code>, <code>ASSERTION</code>, <code>TRIGGER</code>). Statikus (állapotra vonatkozó) vagy dinamikus (állapotátmenetre vonatkozó, pl. fizetés nem csökkenhet).'
      ],
      examTip: 'A három "szent" alap-integritást mindig tudd kapásból: <strong>Tartományi, Egyed- (PK != NULL), Hivatkozási (FK → PK vagy NULL)</strong>!',
      flashcard: {
        q: 'Melyik a relációs modell 3 alapvető integritási szabálya?',
        a: '1. Tartományi integritás (típus/értékkészlet), 2. Egyed-integritás (elsődleges kulcs nem lehet NULL és egyedi), 3. Hivatkozási integritás (idegen kulcs vagy NULL, vagy létező hivatkozott kulcsérték).'
      }
    },
    {
      id: 't49',
      num: '49',
      title: 'Relációs algebra jellemzése',
      summary: 'Procedurális, zárt matematikai műveletrendszer relációk lekérdezésére, amely az SQL elméleti alapja és optimalizálási nyelve.',
      keyPoints: [
        '<strong>Zártsági tulajdonság:</strong> Minden művelet 1 (unáris) vagy 2 (bináris) relációból állít elő egy <em>új relációt</em> → a műveletek tetszőlegesen egymásba ágyazhatók (kompozíció).',
        '<strong>Procedurális jelleg:</strong> Megadja, <em>hogyan</em> (milyen műveletek sorrendjével) állítsuk elő az eredményt (szemben a deklaratív relációs kalkulussal).',
        '<strong>Alapműveletek (minimális teljes halmaz — 5+1 művelet):</strong><br>• <em>Unáris:</em> Szelekció (<code>σ</code>), Projekció (<code>π</code>), Átnevezés (<code>ρ</code>).<br>• <em>Bináris:</em> Unió (<code>∪</code>), Különbség (<code>−</code>), Descartes-szorzat (<code>×</code>).',
        '<strong>Származtatott (kényelmi) műveletek:</strong> Metszet (<code>∩</code>), Összekapcsolás / Join (<code>⋈</code>), Osztás (<code>÷</code>).',
        '<strong>Bővített relációs algebra:</strong> Csoportképzés és aggregáció (<code>γ</code>), külső összekapcsolások (Outer Join), rendezés (<code>τ</code>).',
        '<strong>Gyakorlati szerepe:</strong> A DBMS lekérdezés-optimalizálója az SQL lekérdezést relációs algebrai fává fordítja, és algebrai ekvivalenciákkal (pl. szelekció letolása) optimalizálja.'
      ],
      examTip: 'Tudd megkülönböztetni az 5 alapműveletet (<code>σ, π, ∪, −, ×</code>) a származtatottaktól (<code>∩, ⋈, ÷</code>)! Pl. <code>R ∩ S = R − (R − S)</code>.',
      flashcard: {
        q: 'Mi a relációs algebra zártsági tulajdonsága, és melyek az 5 alapműveletei?',
        a: 'Zártság: minden művelet eredménye is reláció, így a műveletek egymásba ágyazhatók. Az 5 alapművelet: szelekció (σ), projekció (π), unió (∪), különbség (−), Descartes-szorzat (×).'
      }
    },
    {
      id: 't50',
      num: '50',
      title: 'Szelekció, projekció jellemzése',
      summary: 'A két legfontosabb unáris relációs algebrai művelet: a szelekció sorokat, a projekció oszlopokat választ ki.',
      keyPoints: [
        '<strong>Szelekció — <code>σ_F(R)</code> (vízszintes szűrés):</strong><br>• Kiválasztja az <code>R</code> reláció azon sorait, amelyekre az <code>F</code> logikai feltétel (összehasonlító operátorok + <code>∧, ∨, ¬</code>) igaz.<br>• Az eredmény sémája (oszlopai) megegyezik <code>R</code> sémájával; sorainak száma ≤ <code>|R|</code>.<br>• <em>Kommutatív:</em> <code>σ_F1(σ_F2(R)) = σ_F2(σ_F1(R)) = σ_(F1 ∧ F2)(R)</code>.',
        '<strong>Projekció — <code>π_L(R)</code> (függőleges szűrés):</strong><br>• Csak az <code>L</code> attribútumlistában szereplő oszlopokat tartja meg.<br>• Mivel a reláció halmaz, a projekció <strong>automatikusan megszünteti a keletkező duplikált sorokat</strong>! (SQL-ben ez a <code>SELECT DISTINCT</code>.)<br>• Az eredmény fokszáma <code>|L|</code>; sorainak száma ≤ <code>|R|</code>.<br>• <em>Nem kommutatív</em>, és projekció láncnál csak a legkülső számít (ha az attribútumai benne vannak a belsőben).'
      ],
      code: {
        lang: 'text',
        content: `Példa: 20 év feletti hallgatók nevei
π_nev( σ_(kor > 20)(Hallgato) )`
      },
      examTip: 'Mindig írd le, hogy a relációs algebrai projekció <strong>duplikációt szűr</strong> (halmaz!), míg az SQL <code>SELECT</code> alapból nem!',
      flashcard: {
        q: 'Mi a különbség a szelekció (σ) és a projekció (π) között?',
        a: 'A szelekció (σ) feltétel alapján sorokat szűr (séma változatlan). A projekció (π) megadott oszlopokat tart meg és automatikusan kiszűri a duplikált sorokat.'
      }
    },
    {
      id: 't51',
      num: '51',
      title: 'Join típusainak jellemzése',
      summary: 'Két reláció sorainak összekapcsolása valamilyen logikai feltétel alapján (Descartes-szorzat + szelekció).',
      keyPoints: [
        '<strong>Théta-join (<code>R ⋈_F S</code>):</strong> <code>σ_F(R × S)</code>. Tetszőleges összehasonlító feltétel (<code>=, <, >, <=, >=, ≠</code>) alapján kapcsolja össze a sorokat.',
        '<strong>Equi-join:</strong> Olyan théta-join, ahol a feltétel csak egyenlőségeket (<code>=</code>) tartalmaz.',
        '<strong>Természetes join (Natural Join, <code>R ⋈ S</code>):</strong> Equi-join az összes azonos nevű attribútum egyenlőségére, majd a duplikált nevű oszlopok egyik példányát projekcióval elhagyja.',
        '<strong>Külső összekapcsolások (Outer Join):</strong> Megtartják a pár nélküli sorokat is, a hiányzó oszlopokat <code>NULL</code>-lal töltve ki:<br>• <em>Bal oldali (<code>R ⟕ S</code>):</em> <code>R</code> minden sora megmarad.<br>• <em>Jobb oldali (<code>R ⟖ S</code>):</em> <code>S</code> minden sora megmarad.<br>• <em>Teljes (<code>R ⟗ S</code>):</em> mindkét tábla minden sora megmarad.',
        '<strong>Fél-összekapcsolás (Semi-join, <code>R ⋉ S</code>):</strong> Csak <code>R</code> azon sorait adja vissza, amelyeknek van párja <code>S</code>-ben (csak <code>R</code> oszlopaival).',
        '<strong>Ön-összekapcsolás (Self-join):</strong> Egy tábla összekapcsolása önmagával átnevezéssel (<code>ρ</code>).'
      ],
      examTip: 'Kovács László vizsgáján gyakori: írd fel a Natural Join-t alapműveletekkel! Válasz: Descartes-szorzat → szelekció az azonos oszlopok egyenlőségére → projekció a duplikált oszlopok elhagyására.',
      flashcard: {
        q: 'Mi a különbség az Equi-join, a Natural Join és a Left Outer Join között?',
        a: 'Equi-join: egyenlőség alapú join (mindkét tábla minden oszlopa megmarad). Natural Join: azonos nevű oszlopokra egyenlőség + duplikált oszlop elhagyása. Left Outer Join: a bal tábla pár nélküli sorai is megmaradnak NULL-lal kiegészítve.'
      }
    },
    {
      id: 't52',
      num: '52',
      title: 'Csoportképzés, aggregáció jellemzése',
      summary: 'A bővített relációs algebra művelete (γ), amellyel sorcsoportokra összesítő függvények számíthatók.',
      keyPoints: [
        '<strong>Jelölés:</strong> <code>G γ_F(R)</code> (vagy <code>γ_(G; F)(R)</code>), ahol <code>G</code> a csoportosító attribútumok listája, <code>F</code> pedig az aggregációs függvények listája.',
        '<strong>Működése:</strong> Az <code>R</code> reláció sorait a <code>G</code> attribútumok értékei alapján diszjunkt csoportokba osztja, majd minden csoportra kiértékeli az <code>F</code> összesítő függvényeket → csoportonként pontosan <strong>egy</strong> sor lesz az eredményben.',
        '<strong>Alapvető aggregációs függvények:</strong> <code>COUNT</code> (darabszám), <code>SUM</code> (összeg), <code>AVG</code> (átlag), <code>MIN</code> (minimum), <code>MAX</code> (maximum).',
        '<strong>Ha G üres:</strong> Az egész tábla egyetlen csoportot alkot (egysoros eredmény, pl. az egész tábla átlaga).',
        '<strong>Csoportok szűrése:</strong> Az aggregáció eredményére utólag alkalmazott szelekcióval (<code>σ</code>) történik — ez felel meg az SQL <code>HAVING</code> záradékának!'
      ],
      code: {
        lang: 'text',
        content: `Tanszékenként az átlagfizetés, ahol az átlag > 500000:
σ_(atlag > 500000)( tanszek_id γ_(AVG(fizetes)→atlag)(Oktato) )`
      },
      examTip: 'A klasszikus Codd-féle alap relációs algebra NEM tartalmazott aggregációt — ez a <strong>bővített relációs algebra</strong> része!',
      flashcard: {
        q: 'Hogyan működik a csoportképzés és aggregáció (γ) a bővített relációs algebrában?',
        a: 'G γ_F(R): a G attribútumok értékei szerint csoportosítja R sorait, minden csoportra kiszámítja az F összesítő függvényeket (COUNT, SUM, AVG, MIN, MAX), és csoportonként 1 sort ad vissza.'
      }
    },
    {
      id: 't53',
      num: '53',
      title: 'Al-lekérdezések használata, alias nevek',
      summary: 'A relációs algebra zártságán alapuló kifejezés-beágyazás és az átnevezés (ρ) művelet szerepe.',
      keyPoints: [
        '<strong>Al-lekérdezések (beágyazás / kompozíció):</strong> Mivel minden relációs algebrai művelet eredménye reláció, bármely művelet operandusa lehet egy másik relációs algebrai kifejezés: pl. <code>π_nev(σ_kor>20(Hallgato))</code>.',
        '<strong>Köztes változók (értékadás, <code>←</code>):</strong> Bonyolult kifejezések olvashatóbbá tehetők részeredmények elnevezésével: <code>Temp ← σ_kor>20(Hallgato); Eredmeny ← π_nev(Temp)</code>.',
        '<strong>Átnevezés operátor — <code>ρ_S(A1, ..., An)(R)</code> (Alias):</strong><br>• Megváltoztatja a reláció nevét (<code>S</code>-re) és/vagy attribútumainak nevét (<code>A1..An</code>-re).<br>• <strong>Mikor elengedhetetlen?</strong><br>  1. <em>Ön-összekapcsolásnál (Self-join):</em> pl. ha egy dolgozót a főnökével kapcsolunk össze ugyanabból a <code>Dolgozo</code> táblából.<br>  2. <em>Halmazműveleteknél:</em> hogy a két reláció attribútumnevei egyezzenek.<br>  3. <em>Aggregált vagy számított oszlopok</em> elnevezésénél.'
      ],
      code: {
        lang: 'text',
        content: `Dolgozók és főnökeik nevei (Self-join átnevezéssel):
D1 ← ρ_D1(Dolgozo)
D2 ← ρ_D2(Dolgozo)
π_(D1.nev, D2.nev)( D1 ⋈_(D1.fonok_id = D2.id) D2 )`
      },
      examTip: 'Self-join feladatnál soha ne felejtsd le a <code>ρ</code> (átnevezés) operátort, különben az attribútumhivatkozások egyértelműsége sérül!',
      flashcard: {
        q: 'Mire való az átnevezés (ρ) művelet a relációs algebrában?',
        a: 'Relációk és attribútumok alias nevének megadására. Nélkülözhetetlen ön-összekapcsolásnál (self-join), névütközések feloldásánál és aggregált oszlopok elnevezésénél.'
      }
    },
    {
      id: 't54',
      num: '54',
      title: 'Halmaz műveletek',
      summary: 'Unió, metszet, különbség és Descartes-szorzat a relációs algebrában, valamint az unió-kompatibilitás feltétele.',
      keyPoints: [
        '<strong>Unió-kompatibilitás (típus-kompatibilitás):</strong> Az <code>∪</code>, <code>∩</code> és <code>−</code> műveletek CSAK akkor hajthatók végre két reláción (<code>R</code> és <code>S</code>), ha:<br>1. Azonos a fokszámuk (ugyanannyi oszlopuk van), ÉS<br>2. A megfelelő oszlopaik tartománya (adattípusa) kompatibilis.',
        '<strong>Unió (<code>R ∪ S</code>):</strong> Azok a sorok, amelyek <code>R</code>-ben VAGY <code>S</code>-ben szerepelnek (duplikáció nélkül). Kommutatív és asszociatív.',
        '<strong>Különbség (<code>R − S</code>):</strong> Azok a sorok, amelyek <code>R</code>-ben benne vannak, de <code>S</code>-ben NINCSENEK. <em>Nem kommutatív!</em>',
        '<strong>Metszet (<code>R ∩ S</code>):</strong> A mindkét relációban közösen szereplő sorok. Származtatott művelet: <code>R ∩ S = R − (R − S)</code>. Kommutatív és asszociatív.',
        '<strong>Descartes-szorzat (<code>R × S</code>):</strong> Nem igényel unió-kompatibilitást! <code>R</code> minden sorát összepárosítja <code>S</code> minden sorával. Eredmény mérete: <code>|R| · |S|</code> sor és <code>deg(R) + deg(S)</code> oszlop.'
      ],
      examTip: 'Nagyon gyakori kérdés: mi a feltétele az uniónak/metszetnek/különbségnek? Mindig mondd ki az <strong>unió-kompatibilitást</strong> (azonos oszlopszám + kompatibilis tartományok)!',
      flashcard: {
        q: 'Mi az unió-kompatibilitás feltétele, és melyik halmazművelet nem igényli ezt?',
        a: 'Unió-kompatibilitás: azonos oszlopszám és páronként kompatibilis adattípusok (kell az ∪, ∩, − műveletekhez). A Descartes-szorzat (×) nem igényli.'
      }
    },
    {
      id: 't57',
      num: '57',
      title: 'Relációs algebra korlátai',
      summary: 'Azok a számítási és lekérdezési feladatok, amelyeket a klasszikus relációs algebra nem képes kifejezni.',
      keyPoints: [
        '<strong>1. Tranzitív lezárt / Rekurzív lekérdezések hiánya:</strong> Nem fejezhető ki tetszőleges mélységű hierarchia vagy gráf-elérhetőség (pl. "egy dolgozó összes közvetett főnöke", "egy alkatrész összes részalkatrésze" ismeretlen mélységű fában). (SQL-ben ezt a <code>WITH RECURSIVE</code> vagy Oracle <code>CONNECT BY</code> oldja meg.)',
        '<strong>2. Aritmetikai számítások és aggregáció hiánya (az alap algebrában):</strong> Az eredeti 5 alapművelet nem tud összegezni, átlagolni, darabszámot számolni vagy új számított oszlopokat képezni (ehhez kell a bővített relációs algebra: <code>γ</code>).',
        '<strong>3. Nem Turing-teljes:</strong> Nincsenek ciklusok, változók, elágazások, rekurzió — általános algoritmusok nem írhatók le benne (ezért van szükség beágyazott SQL-re, PL/SQL-re vagy SQL API-ra).',
        '<strong>4. Csak statikus lekérdezés:</strong> Az alap algebra nem tartalmaz adat-módosító (INSERT/UPDATE/DELETE) vagy sémadefiníciós műveleteket, illetve rendezést (mert halmazokkal dolgozik).'
      ],
      examTip: 'A legfontosabb, 100%-osan vizsgaképes válasz a korlátra: <strong>nem tud tranzitív lezártat (rekurzív/hierarchikus bejárást) számolni</strong>, és <strong>nem Turing-teljes</strong>!',
      flashcard: {
        q: 'Melyek a klasszikus relációs algebra legfőbb korlátai?',
        a: 'Nem tud tranzitív lezártat / tetszőleges mélységű rekurziót (hierarchiát) számolni, az alap változat nem tartalmaz aggregációt/aritmetikát, és nem Turing-teljes.'
      }
    }
  ]
});
