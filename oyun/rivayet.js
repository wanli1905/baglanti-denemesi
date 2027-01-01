/* Meher Kapı: İki Yaka · rivayet. Her satır bir gravür planıdır: r levha, a ve b kameranın baş ve son penceresi [x, y, genişlik].
   Seçimler (1.1.2027): ilk bakış talim avlusunda (1B), göldekini suya bırakılan mühür uyandırır (2B), dil ağır ve eski (9C).
   İstek: daha hüzünlü, romantik acı ve drama; en sonda mutlu son. Aragon yazı bilmez, tablet Meri'nin adının ortasından kırılır. */
export const RIVAYET = [
 { no: 'I', ad: 'Göl', muzik: 'rivayet', p: [
  { t: 'Rivayet odur ki göl, o zamanlar şimdikinden derindi ve dibinde, adı anılmayan bir şey uyurdu. Bu, onu uyandıran iki kişinin rivayetidir.', r: 'gol', a: [0.5, 0.4, 1], b: [0.45, 0.62, 0.75] },
  { t: 'Göl iki yakayı birbirinden ayırırdı. Doğu yakasında kralların kayası Tuşpa yükselirdi. Karşı yaka öyle uzaktı ki en açık günde bile ancak dağların karı seçilirdi.', r: 'gol', a: [0.45, 0.62, 0.75], b: [0.55, 0.35, 0.9] },
  { t: 'Dipteki şeyin adını bilen yoktu, uykusunu ise bilmeyen yoktu: su durgunsa uyuyordu. Kayıkçılar gece açılmaz, analar çocuklarına üç yasak belletirdi. Göle taş atma. Göle seslenme. Adını suya verme.', r: 'golgece', a: [0.5, 0.45, 1.05], b: [0.45, 0.72, 0.74] }] },
 { no: 'II', ad: 'Kapı', muzik: 'rivayet', p: [
  { t: 'Tuşpa’ya yakın bir kayanın yüzüne bir kapı oyulmuştur. Eşiği vardır, söveleri vardır, üstünde tanrıların adları sıra sıra yazılıdır. Ardı ise som taştır. Ona Meher Kapı derler.', r: 'kapi', a: [0.45, 0.35, 1.05], b: [0.2, 0.22, 0.5] },
  { t: 'Derler ki kapı yılda bir gece aralanır; o gece içeride bekleyen, dışarıda bekleyeni görürmüş. Açıldığını gördüm diyen çıkmamıştır. Yine de önünden geçen adımını ağırlaştırır, kimi de elini taşa sürer geçer.', r: 'kapi', a: [0.2, 0.22, 0.5], b: [0.5, 0.68, 0.87] }] },
 { no: 'III', ad: 'Aragon', muzik: 'aragon', p: [
  { t: 'O kayanın dibinde, gölün kıyısında bir asker yaşardı. Adı Aragon’du.', r: 'aragon', a: [0.5, 0.45, 1.12], b: [0.6, 0.45, 0.71] },
  { t: 'Adının ordu tabletine yazıldığı yıl babası eşikten çıktı, bir daha da dönmedi. O gece evde kimse kapıyı kapatmaya el süremedi; sabaha dek açık kaldı. Sabah olunca Aragon kapıyı kendi eliyle örttü ve talime gitti. O gün ağlamayı bıraktı.', r: 'baba', a: [0.5, 0.5, 1.18], b: [0.5, 0.3, 0.78], od: [.3, .6, .006] },
  { t: 'O günden sonra evin yükü onun omzundaydı. Borç bitmedi, uyku yetmedi. Gündüz talime çıktı, gece nöbete durdu; evin sofrası ise bir gün olsun eksilmedi. Onu yorgun gören çok oldu. Eğilmiş gören olmadı.', r: 'nobet', a: [0.58, 0.25, 0.99], b: [0.5, 0.58, 0.74] }] },
 { no: 'IV', ad: 'Meri', muzik: 'meri', p: [
  { t: 'Kralın bir kızı vardı. Adı Meri’ydi.', r: 'meri', a: [0.5, 0.5, 1.18], b: [0.5, 0.24, 0.74] },
  { t: 'Sarayın yüksek odalarında büyüdü, gözü ise hep aşağıdaydı: limana inen yolda, kanal boyundaki bağlarda, kayanın dibindeki evlerde. Yazıyı erken söktü. Tabletini yanından ayırmaz, gördüğünü çamura yazardı.', r: 'saray', a: [0.5, 0.3, 1.18], b: [0.45, 0.66, 0.81] },
  { t: 'Tacı taşımayı daha çocukken öğrendi. Oturup beklemeyi ise hiç öğrenemedi.', r: 'meri2', a: [0.5, 0.45, 1.12], b: [0.56, 0.55, 0.68] }] },
 { no: 'V', ad: 'İlk bakış', muzik: 'meri', p: [
  { t: 'Tuşpa’da kılıç da yazı da aynı avluda öğretilirdi: aşağıda, tozun içinde oğlanlara kılıç; yukarıda, revağın gölgesinde kralın çocuklarına yazı.', r: 'avlu', a: [0.5, 0.4, 1.12], b: [0.48, 0.52, 0.81] },
  { t: 'Bir gün aşağıda bir oğlan yere serildi. Meri başını tabletinden kaldırdı. Oğlan kalktı, tozunu silkmedi, yukarı baktı. O an tablet Meri’nin elinden kaydı, avlunun taşına düştü ve tam yazdığı işaretin, kendi adının ortasından ikiye ayrıldı.', r: 'avlu', a: [0.3, 0.5, 0.56], b: [0.62, 0.5, 0.62] },
  { t: 'Oğlan iki yarıyı yerden aldı. Birini revağa uzattı, öbürü avucunda kaldı. Tek söz etmediler. Akşam olunca bir adın iki yarısı, biri saraya biri kayanın dibine, iki ayrı eve girdi.', r: 'donus', a: [0.5, 0.68, 0.68], b: [0.5, 0.42, 1.05] }] },
 { no: 'VI', ad: 'Ayrılık', muzik: 'rivayet_nefes', p: [
  { t: 'Sonra yolları ayrıldı. Aragon’un adı bir uç kalesine yazıldı: güneyde, dağların ardında, Tuşpa’ya günlerce yol. Araya göl girdi.', r: 'ayrilik', a: [0.6, 0.4, 0.74], b: [0.4, 0.5, 0.99] },
  { t: 'Yıllar geçti. Aragon genç yaşında kalenin en eski nöbetçilerinden biri oldu. Aylığı eve gitti; kendine kılıcıyla pelerini kaldı. Yarım tableti heybesinin dibinde taşıdı. Üstündeki yarım işareti okuyamazdı, çünkü yazı bilmezdi. Yine de atamadı.', r: 'gece', a: [0.5, 0.3, 1.05], b: [0.5, 0.55, 0.71], ton: [.78, .80, .74] },
  { t: 'Meri kralın yanında elçileri dinledi, mühür basmayı öğrendi. Her akşam, uç kalelerine giden yola bakan pencerede durdu. Kimi beklediğini soran olsa, bir ad veremezdi.', r: 'kral', a: [0.5, 0.5, 1.12], b: [0.5, 0.45, 0.74] }] },
 { no: 'VII', ad: 'Mühür', muzik: 'rivayet_nefes', p: [
  { t: 'Bir bahar Meri, kralın suyunun doğduğu pınara çıktı. Kral Menua’nın açtırdığı kanal o pınardan başlar, Tuşpa’nın bağlarına su taşır. Bugün de taşır.', r: 'pinar', a: [0.5, 0.5, 1.12], b: [0.45, 0.42, 0.74] },
  { t: 'Meri boynundaki mührü çıkardı. Üstünde kendi adı kazılıydı. Onu suya bıraktı. Kime bıraktığını bilmiyordu. Bildiği şuydu: bir vakit tableti yerden kaldıran o eller, bu suyun kıyısında bir yerde nöbet tutuyordu.', r: 'muhur', a: [0.5, 0.42, 1.12], b: [0.32, 0.62, 0.71] },
  { t: 'Su mührü günlerce taşıdı. Bir sabah kanal nöbetindeki asker, sazlara takılmış küçük bir taş gördü. Eğildi, aldı, avucunda çevirdi. Üstündeki adı okuyamadı. Ama işaretin yarısını tanıdı: yıllardır heybesinde taşıdığı kırığın öbür yarısıydı. O an bildi. Bunca yıl beklediği oydu.', r: 'saz', a: [0.5, 0.42, 1.12], b: [0.58, 0.62, 0.68] }] },
 { no: 'VIII', ad: 'Işık', muzik: 'meri', p: [
  { t: 'Mührü boynuna astığı gece, heybesindeki yarım tablet ısındı. Çamurun üstünde bir ışık belirdi, ışığın içinde bir suret. Kralın kızı Tuşpa’daki odasında kendi yarısına eğilmiş yazıyordu ve yazdığı her işaret, günlerce yol ötede yanıyordu.', r: 'yildiz', a: [0.5, 0.5, 1.12], b: [0.38, 0.45, 0.81], isik: [0.32, 0.66, 0.42, 0.8], ton: [.78, .80, .74] },
  { t: 'Meri o geceden sonra her gece yazdı. Aragon’un okuyamadığını biliyordu; yine de yazdı. Aragon tek işaretini okuyamadı; yine de her gece, ışık sönene dek baktı. İki yarı bir daha soğumadı.', r: 'bekleyis', a: [0.5, 0.5, 1.18], b: [0.5, 0.32, 0.78], isik: [0.5, 0.62, 0.55, 0.5] },
  { t: 'Mühür Aragon’un boynundaydı, ama üstündeki ad günlerce suda yıkanmıştı. Kanalın suyu göle dökülür. Ad, suyla birlikte dibe indi. Dipteki şey onu duydu ve uykusunda döndü.', r: 'dip', a: [0.5, 0.65, 0.81], b: [0.5, 0.4, 1.05], ton: [.74, .78, .74] }] },
 { no: 'IX', ad: 'Savaş', muzik: 'savas', p: [
  { t: 'O yaz Asur ordusu sınırı geçti.', r: 'ordu', a: [0.5, 0.35, 0.93], b: [0.5, 0.66, 0.71] },
  { t: 'Uç kalesi üç gün dayandı.', r: 'kale', a: [0.6, 0.35, 1.05], b: [0.45, 0.66, 0.74], prt: [3, .12], sars: 1 },
  { t: 'Üçüncü günün akşamı Aragon avluda, yoldaşlarının arasında yere düştü. Yarası derindi. Düşerken aklına gelen ölüm olmadı; evin açık kalan kapısı oldu. Bu kez kapatacak kimse yoktu.', r: 'dustu', a: [0.5, 0.35, 1.05], b: [0.45, 0.62, 0.71] },
  { t: 'O gece, günlerce yol ötede, Meri’nin yarım tableti ilk kez soğudu. Meri onu göğsüne bastırdı. İçinde ne kadar ışık varsa, kendine bir şey ayırmadan, hepsini yolladı.', r: 'bakis', a: [0.5, 0.5, 1.1], b: [0.5, 0.36, 0.74], isik: [.5, .45, .45, .7] },
  { t: 'Aragon gözünü açtığında avlu ıssızdı ve başucunda ışıktan bir suret duruyordu. Suret konuşamadı. Elini uzattı. Işık yaraya değdi; Aragon dizinin üstünde doğruldu. Ele dokunmak istedi. Eli ışığın içinden geçti.', r: 'isik', a: [0.5, 0.4, 1.12], b: [0.45, 0.66, 0.68], isik: [.5, .42, .42, .85] },
  { t: 'Kale düşmüştü. Dönülecek bir nöbet yeri kalmamıştı. Önünde tek yol vardı: ışığın geldiği yere yürümek.', r: 'yikik', a: [0.5, 0.62, 0.74], b: [0.5, 0.4, 1.12] }] },
 { no: 'X', ad: 'Yol', muzik: 'aragon', p: [
  { t: 'Aragon yürüdü. Her gün bir öncekinden dik yürüdü. Işık değdikçe yarası kapandı, kapanan yerde demir gibi bir peklik kaldı.', r: 'yol', a: [0.4, 0.5, 0.62], b: [0.6, 0.5, 0.5] },
  { t: 'Tuşpa’ya giden kestirme, kayaların altından geçer. Eski kralların mezar odaları oradadır.', r: 'tunel', a: [0.5, 0.3, 1.12], b: [0.5, 0.6, 0.74] },
  { t: 'Odaları taştan bir bekçi bekler. Kılıç onu yormaz. Taş yalnızca ışığın değdiği yerde yumuşar.', r: 'bekci', a: [0.5, 0.35, 1.12], b: [0.6, 0.48, 0.71], isik: [0.56, 0.72, 0.4, 0.6] },
  { t: 'Tünellerin en derininde Şahmeran yaşar. Belinden aşağısı yılandır. Bildiğini saklamaz, soranı geri çevirmez.', r: 'sahmeran', a: [0.5, 0.45, 1.18], b: [0.45, 0.6, 0.81] },
  { t: 'Aragon’a şunu söyledi: “Göldeki sizi bekler. Onu suya düşen bir ad uyandırdı; uyutacak olan ikinizin ışığıdır. Ama bil ki göl öcünü alır. Onu göreceksin ve dokunamayacaksın.”', r: 'sahmeran', a: [0.45, 0.6, 0.81], b: [0.62, 0.6, 0.53], isik: [0.52, 0.64, 0.32, 0.8] },
  { t: 'Sonra yılanlarından birini önüne kattı; yolu o gösterdi.', r: 'yilan', a: [0.5, 0.76, 0.68], b: [0.5, 0.5, 1.05] },
  { t: 'Meri de sarayda durmadı. Bir sabah yarım tabletini kuşağına soktu, kimseye haber vermeden limana indi.', r: 'gidis', a: [0.5, 0.5, 1.12], b: [0.45, 0.3, 0.74] }] },
 { no: 'XI', ad: 'Uyanan', muzik: 'savas', p: [
  { t: 'Göle vardıklarında su durgun değildi. Dipteki şey uyanmıştı. Boynu bir gemi direğince uzundu, gözü ışığı arıyordu.', r: 'uyanan', a: [0.5, 0.3, 1.05], b: [0.42, 0.6, 0.74], sim: [1.2] },
  { t: 'Aragon iskelede durdu; Meri’nin sureti yanı başındaydı. Biri onu üstüne çekti, öteki vurdu. Sonra yer değiştiler. O gün kıyıda olanlar, ikisinin tek kişi gibi dövüştüğünü anlatır.', r: 'dovus', a: [0.56, 0.25, 0.74], b: [0.5, 0.55, 1.05], isik: [0.55, 0.78, 0.42, 0.7], sars: 1, sim: [2.4, 6.5] },
  { t: 'Fırtına akşama dek sürdü. Akşam olunca göl sustu.', r: 'firtina', a: [0.5, 0.52, 0.74], b: [0.5, 0.55, 1.05], prt: [2, .6], sim: [.9] }] },
 { no: 'XII', ad: 'Ada', muzik: 'kavusma', p: [
  { t: 'Gölün ortasında bir ada vardır. Fırtına dindiğinde Aragon adanın bir ucuna çıktı. Öbür ucunda biri duruyordu. Işıktan değildi. Saçını, örtüsünü rüzgâr alıyordu.', r: 'ada', a: [0.5, 0.5, 1.18], b: [0.55, 0.36, 0.74] },
  { t: 'Yıllar sonra ilk kez aynı toprağa basıyorlardı. Aragon yürüdü, elini uzattı. Meri de uzattı. Parmak uçları arasında bir karış kalmıştı ki su yükseldi. Göl, uyuttukları şeyin öcünü böyle aldı: adayı ikiye böldü.', r: 'su', a: [0.5, 0.45, 0.56], b: [0.5, 0.5, 0.81], sars: 1 },
  { t: 'Birbirlerini gördüler. O gün bundan fazlası olmadı. Meri ağladı. Aragon ağlayamadı; mührü göğsüne bastırdı, elinden başka bir şey gelmedi. Sonra ikisi de suyun çekilmesini beklemeden, kendi kıyısı boyunca aynı yöne yürümeye koyuldu.', r: 'ada', a: [0.55, 0.36, 0.74], b: [0.52, 0.3, 0.56] }] },
 { no: 'XIII', ad: 'Rivayetin sonu', muzik: 'kavusma', p: [
  { t: 'Rivayetin burası uzundur. Hoşap’ın surlarını, Nemrut’un karını, Edremit’in kanallarını anlatır. Her birinde aralarına bir şey girdi: bir sur, bir kar, bir su. Her birinde biri ötekine yol açtı.', r: 'yazici', a: [0.5, 0.4, 1.12], b: [0.55, 0.55, 0.74] },
  { t: 'Yılın en uzun gecesinde ikisi de, biri doğudan biri batıdan, Meher Kapı’nın önüne vardı. Aralarında yalnız bir eşik kalmıştı. Aragon yarım tabletini eşiğe koydu, Meri kendi yarısını yanına. Kırık yerler birbirini buldu; ortadaki ad, yıllar sonra ilk kez bütün okundu.', r: 'kapi', a: [0.45, 0.6, 0.99], b: [0.2, 0.23, 0.46], isik: [0.5, 0.62, 0.4, 0.5] },
  { t: 'Kapı o gece açıldı mı, bunu yazan olmadı. Yazılan şudur: Aragon elini uzattı ve bu kez el, ele değdi. Babasının gittiği günden beri ağlamamış olan asker, o gece ağladı.', r: 'son', a: [0.4, 0.5, 1.05], b: [0.6, 0.64, 0.71] },
  { t: 'Kayanın dibindeki eve bir gelin geldi; kralın kızıydı. Aragon yazıyı ondan öğrendi; ilk okuduğu ad, onun adı oldu. O evin kapısı bir daha açık unutulmadı, çünkü bir daha giden olmadı. Bu rivayeti eşikte oturup torunlarına anlatan da Aragon’un kendisidir.', r: 'ev', a: [0.5, 0.35, 1.1], b: [0.42, 0.55, 0.72] },
  { t: 'O günden beri bu topraklarda yola çıkanın ardından su dökülür. Su gibi gitsin, su gibi dönsün diye.', r: 'gol', a: [0.45, 0.62, 0.8], b: [0.5, 0.4, 1] }] }
];
/* Kısa rivayet: dokuz levha. Menüdeki "Rivayet" düğmesi hepsini oynatır. */
export const KISA = [
 { t: 'Rivayet odur ki göl, o zamanlar şimdikinden derindi ve dibinde, adı anılmayan bir şey uyurdu. Bu, onu uyandıran iki kişinin rivayetidir.', r: 'gol', a: [0.5, 0.4, 1], b: [0.45, 0.62, 0.75] },
 { t: 'O gölün kıyısında, kralların kayasının dibinde bir asker yaşardı. Adı Aragon’du.', r: 'aragon', a: [0.5, 0.45, 1.12], b: [0.6, 0.45, 0.71] },
 { t: 'Adının ordu tabletine yazıldığı yıl babası eşikten çıktı, bir daha da dönmedi. O günden sonra evin yükü onun omzundaydı. Onu yorgun gören çok oldu. Eğilmiş gören olmadı.', r: 'baba', a: [0.5, 0.5, 1.18], b: [0.5, 0.3, 0.78], od: [.3, .6, .006] },
 { t: 'Kralın bir kızı vardı. Adı Meri’ydi. Tacı taşımayı daha çocukken öğrendi. Oturup beklemeyi ise hiç öğrenemedi.', r: 'meri', a: [0.5, 0.5, 1.18], b: [0.5, 0.24, 0.74] },
 { t: 'İlk kez talim avlusunda göz göze geldiler. Meri’nin tableti elinden kaydı, taşa düşüp adının ortasından ikiye ayrıldı. Bir yarısı onda kaldı, öbürü Aragon’da. Tek söz etmediler.', r: 'avlu', a: [0.3, 0.5, 0.56], b: [0.62, 0.5, 0.62] },
 { t: 'Yıllar geçti, araya göl girdi. Meri her gece yarım tabletine yazdı. Aragon yazı bilmezdi; yine de her gece, ışık sönene dek baktı.', r: 'gece', a: [0.5, 0.3, 1.05], b: [0.5, 0.55, 0.71], ton: [.78, .80, .74] },
 { t: 'Sonra Asur ordusu sınırı geçti. Uç kalesi üç gün dayandı.', r: 'kale', a: [0.6, 0.35, 1.05], b: [0.45, 0.66, 0.74], prt: [3, .12], sars: 1 },
 { t: 'Üçüncü günün akşamı Aragon avluda, yoldaşlarının arasında yere düştü. Yarası derindi.', r: 'dustu', a: [0.5, 0.35, 1.05], b: [0.45, 0.62, 0.71] },
 { t: 'Gözünü açtığında avlu ıssızdı ve başucunda ışıktan bir suret duruyordu.', r: 'isik', a: [0.5, 0.4, 1.12], b: [0.45, 0.66, 0.68], isik: [.5, .42, .42, .85] }
];
/* Seçim 8A: açılış yalnız göl levhası ve ilk iki cümle, yirmi saniye (sn). Kalanı bölüm aralarında anlatılır:
   1 kapı açılıp tünele girerken (Aragon, baba), 2 taş bekçi yıkılınca (Meri, ilk bakış), 3 canavar göle gömülünce, adadan önce (yıllar, savaş, ışık). */
export const ACILIS = [{ ...KISA[0], sn: 20 }];
export const ARA = { 1: KISA.slice(1, 3), 2: KISA.slice(3, 5), 3: KISA.slice(5, 9) };
