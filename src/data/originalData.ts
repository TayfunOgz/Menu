export const CATS = [
  {id:'about',icon:'📖',label:{tr:'Hakkımızda',en:'About',de:'Über Uns',ru:'О Нас'},isAbout:true},

  {id:'chef',icon:'👨‍🍳',label:{tr:'Şef Sunumu',en:"Chef's Special",de:'Chef Menü',ru:'От Шефа'},isChef:true},

  {id:'soup',icon:'🍜',label:{tr:'Çorba',en:'Soup',de:'Suppe',ru:'Суп'},items:[
    {n:{tr:'Günün Çorbası {m}',en:'Soup of the Day {m}',de:'Tagessuppe {m}',ru:'Суп дня {m}'},d:{tr:'Kaşar, Kıtır Ekmek, Zeytin, Turşu, Tereyağ ile servis',en:'Kashar cheese, crispy bread, olives, pickles, and butter served.',de:'Kaschkawal, knuspriges Brot, Oliven, Gurken, Butter',ru:'Кашкавал, хрустящий хлеб, оливки, соленья, масло'},p:'360'}
  ]},

  {id:'cold',icon:'🫒',label:{tr:'Soğuk Meze',en:'Cold App.',de:'Kalte Vorspeisen',ru:'Холодные Закуски'},items:[
    {n:{tr:'Humus {v}',en:'Hummus {v}',de:'Hummus {v}',ru:'Хумус {v}'},d:{tr:'Nohut, Tahin, Sarımsak, Süt, Zeytinyağı',en:'Chickpeas, tahini, garlic, milk, extra virgin olive oil.',de:'Kichererbsen, Tahini, Knoblauch, Milch, Olivenöl',ru:'Нут, тахини, чеснок, молоко, оливковое масло'},p:'180'},
    {n:{tr:'Kuru Cacık {v}',en:'Thick Yogurt Dip {v}',de:'Dicker Joghurt-Dip {v}',ru:'Густой йогуртовый дип {v}'},d:{tr:'Yoğurt, Salatalık, Sarımsak',en:'Yogurt, Cucumber, Garlic.',de:'Joghurt, Gurke, Knoblauch',ru:'Йогурт, огурец, чеснок'},p:'170'},
    {n:{tr:'Biber Borani {v}',en:'Pepper Borani {v}',de:'Paprika Borani {v}',ru:'Бибер Борани {v}'},d:{tr:'Yoğurt, Yeşil Acı Biber, Pul Biber, Sarımsak',en:'Yogurt, Green Chili Pepper, Red Pepper Flakes, Garlic.',de:'Joghurt, grüne Chili, Paprikaflocken, Knoblauch',ru:'Йогурт, зелёный острый перец, хлопья перца, чеснок'},p:'200'},
    {n:{tr:'Babaganuş {v}',en:'Babagannus {v}',de:'Babaganusch {v}',ru:'Бабагануш {v}'},d:{tr:'Közlenmiş Patlıcan, Kırmızı ve Yeşil Biber, Soğan, Tahin, Yoğurt',en:'Roasted Eggplant, Red and Green Peppers, Onion, Tahini, Yogurt.',de:'Geröstete Aubergine, rote und grüne Paprika, Zwiebel, Tahini, Joghurt',ru:'Запечённый баклажан, красный и зелёный перец, лук, тахини, йогурт'},p:'200'},
    {n:{tr:'Muhammara {s}',en:'Muhammara {s}',de:'Muhammara {s}',ru:'Мухаммара {s}'},d:{tr:'Ceviz, Közlenmiş Biber, Biber Salçası, Kimyon, Limon, Ekmek',en:'Walnut, Roasted Pepper, Pepper Paste, Cumin, Lemon, Bread.',de:'Walnuss, geröstete Paprika, Paprikapaste, Kreuzkümmel, Zitrone, Brot',ru:'Грецкий орех, запечённый перец, перечная паста, кумин, лимон, хлеб'},p:'200'},
    {n:{tr:'Havuç Tarator {v}',en:'Carrot Tarator {v}',de:'Karotten-Tarator {v}',ru:'Морковный Таратор {v}'},d:{tr:'Yoğurt, Sarımsak, Havuç, Zeytinyağı',en:'Yogurt, Garlic, Carrot, Olive Oil.',de:'Joghurt, Knoblauch, Karotte, Olivenöl',ru:'Йогурт, чеснок, морковь, оливковое масло'},p:'170'},

{n:{tr:'Fava {v}',en:'Fava {v}',de:'Fava {v}',ru:'Фава {v}'},d:{tr:'Kuru Bakla, Dereotu, Soğan, Zeytinyağı',en:'Dried Broad Beans, Dill, Onion, Olive Oil.',de:'Getrocknete Bohnen, Dill, Zwiebel, Olivenöl',ru:'Сушёные бобы, укроп, лук, оливковое масло'},p:'170'},
    {n:{tr:'Acılı Ezme {s}',en:'Spicy Turkish Salsa {s}',de:'Scharfe türkische Salsa {s}',ru:'Острая турецкая сальса {s}'},d:{tr:'Domates, Yeşil ve Kırmızı Biber, Salatalık, Soğan, Domates ve Biber Salçası',en:'Tomato, Green and Red Peppers, Cucumber, Onion, Tomato and Pepper Paste.',de:'Tomate, grüne und rote Paprika, Gurke, Zwiebel, Tomaten- und Paprikapaste',ru:'Помидор, зелёный и красный перец, огурец, лук, томатная и перечная паста'},p:'200'},
    {n:{tr:'Közde Patlıcan Salatası {v}',en:'Smoked Eggplant Salad {v}',de:'Geräucherter Auberginen-Salat {v}',ru:'Салат из печёных баклажанов {v}'},d:{tr:'Közlenmiş Yeşil ve Kırmızı Biber, Közlenmiş Patlıcan, Zeytinyağı, Sarımsak, Soğan',en:'Roasted Green and Red Peppers, Roasted Eggplant, Olive Oil, Garlic, Onion.',de:'Geröstete grüne und rote Paprika, geröstete Aubergine, Olivenöl, Knoblauch, Zwiebel',ru:'Запечённый зелёный и красный перец, запечённый баклажан, оливковое масло, чеснок, лук'},p:'560'},
    {n:{tr:'Şakşuka {v}',en:'Saksuka {v}',de:'Schakschuka {v}',ru:'Шакшука {v}'},d:{tr:'Patlıcan, Domates, Sarımsak, Yeşil Biber',en:'Eggplant, Tomato, Garlic, Green Pepper.',de:'Aubergine, Tomate, Knoblauch, grüne Paprika',ru:'Баклажан, помидор, чеснок, зелёный перец'},p:'200'},
    {n:{tr:'Çiğ Köfte {v}',en:'Spicy Bulgur (Wheat) Patties {v}',de:'Bulgur-Frikadellen {v}',ru:'Чиг-кёфте {v}'},d:{tr:'Bulgur, Domates ve Biber Salçası, Zeytinyağı, Karabiber, Kimyon',en:'Bulgur, Tomato and Pepper Paste, Olive Oil, Black Pepper, Cumin.',de:'Bulgur, Tomaten- und Paprikapaste, Olivenöl, schwarzer Pfeffer, Kreuzkümmel',ru:'Булгур, томатная и перечная паста, оливковое масло, чёрный перец, кумин'},p:'180'},
    {n:{tr:'Ezine Peyniri',en:'Cheese Ezine',de:'Ezine-Käse',ru:'Сыр Эзине'},d:{tr:'Çanakkale Ezine yöresine ait, tam yağlı sertleştirilmiş beyaz peynir',en:'Authentic Ezine White Cheese: Full-fat white cheese from the Ezine region of Çanakkale.',de:'Vollfetter Weißkäse aus der Region Ezine, Çanakkale',ru:'Жирный белый сыр из региона Эзине, Чанаккале'},p:'250'},
    {n:{tr:'Tarsan Peynir Tabağı {m}',en:'Tarsan Cheese Platter {m}',de:'Tarsan Käseplatte {m}',ru:'Сырная тарелка Тарсан {m}'},d:{tr:'Hellim, Örgü Peyniri, Dil Peyniri, Keçi Peyniri, Taze Kaşar, Sepet Peyniri',en:'Halloumi, Braided Cheese, String Cheese, Goat Cheese, Fresh Kashar, Basket Cheese.',de:'Halloumi, Zopfkäse, Fadenkäse, Ziegenkäse, frischer Kaschkawal, Korbkäse',ru:'Халлуми, плетёный сыр, нитяной сыр, козий сыр, свежий кашкавал, корзиночный сыр'},p:'300'},
    {n:{tr:'Haydari {v}',en:'Haydari {v}',de:'Haydari {v}',ru:'Хайдари {v}'},d:{tr:'Süzme Yoğurt, Sarımsak, Nane, Dereotu, Maydanoz ve Ceviz',en:'Strained Yogurt, Garlic, Mint, Dill, Parsley and Walnut.',de:'Abtropfjoghurt, Knoblauch, Minze, Dill, Petersilie und Walnuss',ru:'Процеженный йогурт, чеснок, мята, укроп, петрушка и грецкий орех'},p:'200'}
  ]},

  {id:'hot',icon:'🔥',label:{tr:'Ara Sıcak',en:'Hot Starter',de:'Warme Vorspeisen',ru:'Горячие Закуски'},items:[
    {n:{tr:'Fındık Lahmacun {s}',en:'Petite Turkish Lahmacun {s}',de:'Kleine türkische Lahmacun {s}',ru:'Мини Лахмаджун {s}'},d:{tr:'Kuzu Kıyma, Domates ve Biber Salçası, Sarımsak, Taze Biber, İsot',en:'Lamb Mince, Tomato and Pepper Paste, Garlic, Fresh Pepper, Isot (Urfa Pepper).',de:'Lammhack, Tomaten- und Paprikapaste, Knoblauch, frische Paprika, Isot',ru:'Бараний фарш, томатная и перечная паста, чеснок, свежий перец, Исот'},p:'260'},

{n:{tr:'Şehzade Köftesi {m}',en:"Prince's Meatballs {m}",de:'Prinzen-Frikadellen {m}',ru:'Шехзаде Кёфте {m}'},d:{tr:'Közlenmiş Patlıcan, Tavuk Göğüsü, Ceviz ve Badem, Yumurta',en:'Roasted Eggplant, Chicken Breast, Walnut and Almond, Egg.',de:'Geröstete Aubergine, Hähnchenbrust, Walnuss und Mandel, Ei',ru:'Запечённый баклажан, куриная грудка, грецкий орех и миндаль, яйцо'},p:'260'},
    {n:{tr:'Tarsan Hellim Izgara {m}{v}',en:'Tarsan Grilled Halloumi {m}{v}',de:'Tarsan Gegrillter Halloumi {m}{v}',ru:'Тарсан Халлуми на гриле {m}{v}'},d:{tr:'Odun ateşinde mühürlenmiş, Tarsan Çiftliği üretimi taze hellim peyniri',en:'Fresh halloumi from Tarsan Farm, seared over wood fire.',de:'Frischer Halloumi vom Tarsan-Hof, auf Holzfeuer gebraten',ru:'Свежий халлуми с фермы Тарсан, обжаренный на дровяном огне'},p:'200'},
    {n:{tr:'Elma Dilim Patates {v}',en:'Potato Wedges {v}',de:'Kartoffelecken {v}',ru:'Картофельные дольки {v}'},d:{tr:'Özel baharat harmanıyla tatlandırılmış, çıtır elma dilim patates',en:'Crispy potato wedges seasoned with a special spice blend.',de:'Knusprige Kartoffelecken mit spezieller Gewürzmischung',ru:'Хрустящие картофельные дольки с особой смесью специй'},p:'320'},
    {n:{tr:'Arnavut Ciğeri {s}',en:'Albanian Liver {s}',de:'Albanische Leber {s}',ru:'Албанская печень {s}'},d:{tr:'Dana Ciğeri, Tereyağı, Kırmızı Toz Biber, Pulbiber, Sarımsak, Kekik',en:'Beef Liver, Butter, Red Paprika Powder, Red Pepper Flakes, Garlic, Thyme.',de:'Rinderleber, Butter, Paprikapulver, Paprikaflocken, Knoblauch, Thymian',ru:'Говяжья печень, масло, паприка, хлопья перца, чеснок, тимьян'},p:'500'},
    {n:{tr:'Güveçte Kaşarlı Mantar {v}',en:'Mushroom Casserole with Kashar Cheese {v}',de:'Pilz-Auflauf mit Kaschkawal {v}',ru:'Грибы в горшочке с Кашкавалом {v}'},d:{tr:'Kültür Mantarı, Kaşar Peyniri, Tereyağı',en:'Cultivated Mushrooms, Kashar Cheese, Butter.',de:'Champignons, Kaschkawal-Käse, Butter',ru:'Шампиньоны, сыр Кашкавал, масло'},p:'660'}
  ]},

  {id:'salads',icon:'🥗',label:{tr:'Salata',en:'Salads',de:'Salat',ru:'Салат'},items:[
    {n:{tr:'Çoban Salata {v}',en:"Shepherd's Salad {v}",de:'Hirtensalat {v}',ru:'Пастуший салат {v}'},d:{tr:'Domates, Salatalık, Kırmızı Soğan, Maydanoz, Zeytinyağı',en:'Tomato, Cucumber, Red Onion, Parsley, Olive Oil.',de:'Tomate, Gurke, rote Zwiebel, Petersilie, Olivenöl',ru:'Помидор, огурец, красный лук, петрушка, оливковое масло'},p:'580'},
    {n:{tr:"Şef'in Özel Salatası {m}{v}",en:"Chef's Special Salad {m}{v}",de:'Spezialsalat des Küchenchefs {m}{v}',ru:'Фирменный салат шеф-повара {m}{v}'},d:{tr:'Beyaz Lahana, Közlenmiş Kırmızı Biber, Iceberg Marul, Ceviz, Kuru Kayısı, Kuru İncir',en:'White Cabbage, Roasted Red Pepper, Iceberg Lettuce, Walnut, Dried Apricot, Dried Fig.',de:'Weißkohl, geröstete rote Paprika, Eisbergsalat, Walnuss, getrocknete Aprikose, getrocknete Feige',ru:'Белокочанная капуста, запечённый красный перец, салат Айсберг, грецкий орех, курага, сушёный инжир'},p:'560'},
    {n:{tr:'Kaşık Salatası {s}{v}',en:'Turkish Salsa Salad {s}{v}',de:'Türkischer Salsa-Salat {s}{v}',ru:'Салат Кашик {s}{v}'},d:{tr:'Minyatür Doğranmış; Domates, Biber, Salatalık, Kırmızı Soğan, Maydanoz, Üzüm Sirkesi',en:'Finely Chopped; Tomato, Pepper, Cucumber, Red Onion, Parsley, Grape Vinegar.',de:'Fein geschnitten; Tomate, Paprika, Gurke, rote Zwiebel, Petersilie, Traubenessig',ru:'Мелко нарезанные; помидор, перец, огурец, красный лук, петрушка, виноградный уксус'},p:'560'},

{n:{tr:'Akdeniz Salatası {v}',en:'Mediterranean Salad {v}',de:'Mittelmeersalat {v}',ru:'Средиземноморский салат {v}'},d:{tr:'Marul, Kırmızı Lahana Turşusu, Havuç Rendesi, Domates, Salatalık',en:'Lettuce, Pickled Red Cabbage, Shredded Carrots, Tomato, Cucumber.',de:'Salat, eingelegter Rotkohl, geriebene Karotte, Tomate, Gurke',ru:'Салат, маринованная красная капуста, тёртая морковь, помидор, огурец'},p:'560'},
    {n:{tr:'Sumaklı Domates Soğan Salatası {v}',en:'Tomato and Onion Salad with Sumac {v}',de:'Tomaten-Zwiebel-Salat mit Sumach {v}',ru:'Салат из помидоров и лука с сумахом {v}'},d:{tr:'Kırmızı Soğan, Domates, Maydanoz, Sumak, Zeytinyağı, Nar Ekşisi',en:'Red Onion, Tomato, Parsley, Sumac, Olive Oil, Pomegranate Molasses.',de:'Rote Zwiebel, Tomate, Petersilie, Sumach, Olivenöl, Granatapfelsirup',ru:'Красный лук, помидор, петрушка, сумах, оливковое масло, гранатовый соус'},p:'560'}
  ],hasExt:true,extTitle:{tr:'Salatalarınıza Ekstra ilavelerle Zenginleştirebilirsiniz',en:'Enrich Your Salad with Optional Extras',de:'Bereichern Sie Ihren Salat mit optionalen Extras',ru:'Обогатите свой салат дополнительными добавками'},extItems:[
    {n:{tr:'Izgara Antrikot',en:'Rib-eye Steak',de:'Rib-Eye-Steak',ru:'Стейк Рибай'},p:'300'},
    {n:{tr:'Izgara Tavuk',en:'Grilled Chicken',de:'Gegrilltes Hähnchen',ru:'Курица на гриле'},p:'150'},
    {n:{tr:'Izgara Somon',en:'Grilled Salmon',de:'Gegrillter Lachs',ru:'Лосось на гриле'},p:'250'},
    {n:{tr:'Izgara Hellim',en:'Grilled Halloumi',de:'Gegrillter Halloumi',ru:'Халлуми на гриле'},p:'200'},
    {n:{tr:'Ezine Peyniri',en:'Ezine Cheese',de:'Ezine-Käse',ru:'Сыр Эзине'},p:'250'},
    {n:{tr:'Avokado',en:'Avocado',de:'Avocado',ru:'Авокадо'},p:'150'},
    {n:{tr:'Izgara Karides',en:'Grilled Shrimp',de:'Gegrillte Garnelen',ru:'Креветки на гриле'},p:'200'},
    {n:'Parmesan',p:'250'}
  ]},

  {id:'grill',icon:'🍖',label:{tr:'Tarsan Çiftliğinden Mangala',en:'From Tarsan Farm to the Grill',de:'Vom Tarsan-Hof zum Grill',ru:'С фермы Тарсан на мангал'},items:[
    {n:{tr:'Kuzu Şiş Kebap',en:'Lamb Shish Kebab',de:'Lamm-Schisch-Kebab',ru:'Шиш-кебаб из баранины'},d:{tr:'Taze Baharatlar ve Zeytinyağı İle Marine Edilmiş, Yumuşak Kuzu Lokumları',en:'Succulent pieces of lamb leg, marinated in a special blend of spices and flame-grilled.',de:'Zarte Lammstücke, mariniert in frischen Gewürzen und Olivenöl',ru:'Нежные кусочки баранины, маринованные в свежих специях и оливковом масле'},p:'1.750'},
    {n:{tr:'Dana Şaşlık',en:'Beef Shashlik',de:'Rindfleisch-Schaschlik',ru:'Шашлык из говядины'},d:{tr:'Dana Bonfile, Krema, Soya Sosu, Kekik, Karabiber, Kimyon',en:'Beef Tenderloin, Cream, Soy Sauce, Thyme, Black Pepper, Cumin.',de:'Rinderfilet, Sahne, Sojasauce, Thymian, schwarzer Pfeffer, Kreuzkümmel',ru:'Говяжье филе, сливки, соевый соус, тимьян, чёрный перец, кумин'},p:'2.000'},
    {n:{tr:"Şefin Özel Sunumu {m}",en:"Chef's Signature Presentation {m}",de:'Chef-Signature-Präsentation {m}',ru:'Фирменная подача шеф-повара {m}'},d:{tr:'Dana Bonfile, Kuzu Kıyma, Kuzu Küşleme, Karabiber ve Kekik',en:'Beef Tenderloin, Lamb Mince, Lamb Kusleme (Tenderloin), Black Pepper and Thyme.',de:'Rinderfilet, Lammhack, Lamm-Küşleme, schwarzer Pfeffer und Thymian',ru:'Говяжье филе, бараний фарш, баранья вырезка, чёрный перец и тимьян'},p:'2.100'},
    {n:{tr:'Kuzu Pirzola',en:'Lamb Chops',de:'Lammkoteletts',ru:'Бараньи рёбрышки'},d:{tr:'Odun Ateşinde Izgaralanmış, Taze Baharatlarla Marine Edilmiş Süt Kuzusu Pirzolası',en:'Milk-fed lamb chops marinated with fresh herbs and grilled over a wood fire.',de:'Auf Holzfeuer gegrillte Milchlamm-Koteletts, mariniert in frischen Kräutern',ru:'Рёбрышки молочного ягнёнка, маринованные в свежих травах, приготовленные на дровяном огне'},p:'1.900'},

{n:{tr:'Kuzu Saç Kavurma {s}',en:'Sizzling Lamb Stir-Fry {s}',de:'Lamm-Pfannenbraten {s}',ru:'Баранина на садже {s}'},d:{tr:'Kuzu But, Soğan, Kırmızı ve Yeşil Biber, Domates, Pul Biber',en:'Leg of Lamb, Onion, Red and Green Pepper, Tomato, Red Pepper Flakes.',de:'Lammkeule, Zwiebel, rote und grüne Paprika, Tomate, Paprikaflocken',ru:'Баранья нога, лук, красный и зелёный перец, помидор, хлопья перца'},p:'1.250'},
    {n:{tr:'Adana Kebap (Acılı / Acısız)',en:'Adana Kebab (Spicy / Mild)',de:'Adana Kebab (Scharf / Mild)',ru:'Адана Кебаб (Острый / Мягкий)'},d:{tr:'Zırhlanmış Kuzu Eti, Kuyruk Yağı, Kapya Biberi',en:'Hand-Chopped Lamb Meat, Tail Fat, Capia Pepper.',de:'Handgehacktes Lammfleisch, Schwanzfett, Kapia-Paprika',ru:'Рубленая баранина, курдючный жир, перец капия'},p:'1.300'},
    {n:{tr:'T-Bone Steak',en:'T-Bone Steak',de:'T-Bone Steak',ru:'Стейк Ти-Боун'},d:{tr:'Doğal Odun Ateşinde, Kemiğiyle Birlikte Servis Edilen Doyurucu ve Aromatik Dana Steak',en:'Hearty and Aromatic Bone-in Beef Steak, Served Over a Natural Wood Fire.',de:'Herzhaftes und aromatisches Rindersteak am Knochen, auf natürlichem Holzfeuer serviert',ru:'Сытный и ароматный стейк на кости, приготовленный на натуральном дровяном огне'},p:'3.500'},
    {n:{tr:'Rib-Eye Steak',en:'Rib-Eye Steak',de:'Rib-Eye Steak',ru:'Стейк Рибай'},d:{tr:'Yoğun mermerleşmiş yağ dokusu ile eşsiz bir aromaya sahip, odun ateşinde pişirilmiş',en:'Richly marbled for a unique aroma, grilled over a wood fire.',de:'Intensiv marmoriert für ein einzigartiges Aroma, auf Holzfeuer gegrillt',ru:'Интенсивная мраморность для уникального аромата, приготовлен на дровяном огне'},p:'1.500'},
    {n:{tr:'Şeftali Kebabı',en:"Chef Ali's Special Kebab",de:'Şeftali Kebab',ru:'Шефтали Кебаб'},d:{tr:'Kuzu ve Dana Kıyma, Perde Yağı, Soğan, Kekik, Karabiber',en:'Lamb and Beef Mince, Caul Fat, Onion, Thyme, Black Pepper.',de:'Lamm- und Rinderhack, Netzfett, Zwiebel, Thymian, schwarzer Pfeffer',ru:'Бараний и говяжий фарш, сальник, лук, тимьян, чёрный перец'},p:'1.300'},
    {n:{tr:'Tavuk Kanat Izgara {s}',en:'Grilled Chicken Wings {s}',de:'Gegrillte Hähnchenflügel {s}',ru:'Куриные крылышки на гриле {s}'},d:{tr:'Yaprak Kanat, Biber Salçası, Pulbiber, Kimyon, Köri',en:'Butterfly Chicken Wings, Pepper Paste, Red Pepper Flakes, Cumin, Curry.',de:'Schmetterlingsflügel, Paprikapaste, Paprikaflocken, Kreuzkümmel, Curry',ru:'Крылышки-бабочки, перечная паста, хлопья перца, кумин, карри'},p:'720'},
    {n:{tr:'Tavuk Şiş Kebap',en:'Chicken Shish Kebab',de:'Hähnchen-Schisch-Kebab',ru:'Куриный Шиш-кебаб'},d:{tr:'Kemiksiz Tavuk Pirzola, Biber Salçası, Tatlı Pul Biber, Kimyon ve Köri',en:'Boneless Chicken Thighs, Pepper Paste, Sweet Red Pepper Flakes, Cumin and Curry.',de:'Entbeinte Hähnchenschenkel, Paprikapaste, süße Paprikaflocken, Kreuzkümmel und Curry',ru:'Бескостные куриные бёдра, перечная паста, сладкие хлопья перца, кумин и карри'},p:'720'},
    {n:{tr:"Şefin Özel Tavuk Sunumu {m}",en:"Chef's Signature Chicken Platter {m}",de:'Chef-Signature Hähnchenteller {m}',ru:'Фирменное куриное блюдо шеф-повара {m}'},d:{tr:'Tavuk Göğüsü, Mantar, Tereyağ, Maydanoz, Hardal, Sarımsak',en:'Chicken Breast, Mushroom, Butter, Parsley, Mustard, Garlic.',de:'Hähnchenbrust, Pilze, Butter, Petersilie, Senf, Knoblauch',ru:'Куриная грудка, грибы, масло, петрушка, горчица, чеснок'},p:'720'},

{n:{tr:'Acapulco Yoğurtlu Kebap {m}',en:'Acapulco Kebab with Yogurt {m}',de:'Acapulco Kebab mit Joghurt {m}',ru:'Акапулько Кебаб с йогуртом {m}'},d:{tr:'Kuzu ve Dana Kıyma, İnce Lavaş Ekmeği, Domates Sos, Sarımsak, Hardal',en:'Lamb and Beef Mince, Thin Lavash Bread, Tomato Sauce, Garlic, Mustard.',de:'Lamm- und Rinderhack, dünnes Lavash-Brot, Tomatensauce, Knoblauch, Senf',ru:'Бараний и говяжий фарш, тонкий лаваш, томатный соус, чеснок, горчица'},p:'1.300'},
    {n:{tr:'Dana Lokum',en:'Beef Lokum',de:'Rind Lokum',ru:'Говяжий Локум'},d:{tr:'Günlük taze dana etinden, ustalıkla pişirilmiş lokum gibi',en:'Made from daily fresh beef, expertly cooked — tender as lokum.',de:'Aus täglich frischem Rindfleisch, meisterhaft zubereitet, zart wie Lokum',ru:'Из свежей ежедневной говядины, мастерски приготовленный, нежный как локум'},p:'2.100'},
    {n:{tr:'Kuzu Kaburga',en:'Lamb Ribs',de:'Lammrippchen',ru:'Бараньи рёбра'},d:{tr:'Özel baharatlarla marine edilen kuzu kaburga, kömür ateşinde yavaşça pişirilerek servis edilir. Zeytinyağı ve yoğurtla zenginleştirilmiş özgün bir lezzet.',en:'Lamb ribs marinated with special spices, slow-cooked over charcoal. A unique flavor enriched with olive oil and yogurt.',de:'Mit speziellen Gewürzen marinierte Lammrippchen, langsam über Holzkohle gegart. Ein einzigartiger Geschmack, verfeinert mit Olivenöl und Joghurt.',ru:'Бараньи рёбра, маринованные с особыми специями, медленно приготовленные на углях. Уникальный вкус, обогащённый оливковым маслом и йогуртом.'},p:'1.500'}
  ],garni:true},

  {id:'steak',icon:'🥩',label:{tr:'Steak',en:'Steak',de:'Steak',ru:'Стейк'},isSteak:true},

  {id:'oven',icon:'🫓',label:{tr:'Fırında',en:'From the Oven',de:'Aus dem Ofen',ru:'Из Печи'},items:[
    {n:{tr:'Kaşarlı Pide {v}',en:'Kashar Cheese Pide {v}',de:'Pide mit Kaschkawal {v}',ru:'Пиде с Кашкавалом {v}'},d:{tr:'Odun Ateşinde Pişirilmiş Çıtır Hamur Üzerine Bol Erimiş Tarsan Kaşar Peyniri',en:'Generous Amount Of Melted Kashar Cheese On A Crispy, Wood-fired Dough.',de:'Großzügig geschmolzener Kaschkawal auf knusprigem, holzgefeuertem Teig',ru:'Щедро расплавленный Кашкавал на хрустящем тесте из дровяной печи'},p:'660'},
    {n:{tr:'Hellimli Pide {v}',en:'Halloumi Pide {v}',de:'Pide mit Halloumi {v}',ru:'Пиде с Халлуми {v}'},d:{tr:'Özel olarak hazırlanan pide hamuru üzerinde, nar gibi kızarmış taze hellim peyniri lezzeti',en:'Freshly Baked Crispy Flatbread Topped with Golden-grilled Halloumi Cheese.',de:'Frisch gebackenes, knuspriges Fladenbrot mit goldbraun gegrilltem Halloumi',ru:'Свежеиспечённая хрустящая лепёшка с золотисто-поджаренным халлуми'},p:'660'},
    {n:{tr:'Kuşbaşı Etli Pide',en:'Diced Lamb Flatbread',de:'Pide mit gewürfeltem Lamm',ru:'Пиде с кусочками баранины'},d:{tr:'Kuzu Eti, Domates, Yeşil ve Kırmızı Biber, Sarımsak',en:'Lamb Meat, Tomatoes, Green and Red Peppers, Garlic.',de:'Lammfleisch, Tomaten, grüne und rote Paprika, Knoblauch',ru:'Баранина, помидоры, зелёный и красный перец, чеснок'},p:'780'},
    {n:{tr:'Kıymalı Pide',en:'Pide with Minced Meat',de:'Pide mit Hackfleisch',ru:'Пиде с фаршем'},d:{tr:'Zırhlanmış Kuzu Eti, Domates, Yeşil ve Kırmızı Biber, Sarımsak, Maydanoz',en:'Hand-Chopped Lamb, Tomato, Green and Red Peppers, Garlic, Parsley.',de:'Handgehacktes Lamm, Tomate, grüne und rote Paprika, Knoblauch, Petersilie',ru:'Рубленая баранина, помидор, зелёный и красный перец, чеснок, петрушка'},p:'780'},

{n:{tr:'Lahmacun {s}',en:'Lahmacun {s}',de:'Lahmacun {s}',ru:'Лахмаджун {s}'},d:{tr:'Zırhlanmış Kuzu Eti, Domates, Yeşil ve Kırmızı Biber, Sarımsak, Maydanoz',en:'Hand-Chopped Lamb, Tomato, Green and Red Peppers, Garlic, Parsley.',de:'Handgehacktes Lamm, Tomate, grüne und rote Paprika, Knoblauch, Petersilie',ru:'Рубленая баранина, помидор, зелёный и красный перец, чеснок, петрушка'},p:'390'},
    {n:{tr:"Acapulco'nun Özel Pidesi {m}",en:"Acapulco's Special Pide {m}",de:'Acapulcos Spezial-Pide {m}',ru:'Фирменная Пиде Акапулько {m}'},d:{tr:'Pastırma, Kuzu Eti, Sucuk, Domates, Yeşil Biber, Hellim, Kaşar Peyniri, Dağ Kekiği',en:'Pastirma, Lamb Meat, Garlic Sausage, Tomato, Green Pepper, Halloumi, Kasar, Thyme.',de:'Pastırma, Lammfleisch, Knoblauchwurst, Tomate, grüne Paprika, Halloumi, Kaschkawal, Bergthymian',ru:'Пастырма, баранина, суджук, помидор, зелёный перец, халлуми, кашкавал, горный тимьян'},p:'780'}
  ],hasExt:true,extTitle:{tr:'Pidelerinizi Ekstra ilavelerle Zenginleştirebilirsiniz',en:'Enhance your pide with extra toppings.',de:'Bereichern Sie Ihre Pide mit zusätzlichen Zutaten.',ru:'Дополните вашу пиде дополнительными ингредиентами.'},extItems:[
    {n:{tr:'Dana Kasap Sucuk',en:'Beef Butcher Sausage',de:'Rinder-Metzgerwurst',ru:'Говяжья колбаса'},p:'200'},
    {n:{tr:'Tarsan Dana Kasap Sucuk',en:'Tarsan Beef Sausage',de:'Tarsan Rinderwurst',ru:'Тарсан говяжья колбаса'},p:'200'},
    {n:{tr:'Karışık Sebze',en:'Mix Vegetable',de:'Gemüse-Mix',ru:'Овощная смесь'},p:'200'},
    {n:{tr:'Hellim',en:'Halloumi',de:'Halloumi',ru:'Халлуми'},p:'200'},
    {n:'Mozzarella',p:'200'},
    {n:{tr:'Mantar',en:'Mushroom',de:'Pilze',ru:'Грибы'},p:'150'},
    {n:{tr:'Karides',en:'Shrimp',de:'Garnelen',ru:'Креветки'},p:'200'},
    {n:{tr:'Dilim Zeytin',en:'Sliced Olives',de:'Geschnittene Oliven',ru:'Нарезанные оливки'},p:'150'}
  ]},

  {id:'dessert',icon:'🍮',label:{tr:'Tatlı ve Meyveler',en:'Desserts and Fruit',de:'Desserts und Obst',ru:'Десерты и Фрукты'},items:[
    {n:{tr:'Mevsim Meyve Tabağı',en:'Seasonal Fruit Platter',de:'Saisonaler Obstteller',ru:'Сезонная фруктовая тарелка'},d:{tr:'Mevsimine Özel Altı Çeşit Meyve',en:'Six seasonal fruits.',de:'Sechs saisonale Früchte',ru:'Шесть сезонных фруктов'},p:'420'},
    {n:{tr:'Fıstıklı Baklava',en:'Pistachio Baklava',de:'Pistazienbaklave',ru:'Пахлава с фисташками'},d:{tr:'İnce hamur katmanları arasında bol Antep fıstıklı geleneksel lezzet',en:'Traditional crispy layers with plenty of pistachios.',de:'Traditionelle knusprige Schichten mit viel Pistazien',ru:'Традиционные хрустящие слои с обилием фисташек'},p:'480'},
    {n:{tr:'Fıstıklı Sarma',en:'Pistachio Sarma',de:'Pistazien-Sarma',ru:'Сарма с фисташками'},d:{tr:'İncecik yufka içerisinde bol Antep fıstıklı yoğun lezzet',en:'Crispy thin pastry with intense pistachio filling.',de:'Dünner knuspriger Teig mit intensiver Pistazienfüllung',ru:'Тонкое хрустящее тесто с насыщенной фисташковой начинкой'},p:'660'},
    {n:{tr:'Havuç Dilim Baklava',en:'Carrot-Slice Baklava',de:'Karotten-Scheiben-Baklave',ru:'Пахлава Морковная Долька'},d:{tr:'İnce hamur katmanları ve bol fıstıklı büyük üçgen dilim',en:'Large triangular slice with crispy layers and plenty of pistachios.',de:'Große dreieckige Scheibe mit knusprigen Schichten und viel Pistazien',ru:'Большой треугольный кусок с хрустящими слоями и обилием фисташек'},p:'660'},
    {n:{tr:'Fırında Sütlaç',en:'Oven-Baked Rice Pudding',de:'Ofengebackener Milchreis',ru:'Запечённый рисовый пудинг'},d:{tr:'Çamsakızı, Süt, Şeker, Pirinç, Yumurta',en:'Mastic, Milk, Sugar, Rice, and Egg.',de:'Mastix, Milch, Zucker, Reis, Ei',ru:'Мастика, молоко, сахар, рис, яйцо'},p:'300'},

{n:{tr:'Dondurmalı İrmik Tatlısı {m}',en:'Semolina Halva with Ice Cream {m}',de:'Grießhalwa mit Eiscreme {m}',ru:'Манная халва с мороженым {m}'},d:{tr:'Pekmez, Bal, İrmik, Dondurma, Tarçın',en:'Molasses, Honey, Semolina, Ice Cream, and Cinnamon.',de:'Traubensirup, Honig, Grieß, Eiscreme, Zimt',ru:'Пекмез, мёд, манная крупа, мороженое, корица'},p:'300'}
  ]},

  {id:'sicak',icon:'☕',noLeg:true,label:{tr:'Sıcak İçecekler',en:'Hot Drinks',de:'Heisse Getränke',ru:'Горячие'},
   tableData:[
    {n:{tr:'Demleme Çay',en:'Turkish Tea',de:'Türkischer Tee',ru:'Турецкий чай'},p:'100 ₺'},
    {n:{tr:'Poşet Çay Çeşitleri',en:'Tea Selections',de:'Teesorten',ru:'Пакетированный чай'},p:'120 ₺'},
    {n:{tr:'Türk Kahvesi',en:'Turkish Coffee',de:'Türkischer Kaffee',ru:'Турецкий кофе'},p:'180 ₺'},
    {n:{tr:'French Press Çay',en:'French Press Tea',de:'French-Press-Tee',ru:'Чай френч-пресс'},p:'180 ₺'},
    {n:'Espresso',p:'180 ₺'},{n:'Americano',p:'290 ₺'},{n:'Cappuccino',p:'300 ₺'},
    {n:'Cafe Latte',p:'310 ₺'},
    {n:{tr:'Sıcak Çikolata',en:'Hot Chocolate',de:'Heiße Schokolade',ru:'Горячий шоколад'},p:'320 ₺'},
    {n:'Nescafe',p:'265 ₺'},{n:'Coffee Mocha',p:'310 ₺'},
    {n:'Irish Coffee',p:'420 ₺'},{n:'Royal Coffee',p:'420 ₺'},
    {n:'Amaretto Coffee',p:'420 ₺'},{n:'Acapulco Trio Coffee',p:'480 ₺'}
  ]},

  {id:'mesrubat',icon:'🥤',noLeg:true,label:{tr:'Meşrubatlar',en:'Soft Drinks',de:'Erfrischungen',ru:'Напитки'},
   tableData:[
    {n:{tr:'Taze Portakal Suyu',en:'Fresh Orange Juice',de:'Frisch gepresster Orangensaft',ru:'Свежевыжатый апельсиновый сок'},p:'225 ₺'},
    {n:{tr:'Domates Suyu',en:'Tomato Juice',de:'Tomatensaft',ru:'Томатный сок'},p:'180 ₺'},
    {n:{tr:'Meyve Suları',en:'Fruit Juices',de:'Fruchtsäfte',ru:'Фруктовые соки'},p:'180 ₺'},
    {n:'Coca Cola, Coca Cola Zero, Fanta, Sprite',p:'225 ₺'},
    {n:'Pepsi Cola, Pepsi Light, Yedigün, 7UP',p:'225 ₺'},
    {n:{tr:'Maden Suyu',en:'Sparkling Mineral Water',de:'Mineralwasser mit Kohlensäure',ru:'Газированная минеральная вода'},p:'180 ₺'},
    {n:{tr:'Ice Tea — Limon, Şeftali, Mango',en:'Ice Tea — Lemon, Peach, Mango',de:'Eistee — Zitrone, Pfirsich, Mango',ru:'Холодный чай — лимон, персик, манго'},p:'225 ₺'},
    {n:{tr:'Cam Şişe Su (0.75lt)',en:'Glass Bottle Water (0.75lt)',de:'Glasflaschenwasser (0,75l)',ru:'Вода в стеклянной бутылке (0,75л)'},p:'220 ₺'},
    {n:{tr:'Şişe Su (0.5lt)',en:'Mineral Water (0.5lt)',de:'Mineralwasser (0,5l)',ru:'Минеральная вода (0,5л)'},p:'100 ₺'},
    {n:{tr:'Şişe Su (1.5lt)',en:'Mineral Water (1.5lt)',de:'Mineralwasser (1,5l)',ru:'Минеральная вода (1,5л)'},p:'170 ₺'},
    {n:{tr:'Ayran',en:'Yoghurt Drink',de:'Joghurtgetränk',ru:'Айран'},p:'180 ₺'},
    {n:{tr:'Red Bull',en:'Red Bull',de:'Red Bull',ru:'Red Bull'},p:'360 ₺'}
  ]},

  {id:'bira',icon:'🍺',noLeg:true,label:{tr:'Biralar',en:'Beers',de:'Biere',ru:'Пиво'},
   tableData2col:[
    {n:'',c1:'33 CL',c2:'50 CL',isHeader:true},
    {n:{tr:'Efes Şişe',en:'Efes Bottle',de:'Efes Flasche',ru:'Efes бутылка'},c1:'315 ₺',c2:'340 ₺'},
    {n:{tr:'Efes Özel Seri',en:'Efes Special Series',de:'Efes Spezialserie',ru:'Efes Спецсерия'},c1:'—',c2:'340 ₺'},
    {n:'Efes Malt',c1:'—',c2:'340 ₺'},{n:'Tuborg Gold',c1:'—',c2:'340 ₺'},
    {n:'Miller',c1:'340 ₺',c2:'—'},{n:'Becks',c1:'325 ₺',c2:'350 ₺'},
    {n:'Corona',c1:'420 ₺',c2:'—'},{n:'Carlsberg',c1:'325 ₺',c2:'350 ₺'},
    {n:'Bomonti',c1:'—',c2:'350 ₺'},{n:'Heineken',c1:'385 ₺',c2:'—'}
  ]},

  {id:'raki',icon:'🥂',noLeg:true,label:{tr:'Rakı',en:'Rakı',de:'Rakı',ru:'Раки'},
   tableData3col:[
    {n:'',c1:'4 CL',c2:'35 CL',c3:'70 CL',isHeader:true},
    {n:'Yeni Rakı',c1:'300 ₺',c2:'1.300 ₺',c3:'2.200 ₺'},
    {n:{tr:'Yeni Rakı Yeni Seri',en:'Yeni Rakı New Series',de:'Yeni Rakı Neue Serie',ru:'Yeni Rakı Новая серия'},c1:'330 ₺',c2:'1.700 ₺',c3:'2.900 ₺'},
    {n:'Yeni Rakı Ala',c1:'330 ₺',c2:'1.500 ₺',c3:'2.600 ₺'},

{n:{tr:'Yeni Rakı Uzun Demleme',en:'Yeni Rakı Long Brew',de:'Yeni Rakı Lange Reifung',ru:'Yeni Rakı Долгая выдержка'},c1:'330 ₺',c2:'—',c3:'2.900 ₺'},
    {n:{tr:'Saki Siyah Üzüm',en:'Saki Black Grape',de:'Saki Schwarze Traube',ru:'Saki Чёрный виноград'},c1:'—',c2:'—',c3:'2.500 ₺'},
    {n:{tr:'Tekirdağ Yaş Üzüm',en:'Tekirdağ Fresh Grape',de:'Tekirdağ Frische Traube',ru:'Tekirdağ Свежий виноград'},c1:'300 ₺',c2:'1.300 ₺',c3:'2.100 ₺'},
    {n:'Tekirdağ Gold',c1:'330 ₺',c2:'1.600 ₺',c3:'2.250 ₺'},
    {n:'Tekirdağ Trakya',c1:'330 ₺',c2:'1.300 ₺',c3:'2.200 ₺'},
    {n:'Tekirdağ No10',c1:'360 ₺',c2:'—',c3:'3.900 ₺'},
    {n:{tr:'Efe Yaş Üzüm',en:'Efe Fresh Grape',de:'Efe Frische Traube',ru:'Efe Свежий виноград'},c1:'300 ₺',c2:'1.200 ₺',c3:'2.300 ₺'},
    {n:{tr:'Efe Kara (Distile)',en:'Efe Kara (Distilled)',de:'Efe Kara (Destilliert)',ru:'Efe Kara (Дистиллированный)'},c1:'300 ₺',c2:'1.900 ₺',c3:'3.000 ₺'},
    {n:'Efe Gold',c1:'330 ₺',c2:'—',c3:'2.750 ₺'},
    {n:{tr:'Efe Göbek',en:'Efe Göbek',de:'Efe Göbek',ru:'Efe Göbek'},c1:'360 ₺',c2:'—',c3:'3.000 ₺'},
    {n:{tr:'Sarı Zeybek',en:'Sarı Zeybek',de:'Sarı Zeybek',ru:'Sarı Zeybek'},c1:'360 ₺',c2:'—',c3:'3.750 ₺'},
    {n:{tr:'Sarı Zeybek 3 Meşe',en:'Sarı Zeybek 3 Oak',de:'Sarı Zeybek 3 Eiche',ru:'Sarı Zeybek 3 Дуба'},c1:'—',c2:'—',c3:'2.900 ₺'},
    {n:'Beylerbeyi',c1:'360 ₺',c2:'—',c3:'2.750 ₺'},
    {n:'Beylerbeyi Teragold',c1:'—',c2:'—',c3:'1.900 ₺'},
    {n:{tr:'Ustaların Karışımı',en:'Masters\' Blend',de:'Meistermischung',ru:'Смесь мастеров'},c1:'360 ₺',c2:'—',c3:'2.900 ₺'},
    {n:'Saki Gold (100cl)',c1:'—',c2:'—',c3:'3.800 ₺'}
  ]},

  {id:'cin',icon:'🍸',noLeg:true,label:{tr:'Cin & Votka',en:'Gin & Vodka',de:'Gin & Vodka',ru:'Джин & Водка'},
   tableData3col:[
    {n:{tr:'CİN',en:'GIN',de:'GIN',ru:'ДЖИН'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'Gordons Gin',c1:'300 ₺',c2:'2.250 ₺',c3:'3.000 ₺'},
    {n:'Bombay Gin',c1:'330 ₺',c2:'—',c3:'4.750 ₺'},
    {n:'Beefeater Gin',c1:'300 ₺',c2:'—',c3:'3.500 ₺'},
    {n:{tr:'VOTKA',en:'VODKA',de:'WODKA',ru:'ВОДКА'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'Absolute',c1:'300 ₺',c2:'2.250 ₺',c3:'3.000 ₺'},
    {n:'Finlandia',c1:'360 ₺',c2:'4.000 ₺',c3:'5.500 ₺'},
    {n:'Smirnoff Red',c1:'300 ₺',c2:'2.000 ₺',c3:'2.600 ₺'},
    {n:'Smirnoff North',c1:'300 ₺',c2:'3.000 ₺',c3:'—'},
    {n:'Grey Goose',c1:'530 ₺',c2:'—',c3:'13.000 ₺'},
    {n:'Belveder',c1:'360 ₺',c2:'6.750 ₺',c3:'—'},
    {n:{tr:'ROM',en:'RUM',de:'RUM',ru:'РОМ'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'Bacardi',c1:'330 ₺',c2:'—',c3:'3.650 ₺'},
    {n:'Captain Morgan White',c1:'330 ₺',c2:'—',c3:'3.300 ₺'},
    {n:'Captain Morgan Black',c1:'340 ₺',c2:'3.600 ₺',c3:'—'},
    {n:'Havana Club Blanco',c1:'360 ₺',c2:'—',c3:'5.250 ₺'},
    {n:'Havana Club Anejo Especial',c1:'360 ₺',c2:'—',c3:'5.250 ₺'}
  ]},

  {id:'viski',icon:'🥃',noLeg:true,label:{tr:'Viskiler',en:'Whiskies',de:'Whiskys',ru:'Виски'},
   tableData3col:[
    {n:{tr:'İRLANDA VİSKİLERİ',en:'IRISH WHISKIES',de:'IRISCHE WHISKYS',ru:'ИРЛАНДСКИЕ ВИСКИ'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'Jameson',c1:'330 ₺',c2:'—',c3:'3.500 ₺'},
    {n:'Tullamore',c1:'330 ₺',c2:'2.850 ₺',c3:'—'},
    {n:{tr:'VİSKİLER',en:'WHISKIES',de:'WHISKYS',ru:'ВИСКИ'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'J.W. Red Label',c1:'330 ₺',c2:'3.000 ₺',c3:'—'},
    {n:'J&B',c1:'330 ₺',c2:'2.400 ₺',c3:'3.250 ₺'},
    {n:'Jim Beam White',c1:'330 ₺',c2:'2.680 ₺',c3:'—'},
    {n:'Jim Beam Black',c1:'390 ₺',c2:'5.400 ₺',c3:'—'},
    {n:'Ballantines',c1:'250 ₺',c2:'—',c3:'2.940 ₺'},
    {n:'Bells',c1:'330 ₺',c2:'2.000 ₺',c3:'2.580 ₺'},
    {n:'Grants',c1:'330 ₺',c2:'1.500 ₺',c3:'—'},
    {n:'Famous Grouse',c1:'330 ₺',c2:'2.000 ₺',c3:'—'},
    {n:'White Horse',c1:'330 ₺',c2:'2.000 ₺',c3:'—'},
    {n:{tr:'LÜKS VİSKİLER',en:'LUXURY WHISKIES',de:'LUXUS-WHISKYS',ru:'ПРЕМИУМ ВИСКИ'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'J.W. Black Label',c1:'420 ₺',c2:'5.000 ₺',c3:'6.500 ₺'},

{n:'J.W. Blue Label',c1:'2.750 ₺',c2:'35.000 ₺',c3:'46.500 ₺'},
    {n:'J.W. Gold Label',c1:'540 ₺',c2:'—',c3:'13.500 ₺'},
    {n:'Gentleman Jack',c1:'—',c2:'5.500 ₺',c3:'—'},
    {n:'Jack Daniels',c1:'420 ₺',c2:'4.400 ₺',c3:'6.000 ₺'},
    {n:'Chivas Regal 12',c1:'400 ₺',c2:'5.500 ₺',c3:'6.500 ₺'},
    {n:'Chivas Regal 18',c1:'800 ₺',c2:'12.000 ₺',c3:'—'},
    {n:'Chivas Regal 25',c1:'3.500 ₺',c2:'50.000 ₺',c3:'—'},
    {n:'Royal Salute 21',c1:'2.000 ₺',c2:'34.500 ₺',c3:'—'},
    {n:'Dimple 15',c1:'420 ₺',c2:'7.000 ₺',c3:'—'}
  ]},

  {id:'malt',icon:'🥃',noLeg:true,label:{tr:'Malt Viskiler',en:'Malt Whiskies',de:'Malt Whiskys',ru:'Солодовые Виски'},
   tableData2col:[
    {n:'',c1:'4 CL',c2:'75 CL',isHeader:true},
    {n:'Talisker 10',c1:'550 ₺',c2:'10.400 ₺'},
    {n:'Oban 14',c1:'680 ₺',c2:'11.000 ₺'},
    {n:'Macallan 12',c1:'1.250 ₺',c2:'20.900 ₺'},
    {n:'Glenfiddich 12',c1:'750 ₺',c2:'12.500 ₺'},
    {n:'Glenfiddich 15',c1:'1.000 ₺',c2:'17.500 ₺'}
  ]},

  {id:'vermut',icon:'🍸',noLeg:true,label:{tr:'Vermutlar & Likörler',en:'Vermouths & Liqueurs',de:'Wermut & Liköre',ru:'Вермуты и Ликёры'},
   tableData:[
    {n:'Martini Dry',p:'360 ₺'},{n:'Martini Bianco',p:'360 ₺'},{n:'Martini Rosso',p:'360 ₺'},
    {n:'Campari',p:'420 ₺'},{n:'Pimms No 1',p:'360 ₺'},{n:'Fernet Branca',p:'360 ₺'},
    {n:'Amaretto',p:'420 ₺'},{n:'Kahlua',p:'300 ₺'},{n:'Batida De Coco',p:'265 ₺'},
    {n:'Malibu',p:'315 ₺'},{n:'Cointreau',p:'285 ₺'},{n:'Baileys',p:'300 ₺'},
    {n:'Archers',p:'265 ₺'},{n:'Tia Maria',p:'265 ₺'},{n:'Southern Comfort',p:'265 ₺'},
    {n:'Drambuie',p:'360 ₺'},{n:'Jagermeister',p:'300 ₺'},{n:'Pimms',p:'360 ₺'},
    {n:'Safari',p:'300 ₺'},{n:'Aperol',p:'315 ₺'}
  ]},

  {id:'tekila',icon:'🍹',noLeg:true,label:{tr:'Tekila & Konyak',en:'Tequila & Cognac',de:'Tequila & Cognac',ru:'Текила & Коньяк'},
   tableData3col:[
    {n:{tr:'TEKİLA',en:'TEQUILA',de:'TEQUILA',ru:'ТЕКИЛА'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'Olmeca Blanco',c1:'330 ₺',c2:'—',c3:'6.000 ₺'},
    {n:'Olmeca Gold',c1:'360 ₺',c2:'5.160 ₺',c3:'7.200 ₺'},
    {n:{tr:'KONYAK',en:'COGNAC',de:'COGNAC',ru:'КОНЬЯК'},c1:'4 CL',c2:'70 CL',c3:'100 CL',isHeader:true},
    {n:'Remy Martin VSOP',c1:'740 ₺',c2:'—',c3:'14.500 ₺'},
    {n:'Courvoisier VSOP',c1:'560 ₺',c2:'7.000 ₺',c3:'—'},
    {n:'Martel VSOP',c1:'650 ₺',c2:'12.000 ₺',c3:'—'},
    {n:'Hennessey VSOP',c1:'500 ₺',c2:'9.000 ₺',c3:'—'}
  ]},

  {id:'kokteyller',icon:'🍹',noLeg:true,label:{tr:'Kokteyller',en:'Cocktails',de:'Cocktails',ru:'Коктейли'},isCocktail:true,
   cocktails:[
    {n:'Rainbow',d:{tr:'Portakal ve Ananas Suyu, Muz ve Vanilya Şurubu, Grenadine, Blue Curacao',en:'Orange & Pineapple Juice, Banana & Vanilla Syrup, Grenadine, Blue Curacao',de:'Orangen- und Ananassaft, Bananen- und Vanillesirup, Grenadine, Blue Curacao',ru:'Апельсиновый и ананасовый сок, банановый и ванильный сироп, гренадин, Блю Кюрасао'},p:'300 ₺'},
    {n:'Cinderella',d:{tr:'Ananas Suyu, Çilek ve Hindistancevizi Şurubu, Süt',en:'Pineapple Juice, Strawberry & Coconut Syrup, Milk',de:'Ananassaft, Erdbeer- und Kokossirup, Milch',ru:'Ананасовый сок, клубничный и кокосовый сироп, молоко'},p:'300 ₺'},
    {n:'Coco Cream',d:{tr:'Çikolata Şurubu, Krema, Vanilya Dondurma, Süt',en:'Chocolate Syrup, Cream, Vanilla Ice Cream, Milk',de:'Schokoladensirup, Sahne, Vanilleeis, Milch',ru:'Шоколадный сироп, сливки, ванильное мороженое, молоко'},p:'315 ₺'},
    {n:'Milkshake',d:{tr:'Çikolata, Çilek veya Vanilya',en:'Chocolate, Strawberry, or Vanilla',de:'Schokolade, Erdbeere oder Vanille',ru:'Шоколад, клубника или ваниль'},p:'385 ₺'},
    {n:'Acapulco Dream',d:{tr:'Tia Maria, Baileys, Malibu, Krema, Rendelenmiş Çikolata',en:'Tia Maria, Baileys, Malibu, Cream, Grated Chocolate',de:'Tia Maria, Baileys, Malibu, Sahne, geriebene Schokolade',ru:'Тиа Мария, Бейлис, Малибу, сливки, тёртый шоколад'},p:'420 ₺'},

{n:'Bahama Mama',d:{tr:'Malibu, Ananas Suyu, Elma Suyu, Portakal Suyu, Grenadine',en:'Malibu, Pineapple Juice, Apple Juice, Orange Juice, Grenadine',de:'Malibu, Ananassaft, Apfelsaft, Orangensaft, Grenadine',ru:'Малибу, ананасовый сок, яблочный сок, апельсиновый сок, гренадин'},p:'420 ₺'},
    {n:'Margarita',d:{tr:'Tekila, Cointreau, Limon Suyu',en:'Tequila, Cointreau, Lemon Juice',de:'Tequila, Cointreau, Zitronensaft',ru:'Текила, Куантро, лимонный сок'},p:'450 ₺'},
    {n:'Mojito',d:{tr:'Rom, Taze Nane, Limon Dilimi, Esmer Şeker, Soda/Sprite',en:'Rum, Fresh Mint, Lemon Slice, Brown Sugar, Soda/Sprite',de:'Rum, frische Minze, Zitronenscheibe, brauner Zucker, Soda/Sprite',ru:'Ром, свежая мята, долька лимона, коричневый сахар, содовая/Sprite'},p:'450 ₺'},
    {n:'Tropical Surprise',d:{tr:'Rom, Safari, Tekila, Ananas Suyu, Hindistancevizi Şurubu',en:'Rum, Safari, Tequila, Pineapple Juice, Coco Syrup',de:'Rum, Safari, Tequila, Ananassaft, Kokossirup',ru:'Ром, Сафари, текила, ананасовый сок, кокосовый сироп'},p:'420 ₺'},
    {n:'Alexander',d:{tr:'Rom, Kahlua, Krema, Rendelenmiş Çikolata',en:'Rum, Kahlua, Cream, Grated Chocolate',de:'Rum, Kahlua, Sahne, geriebene Schokolade',ru:'Ром, Калуа, сливки, тёртый шоколад'},p:'420 ₺'},
    {n:'Coco Loco',d:{tr:'Rom, Tekila, Malibu, Batida de Coco, Ananas Suyu',en:'Rum, Tequila, Malibu, Batida de Coco, Pineapple Juice',de:'Rum, Tequila, Malibu, Batida de Coco, Ananassaft',ru:'Ром, текила, Малибу, Батида де Коко, ананасовый сок'},p:'420 ₺'},
    {n:'Planters Punch',d:{tr:'Koyu Rom, Rom, Portakal Suyu, Ananas Suyu, Grenadine',en:'Dark Rum, Rum, Orange Juice, Pineapple Juice, Grenadine',de:'Dunkler Rum, Rum, Orangensaft, Ananassaft, Grenadine',ru:'Тёмный ром, ром, апельсиновый сок, ананасовый сок, гренадин'},p:'420 ₺'},
    {n:'Gin Fizz',d:{tr:'Cin, Limon Suyu, Şeker Şurubu, Soda',en:'Gin, Lemon Juice, Sugar Syrup, Soda Fizz',de:'Gin, Zitronensaft, Zuckersirup, Soda',ru:'Джин, лимонный сок, сахарный сироп, содовая'},p:'450 ₺'},
    {n:'Whisky Sour',d:{tr:'Viski, Soda, Şeker Şurubu, Angostura Bitter, Limon Suyu',en:'Whisky, Soda Water, Sugar Syrup, Angostura Bitters, Lemon Juice',de:'Whisky, Sodawasser, Zuckersirup, Angostura Bitter, Zitronensaft',ru:'Виски, содовая, сахарный сироп, ангостура биттер, лимонный сок'},p:'450 ₺'},
    {n:'Brandy Sour',d:{tr:'Brendi, Soda, Şeker Şurubu, Angostura Bitter, Limon Suyu',en:'Brandy, Soda Water, Sugar Syrup, Angostura Bitters, Lemon Juice',de:'Brandy, Sodawasser, Zuckersirup, Angostura Bitter, Zitronensaft',ru:'Бренди, содовая, сахарный сироп, ангостура биттер, лимонный сок'},p:'480 ₺'},
    {n:'Pina Colada',d:{tr:'Rom, Malibu, Batida De Coco, Ananas Suyu, Süt, Krema',en:'Rum, Malibu, Batida De Coco, Pineapple Juice, Milk, Cream',de:'Rum, Malibu, Batida De Coco, Ananassaft, Milch, Sahne',ru:'Ром, Малибу, Батида де Коко, ананасовый сок, молоко, сливки'},p:'480 ₺'},
    {n:'Sex On The Beach',d:{tr:'Votka, Tekila, Archers, Portakal Suyu, Grenadine',en:'Vodka, Tequila, Archers, Orange Juice, Grenadine',de:'Wodka, Tequila, Archers, Orangensaft, Grenadine',ru:'Водка, текила, Арчерс, апельсиновый сок, гренадин'},p:'420 ₺'},
    {n:'Bloody Mary',d:{tr:'Votka, Domates Suyu, Limon Suyu, Worcestershire Sos, Tabasco',en:'Vodka, Tomato Juice, Lemon Juice, Worcestershire Sauce, Tabasco',de:'Wodka, Tomatensaft, Zitronensaft, Worcestershire-Sauce, Tabasco',ru:'Водка, томатный сок, лимонный сок, вустерширский соус, табаско'},p:'450 ₺'},
    {n:'Blue Hawaiian',d:{tr:'Votka, Blue Curacao, Krema, Süt, Ananas Suyu',en:'Vodka, Blue Curacao, Cream, Milk, Pineapple Juice',de:'Wodka, Blue Curacao, Sahne, Milch, Ananassaft',ru:'Водка, Блю Кюрасао, сливки, молоко, ананасовый сок'},p:'420 ₺'},

{n:'Strawberry Daiquiri',d:{tr:'Rom, Çilek, Şeker Şurubu, Kırılmış Buz',en:'Rum, Strawberries, Sugar Syrup, Crushed Ice',de:'Rum, Erdbeeren, Zuckersirup, Crushed Ice',ru:'Ром, клубника, сахарный сироп, дроблёный лёд'},p:'480 ₺'},
    {n:'Long Island Ice Tea',d:{tr:'Rom, Tekila, Votka, Cin, Cointreau, Limon Suyu, Kola',en:'Rum, Tequila, Vodka, Gin, Cointreau, Lemon Juice, Coke',de:'Rum, Tequila, Wodka, Gin, Cointreau, Zitronensaft, Cola',ru:'Ром, текила, водка, джин, Куантро, лимонный сок, кола'},p:'480 ₺'},
    {n:'B52',d:'Kahlua, Baileys, Cointreau',p:'450 ₺'},
    {n:'Old Fashioned',d:{tr:'Bourbon Viski, Angostura Bitter, Esmer Şeker',en:'Bourbon Whisky, Angostura Bitter, Brown Sugar',de:'Bourbon Whisky, Angostura Bitter, brauner Zucker',ru:'Бурбон виски, ангостура биттер, коричневый сахар'},p:'450 ₺'},
    {n:'White Russian',d:{tr:'Votka, Kahve Likörü, Süt',en:'Vodka, Coffee Liqueur, Milk',de:'Wodka, Kaffeelikör, Milch',ru:'Водка, кофейный ликёр, молоко'},p:'450 ₺'},
    {n:'Cubalibre',d:{tr:'Rom, Limon Suyu, Kola',en:'Rum, Lemon Juice, Coke',de:'Rum, Zitronensaft, Cola',ru:'Ром, лимонный сок, кола'},p:'420 ₺'},
    {n:{tr:'Americano Kokteyl',en:'Americano Cocktail',de:'Americano Cocktail',ru:'Американо Коктейль'},d:{tr:'Campari, Vermut, Maden Suyu',en:'Campari, Vermouth, Mineral Water',de:'Campari, Wermut, Mineralwasser',ru:'Кампари, вермут, минеральная вода'},p:'420 ₺'},
    {n:'Good Father',d:{tr:'Viski, Badem Likörü',en:'Whisky, Almond Liqueur',de:'Whisky, Mandellikör',ru:'Виски, миндальный ликёр'},p:'420 ₺'},
    {n:'Negroni',d:{tr:'Cin, Campari, Vermut',en:'Gin, Campari, Vermouth',de:'Gin, Campari, Wermut',ru:'Джин, Кампари, вермут'},p:'420 ₺'},
    {n:'Espresso Martini',d:{tr:'Votka, Kahve Likörü, Kremalı Kahve',en:'Vodka, Coffee Liqueur, Cream Coffee',de:'Wodka, Kaffeelikör, Sahne-Kaffee',ru:'Водка, кофейный ликёр, кофе со сливками'},p:'450 ₺'},
    {n:'Lynchburg Lemonade',d:{tr:'Viski, Portakal Likörü, Limon Suyu, Şeker Şurubu, Sprite',en:'Whisky, Orange Liqueur, Lemon Juice, Sugar Syrup, Sprite',de:'Whisky, Orangenlikör, Zitronensaft, Zuckersirup, Sprite',ru:'Виски, апельсиновый ликёр, лимонный сок, сахарный сироп, Sprite'},p:'480 ₺'},
    {n:'Tequila Sunrise',d:{tr:'Tekila, Portakal Likörü, Portakal Suyu, Grenadine',en:'Tequila, Orange Liqueur, Orange Juice, Grenadine',de:'Tequila, Orangenlikör, Orangensaft, Grenadine',ru:'Текила, апельсиновый ликёр, апельсиновый сок, гренадин'},p:'370 ₺'},
    {n:'Aperol Spritz',d:{tr:'Likör, Şampanya',en:'Liqueur, Champagne',de:'Likör, Champagner',ru:'Ликёр, шампанское'},p:'420 ₺'}
  ]},

  {id:'saraplar',icon:'🍷',noLeg:true,label:{tr:'Şaraplar',en:'Wines',de:'Weine',ru:'Вина'},isWine:true,wines:{
    champagne:[
      {n:'Kavaklıdere İnci Damlası',o:'TR',s:'75cl',p:'1.500 ₺'},
      {n:'Botter Prosecco',o:'ITA',s:'75cl',p:'2.000 ₺'},
      {n:'Dom Perignon',o:'FR',s:'75cl',p:'45.000 ₺'},
      {n:'Gordon Rouge',o:'FR',s:'75cl',p:'10.500 ₺'},
      {n:'Moet Chandon Brut',o:'FR',s:'75cl',p:'8.390 ₺'},
      {n:'Moet Chandon Ice',o:'FR',s:'75cl',p:'11.165 ₺'},
      {n:'Pasqua Romeo & Juliet Prosecco Rose',o:'ITA',s:'75cl',p:'1.950 ₺'},
      {n:'Pasqua Romeo & Juliet Prosecco Brut',o:'ITA',s:'75cl',p:'2.000 ₺'}
    ],
    rose:[
      {n:"Chateau D'Esclans Whispering Angel",o:'FR',s:'75cl',p:'4.490 ₺'},
      {n:"Chateau D'Esclans Rock Angel",o:'FR',s:'75cl',p:'4.390 ₺'},
      {n:'Opale Provence',o:'FR',s:'75cl',p:'2.140 ₺'},
      {n:'Cheval Noir Bordeaux Rose',o:'FR',s:'75cl',p:'1.210 ₺'},
      {n:"Donatien Bahuaud Rose D'Anjou",o:'FR',s:'75cl',p:'1.735 ₺'},
      {n:'Sarafin Merlot Cabernet Franc',o:'TR',s:'75cl',p:'3.500 ₺'},
      {n:'Suvla Blush Karasakız Roze',o:'TR',s:'75cl',p:'1.650 ₺'},
      {n:'Doluca Villa Roze',o:'TR',s:'75cl',p:'1.350 ₺'},
      {n:'Kavaklıdere Lal',o:'TR',s:'75cl',p:'1.450 ₺'},
      {n:'Kavaklıdere Lal',o:'TR',s:'37.5cl',p:'750 ₺'}
    ],
    white:[
      {n:'Thomas Labille Pouilly Fume Seguin',o:'FR',s:'75cl',p:'3.390 ₺'},

{n:'La Scolca Valentino Gavi',o:'ITA',s:'75cl',p:'2.890 ₺'},
      {n:'Cornelia Tessari Soave Superiore',o:'ITA',s:'75cl',p:'3.390 ₺'},
      {n:'Un-Expected Chardonnay',o:'ES',s:'75cl',p:'1.290 ₺'},
      {n:'Thomas Labille Chablis',o:'FR',s:'75cl',p:'4.045 ₺'},
      {n:'Simonsig Chenin Blanc White 2022',o:'SA',s:'75cl',p:'1.410 ₺'},
      {n:'Catalina Sounds Sauvignon Blanc',o:'NZ',s:'75cl',p:'2.710 ₺'},
      {n:'Cheval Noir Bordeaux White',o:'FR',s:'75cl',p:'1.210 ₺'},
      {n:'Sarafin Sauvignon Blanc',o:'TR',s:'75cl',p:'3.500 ₺'},
      {n:'Sarafin Chardonnay',o:'TR',s:'75cl',p:'3.500 ₺'},
      {n:'Sarafin Füme',o:'TR',s:'75cl',p:'3.500 ₺'},
      {n:'Suvla Reserve Kınalı Yapıncak',o:'TR',s:'75cl',p:'2.250 ₺'},
      {n:'Suvla Reserve Roussanne Marsanne',o:'TR',s:'75cl',p:'2.250 ₺'},
      {n:'Kavaklıdere Selection',o:'TR',s:'75cl',p:'2.400 ₺'},
      {n:'Kavaklıdere Çankaya',o:'TR',s:'75cl',p:'1.500 ₺'},
      {n:'Doluca Villa',o:'TR',s:'75cl',p:'1.200 ₺'},
      {n:'Doluca Villa',o:'TR',s:'37.5cl',p:'700 ₺'}
    ],
    red:[
      {n:'Magneta Malbec',o:'AR',s:'75cl',p:'1.990 ₺'},
      {n:'Toro de Piedra Cabernet',o:'CL',s:'75cl',p:'1.990 ₺'},
      {n:'Chateau La Couronne Premier Cru',o:'FR',s:'75cl',p:'2.990 ₺'},
      {n:'Semaska Cotes du Rhone',o:'FR',s:'75cl',p:'2.390 ₺'},
      {n:'Chateau Gazin (Pomerol)',o:'FR',s:'75cl',p:'17.900 ₺'},
      {n:'Chateau Beychevelle (St. Julien)',o:'FR',s:'75cl',p:'24.900 ₺'},
      {n:'Palazzo Brunello',o:'ITA',s:'75cl',p:'7.950 ₺'},
      {n:'Duca di Saragnano Chianti Reserve',o:'ITA',s:'75cl',p:'1.820 ₺'},
      {n:'Cheval Noir Bordeaux Rouge',o:'FR',s:'75cl',p:'1.210 ₺'},
      {n:'Simonsig Cabernet Sauvignon Shiraz',o:'SA',s:'75cl',p:'1.410 ₺'},
      {n:'Catalina Sounds Pinot Noir 2020',o:'NZ',s:'75cl',p:'3.650 ₺'},
      {n:'Casa Defra Amarone Red',o:'ITA',s:'75cl',p:'4.600 ₺'},
      {n:'Puerto Viejo Merlot',o:'CL',s:'75cl',p:'1.455 ₺'},
      {n:'Puerto Cabernet Sauvignon',o:'CL',s:'75cl',p:'1.455 ₺'},
      {n:'Sarafin Cabernet Sauvignon',o:'TR',s:'75cl',p:'2.900 ₺'},
      {n:'Sarafin Shiraz',o:'TR',s:'75cl',p:'2.900 ₺'},
      {n:'Sarafin Merlot',o:'TR',s:'75cl',p:'3.500 ₺'},
      {n:'Suvla Sir',o:'TR',s:'75cl',p:'1.900 ₺'},
      {n:'Suvla Sur',o:'TR',s:'75cl',p:'1.900 ₺'},
      {n:'Suvla Reserve Petit Verdot',o:'TR',s:'75cl',p:'2.600 ₺'},
      {n:'Kavaklıdere Kalecik Karası',o:'TR',s:'75cl',p:'3.600 ₺'},
      {n:'Kavaklıdere Boğazkere',o:'TR',s:'75cl',p:'3.600 ₺'},
      {n:'Kavaklıdere Öküzgözü',o:'TR',s:'75cl',p:'3.600 ₺'},
      {n:'Kavaklıdere Selection',o:'TR',s:'75cl',p:'2.400 ₺'},
      {n:'Kavaklıdere Yakut',o:'TR',s:'75cl',p:'1.500 ₺'},
      {n:'Kavaklıdere Yakut',o:'TR',s:'37.5cl',p:'900 ₺'},
      {n:'Doluca Villa',o:'TR',s:'75cl',p:'1.100 ₺'},
      {n:'Doluca Villa',o:'TR',s:'37.5cl',p:'600 ₺'}
    ]
  }}
];

export const GARNI = {
  t:{tr:'Tüketmek İstediğiniz Garnitürünüzü Aşağıdan İki Çeşit Olarak Seçebilirsiniz.',en:'Please select two side dishes from the list below.',de:'Bitte wählen Sie zwei Beilagen aus der folgenden Liste.',ru:'Пожалуйста, выберите два гарнира из списка ниже.'},
  items:[
    {tr:'Pirinç Pilavı',en:'Rice Pilaf',de:'Reispilaf',ru:'Рисовый плов',p:'200'},
    {tr:'Meyhane Pilavı',en:'Meyhane Pilaf',de:'Meyhane Pilaf',ru:'Плов Мейхане',p:'170'},
    {tr:'Patates Püresi',en:'Mashed Potatoes',de:'Kartoffelpüree',ru:'Картофельное пюре',p:'200'},
    {tr:'Patates Kızartması',en:'French Fries',de:'Pommes frites',ru:'Картофель фри',p:'200'},
    {tr:'Sebze Sote',en:'Sautéed Vegetables',de:'Sautiertes Gemüse',ru:'Овощное соте',p:'360'},
    {tr:'Mantar Sote',en:'Sautéed Mushrooms',de:'Sautierte Pilze',ru:'Грибное соте',p:'260'},
    {tr:'Patlıcan Beğendi',en:'Eggplant Begendi',de:'Auberginen-Beğendi',ru:'Баклажановое пюре',p:'260'},
    {tr:'Izg. Domates, Biber',en:'Grill. Tomato, Pepper',de:'Grill. Tomate, Paprika',ru:'Гриль. Помидор, Перец',p:'200'}
  ]
};

export const STEAK_DATA = {
  intro:{

tr:'Menümüzdeki her lezzet gibi, Steak çeşitlerimizi büyük bir özen ve mükemmellik ilkesi ile hazırlamış olup; gastronomik bilimin sunduğu hassasiyetle pişiriyor, sanatsal bir incelikle misafirlerimizin damak tadına sunuyoruz. Tüm Steak\'lerimizde, Tarsan Çiftliği\'nde çimle beslenmiş, 3 cm kalınlığında, en yüksek kalitede 350 gramlık parçalar kullanıyoruz. Çapraz bulaşmayı önlemek adına, et pişirme sürecinde en üst düzey hijyen standartlarını titizlikle uyguluyoruz. Lezzet, doku, besin değeri ve tat açısından sürdürülebilir kaliteyi sağlamak amacıyla sadece doğal odun ateşinde pişirmeyi tercih ediyoruz.',
    en:'Like every flavor on our menu, our steak selections are prepared with great care and the principle of perfection; we cook them with the precision offered by gastronomic science and present them with artistic finesse to the palate of our guests. For all our steaks, we use 350-gram pieces of the highest quality, 3 cm thick, grass-fed beef sourced from the Tarsan Farm. To prevent cross-contamination, we meticulously apply the highest hygiene standards throughout the meat cooking process. To ensure sustainable quality in flavor, texture, nutritional value, and taste, we exclusively prefer to cook over natural wood fire.',
    de:'Wie jeder Geschmack auf unserer Speisekarte werden unsere Steaks mit großer Sorgfalt und dem Prinzip der Perfektion zubereitet; wir garen sie mit der Präzision der gastronomischen Wissenschaft und präsentieren sie mit künstlerischer Finesse. Für alle unsere Steaks verwenden wir 350-Gramm-Stücke höchster Qualität, 3 cm dick, von grasgefüttertem Rind vom Tarsan-Hof. Um Kreuzkontaminationen zu vermeiden, wenden wir während des gesamten Garprozesses die höchsten Hygienestandards an. Um nachhaltige Qualität in Geschmack, Textur und Nährwert zu gewährleisten, kochen wir ausschließlich über natürlichem Holzfeuer.',
    ru:'Как и каждое блюдо в нашем меню, наши стейки готовятся с большой заботой и принципом совершенства; мы готовим их с точностью гастрономической науки и подаём с артистическим мастерством. Для всех стейков мы используем куски весом 350 грамм высочайшего качества, толщиной 3 см, из говядины зернового откорма с фермы Тарсан. Для предотвращения перекрёстного загрязнения мы тщательно соблюдаем высочайшие стандарты гигиены. Для обеспечения устойчивого качества вкуса, текстуры и пищевой ценности мы готовим исключительно на натуральном дровяном огне.'
  },
  sub:{
    tr:'Maza Ocakbaşı olarak, tercihlerinize göre dört farklı Steak pişirme derecesini siz değerli misafirlerimizin seçeneğine sunuyoruz.',
    en:'At Maza Ocakbaşı, we offer four different steak doneness levels for our esteemed guests to choose from.',
    de:'Maza Ocakbaşı bietet vier verschiedene Garstufen für unsere geschätzten Gäste an.',
    ru:'Maza Ocakbaşı предлагает четыре степени прожарки стейка на выбор наших уважаемых гостей.'
  },
  items:[
    {name:{tr:'Az Pişmiş - Medium Rare',en:'Medium Rare',de:'Medium Rare',ru:'Медиум Рэйр (слабая прожарка)'},img:'medium-rare.png',
     d:{tr:'3 cm kalınlığında, en kaliteli 350 gramlık rib-eye stea her iki tarafı da odun ateşinde bir ızgarada 2 dakika pişirilir. Etin dış katmanı, tüm et sularını içine hapseden güzel bir kahverengiye sahipken, etin içi 49 derecelik güvenli bir sıcaklıkta canlı bir kırmızı renktedir.',
        en:'A 350-gram, 3 cm thick, finest quality rib-eye steak is cooked on both sides for 2 minutes on a wood-fired grill. The outermost layer is a beautiful brown that locks in all the meat juices, while the inside of the meat is a vibrant red at a safe temperature of 49 degrees.',

de:'Ein 350 Gramm schweres, 3 cm dickes Rib-Eye-Steak höchster Qualität wird auf jeder Seite 2 Minuten auf einem Holzfeuergrill gegart. Die äußerste Schicht hat ein schönes Braun, das alle Fleischsäfte einschließt, während das Innere bei einer sicheren Temperatur von 49 Grad ein lebhaftes Rot aufweist.',
        ru:'Стейк рибай весом 350 грамм и толщиной 3 см высочайшего качества обжаривается с каждой стороны по 2 минуты на дровяном гриле. Внешний слой приобретает красивый коричневый цвет, запечатывая все соки, а внутри мясо остаётся ярко-красным при безопасной температуре 49 градусов.'}},
    {name:{tr:'Orta Pişmiş - Medium',en:'Medium',de:'Medium',ru:'Медиум (средняя прожарка)'},img:'orta-pismis.png',
     d:{tr:'Steak, iç sıcaklığı 54 dereceye ulaşana kadar her iki tarafı ızgarada 4\'er dakika pişirilir. Etin merkezi kırmızıdır ancak dış katmana yakın kısımlar pembenin farklı tonlarındadır. Orta pişmiş Steak sindirimi daha kolaydır.',
        en:'The steak is cooked on the grill for 4 minutes on each side until the internal temperature is 54 degrees. The centre of the meat is red but parts closer to the crust are different shades of pink. Digestion of steak at a medium level of doneness is easier.',
        de:'Das Steak wird auf jeder Seite 4 Minuten gegrillt, bis die Kerntemperatur 54 Grad erreicht. Das Zentrum des Fleisches ist rot, aber die Bereiche näher an der Kruste zeigen verschiedene Rosatöne. Ein medium gegartes Steak ist leichter verdaulich.',
        ru:'Стейк обжаривается на гриле по 4 минуты с каждой стороны до достижения внутренней температуры 54 градуса. Центр мяса красный, но ближе к корочке появляются различные оттенки розового. Стейк средней прожарки легче усваивается.'}},
    {name:{tr:'Orta Üstü - Medium Well',en:'Medium Well',de:'Medium Well',ru:'Медиум Велл (выше среднего)'},img:'orta-ustu.png',
     d:{tr:'Bu pişme seviyesine ulaşmak için biftek, ızgarada tamamlanmadan önce ilk olarak yine ızgarada mühürlenir. Bifteğin yaklaşık dörtte biri, özellikle tam merkezi kırmızıdır; merkezden dış katmana doğru ise pembenin değişen tonları görülür. İç sıcaklık 64 derecedir.',
        en:'To get to this level of doneness, the steak is first seared on the grill before it is finished on the grill. About a quarter of the steak is red, especially at the dead centre with varying shades of pink away from the centre towards the crust. The internal temperature is 64 degrees.',
        de:'Um diesen Gargrad zu erreichen, wird das Steak zunächst auf dem Grill angebraten und dann fertig gegart. Etwa ein Viertel des Steaks ist rot, besonders im Zentrum, mit wechselnden Rosatönen zum Rand hin. Die Kerntemperatur beträgt 64 Grad.',
        ru:'Для достижения этой степени прожарки стейк сначала обжаривается на гриле, а затем доводится до готовности. Примерно четверть стейка остаётся красной, особенно в самом центре, с переходящими оттенками розового к краям. Внутренняя температура составляет 64 градуса.'}},
    {name:{tr:'Tam Pişmiş - Well Done',en:'Well Done',de:'Well Done',ru:'Велл Дан (полная прожарка)'},img:'tam-pismis.png',
     d:{tr:'Bu bifteğin tüm kesiti kahverengidir; hiçbir kırmızılık veya pembelik içermez. Bu pişme seviyesine ulaşmak için biftek önce ızgarada mühürlenir ve ardından iç sıcaklığı 72 dereceye ulaşana kadar ızgarada pişirilir. Çok pişmiş biftek, orta ve orta-iyi pişmiş biftek kadar yumuşak değildir. Ayrıca uzun süreli pişirme kaynaklı birçok temel vitamin kaybolur.',

en:'The entire cross-section of this steak is brown with no red or pink at all. To acquire this level of doneness, the steak is first seared on the grill and then cooked on the grill until the internal temperature reaches 72 degrees. Well done steak is not as tender as Medium and Medium Well steak. A lot of essential vitamins are also lost due to the heat from prolonged cooking.',
        de:'Der gesamte Querschnitt dieses Steaks ist braun, ohne jegliches Rot oder Rosa. Um diesen Gargrad zu erreichen, wird das Steak zunächst auf dem Grill angebraten und dann gegart, bis die Kerntemperatur 72 Grad erreicht. Ein durchgebratenes Steak ist nicht so zart wie Medium oder Medium Well. Viele wichtige Vitamine gehen durch die lange Garzeit verloren.',
        ru:'Весь срез этого стейка коричневый, без какого-либо красного или розового цвета. Для достижения этой степени прожарки стейк сначала обжаривается на гриле, а затем готовится до достижения внутренней температуры 72 градуса. Стейк полной прожарки не такой нежный, как Medium и Medium Well. Многие важные витамины также теряются из-за длительной термической обработки.'}}
  ]
};

export const CHEF_DATA = {
  intro:{tr:'Maza\'nın mutfak kültürünü en saf ve en zengin haliyle deneyimlemek isteyenler için hazırladığımız Şefin Özel Sunum Paketi ile tanışın. Bu paket, sadece bir yemek değil; soğuk mezelerden sıcak başlangıçlara, imza kebaplarımızdan fırınımızdan çıkan geleneksel tatlılara kadar uzanan bütünsel bir lezzet yolculuğudur.',en:'Discover the Chef\'s Special Presentation Package for those who wish to experience Maza\'s culinary culture in its purest and richest form. This package is not just a meal; it is a holistic culinary journey from cold appetizers to hot starters, from our signature kebabs to traditional desserts from our oven.',de:'Entdecken Sie das Spezial-Präsentationspaket des Küchenchefs für alle, die Mazas kulinarische Kultur in ihrer reinsten und reichsten Form erleben möchten. Dieses Paket ist nicht nur ein Essen; es ist eine ganzheitliche kulinarische Reise von kalten Vorspeisen über warme Vorspeisen, von unseren Signature-Kebabs bis hin zu traditionellen Desserts aus unserem Ofen.',ru:'Познакомьтесь с фирменным дегустационным сетом шеф-повара для тех, кто желает прочувствовать кулинарную культуру Maza в её чистейшей и богатейшей форме. Этот сет — не просто ужин; это целостное кулинарное путешествие от холодных закусок к горячим, от наших фирменных кебабов до традиционных десертов из нашей печи.'},
  sub:{tr:'Unutulmaz bir deneyim için seçiminizi yapın.',en:'Make your choice for an unforgettable experience.',de:'Treffen Sie Ihre Wahl für ein unvergessliches Erlebnis.',ru:'Сделайте свой выбор для незабываемого опыта.'},
  courses:[
    {t:{tr:'Soğuk Mezeler',en:'Cold Appetizers',de:'Kalte Vorspeisen',ru:'Холодные закуски'},c:{tr:'Humus, Kuru Cacık, Biber Borani, Muhammara, Acılı Ezme, Közde Patlıcan Salatası, Şakşuka, Çiğ Köfte, Ezine Peyniri, Haydari',en:'Hummus, Thick Yogurt Dip, Pepper Borani, Muhammara, Spicy Ezme, Roasted Eggplant Salad, Shakshuka, Bulgur Patties, Ezine Cheese, Haydari',de:'Hummus, Dicker Joghurt-Dip, Paprika Borani, Muhammara, Scharfe Ezme, Geräucherter Auberginen-Salat, Schakschuka, Bulgur-Frikadellen, Ezine-Käse, Haydari',ru:'Хумус, густой йогуртовый дип, Бибер Борани, Мухаммара, острая эзме, салат из печёных баклажанов, Шакшука, Чиг-кёфте, сыр Эзине, Хайдари'}},

{t:{tr:'Ara Sıcaklar',en:'Hot Starters',de:'Warme Vorspeisen',ru:'Горячие закуски'},c:{tr:'Fındık Lahmacun, Hellim Izgara, Arnavut Ciğeri',en:'Pistachio Lahmacun, Grilled Halloumi, Albanian Fried Liver',de:'Kleine Lahmacun, Gegrillter Halloumi, Albanische Leber',ru:'Мини Лахмаджун, Халлуми на гриле, Албанская печень'}},
    {t:{tr:'Salatalar',en:'Salads',de:'Salate',ru:'Салаты'},c:{tr:'Şef\'in Özel Salatası',en:'Chef\'s Special Salad',de:'Spezialsalat des Küchenchefs',ru:'Фирменный салат шеф-повара'}},
    {t:{tr:'Kebaplar',en:'Kebabs',de:'Kebabs',ru:'Кебабы'},c:{tr:'Kuzu Şiş, Kuzu Pirzola, Adana Kebap, Tavuk Kanat, Maza\'nın İmza Köftesi',en:'Lamb Shish, Lamb Chops, Adana Kebab, Chicken Wings, Maza\'s Signature Meatballs',de:'Lamm-Spieß, Lammkoteletts, Adana Kebab, Hähnchenflügel, Mazas Signature-Frikadellen',ru:'Шиш из баранины, бараньи рёбрышки, Адана кебаб, куриные крылышки, фирменные кёфте Maza'}},
    {t:{tr:'Tatlı ve Meyveler',en:'Desserts and Fruit',de:'Desserts und Obst',ru:'Десерты и фрукты'},c:{tr:'Mevsim Meyve Tabağı, Fıstıklı Baklava, Dondurmalı İrmik Tatlısı',en:'Seasonal Fruit Platter, Pistachio Baklava, Semolina Halva with Ice Cream',de:'Saisonaler Obstteller, Pistazienbaklave, Grießhalwa mit Eiscreme',ru:'Сезонная фруктовая тарелка, пахлава с фисташками, манная халва с мороженым'}}
  ],
  prices:[
    {l:{tr:'Alkolsüz Menü | Kişi Başı',en:'Non-Alcoholic Menu | Per Person',de:'Alkoholfrei | Pro Person',ru:'Безалкогольное меню | На человека'},v:'2.750 ₺'},
    {l:{tr:'Alkollü Menü | Kişi Başı',en:'Alcoholic Menu | Per Person',de:'Mit Alkohol | Pro Person',ru:'Алкогольное меню | На человека'},v:'3.000 ₺'}
  ]
};

