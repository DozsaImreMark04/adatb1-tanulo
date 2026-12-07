window.ADATB1_GROUPS = window.ADATB1_GROUPS || [];
window.ADATB1_GROUPS.push({
  id: 'er_tervezes',
  number: 2,
  title: 'Adatbázis tervezés, ER, relációs',
  shortTitle: '2. ER / EER / UML',
  description: 'Szemantikai adatmodellek, ER modell elemei, egyed-, tulajdonság- és kapcsolattípusok, EER modell, UML osztálydiagram.',
  topics: [
    {
      id: 't26',
      num: '26',
      title: 'Szemantikai adatmodellek jellemzői',
      summary: 'A valós világ jelentéstartalmát (szemantikáját) közvetlenül, implementációtól függetlenül leíró koncepcionális modellek.',
      keyPoints: [
        '<strong>Célja:</strong> Áthidalni a szakadékot a felhasználók/szakemberek gondolkodásmódja és a számítógépes tárolás között a koncepcionális tervezési fázisban.',
        '<strong>Fő jellemzők:</strong><br>• <em>Magas absztrakciós szint:</em> DBMS- és implementáció-független.<br>• <em>Kifejezőerő:</em> Képes ábrázolni a valós világ objektumait, tulajdonságait, kapcsolatait és integritási/szemantikai megszorításait (pl. specializáció, aggregáció).<br>• <em>Vizuális, jól kommunikálható jelölésrendszer:</em> Diagramokkal segíti a megrendelő és a fejlesztő közötti egyeztetést.<br>• <em>Formális átalakíthatóság:</em> Algoritmikusan leképezhető logikai (pl. relációs) adatmodellre.',
        '<strong>Absztrakciós mechanizmusok:</strong> Klasszifikáció (egyed → egyedtípus), aggregáció (tulajdonságokból összetett egység), generalizáció/specializáció (öröklődés).',
        '<strong>Ismert képviselői:</strong> ER (Entity-Relationship), EER (Extended ER), UML osztálydiagram, ORM.'
      ],
      examTip: 'A szemantikai modell a "mit tárolunk" kérdésre válaszol (jelentés), NEM arra, hogy "hogyan tároljuk" (táblák, indexek)!',
      flashcard: {
        q: 'Mik a szemantikai adatmodellek fő jellemzői és példái?',
        a: 'DBMS-független, magas absztrakciós szintű, vizuálisan kifejező, a valós világ jelentéstartalmát és korlátait leíró modellek (pl. ER, EER, UML osztálydiagram), amelyek leképezhetők relációs modellre.'
      }
    },
    {
      id: 't27',
      num: '27',
      title: 'Az ER modell elemei és szerepe',
      summary: 'Peter Chen (1976) által bevezetett koncepcionális adatmodell, amely egyedek, tulajdonságok és kapcsolatok segítségével írja le a rendszert.',
      keyPoints: [
        '<strong>Szerepe:</strong> A koncepcionális adatbázis-tervezés de facto szabványa; grafikus (ERD) formában rögzíti az adatszerkezetet, majd közvetlen szabályokkal relációs táblákká konvertálható.',
        '<strong>Három alapelem (Chen-jelölés):</strong><br>• <em>Egyedtípus (Entity Type):</em> Téglalap — megkülönböztethető valós vagy elvont objektumok halmaza (pl. Hallgató, Tantárgy).<br>• <em>Tulajdonságtípus (Attribute):</em> Ellipszis — az egyedek vagy kapcsolatok jellemzői (pl. Neptun-kód, Név).<br>• <em>Kapcsolattípus (Relationship Type):</em> Rombusz — egyedtípusok közötti szemantikai összefüggés (pl. Felvesz).',
        '<strong>Kiegészítő elemek:</strong> Számossági (kardinalitási) megszorítások (1:1, 1:N, N:M), részvételi (teljes/részleges) korlátok, kulcsattribútumok (aláhúzva), gyenge egyedtípus (dupla keret).'
      ],
      examTip: 'Ne keverd össze az <em>egyedet</em> (konkrét példány, pl. "Kiss Péter") az <em>egyedtípussal</em> (a halmaz/séma, pl. "Hallgató")!',
      flashcard: {
        q: 'Melyik a Chen-féle ER modell három alapeleme és grafikus jelölése?',
        a: 'Egyedtípus (téglalap), Tulajdonságtípus (ellipszis) és Kapcsolattípus (rombusz).'
      }
    },
    {
      id: 't28',
      num: '28',
      title: 'ER egyedtípusok és tulajdonságtípusok',
      summary: 'Erős és gyenge egyedtípusok, valamint az attribútumok osztályozása szerkezetük és értékadásuk alapján.',
      keyPoints: [
        '<strong>Erős (független) egyedtípus:</strong> Rendelkezik saját, egyedi azonosítóval (kulcsattribútummal), önállóan létezhet.',
        '<strong>Gyenge (függő) egyedtípus:</strong> Nincs saját teljes kulcsa; létezése és azonosítása egy <em>tulajdonos (erős)</em> egyedtípustól függ (azonosító kapcsolaton keresztül). Csak <em>részleges kulcsa (diszkriminátora)</em> van (szaggatott aláhúzás). Pl. Számla → Számlatétel (tételszám önmagában nem egyedi).',
        '<strong>Tulajdonságtípusok osztályozása:</strong><br>• <em>Egyszerű (atomi) vs. Összetett:</em> pl. Életkor vs. Cím (Irányítószám, Város, Utca).<br>• <em>Egyértékű vs. Többértékű (dupla ellipszis):</em> pl. Születési dátum vs. Telefonszámok.<br>• <em>Tárolt vs. Származtatott (szaggatott ellipszis):</em> pl. Születési év vs. Életkor (számítható).<br>• <em>Kulcsattribútum (aláhúzott):</em> egyértelműen azonosítja az egyedet.<br>• <em>NULL-ható:</em> lehet ismeretlen vagy nem értelmezhető értéke.'
      ],
      table: {
        headers: ['Tulajdonság típus', 'Jelölés (Chen)', 'Példa'],
        rows: [
          ['Egyszerű / atomi', 'Sima ellipszis', 'Név, Ár'],
          ['Kulcsattribútum', 'Aláhúzott név', 'Neptun_kod'],
          ['Összetett', 'Ellipszishez kapcsolt alellipszisek', 'Cím (Irsz, Város, Utca)'],
          ['Többértékű', 'Dupla keretű ellipszis', 'Telefonszám, Nyelvvizsga'],
          ['Származtatott', 'Szaggatott ellipszis', 'Életkor, Összérték']
        ]
      },
      examTip: 'Gyenge egyedtípusnál a teljes kulcs = tulajdonos kulcsa + saját részleges kulcs (diszkriminátor).',
      flashcard: {
        q: 'Mi jellemzi a gyenge egyedtípust, és milyen 5 fő tulajdonság-kategóriát különböztetünk meg az ER modellben?',
        a: 'Gyenge egyedtípusnak nincs saját teljes kulcsa, létezése egy erős (tulajdonos) egyedtől függ, csak részleges kulcsa van. Attribútumok: egyszerű/összetett, egy-/többértékű, tárolt/származtatott, kulcs, NULL-ható.'
      }
    },
    {
      id: 't29',
      num: '29',
      title: 'ER kapcsolattípusok',
      summary: 'Egyedtípusok közötti összefüggések fokszám, kardinalitás, részvétel és szerepnév szerint.',
      keyPoints: [
        '<strong>Fokszám (Degree):</strong> Hány egyedtípus vesz részt a kapcsolatban:<br>• <em>Unáris (rekurzív):</em> 1 egyedtípus önmagával (pl. Dolgozó – Főnöke – Dolgozó; itt kötelező a <strong>szerepnév</strong> megadása!).<br>• <em>Bináris:</em> 2 egyedtípus (leggyakoribb).<br>• <em>Ternáris / N-áris:</em> 3 vagy több egyedtípus (pl. Szállító – Alkatrész – Projekt).',
        '<strong>Kardinalitási (számossági) arány bináris kapcsolatnál:</strong><br>• <code>1:1</code> (pl. Tanszék – Tanszékvezető)<br>• <code>1:N</code> (pl. Tanszék – Oktató)<br>• <code>N:M</code> (pl. Hallgató – Tantárgy)',
        '<strong>Részvételi (participációs) megszorítás:</strong><br>• <em>Teljes (kötelező, dupla vonal):</em> az egyedtípus minden példánya részt vesz a kapcsolatban (min = 1).<br>• <em>Részleges (opcionális, szimpla vonal):</em> nem kötelező részt vennie (min = 0).',
        '<strong>(min, max) jelölés:</strong> Pontosabban megadja, hogy egy egyed legalább hányszor és legfeljebb hányszor szerepelhet a kapcsolatban (pl. <code>(0, N)</code>, <code>(1, 1)</code>).',
        '<strong>Kapcsolat saját attribútumai:</strong> Főleg <code>N:M</code> kapcsolatoknál gyakori (pl. Hallgató – Felvesz – Tantárgy kapcsolatnál az <em>érdemjegy</em> és a <em>félév</em>).'
      ],
      examTip: 'Figyelj a Chen-jelölés vs. (min, max) jelölés irányára! A (min, max) pár mindig az egyed <em>saját</em> oldalán jelzi, hányszor vehet részt a kapcsolatban.',
      flashcard: {
        q: 'Milyen szempontok szerint osztályozzuk az ER kapcsolattípusokat?',
        a: 'Fokszám (unáris/rekurzív, bináris, ternáris), kardinalitás (1:1, 1:N, N:M), részvételi megszorítás (teljes/kötelező vs. részleges/opcionális), valamint azonosító vs. nem azonosító kapcsolat.'
      }
    },
    {
      id: 't30',
      num: '30',
      title: 'ER modell fejlesztés alapelvei; a modell korlátai',
      summary: 'Tervezési döntések az ER diagram készítése során, és azok a szemantikai helyzetek, amelyeket az alap ER nem tud kifejezni.',
      keyPoints: [
        '<strong>Fejlesztési alapelvek / tervezési döntések:</strong><br>• <em>Egyed vs. Attribútum:</em> Ha egy fogalomnak saját tulajdonságai vannak, többértékű, vagy több másik egyeddel áll kapcsolatban, legyen inkább <strong>egyedtípus</strong>.<br>• <em>Egyed vs. Kapcsolat:</em> Ha egy eseményhez több más kapcsolat is fűződik, célszerű egyedtípussá tenni.<br>• <em>Bináris vs. N-áris kapcsolat:</em> Egy ternáris kapcsolat nem mindig bontható fel veszteségmentesen 2–3 bináris kapcsolatra!<br>• <em>Redundáns kapcsolatok elkerülése:</em> Ha egy kapcsolat levezethető más kapcsolatok láncából, hagyjuk el (kivéve ha más a jelentése).',
        '<strong>Az alap ER modell korlátai:</strong><br>• Nem támogatja az <strong>öröklődést / specializációt / generalizációt</strong> (al- és szupertípusok).<br>• Nem kezeli a <strong>kapcsolatok közötti kapcsolatokat</strong> (aggregáció hiánya).<br>• Nem fejez ki <strong>összetett üzleti szabályokat</strong> (pl. "egy hallgató csak olyan tárgyat vehet fel, aminek teljesítette az előfeltételét"), illetve <strong>dinamikus/műveleti</strong> viselkedést (metódusok, állapotátmenetek).'
      ],
      examTip: 'A korlátok egyenesen átvezetnek a következő tételre: az öröklődés és aggregáció hiánya miatt hozták létre az <strong>EER</strong> modellt, a viselkedés leírására pedig az <strong>UML</strong>-t!',
      flashcard: {
        q: 'Melyek az alap ER modell fő korlátai?',
        a: 'Nem támogatja az öröklődést (specializáció/generalizáció), az aggregációt (kapcsolatok közötti kapcsolat), a dinamikus műveleteket/viselkedést és az összetett üzleti integritási szabályokat.'
      }
    },
    {
      id: 't31',
      num: '31',
      title: 'EER modell jellemzése, új elemei',
      summary: 'Bővített ER modell (Enhanced/Extended ER), amely objektumorientált szemantikai elemekkel egészíti ki az alap ER-t.',
      keyPoints: [
        '<strong>Szuperosztály és alosztály (Superclass / Subclass):</strong> "IS-A" (egyfajta) kapcsolat. Az alosztály <strong>örökli</strong> a szuperosztály összes attribútumát és kapcsolatát, és saját specifikus attribútumokkal/kapcsolatokkal bővítheti azokat (pl. Személy ← Hallgató, Oktató).',
        '<strong>Specializáció (felülről lefelé):</strong> Egy szuperosztály felbontása alosztályokra megkülönböztető jellemzők alapján.',
        '<strong>Generalizáció (alulról felfelé):</strong> Több hasonló egyedtípus közös tulajdonságainak kiemelése közös szuperosztályba (pl. Személyautó, Teherautó → Jármű).',
        '<strong>Specializációs megszorítások:</strong><br>• <em>Diszjunktság:</em> <strong>Diszjunkt (d)</strong> — egy egyed legfeljebb egy alosztályhoz tartozhat; vagy <strong>Átfedő / Overlapping (o)</strong> — többhöz is tartozhat.<br>• <em>Teljesség:</em> <strong>Teljes (dupla vonal)</strong> — a szuperosztály minden példánya legalább egy alosztály tagja; vagy <strong>Részleges (szimpla vonal)</strong> — maradhat csak a szuperosztályban.',
        '<strong>Kategória (Union type, ∪):</strong> Olyan alosztály, amely több <em>különböző</em> szuperosztály uniójának részhalmaza (pl. Tulajdonos ⊆ Személy ∪ Cég ∪ Bank).',
        '<strong>Aggregáció:</strong> Egy teljes kapcsolat (és a hozzá tartozó egyedek) magasabb szintű egyedként való kezelése, hogy egy másik kapcsolattal összeköthető legyen.'
      ],
      examTip: 'A 4 specializációs kombinációt tudd fejből: (diszjunkt/átfedő) × (teljes/részleges)! Különösen fontos, hogyan képezzük le ezeket relációs táblákra.',
      flashcard: {
        q: 'Milyen új elemekkel bővíti az EER modell az alap ER modellt?',
        a: 'Szuper-/alosztály öröklődés (specializáció és generalizáció), diszjunktsági (d/o) és teljességi (teljes/részleges) megszorítások, kategória (union type) és aggregáció.'
      }
    },
    {
      id: 't32',
      num: '32',
      title: 'UML osztálydiagram jellemzése',
      summary: 'Objektumorientált statikus struktúradiagram, amely az adatstruktúra mellett a viselkedést (metódusokat) is modellezi.',
      keyPoints: [
        '<strong>Osztály (Class):</strong> Három részre osztott téglalap: 1. Osztálynév, 2. Attribútumok (láthatósággal: <code>+</code> public, <code>-</code> private, <code>#</code> protected, típussal), 3. Műveletek / metódusok.',
        '<strong>Kapcsolattípusok UML-ben:</strong><br>• <em>Asszociáció:</em> sima vonal osztályok között, multiplicitással (<code>0..1</code>, <code>1..*</code>, <code>*</code>). Ha saját attribútuma van: <strong>asszociációs osztály</strong> (szaggatott vonallal kötve).<br>• <em>Aggregáció (üres rombusz):</em> "rész–egész" kapcsolat, ahol a rész az egész megszűnése után is létezhet (pl. Tanszék ◇— Oktató).<br>• <em>Kompozíció (teli rombusz):</em> erős "rész–egész" birtoklás, az egész törlésével a rész is megszűnik (pl. Számla ◆— Számlatétel; megfelel az ER gyenge egyednek).<br>• <em>Generalizáció / Öröklődés (üres háromszögű nyíl):</em> alosztály → szuperosztály.',
        '<strong>Összevetés az ER/EER modellel:</strong> Az UML nemcsak adatot, hanem viselkedést (metódusokat) és láthatóságot is ábrázol; a multiplicitás a <em>túlsó</em> (cél) osztály oldalán áll (ellentétben a Chen (min,max)-szal!).'
      ],
      examTip: 'Nagyon gyakori vizsgakérdés: mi a különbség az <strong>aggregáció</strong> (üres rombusz, független élettartam) és a <strong>kompozíció</strong> (teli rombusz, függő élettartam) között!',
      flashcard: {
        q: 'Mi a különbség az UML aggregáció és kompozíció között, és hogyan jelöljük őket?',
        a: 'Mindkettő rész–egész kapcsolat. Aggregáció (üres rombusz): a rész önállóan is létezhet az egész nélkül. Kompozíció (teli rombusz): erős életciklus-függőség, az egész megszűnésével a rész is törlődik.'
      }
    }
  ]
});
