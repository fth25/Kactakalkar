'use strict';

const LINES = {
  M1A: { id: 'M1A', cat: 'METRO', name: 'Yenikapı – Atatürk Havalimanı', color: '#EE2229', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~4–6 dk', durationTotal: 35, stations: ['Yenikapı', 'Aksaray', 'Emniyet-Fatih', 'Topkapı-Ulubatlı', 'Bayrampaşa-Maltepe', 'Sağmalcılar', 'Kocatepe', 'Otogar', 'Terazidere', 'Davutpaşa-YTÜ', 'Merter', 'Zeytinburnu', 'Bakırköy-İncirli', 'Bahçelievler', 'Ataköy-Şirinevler', 'Yenibosna', 'DTM-İstanbul Fuar Merkezi', 'Atatürk Havalimanı'] },
  M1B: { id: 'M1B', cat: 'METRO', name: 'Yenikapı – Kirazlı', color: '#EE2229', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~4–6 dk', durationTotal: 25, stations: ['Yenikapı', 'Aksaray', 'Emniyet-Fatih', 'Topkapı-Ulubatlı', 'Bayrampaşa-Maltepe', 'Sağmalcılar', 'Kocatepe', 'Otogar', 'Esenler', 'Menderes', 'Üçyüzlü', 'Bağcılar Meydan', 'Kirazlı'] },
  M2: { id: 'M2', cat: 'METRO', name: 'Yenikapı – Hacıosman', color: '#059A4D', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~4 dk', durationTotal: 32, stations: ['Yenikapı', 'Vezneciler-İstanbul Ü.', 'Haliç', 'Şişhane', 'Taksim', 'Osmanbey', 'Şişli-Mecidiyeköy', 'Gayrettepe', 'Levent', '4. Levent', 'Sanayi Mahallesi', 'İTÜ-Ayazağa', 'Atatürk Oto Sanayi', 'Darüşşafaka', 'Hacıosman'] },
  M3: { id: 'M3', cat: 'METRO', name: 'Bakırköy Sahil – Kayaşehir Merkez', color: '#0CA6DF', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~7–10 dk', durationTotal: 44, stations: ['Bakırköy Sahil', 'Özgürlük Meydanı', 'İncirli', 'Haznedar', 'İlkyuva', 'Yıldıztepe', 'Molla Gürani', 'Kirazlı', 'Yenimahalle (M3)', 'Mahmutbey', 'İSTOÇ', 'İkitelli Sanayi', 'Turgut Özal', 'Siteler', 'Başak Konutları', 'Başakşehir-Metrokent', 'Onurkent', 'Şehir Hastanesi', 'Toplu Konutlar', 'Kayaşehir Merkez'] },
  M4: { id: 'M4', cat: 'METRO', name: 'Kadıköy – Sabiha Gökçen Hvl.', color: '#E81E77', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~4–8 dk', durationTotal: 52, stations: ['Kadıköy', 'Ayrılık Çeşmesi', 'Acıbadem', 'Ünalan', 'Göztepe (M4)', 'Yenisahra', 'Kozyatağı', 'Bostancı (M4)', 'Küçükyalı (M4)', 'Maltepe (M4)', 'Huzurevi', 'Gülsuyu', 'Esenkent', 'Hastane-Adliye', 'Soğanlık', 'Kartal (M4)', 'Yakacık-Adnan Kahveci', 'Pendik (M4)', 'Tavşantepe', 'Fevzi Çakmak-Hastane', 'Yayalar-Şeyhli', 'Kurtköy', 'Sabiha Gökçen Havalimanı'] },
  M5: { id: 'M5', cat: 'METRO', name: 'Üsküdar – Sultanbeyli', color: '#683166', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~5–6 dk', durationTotal: 50, stations: ['Üsküdar', 'Fıstıkağacı', 'Bağlarbaşı', 'Altunizade', 'Kısıklı', 'Bulgurlu', 'Ümraniye', 'Çarşı', 'Yamanevler', 'Çakmak', 'Ihlamurkuyu', 'Altınşehir', 'İmam Hatip Lisesi', 'Dudullu', 'Necip Fazıl', 'Çekmeköy', 'Meclis', 'Sarıgazi', 'Sancaktepe Şehir Hastanesi', 'Sancaktepe', 'Samandıra Merkez', 'Veysel Karani', 'Hasanpaşa', 'Sultanbeyli'] },
  M6: { id: 'M6', cat: 'METRO', name: 'Levent – Boğaziçi Ü./Hisarüstü', color: '#C9AA79', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~5–8 dk', durationTotal: 7, stations: ['Levent', 'Nispetiye', 'Etiler', 'Boğaziçi Üniversitesi'] },
  M7: { id: 'M7', cat: 'METRO', name: 'Yıldız – Mahmutbey', color: '#F490B3', hours: '06:00 – 00:00', nightMetro: true, is24h: false, frequency: '~5–8 dk', durationTotal: 32, stations: ['Yıldız', 'Fulya', 'Şişli-Mecidiyeköy', 'Çağlayan', 'Kâğıthane', 'Nurtepe', 'Alibeyköy', 'Çırçır', 'Veysel Karani-Akşemsettin', 'Yeşilpınar', 'Kâzım Karabekir', 'Yenimahalle (M7)', 'Karadeniz Mahallesi', 'Giyimkent-Tekstilkent', 'Oruç Reis', 'Göztepe Mahallesi', 'Mahmutbey'] },
  M8: { id: 'M8', cat: 'METRO', name: 'Bostancı – Parseller', color: '#487ABF', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~7–9 dk', durationTotal: 26, stations: ['Bostancı', 'Emin Ali Paşa', 'Ayşekadın', 'Kozyatağı', 'Küçükbakkalköy', 'İçerenköy', 'Kayışdağı', 'Mevlana', 'İMES', 'MODOKO-KEYAP', 'Dudullu', 'Huzur', 'Parseller'] },
  M9: { id: 'M9', cat: 'METRO', name: 'Ataköy – Olimpiyat', color: '#FCD10D', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~8–10 dk', durationTotal: 26, stations: ['Ataköy', 'Yenibosna', 'Çobançeşme', '29 Ekim Cumhuriyet', 'Doğu Sanayi', 'Mimar Sinan', '15 Temmuz', 'Halkalı Caddesi', 'Atatürk Mahallesi', 'Bahariye', 'MASKO', 'İkitelli Sanayi', 'Ziya Gökalp Mahallesi', 'Olimpiyat'] },
  M11: { id: 'M11', cat: 'METRO', name: 'Gayrettepe – İstanbul Hvl. – Halkalı', color: '#A1609B', hours: '06:00 – 00:40', nightMetro: false, is24h: false, frequency: '~20 dk', durationTotal: 57, stations: ['Gayrettepe', 'Kâğıthane', 'Hasdal', 'Kemerburgaz', 'Göktürk', 'İhsaniye', 'İstanbul Havalimanı', 'Kargo Terminali', 'Taşoluk', 'Arnavutköy Hastane', 'İbn Haldun Üniversitesi', 'Kayaşehir', 'Olimpiyatköy', 'Halkalı Stadı', 'Halkalı'] },
  T1: { id: 'T1', cat: 'TRAM', name: 'Kabataş – Bağcılar', color: '#004B86', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~4–5 dk', durationTotal: 65, stations: ['Kabataş', 'Fındıklı-Mimar Sinan Ü.', 'Tophane', 'Karaköy', 'Eminönü', 'Sirkeci', 'Gülhane', 'Sultanahmet', 'Çemberlitaş', 'Beyazıt-Kapalıçarşı', 'Laleli-İstanbul Ü.', 'Aksaray (T1)', 'Yusufpaşa', 'Haseki', 'Fındıkzade', 'Çapa-Şehremini', 'Pazartekke', 'Topkapı', 'Cevizlibağ-AÖY', 'Merkezefendi', 'Seyitnizam-Akşemsettin', 'Mithatpaşa', 'Zeytinburnu', 'Mehmet Akif', 'Merter Tekstil Merkezi', 'Güngören', 'Akıncılar', 'Soğanlı', 'Yavuz Selim', 'Güneştepe', 'Bağcılar'] },
  T2: { id: 'T2', cat: 'TRAM', name: 'Taksim – Tünel (Nostaljik)', color: '#90ABA0', hours: '07:00 – 22:00', nightMetro: false, is24h: false, frequency: '~10–20 dk', durationTotal: 15, stations: ['Taksim', 'Hüseyin Ağa Camii', 'Galatasaray Lisesi', 'Odakule', 'Tünel'] },
  T3: { id: 'T3', cat: 'TRAM', name: 'Kadıköy – Moda (Nostaljik Ring)', color: '#99562F', hours: '06:55 – 21:00', nightMetro: false, is24h: false, frequency: '~10–15 dk', durationTotal: 20, stations: ['Kadıköy İDO', 'İskele Camii', 'Çarşı (T3)', 'Altıyol', 'Bahariye (T3)', 'Kilise', 'Moda İlkokulu', 'Moda Caddesi', 'Rızapaşa', 'Mühürdar', 'Damga Sokak'] },
  T4: { id: 'T4', cat: 'TRAM', name: 'Topkapı – Mescid-i Selam', color: '#FF7E42', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~5–6 dk', durationTotal: 45, stations: ['Topkapı', 'Fetihkapı', 'Vatan', 'Edirnekapı', 'Şehitlik', 'Demirkapı', 'Topçular', 'Rami', 'Uluyol-Bereç', 'Sağmalcılar (T4)', 'Bosna-Çukurçeşme', 'Ali Fuat Başgil', 'Taşköprü', 'Karadeniz', 'Kiptaş-Venezia', 'Cumhuriyet Mahallesi', '50. Yıl-Baştabya', 'Hacı Şükrü', 'Yenimahalle (T4)', 'Sultançiftliği', 'Cebeci', 'Mescid-i Selam'] },
  T5: { id: 'T5', cat: 'TRAM', name: 'Eminönü – Alibeyköy Cep Otogarı', color: '#7B72B2', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~8–10 dk', durationTotal: 35, stations: ['Eminönü', 'Küçükpazar', 'Cibali', 'Fener', 'Balat', 'Ayvansaray', 'Feshane', 'Eyüpsultan Teleferik', 'Eyüpsultan Devlet Hastanesi', 'Silahtarağa Mahallesi', 'Üniversite', 'Alibeyköy Merkez', 'Alibeyköy Metro', 'Alibeyköy Cep Otogarı'] },
  F1: { id: 'F1', cat: 'FUNICULAR', name: 'Taksim – Kabataş Füniküler', color: '#7A745A', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~3–5 dk', durationTotal: 3, stations: ['Taksim', 'Kabataş'] },
  F2: { id: 'F2', cat: 'FUNICULAR', name: 'Karaköy – Beyoğlu (Tarihi Tünel)', color: '#7A745A', hours: '07:00 – 22:45', nightMetro: false, is24h: false, frequency: '~3–5 dk', durationTotal: 2, stations: ['Karaköy', 'Beyoğlu'] },
  F4: { id: 'F4', cat: 'FUNICULAR', name: 'Boğaziçi Ü. – Aşiyan Füniküler', color: '#7A745A', hours: '06:00 – 00:00', nightMetro: false, is24h: false, frequency: '~6–8 dk', durationTotal: 3, stations: ['Boğaziçi Üniversitesi', 'Aşiyan'] },
  MR: { id: 'MR', cat: 'BUS_RAIL', name: 'Marmaray (Halkalı – Gebze)', color: '#0077C8', hours: '06:00 – 23:30', nightMetro: false, is24h: false, frequency: '~8–15 dk', durationTotal: 108, stations: ['Halkalı', 'Mustafa Kemal', 'Küçükçekmece', 'Florya', 'Florya Akvaryum', 'Yeşilköy', 'Yeşilyurt', 'Ataköy', 'Bakırköy', 'Yenimahalle (MR)', 'Zeytinburnu-Fişekhane', 'Kazlıçeşme', 'Yenikapı', 'Sirkeci', 'Üsküdar', 'Ayrılık Çeşmesi', 'Söğütlüçeşme', 'Feneryolu', 'Göztepe (MR)', 'Erenköy', 'Suadiye', 'Bostancı', 'Küçükyalı (MR)', 'İdealtepe', 'Süreyya Plajı', 'Maltepe (MR)', 'Cevizli', 'Atalar', 'Başak', 'Kartal (MR)', 'Yunus', 'Pendik (MR)', 'Kaynarca', 'Tersane', 'Güzelyalı', 'Aydıntepe', 'İçmeler', 'Tuzla', 'Çayırova', 'GTÜ-Fatih', 'Osmangazi', 'Darıca', 'Gebze'] },
  MB: { id: 'MB', cat: 'BUS_RAIL', name: 'Metrobüs (Beylikdüzü – Söğütlüçeşme)', color: '#F58220', hours: '7/24 Kesintisiz', nightMetro: true, is24h: true, frequency: '~1–3 dk', durationTotal: 85, stations: ['Beylikdüzü Sondurak (TÜYAP)', 'Beykent', 'Cumhuriyet Mahallesi (MB)', 'Beylikdüzü Belediye', 'Beylikdüzü', 'Güzelyurt', 'Haramidere', 'Haramidere Sanayi', 'Saadetdere Mahallesi', 'Mustafa Kemal Paşa', 'Cihangir-Üniversite Mahallesi', 'Avcılar Merkez-Üniversite Kampüsü', 'Şükrübey', 'İBB Sosyal Tesisleri', 'Küçükçekmece', 'Cennet Mahallesi', 'Florya (MB)', 'Beşyol', 'Sefaköy', 'Yenibosna', 'Şirinevler', 'Bahçelievler', 'İncirli', 'Zeytinburnu', 'Merter', 'Cevizlibağ', 'Topkapı', 'Bayrampaşa-Maltepe (MB)', 'Edirnekapı', 'Ayvansaray-Eyüpsultan', 'Halıcıoğlu', 'Okmeydanı', 'Darülaceze-Perpa', 'Okmeydanı Hastane', 'Çağlayan (MB)', 'Mecidiyeköy', 'Zincirlikuyu', '15 Temmuz Şehitler Köprüsü', 'Burhaniye', 'Altunizade', 'Acıbadem (MB)', 'Uzunçayır', 'Fikirtepe', 'Söğütlüçeşme'] }
};

const INFO_LINES = {
  M12: {
    id: 'M12', cat: 'METRO', name: 'Göztepe – Ümraniye', color: '#CAD300',
    notice: '13 km · Yaklaşık 21 dk. Planlanan açılış: 19 Aralık 2026. Bu hat rota hesaplamasına dahil değildir.',
    stations: ['60. Yıl Parkı', 'Tütüncü Mehmet Efendi', 'Sahrayıcedit', 'Yeni Sahra', 'Ataşehir', 'Finans Merkezi', 'Site', 'Atakent', 'Çarşı', 'SBÜ Hastanesi', 'Kazım Karabekir']
  }
};

const WALKING_TRANSFERS = [
  ['M1A::Bakırköy-İncirli', 'M3::İncirli'], ['M3::Özgürlük Meydanı', 'MR::Bakırköy'],
  ['M3::Kayaşehir Merkez', 'M11::Kayaşehir'], ['M9::Olimpiyat', 'M11::Olimpiyatköy'],
  ['T1::Laleli-İstanbul Ü.', 'M2::Vezneciler-İstanbul Ü.'], ['T1::Aksaray (T1)', 'M1A::Aksaray'],
  ['T1::Aksaray (T1)', 'M1B::Aksaray'], ['T1::Yusufpaşa', 'M1A::Aksaray'],
  ['T1::Yusufpaşa', 'M1B::Aksaray'], ['T1::Bağcılar', 'M1B::Bağcılar Meydan'],
  ['T4::Vatan', 'M1A::Topkapı-Ulubatlı'], ['T4::Vatan', 'M1B::Topkapı-Ulubatlı'],
  ['T4::Kiptaş-Venezia', 'M7::Karadeniz Mahallesi'], ['T5::Küçükpazar', 'M2::Haliç'],
  ['T5::Alibeyköy Metro', 'M7::Alibeyköy'], ['T2::Tünel', 'M2::Şişhane'],
  ['T2::Tünel', 'F2::Beyoğlu'], ['T3::Kadıköy İDO', 'M4::Kadıköy'],
  ['T3::İskele Camii', 'M4::Kadıköy'], ['MB::Şirinevler', 'M1A::Ataköy-Şirinevler'],
  ['MB::İncirli', 'M1A::Bakırköy-İncirli'], ['MB::Cevizlibağ', 'T1::Cevizlibağ-AÖY'],
  ['MB::Edirnekapı', 'T4::Şehitlik'], ['MB::Mecidiyeköy', 'M2::Şişli-Mecidiyeköy'],
  ['MB::Mecidiyeköy', 'M7::Şişli-Mecidiyeköy'], ['MB::Zincirlikuyu', 'M2::Gayrettepe'],
  ['MB::Zincirlikuyu', 'M11::Gayrettepe'], ['MB::Uzunçayır', 'M4::Ünalan']
];

const OFFICIAL_GEO_COORDS = {
  "MR": {"Halkalı": [41.017843, 28.766438], "Mustafa Kemal": [41.006279, 28.77395], "Küçükçekmece": [40.98853, 28.772954], "Florya": [40.972963, 28.787477], "Florya Akvaryum": [40.967772, 28.797046], "Yeşilköy": [40.962658, 28.824883], "Yeşilyurt": [40.965476, 28.837282], "Ataköy": [40.980217, 28.856225], "Bakırköy": [40.980266, 28.872319], "Yenimahalle (MR)": [40.981739, 28.881051], "Zeytinburnu-Fişekhane": [40.985875, 28.905446], "Kazlıçeşme": [40.992687, 28.916883], "Yenikapı": [41.004779, 28.94958], "Sirkeci": [41.013546, 28.977054], "Üsküdar": [41.025757, 29.013793], "Ayrılık Çeşmesi": [41.000143, 29.030141], "Söğütlüçeşme": [40.990902, 29.037628], "Feneryolu": [40.978696, 29.049008], "Göztepe (MR)": [40.979165, 29.062559], "Erenköy": [40.971409, 29.076473], "Suadiye": [40.960475, 29.084419], "Bostancı": [40.9538, 29.095059], "Küçükyalı (MR)": [40.946257, 29.106822], "İdealtepe": [40.937807, 29.114256], "Süreyya Plajı": [40.92683, 29.124205], "Maltepe (MR)": [40.920646, 29.133526], "Cevizli": [40.910015, 29.156045], "Atalar": [40.898588, 29.169454], "Başak": [40.890559, 29.177353], "Kartal (MR)": [40.888613, 29.19119], "Yunus": [40.884505, 29.210535], "Pendik (MR)": [40.880207, 29.231672], "Kaynarca": [40.871303, 29.256034], "Tersane": [40.860977, 29.273364], "Güzelyalı": [40.856855, 29.283496], "Aydıntepe": [40.852289, 29.293166], "İçmeler": [40.845651, 29.300061], "Tuzla": [40.829952, 29.32236], "Çayırova": [40.810498, 29.347513], "GTÜ-Fatih": [40.807626, 29.363926], "Osmangazi": [40.799272, 29.380014], "Darıca": [40.791419, 29.391838], "Gebze": [40.784249, 29.409563]},
  "M7": {"Mahmutbey": [41.054903, 28.831501], "Göztepe Mahallesi": [41.056837, 28.848131], "Oruç Reis": [41.062847, 28.85538], "Giyimkent-Tekstilkent": [41.07149, 28.866978], "Karadeniz Mahallesi": [41.08119, 28.875066], "Yenimahalle (M7)": [41.083855, 28.892687], "Kâzım Karabekir": [41.085374, 28.908398], "Yeşilpınar": [41.082304, 28.918313], "Veysel Karani-Akşemsettin": [41.079686, 28.928102], "Çırçır": [41.080228, 28.936225], "Alibeyköy": [41.079115, 28.949633], "Nurtepe": [41.079765, 28.963542], "Kâğıthane": [41.079564, 28.973301], "Çağlayan": [41.070657, 28.980483], "Şişli-Mecidiyeköy": [41.06523, 28.995391], "Fulya": [41.061994, 29.007413], "Yıldız": [41.05411, 29.009678]},
  "M9": {"Olimpiyat": [41.07963, 28.767263], "Ziya Gökalp Mahallesi": [41.074482, 28.78653], "İkitelli Sanayi": [41.072388, 28.80223], "MASKO": [41.064064, 28.803998], "Bahariye": [41.058395, 28.799374]},
  "M8": {"Parseller": [41.031243, 29.152667], "Huzur": [41.022634, 29.159551], "Dudullu": [41.015233, 29.163287], "MODOKO-KEYAP": [41.007188, 29.161855], "İMES": [41.000148, 29.156212], "Mevlana": [40.992156, 29.153357], "Kayışdağı": [40.98469, 29.137731], "İçerenköy": [40.978985, 29.126425], "Küçükbakkalköy": [40.978918, 29.111741], "Kozyatağı": [40.977502, 29.0999], "Ayşekadın": [40.966777, 29.086718], "Emin Ali Paşa": [40.960547, 29.093708], "Bostancı": [40.950887, 29.097619]},
  "M1B": {"Kirazlı": [41.032446, 28.842428], "Bağcılar Meydan": [41.034512, 28.856104], "Üçyüzlü": [41.036716, 28.87062], "Menderes": [41.042772, 28.878514], "Esenler": [41.037583, 28.888449], "Otogar": [41.040165, 28.89454], "Kocatepe": [41.048436, 28.895379], "Sağmalcılar": [41.040861, 28.907216], "Bayrampaşa-Maltepe": [41.034099, 28.920222], "Topkapı-Ulubatlı": [41.024274, 28.930159], "Emniyet-Fatih": [41.018088, 28.939073], "Aksaray": [41.011834, 28.948014], "Yenikapı": [41.005589, 28.950476]},
  "M3": {"Başakşehir-Metrokent": [41.107588, 28.801481], "Başak Konutları": [41.097669, 28.791287], "Siteler": [41.088201, 28.796514], "Turgut Özal": [41.081184, 28.797409], "İkitelli Sanayi": [41.07247, 28.802437], "İSTOÇ": [41.064998, 28.825963], "Mahmutbey": [41.054843, 28.830528], "Yenimahalle (M3)": [41.040355, 28.835942], "Kirazlı": [41.032446, 28.842428]},
  "M2": {"Hacıosman": [41.139815, 29.03054], "Darüşşafaka": [41.129656, 29.025036], "Atatürk Oto Sanayi": [41.117973, 29.024195], "Sanayi Mahallesi": [41.094249, 29.005097], "4. Levent": [41.085796, 29.006783], "Levent": [41.07647, 29.014241], "Gayrettepe": [41.069084, 29.01084], "Şişli-Mecidiyeköy": [41.064912, 28.993251], "Osmanbey": [41.053565, 28.987284], "Taksim": [41.038169, 28.985653], "Şişhane": [41.028287, 28.972843], "Haliç": [41.022435, 28.966422], "Vezneciler-İstanbul Ü.": [41.012265, 28.959835], "Yenikapı": [41.005586, 28.95142], "İTÜ-Ayazağa": [41.108103, 29.020804]},
  "M1A": {"Atatürk Havalimanı": [40.979746, 28.821102], "DTM-İstanbul Fuar Merkezi": [40.986652, 28.828532], "Yenibosna": [40.989334, 28.836765], "Ataköy-Şirinevler": [40.99136, 28.846003], "Bahçelievler": [40.995365, 28.863445], "Bakırköy-İncirli": [40.996616, 28.875372], "Zeytinburnu": [41.001708, 28.889752], "Merter": [41.007621, 28.896162], "Davutpaşa-YTÜ": [41.02046, 28.900268], "Terazidere": [41.030321, 28.89796], "Otogar": [41.040165, 28.89454], "Kocatepe": [41.048436, 28.895379], "Sağmalcılar": [41.040861, 28.907216], "Bayrampaşa-Maltepe": [41.034099, 28.920222], "Topkapı-Ulubatlı": [41.024274, 28.930159], "Emniyet-Fatih": [41.018088, 28.939073], "Aksaray": [41.011834, 28.948014], "Yenikapı": [41.005589, 28.950476]},
  "T4": {"Mescid-i Selam": [41.116238, 28.851231], "Cebeci": [41.11193, 28.857802], "Sultançiftliği": [41.106257, 28.860564], "Yenimahalle (T4)": [41.099823, 28.862969], "Hacı Şükrü": [41.092859, 28.864], "50. Yıl-Baştabya": [41.087997, 28.866594], "Cumhuriyet Mahallesi": [41.083899, 28.872235], "Kiptaş-Venezia": [41.080475, 28.875394], "Karadeniz": [41.075253, 28.882343], "Taşköprü": [41.072773, 28.887469], "Ali Fuat Başgil": [41.068544, 28.895516], "Bosna-Çukurçeşme": [41.061885, 28.902057], "Sağmalcılar (T4)": [41.057313, 28.906898], "Uluyol-Bereç": [41.054147, 28.910255], "Rami": [41.046573, 28.915579], "Topçular": [41.041632, 28.91952], "Demirkapı": [41.037043, 28.923348], "Şehitlik": [41.034186, 28.928241], "Edirnekapı": [41.03148, 28.934019], "Vatan": [41.025551, 28.929248], "Fetihkapı": [41.021808, 28.925308], "Topkapı": [41.019695, 28.920142]},
  "T1": {"Kabataş": [41.034441, 28.992683], "Fındıklı-Mimar Sinan Ü.": [41.031457, 28.989446], "Tophane": [41.026975, 28.980779], "Karaköy": [41.022135, 28.974693], "Eminönü": [41.017489, 28.973178], "Sirkeci": [41.015186, 28.975898], "Gülhane": [41.012011, 28.978389], "Sultanahmet": [41.008081, 28.975636], "Çemberlitaş": [41.008433, 28.971218], "Beyazıt-Kapalıçarşı": [41.00903, 28.966654], "Laleli-İstanbul Ü.": [41.009596, 28.959786], "Aksaray (T1)": [41.009606, 28.953945], "Yusufpaşa": [41.009966, 28.947248], "Haseki": [41.011033, 28.943053], "Fındıkzade": [41.012312, 28.939226], "Çapa-Şehremini": [41.015702, 28.932443], "Pazartekke": [41.018269, 28.927103], "Topkapı": [41.019212, 28.919429], "Cevizlibağ-AÖY": [41.01597, 28.911607], "Merkezefendi": [41.010365, 28.909499], "Seyitnizam-Akşemsettin": [41.004211, 28.907532], "Mithatpaşa": [41.003369, 28.899855], "Zeytinburnu": [41.001449, 28.890144], "Mehmet Akif": [41.005839, 28.881651], "Merter Tekstil Merkezi": [41.011489, 28.880777], "Güngören": [41.015264, 28.877447], "Akıncılar": [41.017333, 28.871021], "Soğanlı": [41.020542, 28.867598], "Yavuz Selim": [41.024056, 28.863329], "Güneştepe": [41.028976, 28.860952], "Bağcılar": [41.033092, 28.860679]},
  "M4": {"Tavşantepe": [40.882344, 29.248541], "Pendik (M4)": [40.888525, 29.238997], "Yakacık-Adnan Kahveci": [40.895835, 29.227779], "Kartal (M4)": [40.906624, 29.211403], "Soğanlık": [40.913293, 29.192394], "Hastane-Adliye": [40.916386, 29.178127], "Esenkent": [40.920867, 29.166378], "Gülsuyu": [40.92381, 29.154637], "Huzurevi": [40.93003, 29.14691], "Maltepe (M4)": [40.935803, 29.139587], "Küçükyalı (M4)": [40.948934, 29.122005], "Bostancı (M4)": [40.964673, 29.105255], "Kozyatağı": [40.975291, 29.099668], "Yenisahra": [40.984675, 29.090462], "Göztepe (M4)": [40.994038, 29.070721], "Ünalan": [40.998159, 29.059906], "Acıbadem": [41.002315, 29.044479], "Ayrılık Çeşmesi": [41.000117, 29.030324], "Kadıköy": [40.990489, 29.022085]},
  "M6": {"Boğaziçi Üniversitesi": [41.085351, 29.045571], "Etiler": [41.082344, 29.037541], "Nispetiye": [41.077311, 29.024249], "Levent": [41.075509, 29.014522]},
  "M5": {"Çekmeköy": [41.014508, 29.189659], "Necip Fazıl": [41.016157, 29.178987], "Dudullu": [41.015265, 29.162322], "İmam Hatip Lisesi": [41.01595, 29.151565], "Altınşehir": [41.016533, 29.140555], "Ihlamurkuyu": [41.019758, 29.130415], "Çakmak": [41.021563, 29.118367], "Yamanevler": [41.024155, 29.108778], "Çarşı": [41.025943, 29.097319], "Ümraniye": [41.024624, 29.084781], "Bulgurlu": [41.016344, 29.076244], "Kısıklı": [41.022183, 29.062083], "Altunizade": [41.021954, 29.048291], "Bağlarbaşı": [41.021915, 29.036414], "Fıstıkağacı": [41.028254, 29.028845], "Üsküdar": [41.025297, 29.012816]},
  "F2": {"Beyoğlu": [41.028327, 28.974053], "Karaköy": [41.022941, 28.974033]},
  "F1": {"Kabataş": [41.034036, 28.991938], "Taksim": [41.036709, 28.986802]},
  "M11": {},
  "T2": {},
  "T3": {},
  "T5": {},
  "F4": {},
  "MB": {"Beylikdüzü Sondurak (TÜYAP)": [41.021589, 28.626396], "Beykent": [41.020042, 28.630196], "Cumhuriyet Mahallesi (MB)": [41.01569, 28.641287], "Beylikdüzü Belediye": [41.012858, 28.648655], "Beylikdüzü": [41.010106, 28.65598], "Güzelyurt": [41.006887, 28.664559], "Haramidere": [41.006124, 28.672149], "Haramidere Sanayi": [41.004981, 28.684034], "Saadetdere Mahallesi": [40.999999, 28.691829], "Mustafa Kemal Paşa": [40.99545, 28.705573], "Cihangir-Üniversite Mahallesi": [40.990624, 28.713823], "Avcılar Merkez-Üniversite Kampüsü": [40.983944, 28.725631], "Şükrübey": [40.980335, 28.731568], "İBB Sosyal Tesisleri": [40.977879, 28.744386], "Küçükçekmece": [40.986319, 28.769152], "Cennet Mahallesi": [40.985331, 28.78181], "Florya (MB)": [40.986225, 28.787103], "Beşyol": [40.993762, 28.794694], "Sefaköy": [40.998206, 28.79789], "Yenibosna": [40.992323, 28.83468], "Şirinevler": [40.991799, 28.844667], "Bahçelievler": [40.995153, 28.863754], "İncirli": [40.998396, 28.87453], "Zeytinburnu": [41.003137, 28.890269], "Merter": [41.007601, 28.897304], "Cevizlibağ": [41.015775, 28.909788], "Topkapı": [41.019997, 28.916753], "Bayrampaşa-Maltepe (MB)": [41.023873, 28.921544], "Edirnekapı": [41.03373, 28.930146], "Ayvansaray-Eyüpsultan": [41.038797, 28.937605], "Halıcıoğlu": [41.048049, 28.945498], "Okmeydanı": [41.056186, 28.960613], "Darülaceze-Perpa": [41.061572, 28.967044], "Okmeydanı Hastane": [41.067303, 28.974915], "Çağlayan (MB)": [41.067415, 28.980225], "Mecidiyeköy": [41.066987, 28.990906], "Zincirlikuyu": [41.065964, 29.011905], "15 Temmuz Şehitler Köprüsü": [41.036205, 29.043289], "Burhaniye": [41.032437, 29.047265], "Altunizade": [41.022518, 29.047946], "Acıbadem (MB)": [41.015121, 29.056474], "Uzunçayır": [40.999567, 29.057277], "Fikirtepe": [40.993956, 29.048647], "Söğütlüçeşme": [40.991147, 29.038219]}
};

const LINE_GEO_ANCHORS = {
  MR: { 'Halkalı': [41.0185, 28.7688], 'Küçükçekmece': [40.9888, 28.7725], 'Florya': [40.9718, 28.7892], 'Ataköy': [40.9800, 28.8562], 'Bakırköy': [40.9802, 28.8726], 'Yenikapı': [41.0052, 28.9517], 'Sirkeci': [41.0155, 28.9770], 'Üsküdar': [41.0267, 29.0152], 'Ayrılık Çeşmesi': [41.0003, 29.0301], 'Söğütlüçeşme': [40.9905, 29.0375], 'Bostancı': [40.9535, 29.0956], 'Maltepe (MR)': [40.9228, 29.1322], 'Kartal (MR)': [40.8886, 29.1904], 'Pendik (MR)': [40.8794, 29.2315], 'Kaynarca': [40.8705, 29.2548], 'Tersane': [40.8632, 29.2745], 'Güzelyalı': [40.8588, 29.2898], 'Aydıntepe': [40.8528, 29.3075], 'İçmeler': [40.8442, 29.3268], 'Tuzla': [40.8318, 29.3422], 'Çayırova': [40.8165, 29.3665], 'GTÜ-Fatih': [40.8078, 29.3768], 'Osmangazi': [40.7998, 29.3948], 'Darıca': [40.7918, 29.4138], 'Gebze': [40.7832, 29.4312] },
  MB: { 'Beylikdüzü Sondurak (TÜYAP)': [41.0228, 28.6272], 'Avcılar Merkez-Üniversite Kampüsü': [40.9795, 28.7215], 'Küçükçekmece': [40.9888, 28.7725], 'Yenibosna': [40.9912, 28.8318], 'Şirinevler': [40.9917, 28.8482], 'Bahçelievler': [40.9949, 28.8648], 'İncirli': [40.9963, 28.8742], 'Zeytinburnu': [40.9981, 28.8906], 'Cevizlibağ': [41.0110, 28.9168], 'Topkapı': [41.0175, 28.9288], 'Edirnekapı': [41.0315, 28.9388], 'Ayvansaray-Eyüpsultan': [41.0410, 28.9442], 'Mecidiyeköy': [41.0666, 28.9958], 'Zincirlikuyu': [41.0672, 29.0138], '15 Temmuz Şehitler Köprüsü': [41.0450, 29.0342], 'Altunizade': [41.0218, 29.0485], 'Uzunçayır': [40.9978, 29.0558], 'Söğütlüçeşme': [40.9905, 29.0375] },
  M1A: { 'Yenikapı': [41.0052, 28.9517], 'Aksaray': [41.0108, 28.9475], 'Topkapı-Ulubatlı': [41.0238, 28.9308], 'Otogar': [41.0408, 28.8950], 'Zeytinburnu': [40.9981, 28.8906], 'Bakırköy-İncirli': [40.9963, 28.8742], 'Ataköy-Şirinevler': [40.9917, 28.8482], 'Yenibosna': [40.9912, 28.8318], 'Atatürk Havalimanı': [40.9765, 28.8211] },
  M1B: { 'Yenikapı': [41.0052, 28.9517], 'Aksaray': [41.0108, 28.9475], 'Topkapı-Ulubatlı': [41.0238, 28.9308], 'Otogar': [41.0408, 28.8950], 'Bağcılar Meydan': [41.0344, 28.8569], 'Kirazlı': [41.0322, 28.8428] },
  M2: { 'Yenikapı': [41.0052, 28.9517], 'Vezneciler-İstanbul Ü.': [41.0132, 28.9585], 'Haliç': [41.0220, 28.9668], 'Şişhane': [41.0285, 28.9728], 'Taksim': [41.0370, 28.9851], 'Osmanbey': [41.0522, 28.9875], 'Şişli-Mecidiyeköy': [41.0666, 28.9958], 'Gayrettepe': [41.0672, 29.0138], 'Levent': [41.0785, 29.0112], '4. Levent': [41.0846, 29.0076], 'İTÜ-Ayazağa': [41.1066, 29.0218], 'Hacıosman': [41.1404, 29.0332] },
  M3: { 'Bakırköy Sahil': [40.9746, 28.8740], 'Özgürlük Meydanı': [40.9802, 28.8726], 'İncirli': [40.9963, 28.8742], 'Kirazlı': [41.0322, 28.8428], 'Mahmutbey': [41.0548, 28.8318], 'İkitelli Sanayi': [41.0725, 28.8048], 'Başakşehir-Metrokent': [41.1072, 28.8012], 'Kayaşehir Merkez': [41.1235, 28.7652] },
  M4: { 'Kadıköy': [40.9904, 29.0235], 'Ayrılık Çeşmesi': [41.0003, 29.0301], 'Acıbadem': [41.0018, 29.0458], 'Ünalan': [40.9978, 29.0558], 'Kozyatağı': [40.9722, 29.0992], 'Bostancı (M4)': [40.9648, 29.1045], 'Maltepe (M4)': [40.9355, 29.1392], 'Kartal (M4)': [40.9062, 29.2110], 'Pendik (M4)': [40.8925, 29.2362], 'Sabiha Gökçen Havalimanı': [40.8986, 29.3092] },
  M5: { 'Üsküdar': [41.0267, 29.0152], 'Altunizade': [41.0218, 29.0485], 'Ümraniye': [41.0252, 29.0938], 'Dudullu': [41.0155, 29.1628], 'Çekmeköy': [41.0148, 29.1905], 'Sancaktepe': [41.0025, 29.2312], 'Sultanbeyli': [40.9690, 29.2662] },
  M6: { 'Levent': [41.0785, 29.0112], 'Boğaziçi Üniversitesi': [41.0825, 29.0468] },
  M7: { 'Yıldız': [41.0508, 29.0098], 'Şişli-Mecidiyeköy': [41.0666, 28.9958], 'Kâğıthane': [41.0785, 28.9725], 'Alibeyköy': [41.0788, 28.9475], 'Karadeniz Mahallesi': [41.0780, 28.8855], 'Mahmutbey': [41.0548, 28.8318] },
  M8: { 'Bostancı': [40.9535, 29.0956], 'Kozyatağı': [40.9722, 29.0992], 'Dudullu': [41.0155, 29.1628], 'Parseller': [41.0312, 29.1618] },
  M9: { 'Ataköy': [40.9800, 28.8562], 'Yenibosna': [40.9912, 28.8318], 'Mimar Sinan': [41.0255, 28.8145], 'İkitelli Sanayi': [41.0725, 28.8048], 'Olimpiyat': [41.0745, 28.7652] },
  M11: { 'Gayrettepe': [41.0672, 29.0138], 'Kâğıthane': [41.0785, 28.9725], 'Göktürk': [41.1812, 28.8895], 'İstanbul Havalimanı': [41.2602, 28.7425], 'Kayaşehir': [41.1235, 28.7652], 'Olimpiyatköy': [41.0745, 28.7652], 'Halkalı': [41.0185, 28.7688] },
  T1: { 'Kabataş': [41.0342, 28.9922], 'Karaköy': [41.0225, 28.9765], 'Eminönü': [41.0172, 28.9708], 'Sirkeci': [41.0155, 28.9770], 'Sultanahmet': [41.0082, 28.9778], 'Aksaray (T1)': [41.0108, 28.9475], 'Topkapı': [41.0175, 28.9288], 'Cevizlibağ-AÖY': [41.0110, 28.9168], 'Zeytinburnu': [40.9981, 28.8906], 'Bağcılar': [41.0344, 28.8569] },
  T2: { 'Taksim': [41.0370, 28.9851], 'Tünel': [41.0285, 28.9728] },
  T3: { 'Kadıköy İDO': [40.9904, 29.0235], 'Altıyol': [40.9905, 29.0298], 'Moda Caddesi': [40.9818, 29.0265], 'Damga Sokak': [40.9882, 29.0245] },
  T4: { 'Topkapı': [41.0175, 28.9288], 'Edirnekapı': [41.0315, 28.9388], 'Karadeniz': [41.0780, 28.8855], 'Mescid-i Selam': [41.1052, 28.8672] },
  T5: { 'Eminönü': [41.0172, 28.9708], 'Küçükpazar': [41.0220, 28.9668], 'Alibeyköy Metro': [41.0788, 28.9475], 'Alibeyköy Cep Otogarı': [41.0878, 28.9470] },
  F1: { 'Taksim': [41.0370, 28.9851], 'Kabataş': [41.0342, 28.9922] },
  F2: { 'Karaköy': [41.0225, 28.9765], 'Beyoğlu': [41.0285, 28.9728] },
  F4: { 'Boğaziçi Üniversitesi': [41.0825, 29.0468], 'Aşiyan': [41.0812, 29.0558] }
};

// İBB GTFS: median adjacent-station arrival differences in seconds, by direction.
// Metro 2023 / Marmaray 2022; missing or unmatched segments use estimates.
// Source and licence: https://data.ibb.gov.tr/dataset/public-transport-gtfs-data
const SCHEDULED_SEGMENTS = {
  "F1": {"Kabataş::Taksim":135.0,"Taksim::Kabataş":135.0},
  "F2": {"Beyoğlu::Karaköy":97,"Karaköy::Beyoğlu":97},
  "M1A": {"Aksaray::Emniyet-Fatih":120.0,"Aksaray::Yenikapı":60.0,"Ataköy-Şirinevler::Bahçelievler":120.0,"Ataköy-Şirinevler::Yenibosna":120.0,"Atatürk Havalimanı::DTM-İstanbul Fuar Merkezi":105.0,"Bahçelievler::Ataköy-Şirinevler":120.0,"Bahçelievler::Bakırköy-İncirli":120.0,"Bakırköy-İncirli::Bahçelievler":120.0,"Bakırköy-İncirli::Zeytinburnu":120.0,"Bayrampaşa-Maltepe::Sağmalcılar":120.0,"Bayrampaşa-Maltepe::Topkapı-Ulubatlı":120.0,"DTM-İstanbul Fuar Merkezi::Atatürk Havalimanı":120.0,"DTM-İstanbul Fuar Merkezi::Yenibosna":120.0,"Davutpaşa-YTÜ::Merter":120.0,"Davutpaşa-YTÜ::Terazidere":120.0,"Emniyet-Fatih::Aksaray":120.0,"Emniyet-Fatih::Topkapı-Ulubatlı":120.0,"Kocatepe::Otogar":120.0,"Kocatepe::Sağmalcılar":120.0,"Merter::Davutpaşa-YTÜ":120.0,"Merter::Zeytinburnu":120.0,"Otogar::Kocatepe":120.0,"Otogar::Terazidere":120.0,"Sağmalcılar::Bayrampaşa-Maltepe":120.0,"Sağmalcılar::Kocatepe":120.0,"Terazidere::Davutpaşa-YTÜ":120.0,"Terazidere::Otogar":120.0,"Topkapı-Ulubatlı::Bayrampaşa-Maltepe":120.0,"Topkapı-Ulubatlı::Emniyet-Fatih":120.0,"Yenibosna::Ataköy-Şirinevler":120.0,"Yenibosna::DTM-İstanbul Fuar Merkezi":120.0,"Yenikapı::Aksaray":45.0,"Zeytinburnu::Bakırköy-İncirli":120.0,"Zeytinburnu::Merter":120.0},
  "M1B": {"Aksaray::Emniyet-Fatih":97.0,"Aksaray::Yenikapı":76.0,"Bayrampaşa-Maltepe::Sağmalcılar":130.0,"Bayrampaşa-Maltepe::Topkapı-Ulubatlı":129.0,"Bağcılar Meydan::Kirazlı":137.0,"Bağcılar Meydan::Üçyüzlü":120.0,"Emniyet-Fatih::Aksaray":97.0,"Emniyet-Fatih::Topkapı-Ulubatlı":96.0,"Esenler::Menderes":114.0,"Esenler::Otogar":76.0,"Kirazlı::Bağcılar Meydan":151.0,"Kocatepe::Otogar":102.0,"Kocatepe::Sağmalcılar":142.0,"Menderes::Esenler":114.0,"Menderes::Üçyüzlü":91.0,"Otogar::Esenler":76.0,"Otogar::Kocatepe":102.0,"Sağmalcılar::Bayrampaşa-Maltepe":130.0,"Sağmalcılar::Kocatepe":142.0,"Topkapı-Ulubatlı::Bayrampaşa-Maltepe":128.0,"Topkapı-Ulubatlı::Emniyet-Fatih":96.0,"Yenikapı::Aksaray":91.0,"Üçyüzlü::Bağcılar Meydan":120.0,"Üçyüzlü::Menderes":91.0},
  "M2": {"4. Levent::Levent":112,"4. Levent::Sanayi Mahallesi":91,"Atatürk Oto Sanayi::Darüşşafaka":119,"Darüşşafaka::Atatürk Oto Sanayi":119,"Darüşşafaka::Hacıosman":112,"Gayrettepe::Levent":102,"Gayrettepe::Şişli-Mecidiyeköy":141,"Hacıosman::Darüşşafaka":127,"Haliç::Vezneciler-İstanbul Ü.":119,"Haliç::Şişhane":83,"Levent::4. Levent":112,"Levent::Gayrettepe":102,"Osmanbey::Taksim":154,"Osmanbey::Şişli-Mecidiyeköy":133,"Sanayi Mahallesi::4. Levent":91,"Sanayi Mahallesi::İTÜ-Ayazağa":191,"Taksim::Osmanbey":154,"Taksim::Şişhane":141,"Vezneciler-İstanbul Ü.::Haliç":119,"Vezneciler-İstanbul Ü.::Yenikapı":109,"Yenikapı::Vezneciler-İstanbul Ü.":124,"İTÜ-Ayazağa::Atatürk Oto Sanayi":123,"Şişhane::Haliç":83,"Şişhane::Taksim":141,"Şişli-Mecidiyeköy::Gayrettepe":141,"Şişli-Mecidiyeköy::Osmanbey":133},
  "M3": {"Başak Konutları::Başakşehir-Metrokent":141,"Başak Konutları::Siteler":114,"Başakşehir-Metrokent::Başak Konutları":155,"Kirazlı::Yenimahalle (M3)":116,"Mahmutbey::Yenimahalle (M3)":154,"Mahmutbey::İSTOÇ":116,"Siteler::Başak Konutları":113,"Siteler::Turgut Özal":79,"Turgut Özal::Siteler":80,"Turgut Özal::İkitelli Sanayi":106,"Yenimahalle (M3)::Kirazlı":101,"Yenimahalle (M3)::Mahmutbey":154,"İSTOÇ::Mahmutbey":117,"İSTOÇ::İkitelli Sanayi":205,"İkitelli Sanayi::Turgut Özal":105,"İkitelli Sanayi::İSTOÇ":204},
  "M4": {"Acıbadem::Ayrılık Çeşmesi":130,"Acıbadem::Ünalan":126,"Ayrılık Çeşmesi::Acıbadem":130,"Ayrılık Çeşmesi::Kadıköy":121,"Bostancı (M4)::Kozyatağı":117,"Bostancı (M4)::Küçükyalı (M4)":195,"Esenkent::Gülsuyu":99,"Esenkent::Hastane-Adliye":103,"Göztepe (M4)::Yenisahra":172,"Göztepe (M4)::Ünalan":97,"Gülsuyu::Esenkent":99,"Gülsuyu::Huzurevi":92,"Hastane-Adliye::Esenkent":103,"Hastane-Adliye::Soğanlık":116,"Huzurevi::Gülsuyu":92,"Huzurevi::Maltepe (M4)":87,"Kadıköy::Ayrılık Çeşmesi":135,"Kartal (M4)::Soğanlık":156,"Kartal (M4)::Yakacık-Adnan Kahveci":123,"Kozyatağı::Bostancı (M4)":117,"Kozyatağı::Yenisahra":122,"Küçükyalı (M4)::Bostancı (M4)":194,"Küçükyalı (M4)::Maltepe (M4)":182,"Maltepe (M4)::Huzurevi":86,"Maltepe (M4)::Küçükyalı (M4)":182,"Pendik (M4)::Tavşantepe":100,"Pendik (M4)::Yakacık-Adnan Kahveci":114,"Soğanlık::Hastane-Adliye":115,"Soğanlık::Kartal (M4)":155,"Tavşantepe::Pendik (M4)":114,"Yakacık-Adnan Kahveci::Kartal (M4)":163,"Yakacık-Adnan Kahveci::Pendik (M4)":154,"Yenisahra::Göztepe (M4)":172,"Yenisahra::Kozyatağı":122,"Ünalan::Acıbadem":126,"Ünalan::Göztepe (M4)":97},
  "M5": {"Altunizade::Bağlarbaşı":110,"Altunizade::Kısıklı":115,"Altınşehir::Ihlamurkuyu":91,"Altınşehir::İmam Hatip Lisesi":89,"Bağlarbaşı::Altunizade":110,"Bağlarbaşı::Fıstıkağacı":104,"Bulgurlu::Kısıklı":138,"Bulgurlu::Ümraniye":121,"Dudullu::Necip Fazıl":130,"Dudullu::İmam Hatip Lisesi":88,"Fıstıkağacı::Bağlarbaşı":104,"Fıstıkağacı::Üsküdar":130,"Ihlamurkuyu::Altınşehir":91,"Ihlamurkuyu::Çakmak":101,"Kısıklı::Altunizade":115,"Kısıklı::Bulgurlu":138,"Necip Fazıl::Dudullu":130,"Necip Fazıl::Çekmeköy":88,"Yamanevler::Çakmak":84,"Yamanevler::Çarşı":93,"Çakmak::Ihlamurkuyu":101,"Çakmak::Yamanevler":84,"Çarşı::Yamanevler":93,"Çarşı::Ümraniye":102,"Çekmeköy::Necip Fazıl":103,"Ümraniye::Bulgurlu":121,"Ümraniye::Çarşı":102,"Üsküdar::Fıstıkağacı":145,"İmam Hatip Lisesi::Altınşehir":89,"İmam Hatip Lisesi::Dudullu":88},
  "M6": {"Boğaziçi Üniversitesi::Etiler":140.0,"Etiler::Boğaziçi Üniversitesi":140,"Etiler::Nispetiye":140.0,"Levent::Nispetiye":140,"Nispetiye::Etiler":140,"Nispetiye::Levent":140.0},
  "M7": {"Alibeyköy::Nurtepe":111.0,"Alibeyköy::Çırçır":106.0,"Giyimkent-Tekstilkent::Karadeniz Mahallesi":117.0,"Giyimkent-Tekstilkent::Oruç Reis":129.0,"Göztepe Mahallesi::Mahmutbey":133.0,"Göztepe Mahallesi::Oruç Reis":97.0,"Karadeniz Mahallesi::Giyimkent-Tekstilkent":118.0,"Karadeniz Mahallesi::Yenimahalle (M7)":155.0,"Kâzım Karabekir::Yenimahalle (M7)":135.0,"Kâzım Karabekir::Yeşilpınar":88.0,"Kâğıthane::Nurtepe":86.0,"Kâğıthane::Çağlayan":113.0,"Mahmutbey::Göztepe Mahallesi":147.0,"Nurtepe::Alibeyköy":111.0,"Nurtepe::Kâğıthane":85.0,"Oruç Reis::Giyimkent-Tekstilkent":130.0,"Oruç Reis::Göztepe Mahallesi":97.0,"Veysel Karani-Akşemsettin::Yeşilpınar":87.0,"Veysel Karani-Akşemsettin::Çırçır":70.0,"Yenimahalle (M7)::Karadeniz Mahallesi":155.0,"Yenimahalle (M7)::Kâzım Karabekir":135.0,"Yeşilpınar::Kâzım Karabekir":87.0,"Yeşilpınar::Veysel Karani-Akşemsettin":86.0,"Çağlayan::Kâğıthane":113.0,"Çağlayan::Şişli-Mecidiyeköy":130.0,"Çırçır::Alibeyköy":107.0,"Çırçır::Veysel Karani-Akşemsettin":70.0,"Şişli-Mecidiyeköy::Çağlayan":129.0},
  "M8": {"Ayşekadın::Emin Ali Paşa":89,"Ayşekadın::Kozyatağı":164,"Bostancı::Emin Ali Paşa":126,"Dudullu::Huzur":86,"Dudullu::MODOKO-KEYAP":92,"Emin Ali Paşa::Ayşekadın":89,"Emin Ali Paşa::Bostancı":111,"Huzur::Dudullu":86,"Huzur::Parseller":105,"Kayışdağı::Mevlana":140,"Kayışdağı::İçerenköy":112,"Kozyatağı::Ayşekadın":164,"Kozyatağı::Küçükbakkalköy":97,"Küçükbakkalköy::Kozyatağı":98,"Küçükbakkalköy::İçerenköy":114,"MODOKO-KEYAP::Dudullu":92,"MODOKO-KEYAP::İMES":88,"Mevlana::Kayışdağı":140,"Mevlana::İMES":95,"Parseller::Huzur":120,"İMES::MODOKO-KEYAP":89,"İMES::Mevlana":95,"İçerenköy::Kayışdağı":112,"İçerenköy::Küçükbakkalköy":114},
  "M9": {"Bahariye::MASKO":120,"MASKO::Bahariye":120,"MASKO::İkitelli Sanayi":120,"Olimpiyat::Ziya Gökalp Mahallesi":180,"Ziya Gökalp Mahallesi::Olimpiyat":180,"Ziya Gökalp Mahallesi::İkitelli Sanayi":180,"İkitelli Sanayi::MASKO":120,"İkitelli Sanayi::Ziya Gökalp Mahallesi":180},
  "MR": {"Ataköy::Bakırköy":124.0,"Ataköy::Yeşilyurt":217.0,"Atalar::Başak":105.0,"Atalar::Cevizli":151.0,"Aydıntepe::Güzelyalı":97.0,"Aydıntepe::İçmeler":91.0,"Ayrılık Çeşmesi::Söğütlüçeşme":118.0,"Ayrılık Çeşmesi::Üsküdar":323.0,"Bakırköy::Ataköy":124.0,"Bakırköy::Yenimahalle (MR)":75.0,"Başak::Atalar":105.0,"Başak::Kartal (MR)":131.0,"Bostancı::Küçükyalı (MR)":126.0,"Bostancı::Suadiye":117.0,"Cevizli::Atalar":152.0,"Cevizli::Maltepe (MR)":196.0,"Darıca::Gebze":152.0,"Darıca::Osmangazi":122.0,"Erenköy::Göztepe (MR)":140.0,"Erenköy::Suadiye":141.0,"Feneryolu::Göztepe (MR)":110.0,"Feneryolu::Söğütlüçeşme":154.0,"Florya::Florya Akvaryum":96.0,"Florya::Küçükçekmece":209.0,"Florya Akvaryum::Florya":97.0,"Florya Akvaryum::Yeşilköy":216.0,"GTÜ-Fatih::Osmangazi":148.0,"GTÜ-Fatih::Çayırova":129.0,"Gebze::Darıca":166.0,"Göztepe (MR)::Erenköy":140.0,"Göztepe (MR)::Feneryolu":109.0,"Güzelyalı::Aydıntepe":98.0,"Güzelyalı::Tersane":100.0,"Halkalı::Mustafa Kemal":161.0,"Kartal (MR)::Başak":131.0,"Kartal (MR)::Yunus":157.0,"Kaynarca::Pendik (MR)":205.0,"Kaynarca::Tersane":166.0,"Kazlıçeşme::Yenikapı":284.0,"Kazlıçeşme::Zeytinburnu-Fişekhane":121.0,"Küçükyalı (MR)::Bostancı":126.0,"Küçükyalı (MR)::İdealtepe":119.0,"Küçükçekmece::Florya":210.0,"Küçükçekmece::Mustafa Kemal":197.0,"Maltepe (MR)::Cevizli":195.0,"Maltepe (MR)::Süreyya Plajı":100.0,"Mustafa Kemal::Halkalı":147.0,"Mustafa Kemal::Küçükçekmece":197.0,"Osmangazi::Darıca":121.0,"Osmangazi::GTÜ-Fatih":148.0,"Pendik (MR)::Kaynarca":205.0,"Pendik (MR)::Yunus":166.0,"Sirkeci::Yenikapı":221.0,"Sirkeci::Üsküdar":287.0,"Suadiye::Bostancı":117.0,"Suadiye::Erenköy":141.0,"Söğütlüçeşme::Ayrılık Çeşmesi":118.0,"Söğütlüçeşme::Feneryolu":153.0,"Süreyya Plajı::Maltepe (MR)":100.0,"Süreyya Plajı::İdealtepe":133.0,"Tersane::Güzelyalı":99.0,"Tersane::Kaynarca":166.0,"Tuzla::Çayırova":269.0,"Tuzla::İçmeler":220.0,"Yenikapı::Kazlıçeşme":284.0,"Yenikapı::Sirkeci":221.0,"Yenimahalle (MR)::Bakırköy":75.0,"Yenimahalle (MR)::Zeytinburnu-Fişekhane":190.0,"Yeşilköy::Florya Akvaryum":215.0,"Yeşilköy::Yeşilyurt":107.0,"Yeşilyurt::Ataköy":217.0,"Yeşilyurt::Yeşilköy":107.0,"Yunus::Kartal (MR)":157.0,"Yunus::Pendik (MR)":166.0,"Zeytinburnu-Fişekhane::Kazlıçeşme":122.0,"Zeytinburnu-Fişekhane::Yenimahalle (MR)":191.0,"Çayırova::GTÜ-Fatih":129.0,"Çayırova::Tuzla":269.0,"Üsküdar::Ayrılık Çeşmesi":324.0,"Üsküdar::Sirkeci":288.0,"İdealtepe::Küçükyalı (MR)":120.0,"İdealtepe::Süreyya Plajı":134.0,"İçmeler::Aydıntepe":91.0,"İçmeler::Tuzla":220.0},
  "T1": {"Aksaray (T1)::Laleli-İstanbul Ü.":114,"Aksaray (T1)::Yusufpaşa":129,"Akıncılar::Güngören":141,"Akıncılar::Soğanlı":106,"Bağcılar::Güneştepe":123,"Beyazıt-Kapalıçarşı::Laleli-İstanbul Ü.":131,"Beyazıt-Kapalıçarşı::Çemberlitaş":93,"Cevizlibağ-AÖY::Merkezefendi":148,"Cevizlibağ-AÖY::Topkapı":167,"Eminönü::Karaköy":147,"Eminönü::Sirkeci":104,"Fındıklı-Mimar Sinan Ü.::Kabataş":101,"Fındıklı-Mimar Sinan Ü.::Tophane":198,"Fındıkzade::Haseki":85,"Fındıkzade::Çapa-Şehremini":151,"Gülhane::Sirkeci":104,"Gülhane::Sultanahmet":152,"Güneştepe::Bağcılar":109,"Güneştepe::Yavuz Selim":134,"Güngören::Akıncılar":141,"Güngören::Merter Tekstil Merkezi":126,"Haseki::Fındıkzade":86,"Haseki::Yusufpaşa":90,"Kabataş::Fındıklı-Mimar Sinan Ü.":116,"Karaköy::Eminönü":146,"Karaköy::Tophane":169,"Laleli-İstanbul Ü.::Aksaray (T1)":113,"Laleli-İstanbul Ü.::Beyazıt-Kapalıçarşı":131,"Mehmet Akif::Merter Tekstil Merkezi":142,"Mehmet Akif::Zeytinburnu":217,"Merkezefendi::Cevizlibağ-AÖY":149,"Merkezefendi::Seyitnizam-Akşemsettin":186,"Merter Tekstil Merkezi::Güngören":125,"Merter Tekstil Merkezi::Mehmet Akif":142,"Mithatpaşa::Seyitnizam-Akşemsettin":146,"Mithatpaşa::Zeytinburnu":186,"Pazartekke::Topkapı":153,"Pazartekke::Çapa-Şehremini":122,"Seyitnizam-Akşemsettin::Merkezefendi":187,"Seyitnizam-Akşemsettin::Mithatpaşa":146,"Sirkeci::Eminönü":105,"Sirkeci::Gülhane":103,"Soğanlı::Akıncılar":107,"Soğanlı::Yavuz Selim":122,"Sultanahmet::Gülhane":155,"Sultanahmet::Çemberlitaş":90,"Tophane::Fındıklı-Mimar Sinan Ü.":199,"Tophane::Karaköy":167,"Topkapı::Cevizlibağ-AÖY":166,"Topkapı::Pazartekke":154,"Yavuz Selim::Güneştepe":132,"Yavuz Selim::Soğanlı":122,"Yusufpaşa::Aksaray (T1)":128,"Yusufpaşa::Haseki":89,"Zeytinburnu::Mehmet Akif":215,"Zeytinburnu::Mithatpaşa":188,"Çapa-Şehremini::Fındıkzade":152,"Çapa-Şehremini::Pazartekke":122,"Çemberlitaş::Beyazıt-Kapalıçarşı":93,"Çemberlitaş::Sultanahmet":90},
  "T4": {"50. Yıl-Baştabya::Cumhuriyet Mahallesi":148,"50. Yıl-Baştabya::Hacı Şükrü":136.0,"Ali Fuat Başgil::Bosna-Çukurçeşme":204,"Ali Fuat Başgil::Taşköprü":180.0,"Bosna-Çukurçeşme::Ali Fuat Başgil":204.0,"Bosna-Çukurçeşme::Sağmalcılar (T4)":148,"Cebeci::Mescid-i Selam":170.0,"Cebeci::Sultançiftliği":149,"Cumhuriyet Mahallesi::50. Yıl-Baştabya":148.0,"Cumhuriyet Mahallesi::Kiptaş-Venezia":107,"Demirkapı::Topçular":137.0,"Demirkapı::Şehitlik":123,"Edirnekapı::Vatan":180,"Edirnekapı::Şehitlik":133.0,"Fetihkapı::Topkapı":117,"Fetihkapı::Vatan":122.0,"Hacı Şükrü::50. Yıl-Baştabya":136,"Hacı Şükrü::Yenimahalle (T4)":171.0,"Karadeniz::Kiptaş-Venezia":182.0,"Karadeniz::Taşköprü":118,"Kiptaş-Venezia::Cumhuriyet Mahallesi":108.0,"Kiptaş-Venezia::Karadeniz":182,"Mescid-i Selam::Cebeci":184,"Rami::Topçular":145,"Rami::Uluyol-Bereç":211.0,"Sağmalcılar (T4)::Bosna-Çukurçeşme":148.0,"Sağmalcılar (T4)::Uluyol-Bereç":106,"Sultançiftliği::Cebeci":149.0,"Sultançiftliği::Yenimahalle (T4)":165,"Taşköprü::Ali Fuat Başgil":181,"Taşköprü::Karadeniz":118.0,"Topkapı::Fetihkapı":131.0,"Topçular::Demirkapı":137,"Topçular::Rami":144.0,"Uluyol-Bereç::Rami":211,"Uluyol-Bereç::Sağmalcılar (T4)":107.0,"Vatan::Edirnekapı":179.0,"Vatan::Fetihkapı":121,"Yenimahalle (T4)::Hacı Şükrü":171,"Yenimahalle (T4)::Sultançiftliği":164.0,"Şehitlik::Demirkapı":123.0,"Şehitlik::Edirnekapı":132}
};

const MB_STATIONS = LINES.MB.stations;

const GRAPH_CACHE = { adj: Object.create(null), stationToLines: Object.create(null) };

function haversineKm(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return 1.2;
  const toRad = value => value * Math.PI / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function stationCoordForLine(station, lineId) {
  const index = LINES[lineId]?.stations.indexOf(station);
  return index >= 0 ? LINE_COORDS[lineId]?.[index] : undefined;
}

const LINE_COORDS = Object.fromEntries(Object.values(LINES).map(line => {
  const anchors = { ...LINE_GEO_ANCHORS[line.id], ...OFFICIAL_GEO_COORDS[line.id] };
  const points = line.stations.map(station => anchors[station] || null);
  const known = points.flatMap((point, index) => point ? [index] : []);
  if (!known.length) return [line.id, points];
  for (let i = 0; i < known[0]; i++) points[i] = points[known[0]];
  for (let k = 0; k < known.length - 1; k++) {
    const first = known[k], last = known[k + 1];
    for (let i = first + 1; i < last; i++) {
      const ratio = (i - first) / (last - first);
      points[i] = points[first].map((value, axis) => value + ratio * (points[last][axis] - value));
    }
  }
  for (let i = known[known.length - 1] + 1; i < points.length; i++) points[i] = points[known[known.length - 1]];
  return [line.id, points];
}));

function estimatedSegmentMinutes(line, fromIndex, toIndex) {
  const from = stationCoordForLine(line.stations[fromIndex], line.id);
  const to = stationCoordForLine(line.stations[toIndex], line.id);
  if (!from || !to) return line.durationTotal / Math.max(1, line.stations.length - 1);
  return Math.max(1.1, haversineKm(from, to) * 1.15 / 35 * 60 + 0.5);
}

const MB_DISTANCE_WEIGHTS = MB_STATIONS.slice(1).map((station, index) =>
  haversineKm(OFFICIAL_GEO_COORDS.MB[MB_STATIONS[index]], OFFICIAL_GEO_COORDS.MB[station])
);
const MB_WEIGHT_TOTAL = MB_DISTANCE_WEIGHTS.reduce((total, value) => total + value, 0);

function baseSegmentMinutes(line, fromIndex, toIndex) {
  const from = line.stations[fromIndex];
  const to = line.stations[toIndex];
  const scheduled = SCHEDULED_SEGMENTS[line.id] && SCHEDULED_SEGMENTS[line.id][`${from}::${to}`];
  return Number.isFinite(scheduled) ? scheduled / 60 : estimatedSegmentMinutes(line, fromIndex, toIndex);
}

function segmentMinutes(line, fromIndex, toIndex) {
  if (line.id === 'MB') {
    const edgeIndex = Math.min(fromIndex, toIndex);
    return 0.5 + MB_DISTANCE_WEIGHTS[edgeIndex] / MB_WEIGHT_TOTAL * (85 - 0.5 * MB_DISTANCE_WEIGHTS.length);
  }
  const estimate = baseSegmentMinutes(line, fromIndex, toIndex);
  if (line.id === 'MR' && Math.abs(fromIndex - toIndex) === 1) {
    const start = line.stations.indexOf('Yenikapı');
    const end = line.stations.indexOf('Ayrılık Çeşmesi');
    if (Math.min(fromIndex, toIndex) >= start && Math.max(fromIndex, toIndex) <= end) {
      let total = 0;
      for (let i = start; i < end; i++) {
        total += fromIndex < toIndex ? baseSegmentMinutes(line, i, i + 1) : baseSegmentMinutes(line, i + 1, i);
      }
      return estimate * 11 / total;
    }
  }
  return estimate;
}

function buildMetroGraph() {
  const adj = Object.create(null);
  const stationToLines = Object.create(null);
  const addEdge = (from, to, cost, kind, extra = {}) => {
    (adj[from] ||= []).push({ to, cost, kind, ...extra });
  };

  Object.values(LINES).forEach(line => {
    line.stations.forEach((station, index) => {
      (stationToLines[station] ||= []).push(line.id);
      if (index === line.stations.length - 1) return;
      const next = line.stations[index + 1];
      const forward = segmentMinutes(line, index, index + 1);
      const reverse = segmentMinutes(line, index + 1, index);
      addEdge(`${line.id}::${station}`, `${line.id}::${next}`, forward, 'ride', { lineId: line.id, fromStation: station, toStation: next });
      addEdge(`${line.id}::${next}`, `${line.id}::${station}`, reverse, 'ride', { lineId: line.id, fromStation: next, toStation: station });
    });
  });

  Object.entries(stationToLines).forEach(([station, lineIds]) => {
    for (let i = 0; i < lineIds.length; i++) {
      for (let j = i + 1; j < lineIds.length; j++) {
        const firstCoord = OFFICIAL_GEO_COORDS[lineIds[i]]?.[station];
        const secondCoord = OFFICIAL_GEO_COORDS[lineIds[j]]?.[station];
        if (firstCoord && secondCoord && haversineKm(firstCoord, secondCoord) > 0.3) continue;
        const from = `${lineIds[i]}::${station}`;
        const to = `${lineIds[j]}::${station}`;
        addEdge(from, to, 4, 'transfer', { fromLine: lineIds[i], toLine: lineIds[j], transferFrom: station });
        addEdge(to, from, 4, 'transfer', { fromLine: lineIds[j], toLine: lineIds[i], transferFrom: station });
      }
    }
  });

  WALKING_TRANSFERS.forEach(([a, b]) => {
    [[a, b], [b, a]].forEach(([from, to]) => {
      if (!adj[from] || !adj[to]) return;
      addEdge(from, to, 9, 'transfer', {
        fromLine: from.split('::')[0],
        toLine: to.split('::')[0],
        transferFrom: from.split('::')[1],
        walking: true
      });
    });
  });

  GRAPH_CACHE.adj = adj;
  GRAPH_CACHE.stationToLines = stationToLines;
  return GRAPH_CACHE;
}

buildMetroGraph();

function buildMetroRoute(path, exactMinutes) {
  const legs = [];
  let transfers = 0;
  const addLeg = (lineId, station, transferMinutes = 0, transferFrom = '') => {
    const leg = {
      lineId, lineName: LINES[lineId]?.name || lineId,
      from: station, to: station, stations: [station],
      durationMinutes: 0, edgeCount: 0, transferMinutes, transferFrom
    };
    legs.push(leg);
    return leg;
  };
  for (const edge of path.edges) {
    const [fromLine, fromStation] = edge.from.split('::');
    const [toLine, toStation] = edge.to.split('::');
    if (!legs.length) addLeg(fromLine, fromStation);
    if (edge.kind === 'transfer') {
      transfers++;
      addLeg(toLine, toStation, edge.cost, edge.transferFrom || fromStation);
    } else {
      let leg = legs[legs.length - 1];
      if (leg.lineId !== fromLine) leg = addLeg(fromLine, fromStation);
      leg.to = toStation;
      leg.stations.push(toStation);
      leg.durationMinutes += edge.cost;
      leg.edgeCount++;
    }
  }

  return {
    minutes: Math.round(exactMinutes),
    exactMinutes,
    transfers,
    totalStops: legs.reduce((total, leg) => total + (leg.edgeCount || 0), 0),
    legs
  };
}

function findShortestRoute(fromStation, toStation, criterion = 'fastest') {
  const sources = GRAPH_CACHE.stationToLines[fromStation] || [];
  const targets = new Set((GRAPH_CACHE.stationToLines[toStation] || []).map(id => `${id}::${toStation}`));
  if (!sources.length || !targets.size || fromStation === toStation) return null;

  const best = new Map();
  const queue = sources.map(lineId => {
    const node = `${lineId}::${fromStation}`;
    const item = { node, minutes: 0, transfers: 0, edges: [] };
    best.set(node, [0, 0]);
    return item;
  });
  const compare = criterion === 'least_transfer'
    ? (a, b) => a.transfers - b.transfers || a.minutes - b.minutes
    : (a, b) => a.minutes - b.minutes || a.transfers - b.transfers;
  let found = null;

  while (queue.length) {
    queue.sort(compare);
    const current = queue.shift();
    const bestScore = best.get(current.node);
    if (!bestScore || bestScore[0] !== current.minutes || bestScore[1] !== current.transfers) continue;
    if (targets.has(current.node)) {
      found = current;
      break;
    }
    for (const edge of GRAPH_CACHE.adj[current.node] || []) {
      const candidate = {
        node: edge.to,
        minutes: current.minutes + edge.cost,
        transfers: current.transfers + (edge.kind === 'transfer' ? 1 : 0),
        edges: [...current.edges, { ...edge, from: current.node }]
      };
      const old = best.get(candidate.node);
      if (!old || compare(candidate, { minutes: old[0], transfers: old[1] }) < 0) {
        best.set(candidate.node, [candidate.minutes, candidate.transfers]);
        queue.push(candidate);
      }
    }
  }
  return found ? buildMetroRoute(found, found.minutes) : null;
}

function legDurationMinutes(leg) {
  return leg.durationMinutes;
}

const state = { fromStation: '', toStation: '', lastRoute: null, criterion: 'fastest' };

function routeCoordinateList(route) {
  return route.legs.flatMap(leg => {
    const line = LINES[leg.lineId];
    return line ? leg.stations.map(station => stationCoordForLine(station, leg.lineId)) : [];
  }).filter(Boolean);
}

function metroHtmlEsc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function metroLineLabel(lineId) {
  return lineId === 'MR' ? 'B1' : lineId;
}

function metroStationLabel(station) {
  return String(station).replace(/\(MR\)/g, '(B1)');
}

function metroLineBadge(lineId) {
  const line = LINES[lineId] || INFO_LINES[lineId];
  const darkText = lineId === 'M9' || lineId === 'M12';
  return `<span class="metro-line-pill${darkText ? ' metro-line-pill-dark' : ''}" style="--line-color:${line.color}">${metroHtmlEsc(metroLineLabel(lineId))}</span>`;
}

function renderLeafletOverlays() {
  if (typeof L === 'undefined') return;
  const mapGroups = [globalThis.linesGrp, globalThis.routeGrp, globalThis.stationsGrp, globalThis.pinsGrp];
  mapGroups.forEach(group => group && group.clearLayers());
  if (!state.lastRoute) return;
  const routeLayer = globalThis.routeGrp;
  const pinLayer = globalThis.pinsGrp;
  if (!routeLayer || !pinLayer) return;
  const coords = routeCoordinateList(state.lastRoute);
  state.lastRoute.legs.forEach(leg => {
    const points = leg.stations.map(station => stationCoordForLine(station, leg.lineId)).filter(Boolean);
    if (points.length < 2) return;
    L.polyline(points, { color: '#fff', weight: 9, opacity: 0.65 }).addTo(routeLayer);
    L.polyline(points, { color: LINES[leg.lineId]?.color || '#4ea1ff', weight: 5 }).addTo(routeLayer);
  });
  const endpoint = (point, letter) => L.marker(point, {
    icon: L.divIcon({ className: 'metro-pin', html: `<span class=\"pin-${letter.toLowerCase()}\">${letter}</span>` })
  }).addTo(pinLayer);
  if (coords.length) {
    endpoint(coords[0], 'A');
    endpoint(coords[coords.length - 1], 'B');
  }
}

function renderRoute() {
  const box = typeof document !== 'undefined' && document.getElementById('routeResult');
  const note = typeof document !== 'undefined' && document.getElementById('routeTimeNote');
  if (!box) return;
  const route = findShortestRoute(state.fromStation, state.toStation, state.criterion);
  state.lastRoute = route;
  if (!route) {
    box.innerHTML = '<div class="metro-empty">Farklı başlangıç ve varış durakları seçin veya başka bir rota deneyin.</div>';
    if (note) note.textContent = '';
    renderLeafletOverlays();
    return;
  }
  const legs = route.legs.map((leg, index) => {
    const transfer = leg.transferMinutes
      ? `<span class="metro-transfer">${Math.round(leg.transferMinutes)} dk aktarma</span>`
      : '';
    return `<div class="metro-leg">
      <span class="metro-leg-icon">${index + 1}</span>
      <div><strong>${metroHtmlEsc(leg.lineName || metroLineLabel(leg.lineId))}</strong><small>${metroHtmlEsc(metroStationLabel(leg.from || ''))} → ${metroHtmlEsc(metroStationLabel(leg.to || ''))}</small>${transfer}</div>
      <b>${Math.round(leg.durationMinutes)} dk</b>
    </div>`;
  }).join('');
  box.innerHTML = `<div class="metro-route-summary">
    <div><small>TAHMİNİ SÜRE</small><strong>${route.minutes} dk</strong></div>
    <div><small>AKTARMA</small><strong>${route.transfers}</strong></div>
    <div><small>GÜZERGAH</small><strong class="metro-route-lines">${route.legs.map(leg => metroLineBadge(leg.lineId)).join(' → ')}</strong></div>
  </div><div class="metro-journey">${legs}</div>`;
  if (note) note.textContent = 'Metro ve Metrobüs süreleri tahminidir; sefer bekleme süreleri dahil değildir.';
  if (typeof recordRecentSearch === 'function') recordRecentSearch(state.fromStation, state.toStation);
  renderLeafletOverlays();
}

if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
  /* VM tests can inspect the route engine without a browser DOM. */
} else {

function temaDegistir() {
  const aktif = document.documentElement.getAttribute('data-theme') || 'dark';
  const yeni = aktif === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', yeni);
  try { localStorage.setItem('kactakalkar_tema', yeni); } catch (e) {}
}

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function')
      e.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  children.flat().forEach(c => {
    if (c == null || c === false) return;
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  });
  return e;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

function elSvg(tag, attrs = {}, ...children) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    e.setAttribute(k, String(v));
  }
  children.flat().forEach(c => {
    if (c === null || c === undefined || c === false) return;
    e.append(c.nodeType ? c : document.createTextNode(String(c)));
  });
  return e;
}

async function api(path) {
  const r = await fetch(path);
  if (!r.ok) {
    let m = `HTTP ${r.status}`;
    try { const j = await r.json(); if (j && j.error) m = j.error; } catch {}
    throw new Error(m);
  }
  return r.json();
}

const loader = () => el('div', { class: 'info' }, el('span', { class: 'loader' }), 'Yükleniyor...');
const hata   = msg => el('div', { class: 'error' }, msg);
const info   = msg => el('div', { class: 'info' }, msg);

function _htmlEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function _pad(n) { return String(n).padStart(2, '0'); }

function _durakFavoriler() {
  try { return JSON.parse(localStorage.getItem('kactakalkar_durak_fav') || '[]'); }
  catch { return []; }
}

function _hatFavoriler() {
  try { return JSON.parse(localStorage.getItem('kactakalkar_hat_fav') || '[]'); }
  catch { return []; }
}

function _gecmisKaydet(tur, veri) {
  const key = 'kactakalkar_gecmis';
  let gecmis = [];
  try { gecmis = JSON.parse(localStorage.getItem(key) || '[]'); } catch {}

  if (tur === 'rota') {
    gecmis = gecmis.filter(x => !(x.tur === tur && JSON.stringify(x.veri) === JSON.stringify(veri)));
    gecmis.unshift({ tur, veri, zaman: Date.now() });
    try { localStorage.setItem(key, JSON.stringify(gecmis.slice(0, 20))); } catch {}
    return;
  }

  const kod = String(veri.kod || '');
  let birlesenVeri = veri;
  const eskiKayit = gecmis.find(x => x.tur === tur && String(x.veri?.kod || '') === kod);
  if (eskiKayit) birlesenVeri = { ...eskiKayit.veri, ...veri };
  gecmis = gecmis.filter(x => {
    if (x.tur !== tur) return true;
    const eskiKod = String(x.veri?.kod || '');
    return eskiKod !== kod;
  });
  gecmis.unshift({ tur, veri: birlesenVeri, zaman: Date.now() });
  try { localStorage.setItem(key, JSON.stringify(gecmis.slice(0, 20))); } catch {}
}

function _gecmisListe() {
  try { return JSON.parse(localStorage.getItem('kactakalkar_gecmis') || '[]'); }
  catch { return []; }
}

function _gecmisTuruGetir(tur) {
  const seen = new Set();
  return _gecmisListe().filter(x => {
    if (x.tur !== tur) return false;
    const anahtar = tur === 'hat'
      ? String(x.veri?.kod || '')
      : String(x.veri?.kod || '');
    if (!anahtar || seen.has(anahtar)) return false;
    seen.add(anahtar);
    return true;
  }).slice(0, 8);
}

function _bildirimDuraklari() {
  try { return JSON.parse(localStorage.getItem('kactakalkar_bildirim_durak') || '[]'); }
  catch { return []; }
}

function _yaklasanBildirimKontrol(kod, varislar) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const hedef = (varislar || []).filter(x => Number(x.dakika) > 0 && Number(x.dakika) <= 5);
  hedef.forEach(x => {
    const anahtar = `bildirim:${kod}:${x.hatkodu}:${x.kapino}:${x.dakika}`;
    try {
      if (sessionStorage.getItem(anahtar)) return;
      sessionStorage.setItem(anahtar, '1');
    } catch {}
    const durak = _bildirimDuraklari().find(d => String(d.kod) === String(kod));
    if (!durak) return;
    new Notification(`${x.hatkodu} hattı yaklaşıyor`, {
      body: `${durak.ad || kod} durağına tahminen ${x.dakika} dakika kaldı.`,
      icon: '/icon.svg',
      tag: `kactakalkar-${kod}-${x.hatkodu}`
    });
  });
}

function _sonKullanimlariYukle() {
  const kapsayici = $('#yolculukGecmis');
  if (!kapsayici) return;
  kapsayici.innerHTML = '';

  const favHatlar = _hatFavoriler();
  const favDuraklar = _durakFavoriler();
  const gecmis = _gecmisListe();

  const ust = el('div', { class: 'card' },
    el('h2', {}, 'Favoriler'),
    el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' },
      ...[
        ...favHatlar.map(f => el('button', { class: 'chip', type: 'button', onclick: () => { bolumGoster('hat'); $('#hatKod').value = f.kod; hatSorgula(); } }, `🚌 ${f.kod}`)),
        ...favDuraklar.map(f => el('button', { class: 'chip', type: 'button', onclick: () => _durakDetayGoster(f.kod, f.ad) }, `🚏 ${f.ad || f.kod}`))
      ]
    )
  );
  if (!favHatlar.length && !favDuraklar.length) {
    ust.append(el('div', { class: 'dim2', style: 'margin-top:8px' }, 'Henüz favori hat veya durak eklenmedi.'));
  }

  const son = el('div', { class: 'card' }, el('h2', {}, 'Son Kullanılanlar'));
  if (!gecmis.length) {
    son.append(el('div', { class: 'dim2' }, 'Henüz arama veya rota geçmişi yok.'));
  } else {
    gecmis.slice(0, 8).forEach(x => {
      let metin = '';
      let tikla = null;
      if (x.tur === 'hat') {
        metin = `Hat: ${x.veri.kod}${x.veri.ad ? ' · ' + x.veri.ad : ''}`;
        tikla = () => { bolumGoster('hat'); $('#hatKod').value = x.veri.kod; hatSorgula(); };
      } else if (x.tur === 'durak') {
        metin = `Durak: ${x.veri.ad || x.veri.kod}`;
        tikla = () => _durakDetayGoster(x.veri.kod, x.veri.ad);
      } else if (x.tur === 'rota') {
        metin = `Rota: ${x.veri.baslangic} → ${x.veri.bitis}`;
        tikla = () => {
          bolumGoster('rota');
          $('#rotaBaslangic').value = x.veri.baslangic;
          $('#rotaBitis').value = x.veri.bitis;
          $('#rotaBtn').click();
        };
      }
      if (metin) {
        son.append(el('button', {
          class: 'chip',
          type: 'button',
          style: 'margin:4px 6px 4px 0',
          onclick: tikla
        }, metin));
      }
    });
  }

  kapsayici.append(ust, son);
}

function _date2ymd(s) { return s ? s.replace(/-/g, '') : ''; }
function _bugunDate() {
  const d = new Date();
  return `${d.getFullYear()}-${_pad(d.getMonth()+1)}-${_pad(d.getDate())}`;
}
function _gunOnceDate(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return `${d.getFullYear()}-${_pad(d.getMonth()+1)}-${_pad(d.getDate())}`;
}

function yonTuret(guzergahkodu, iettYon) {
  const explicit = String(iettYon || '').trim();
  const genericDirections = ['GİDİŞ', 'GİDİŞ →', 'DÖNÜŞ', 'DÖNÜŞ ←'];
  if (explicit && !genericDirections.includes(explicit.toLocaleUpperCase('tr-TR'))) return explicit;
  const g = String(guzergahkodu || '').toUpperCase();
  if (g.includes('_G_') || g.includes('_G_D') || g.endsWith('_G_D0')) return 'Gidiş →';
  if (g.includes('_D_') || g.includes('_D_D') || g.endsWith('_D_D0')) return 'Dönüş ←';
  return explicit || 'Yön bilgisi yok';
}

const BASLIKLAR = {
  yolculuk: 'Yolculuk',
  metro:    'Metro',
  durak:   'Durak Sorgulama',
  rota:    'Rota Oluştur',
  hat:     'Hat Detayı',
  filo:    'Canlı Filo',
  arac:    'Araç Sorgulama',
  duyuru:  'Duyurular',
  arsiv:   'Sefer Arşivi',
  populer: 'Popüler Hatlar',
  ai:      'AI Asistan',
  yakin:   'Yakınımdaki Duraklar',
  metrobus: 'Metrobüs'
};

let duyuruLoaded = false;
let _aktifTab = 'home';
let _oncekiTab = null;
let _metroAltEkran = 'menu';

function metroMenuAc() {
  _metroAltEkran = 'menu';
  document.getElementById('metroMenu').classList.remove('gizli');
  document.getElementById('metroRoutePanel').classList.add('gizli');
  document.getElementById('metroFeature').classList.add('gizli');
  document.getElementById('sayfaBaslik').textContent = 'Metro';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function _bilgiModal(baslik, mesaj) {
  const arka = el('div', { class: 'modal-arka' });
  const kapatBtn = el('button', { class: 'modal-kapat', type: 'button', 'aria-label': 'Kapat' }, '×');
  const tamam = el('button', { type: 'button', class: 'chip', style: 'margin-top:14px;padding:10px 22px;font-weight:700;' }, 'Tamam');
  const kutu = el('div', { class: 'modal-kutu', style: 'max-width:420px;' },
    el('div', { class: 'modal-head' },
      el('div', { class: 'modal-baslik' }, baslik),
      kapatBtn
    ),
    el('div', { class: 'modal-body' },
      el('div', { class: 'dim2', style: 'line-height:1.6;font-size:14px;' }, mesaj),
      tamam
    )
  );
  arka.append(kutu);
  document.body.append(arka);
  const kapat = () => { arka.remove(); document.removeEventListener('keydown', esc); };
  const esc = (e) => { if (e.key === 'Escape') kapat(); };
  kapatBtn.addEventListener('click', kapat);
  tamam.addEventListener('click', kapat);
  arka.addEventListener('click', (e) => { if (e.target === arka) kapat(); });
  document.addEventListener('keydown', esc);
}

const _TEMIZLENECEK_KAPLAR = [
  'durakDetayIcerik', 'durakSonuc', 'hatSonuc', 'filoSonuc',
  'aracSonuc', 'arsivSonuc', 'populerSonuc', 'rotaSonuc'
];
const _TEMIZLENECEK_GIRISLER = ['durakKod', 'hatKod', 'filoKod', 'aracKod', 'rotaBaslangic', 'rotaBitis'];

function _icerikTemizle() {
  for (const id of _TEMIZLENECEK_KAPLAR) {
    const kutu = document.getElementById(id);
    if (kutu) kutu.innerHTML = '';
  }
  for (const id of _TEMIZLENECEK_GIRISLER) {
    const girdi = document.getElementById(id);
    if (girdi) girdi.value = '';
  }
  const dropdown = document.getElementById('hatDropdown');
  if (dropdown) dropdown.style.display = 'none';
}

document.addEventListener('click', (e) => {
  const logo = e.target.closest && e.target.closest('#brandLogo');
  if (!logo) return;
  e.preventDefault();
  location.reload();
});

function anaSayfaGoster() {
  _icerikTemizle();
  $('#home-screen').classList.remove('gizli');
  $('#icerik').classList.add('gizli');
  $('#geriBtn').classList.remove('aktif');
  $('#sayfaBaslik').classList.remove('aktif');
  $('#brandLogo').style.display = 'flex';
  
  const nav = $('#bottomNav');
  if (nav) nav.style.display = 'flex';
  
  $$('#bottomNav .nav-item').forEach(n =>
    n.classList.toggle('active', n.dataset.tab === 'home'));
  _aktifTab = 'home';
  window.dispatchEvent(new CustomEvent('kactakalkar:tab-change', { detail: 'home' }));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function bolumGoster(tab) {
  if (!tab || tab === 'home') return anaSayfaGoster();

  const nativeKabuk = Boolean(window.__kactaNativeApp) ||
    (new URLSearchParams(location.search).has('native') && window.innerWidth < 900);
  const mobilPwa = Boolean(window.__kactaNativeApp) ||
    window.matchMedia('(max-width: 850px)').matches ||
    window.matchMedia('(display-mode: standalone)').matches;
  if (tab === 'populer' && !nativeKabuk && !mobilPwa) return;

  if (tab !== 'durak-detay') {
    if (window._durakRefreshTimer) {
      clearInterval(window._durakRefreshTimer);
      window._durakRefreshTimer = null;
    }
    if (window._durakRefreshAbort) {
      window._durakRefreshAbort.abort();
      window._durakRefreshAbort = null;
    }
  }
  
  if (tab !== 'arac') {
    if (window._aracRefreshTimer) {
      clearInterval(window._aracRefreshTimer);
      window._aracRefreshTimer = null;
    }
  }

  $('#home-screen').classList.add('gizli');
  $('#icerik').classList.remove('gizli');
  $('#geriBtn').classList.add('aktif');
  $('#sayfaBaslik').classList.add('aktif');
  $('#sayfaBaslik').textContent = BASLIKLAR[tab] || tab;
  $('#brandLogo').style.display = 'flex';

  const nav = $('#bottomNav');
  if(nav) nav.style.display = 'flex'; 

  $$('#icerik > section').forEach(s => s.classList.add('gizli'));
  const sec = $('#tab-' + tab);
  if (sec) sec.classList.remove('gizli');

  $$('#bottomNav .nav-item').forEach(n =>
    n.classList.toggle('active', n.dataset.tab === tab));

  if (tab === 'duyuru' && !duyuruLoaded) { duyuruLoaded = true; duyuruYukle(); }
  if (tab === 'arsiv'   && !$('#arsivTarih').value)   $('#arsivTarih').value = _bugunDate();
  if (tab === 'populer' && !$('#populerTarih').value) $('#populerTarih').value = _gunOnceDate(1);
  
  if (tab === 'ai' && !AI_STATE.durumKontrol) {
    AI_STATE.durumKontrol = true;
    aiDurumKontrol();
  }

  if (tab === 'arac' && !$('#aracSonuc').dataset.rnInit) {
    $('#aracSonuc').dataset.rnInit = '1';
    _aracEkraniKur();
  }

  if (tab === 'yolculuk') _sonKullanimlariYukle();
  if (tab === 'metrobus') metrobusArayuzuKur();
  if (tab === 'metro') {
    metroArayuzunuKur();
    metroMenuAc();
  }

  _aktifTab = tab;
  _oncekiTab = null;
  window.dispatchEvent(new CustomEvent('kactakalkar:tab-change', { detail: tab }));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$$('#bottomNav .nav-item').forEach(n => {
  n.addEventListener('click', () => bolumGoster(n.dataset.tab));
});

const _YAKINDA_OZELLIKLER = {
  populer: 'Günlük En Çok Kullanılan Hatlar'
};

$$('#menuGrid .menu-card, #tab-yolculuk .menu-card').forEach(c => {
  const ozellikAdi = _YAKINDA_OZELLIKLER[c.dataset.git];
  if (ozellikAdi) {
    c.classList.add('kilitli');
    c.setAttribute('aria-disabled', 'true');
    c.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      _bilgiModal(ozellikAdi, `${ozellikAdi} çok yakında hizmete girecek. Şimdilik durak, hat ve canlı filo sorgularını kullanabilirsin.`);
    });
    return;
  }
  c.addEventListener('click', () => bolumGoster(c.dataset.git));
  if (c.dataset.git === 'metro' || c.dataset.git === 'metrobus' || c.dataset.git === 'yakin') {
    c.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        c.click();
      }
    });
  }
});

$('#geriBtn').addEventListener('click', () => {
  if (_aktifTab === 'metro' && _metroAltEkran !== 'menu') return metroMenuAc();
  if (_aktifTab === 'durak-detay') {
    const hedef = _oncekiTab || 'durak';
    _oncekiTab = null;
    if (hedef === 'home') return anaSayfaGoster();
    return bolumGoster(hedef);
  }
  anaSayfaGoster();
});

document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') {
    if (_aktifTab === 'durak-detay' || (_aktifTab === 'metro' && _metroAltEkran !== 'menu')) return $('#geriBtn').click();
    anaSayfaGoster();
  }
  const km = { '1':'durak', '2':'hat', '3':'filo', '4':'arac', '5':'duyuru', '6':'arsiv', '7':'populer', '8':'ai', '9':'rota' };
  if (km[e.key]) bolumGoster(km[e.key]);
});

$('#durakBtn').addEventListener('click', durakSorgula);
$('#durakKod').addEventListener('keydown', e => {
  if (e.key === 'Enter' && (!$('#durakDropdown') || $('#durakDropdown').style.display !== 'block')) {
    durakSorgula();
  }
});
$('#hatKod').addEventListener('keydown',   e => { if (e.key === 'Enter' && $('#hatDropdown').style.display !== 'block') hatSorgula(); });
$('#filoKod').addEventListener('keydown',  e => { if (e.key === 'Enter') filoGetir(); });

function _konumHataMesaji(hata) {
  if (!hata) return 'Konum alınamadı.';
  if (hata.code === 'secure-context') {
    return 'Konum özelliği için HTTPS bağlantısı veya localhost gerekir.';
  }
  if (hata.code === 'unsupported') {
    return 'Bu tarayıcı konum özelliğini desteklemiyor.';
  }
  if (hata.code === 'invalid') {
    return 'Cihaz geçerli bir konum bilgisi döndürmedi.';
  }
  if (hata.code === 1) {
    return 'Konum izni verilmedi. Tarayıcı ayarlarından bu site için konum iznini açıp tekrar deneyin.';
  }
  if (hata.code === 2) {
    return 'Cihazdan konum bilgisi alınamadı. GPS/mod konumunu açıp tekrar deneyin.';
  }
  if (hata.code === 3) {
    return 'Konum alma işlemi zaman aşımına uğradı. Açık havada veya daha iyi sinyal alan bir yerde tekrar deneyin.';
  }
  return hata.message || 'Konum alınamadı.';
}

function _konumAl(options = {}) {
  return new Promise((resolve, reject) => {
    if (!window.isSecureContext) {
      reject(Object.assign(new Error('Güvenli bağlantı gerekiyor.'), { code: 'secure-context' }));
      return;
    }
    if (!navigator.geolocation) {
      reject(Object.assign(new Error('Konum desteği yok.'), { code: 'unsupported' }));
      return;
    }

    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude, accuracy } = position.coords;
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
          latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
        reject(Object.assign(new Error('Geçersiz koordinat.'), { code: 'invalid' }));
        return;
      }
      resolve({ lat: latitude, lng: longitude, accuracy });
    }, reject, {
      enableHighAccuracy: false,
      timeout: options.timeout ?? 20_000,
      maximumAge: options.maximumAge ?? 120_000
    });
  });
}

function _yakinDuraklariGetir() {
  const btn = $('#yakinBtn');
  const out = $('#yakinSonuc');
  if (!btn || !out) return;

  btn.disabled = true;
  btn.textContent = 'Konum alınıyor...';
  out.innerHTML = '';
  out.append(loader());

  (async () => {
    let position;
    try {
      position = await _konumAl();
    } catch (error) {
      out.innerHTML = '';
      out.append(hata(_konumHataMesaji(error)));
      btn.disabled = false;
      btn.textContent = '🔄 Konumu Tekrar Kullan';
      return;
    }

    try {
      const r = await fetch(`/api/durak/yakin?lat=${encodeURIComponent(position.lat)}&lng=${encodeURIComponent(position.lng)}`, {
        cache: 'no-store'
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      if (!Array.isArray(j.duraklar)) throw new Error('Durak verisi geçersiz.');
      if (j.sebep) throw new Error(j.sebep);
      const duraklar = j.duraklar;

      out.innerHTML = '';
      if (!duraklar.length) {
        out.append(info('600 metre çevrinde durak bulunamadı.'));
      } else {
        out.append(el('div', { class: 'dim2', style: 'margin-bottom:10px' },
          `${duraklar.length} yakın durak bulundu · En yakın: ${duraklar[0].mesafe_m} m`));
        duraklar.forEach(d => {
          const mesafe = d.mesafe_m == null ? NaN : Number(d.mesafe_m);
          const kart = el('button', {
            type: 'button',
            class: 'yakin-durak-kart',
            onclick: () => _durakDetayGoster(d.kod, d.ad)
          },
            el('span', {}, el('b', {}, d.ad || d.kod),
              el('small', {}, `${d.kod}${d.ilce ? ' · ' + d.ilce : ''}`)),
            Number.isFinite(mesafe) ? el('strong', {}, `${mesafe} m`) : ''
          );
          out.append(kart);
        });
      }
    } catch (error) {
      out.innerHTML = '';
      out.append(hata('Yakındaki duraklar alınamadı: ' + error.message));
    } finally {
      btn.disabled = false;
      btn.textContent = '🔄 Konumu Tekrar Kullan';
    }
  })();
}

const _yakinBtn = $('#yakinBtn');
if (_yakinBtn) _yakinBtn.addEventListener('click', _yakinDuraklariGetir);

async function durakSorgula() {
  const girdi = $('#durakKod').value.trim();
  if (!girdi) return;

  let kod = girdi;
  let aramaAdi = '';

  if (!/^\d{4,}$/.test(girdi)) {
    $('#durakBtn').disabled = true;
    try {
      const r = await fetch(`/api/durak-ara/${encodeURIComponent(girdi)}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      const liste = j.sonuclar || [];
      if (!liste.length) {
        alert(`"${girdi}" için durak bulunamadı.\n\nFarklı bir kelime deneyin veya durak kodunu yazın.`);
        return;
      }
      const upGirdi = girdi.toLocaleUpperCase('tr-TR');
      const tam = liste.find(x => x.ad && x.ad.toLocaleUpperCase('tr-TR') === upGirdi);
      const secilen = tam || liste[0];
      kod = secilen.kod;
      aramaAdi = secilen.ad || girdi;
      $('#durakKod').value = kod;
    } catch (e) {
      alert('Durak arama hatası: ' + e.message);
      return;
    } finally {
      $('#durakBtn').disabled = false;
    }
  }

  await _durakDetayGoster(kod, aramaAdi);
}

async function _durakDetayGoster(kod, ad) {
  _oncekiTab = _aktifTab || 'hat';
  _gecmisKaydet('durak', ad ? { kod, ad } : { kod });

  if (window._durakRefreshTimer) {
    clearInterval(window._durakRefreshTimer);
    window._durakRefreshTimer = null;
  }
  if (window._durakRefreshAbort) {
    window._durakRefreshAbort.abort();
    window._durakRefreshAbort = null;
  }

  $('#home-screen').classList.add('gizli');
  $('#icerik').classList.remove('gizli');
  $$('#icerik > section').forEach(s => s.classList.add('gizli'));
  $('#tab-durak-detay').classList.remove('gizli');
  $('#geriBtn').classList.add('aktif');
  $('#sayfaBaslik').classList.add('aktif');
  $('#sayfaBaslik').textContent = 'Durak';
  $('#brandLogo').style.display = 'flex';

  $$('#bottomNav .nav-item').forEach(n => n.classList.toggle('active', n.dataset.tab === 'durak'));

  _aktifTab = 'durak-detay';

  const out = $('#durakDetayIcerik');
  out.innerHTML = '';
  out.append(loader());
  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    const [infoR, hatR, duyR] = await Promise.allSettled([
      api(`/api/durak/${kod}`),
      api(`/api/durak/${kod}/hatlar`),
      api(`/api/durak/${kod}/duyurular`),
    ]);
    const info_     = infoR.status === 'fulfilled' ? infoR.value : null;
    const hatlar    = hatR.status  === 'fulfilled' ? hatR.value  : [];
    const duyurular = duyR.status  === 'fulfilled' ? duyR.value  : null;

    let varis = { varislar: [] };
    try {
      const r = await fetch(`/api/durak/${kod}/varislar`);
      if (r.ok) {
        const arr = await r.json();
        if (arr && Array.isArray(arr.varislar)) {
          varis.varislar = arr.varislar;
        }
      }
    } catch (e) {}

    out.innerHTML = '';
    const i = Array.isArray(info_) ? info_[0] : info_;
    const durakAd = (i && i.SDURAKADI) || ad || 'Durak';
    if (durakAd && durakAd !== 'Durak') {
      _gecmisKaydet('durak', { kod, ad: durakAd });
      _sonKullanimlariYukle();
    }
    const durakYon = (i && i.SYON) || '';
    const durakIlce = (i && i.ILCEADI) || '';

    const favoriMi = _durakFavoriler().some(f => String(f.kod) === String(kod));
    out.append(el('div', { class: 'durak-detay-hero' },
      el('h1', { class: 'durak-detay-baslik' }, durakAd),
      (durakYon || durakIlce) && el('div', { class: 'durak-detay-yon' },
        durakYon && `${durakYon} yönü`,
        durakIlce && el('span', { class: 'dim' }, ` · ${durakIlce}`)
      ),
      el('div', { class: 'durak-detay-butonlar' },
        el('button', { onclick: () => _durakDetayGoster(kod, durakAd), type: 'button' }, '🔄 Yenile'),
        el('button', {
          type: 'button',
          onclick: (e) => {
            const list = _durakFavoriler();
            const mevcut = list.some(f => String(f.kod) === String(kod));
            const yeni = list.filter(f => String(f.kod) !== String(kod));
            if (!mevcut) yeni.push({ kod, ad: durakAd, yon: durakYon || '' });
            try { localStorage.setItem('kactakalkar_durak_fav', JSON.stringify(yeni)); } catch {}
            e.currentTarget.textContent = mevcut ? '☆ Favori' : '★ Favori';
          },
        }, favoriMi ? '★ Favori' : '☆ Favori'),
        el('button', {
          type: 'button',
          onclick: async (e) => {
            if (!('Notification' in window)) {
              alert('Bu tarayıcı bildirimleri desteklemiyor.');
              return;
            }
            let izin = Notification.permission;
            if (izin === 'default') izin = await Notification.requestPermission();
            if (izin !== 'granted') {
              alert('Bildirim izni verilmedi.');
              return;
            }
            const list = _bildirimDuraklari();
            const aktif = list.some(x => String(x.kod) === String(kod));
            const yeni = list.filter(x => String(x.kod) !== String(kod));
            if (!aktif) yeni.push({ kod, ad: durakAd });
            try { localStorage.setItem('kactakalkar_bildirim_durak', JSON.stringify(yeni)); } catch {}
            e.currentTarget.textContent = aktif ? '🔕 Bildirim' : '🔔 Bildirim Açık';
          }
        }, _bildirimDuraklari().some(x => String(x.kod) === String(kod)) ? '🔔 Bildirim Açık' : '🔕 Bildirim'),
        el('button', { type: 'button', onclick: () => _durakDuyurulariModalGoster(durakAd, duyurular) }, '📢 Duyuru'),
        el('button', { type: 'button', onclick: () => {
          const url = `https://iett.istanbul/StationDetail?dkod=${kod}`;
          if (navigator.clipboard) { navigator.clipboard.writeText(url); alert('Bağlantı kopyalandı'); }
          else alert(url);
        }}, '🔗 Paylaş')
      )
    ));

    const aktif = (varis.varislar || []).filter(x => x.dakika > 0);
    _yaklasanBildirimKontrol(kod, varis.varislar);
    out.append(el('div', { class: 'otobus-bolum-baslik' },
      `Yaklaşan Otobüsler${aktif.length ? ' (' + aktif.length + ')' : ''}`));

    out.append(el('div', {
      class: 'dim2',
      style: 'font-size:11px;margin-bottom:12px;text-align:right',
      id: 'durakSonGuncelleme',
    }, `Son güncelleme: ${new Date().toLocaleTimeString('tr-TR')}`));

    if (aktif.length) {
      aktif.slice(0, 30).forEach(x => out.append(_otobusKart(x)));
    } else {
      out.append(el('div', { class: 'durak-bos-mesaj' },
        el('span', { class: 'ic-buyuk' }, '🚏'),
        'Şu an durağa yaklaşan otobüs yok.'));
    }

    if (Array.isArray(hatlar) && hatlar.length) {
      out.append(el('div', { class: 'otobus-bolum-baslik', style: 'margin-top:28px' },
        `Bu Durağa Gelen Hatlar (${hatlar.length})`));
      const t = el('table');
      t.append(el('thead', {}, el('tr', {},
        el('th', { style: 'width:80px' }, 'Hat'),
        el('th', {}, 'Ad / Yön'))));
      const tb = el('tbody');
      hatlar.forEach(h => {
        const tr = el('tr', { style: 'cursor:pointer' },
          el('td', {}, el('b', { style: 'color:var(--accent)' }, h.hat)),
          el('td', { class: 'dim' }, h.ad || h.yon || '')
        );
        tr.addEventListener('click', () => {
          _oncekiTab = 'durak-detay';
          bolumGoster('hat');
          $('#hatKod').value = h.hat;
          hatSorgula();
        });
        tb.append(tr);
      });
      t.append(tb);
      out.append(el('div', { class: 'card' }, t));
    }

  } catch (e) {
    out.innerHTML = '';
    out.append(hata(e.message));
  }

  const _aktifKod = kod;
  window._durakRefreshAbort = new AbortController();

  window._durakRefreshTimer = setInterval(async () => {
    if (_aktifTab !== 'durak-detay') {
      clearInterval(window._durakRefreshTimer);
      window._durakRefreshTimer = null;
      return;
    }
    try {
      const r = await fetch(`/api/durak/${_aktifKod}/varislar`);
      if (!r.ok) return;
      const arr = await r.json();
      if (arr && Array.isArray(arr.varislar)) {
        _yaklasanOtobuslerGuncelle(out, arr.varislar);
        _yaklasanBildirimKontrol(_aktifKod, arr.varislar);
      }
    } catch (e) {}
  }, 60000);
}

function _durakDuyurulariModalGoster(durakAd, duyurularObj) {
  const duyListe = (duyurularObj && Array.isArray(duyurularObj.duyurular)) ? duyurularObj.duyurular : [];
  
  const arka = el('div', { class: 'modal-arka' });
  const kapatBtn = el('button', { class: 'modal-kapat', type: 'button' }, '×');
  
  const govde = el('div', { class: 'modal-body' });
  
  if (!duyListe.length) {
    govde.append(el('div', { class: 'durak-bos-mesaj' }, 
      el('span', { class: 'ic-buyuk' }, '📢'),
      'Bu durakla ilgili aktif duyuru bulunmuyor.'
    ));
  } else {
    const duyWrap = el('div', { class: 'durak-duyurular' });
    duyListe.forEach(d => {
      duyWrap.append(el('div', { class: 'duyuru-kart' },
        el('div', { class: 'duyuru-ust' },
          el('span', { class: 'duyuru-hat' }, d.HAT || '—'),
          d.TIP && el('span', { class: 'duyuru-tip' }, d.TIP),
          d.GUNCELLEME_SAATI && el('span', { class: 'duyuru-zaman' }, d.GUNCELLEME_SAATI)
        ),
        el('div', { class: 'duyuru-mesaj' }, d.MESAJ || '')
      ));
    });
    govde.append(duyWrap);
  }
  
  const kutu = el('div', { class: 'modal-kutu', style: 'max-width:680px;' },
    el('div', { class: 'modal-head' },
      el('div', { style: 'flex:1;min-width:0' },
        el('div', { class: 'modal-baslik' }, 'Durak Duyuruları'),
        el('div', { class: 'modal-alt' }, `${durakAd} (${duyListe.length} duyuru)`)
      ),
      kapatBtn
    ),
    govde
  );
  
  arka.append(kutu);
  document.body.append(arka);
  
  const kapat = () => {
    arka.remove();
    document.removeEventListener('keydown', escHandler);
  };
  kapatBtn.addEventListener('click', kapat);
  arka.addEventListener('click', (e) => { if (e.target === arka) kapat(); });
  
  const escHandler = (e) => { if (e.key === 'Escape') kapat(); };
  document.addEventListener('keydown', escHandler);
}

function _yaklasanOtobuslerGuncelle(kapsayici, yeniVarislar) {
  const aktif = (yeniVarislar || []).filter(x => x.dakika > 0);
  const basliklar = kapsayici.querySelectorAll('.otobus-bolum-baslik');
  let baslik = null;
  for (const b of basliklar) {
    if (b.textContent.includes('Yaklaşan Otobüsler')) { baslik = b; break; }
  }
  if (!baslik) return;

  baslik.textContent = `Yaklaşan Otobüsler${aktif.length ? ' (' + aktif.length + ')' : ''}`;

  let next = baslik.nextElementSibling;
  const silinecek = [];
  while (next && !next.classList.contains('otobus-bolum-baslik')) {
    if (next.id !== 'durakSonGuncelleme') silinecek.push(next);
    next = next.nextElementSibling;
  }
  silinecek.forEach(el => el.remove());

  const ts = kapsayici.querySelector('#durakSonGuncelleme');
  if (ts) ts.textContent = `Son güncelleme: ${new Date().toLocaleTimeString('tr-TR')}`;

  let referans = baslik;
  if (aktif.length) {
    aktif.slice(0, 30).forEach(x => {
      const kart = _otobusKart(x);
      referans.insertAdjacentElement('afterend', kart);
      referans = kart;
    });
  } else {
    const bos = el('div', { class: 'durak-bos-mesaj' }, el('span', { class: 'ic-buyuk' }, '🚏'), 'Şu an durağa yaklaşan otobüs yok.');
    referans.insertAdjacentElement('afterend', bos);
  }
}

function _otobusKart(x) {
  const dk = x.dakika || 0;
  const acil = dk <= 3;

  const ozellikler = [
    { key: 'wifi', ikon: '📶', ad: 'Wi-Fi' },
    { key: 'klima', ikon: '❄', ad: 'Klima' },
    { key: 'usb', ikon: '🔌', ad: 'USB' },
    { key: 'engelli', ikon: '♿', ad: 'Engelli' },
    { key: 'bisiklet', ikon: '🚲', ad: 'Bisiklet' },
  ];

  const ozWrap = el('div', { class: 'otobus-ozellikler' },
    ...ozellikler.map((o) => el('span', { class: 'oz ' + (x[o.key] ? 'aktif' : 'pasif'), title: o.ad }, o.ikon))
  );

  let lat = null, lon = null;
  if (x.son_konum && /[,;]/.test(x.son_konum)) {
    const p = x.son_konum.split(/[,;]/);
    if (p.length === 2) {
      let p1 = parseFloat(p[0]), p2 = parseFloat(p[1]);
      if (p1 >= 36 && p1 <= 42 && p2 >= 26 && p2 <= 45) { lat = p1; lon = p2; }
      else if (p2 >= 36 && p2 <= 42 && p1 >= 26 && p1 <= 45) { lat = p2; lon = p1; }
    }
  }

  const haritaBtn = (lat && lon) ? el('button', {
    class: 'otobus-link',
    type: 'button',
    style: 'background: none; border: none; cursor: pointer; padding: 0; font-weight: 600; color: var(--accent); text-decoration: underline;',
    onclick: () => _aracKonumModalGoster(x, lat, lon) 
  }, '📍 Haritada Göster') : el('span', { class: 'dim2', style: 'font-size: 11px;' }, 'Konum bilgisi yok');

  const aracDetay = x.marka ? `${x.marka} ${x.model || ''}`.trim() : (x.ototip || '');

  return el('div', { class: 'otobus-kart' },
    el('div', { class: 'otobus-ust' },
      el('span', { class: 'otobus-hat' }, x.hatkodu || ''),
      el('span', { class: 'otobus-ok' }, '→'),
      el('span', {}, x.saat || ''),
      el('span', { class: 'otobus-kalan' + (acil ? ' acil' : '') }, `(${dk} dk)`),
      Number(x.son_hiz) > 0 ? el('span', { class: 'otobus-hiz' }, `${x.son_hiz} km/sa`) : null
    ),
    el('div', { class: 'otobus-alt' }, x.hatadi || ''),
    el('div', { class: 'otobus-meta' },
      x.kapino ? el('span', { class: 'otobus-kapi' }, `${x.kapino}`) : null,
      (x.marka || x.model) ? el('span', { class: 'otobus-tip', style: 'font-size:12px; color:var(--fg); font-weight:600; margin-left:6px;' }, `${x.marka} ${x.model}`.trim()) : (aracDetay ? el('span', { class: 'otobus-tip', style: 'font-size:12px; color:var(--fg); margin-left:6px;' }, aracDetay) : null),
      el('span', { style: 'flex:1' }),
      ozWrap
    ),
    el('div', { class: 'otobus-actions', style: 'margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--line); display: flex; justify-content: flex-end;' },
      haritaBtn
    )
  );
}

function _aracKonumModalGoster(x, lat, lon) {
  const arka = el('div', { class: 'modal-arka' });
  const kapatBtn = el('button', { class: 'modal-kapat', type: 'button' }, '×');

  const kutuStil = 'background: var(--card2); border: 1px solid var(--line); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 4px;';
  const etiketStil = 'font-size: 10px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--dim); font-weight: 600;';
  const degerStil = 'font-size: 15px; font-weight: 700; color: var(--fg);';

  const kutu = el('div', { class: 'modal-kutu', style: 'max-width: 600px; border-radius: 20px;' },
    el('div', { class: 'modal-head', style: 'border-bottom: none; padding-bottom: 10px;' },
      el('div', { class: 'modal-baslik', style: 'color: var(--accent2); font-size: 20px; letter-spacing: 0.05em;' }, 'ÇALIŞAN ARAÇ'),
      kapatBtn
    ),
    el('div', { class: 'modal-body', style: 'padding-top: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px;' },
      el('div', { style: kutuStil },
        el('div', { style: etiketStil }, 'HAT / ARAÇ'),
        el('div', { style: degerStil }, `${x.hatkodu} (${x.kapino || '—'})`)
      ),
      el('div', { style: kutuStil },
        el('div', { style: etiketStil }, 'TAHMİNİ VARIŞ'),
        el('div', { style: degerStil + ' color: var(--accent2);' }, `${x.saat} (${x.dakika} dk)`)
      ),
      el('div', { style: kutuStil },
        el('div', { style: etiketStil }, 'OPERATÖR'),
        el('div', { style: degerStil }, x.ototip || '—')
      ),
      el('div', { style: kutuStil },
        el('div', { style: etiketStil }, 'ANLIK HIZ'),
        el('div', { style: degerStil }, `${x.son_hiz || 0} km/sa`)
      ),
      el('div', { style: kutuStil + ' grid-column: 1 / -1;' },
        el('div', { style: etiketStil }, 'YÖN / GÜZERGAH'),
        el('div', { style: degerStil }, x.hatadi || '—')
      ),
      el('div', { style: kutuStil + ' grid-column: 1 / -1; padding: 12px;' },
        el('div', { style: 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;' },
          el('div', { style: etiketStil }, 'ARAÇ KONUMU (HARİTA)'),
          el('div', { style: 'display: flex; gap: 6px;' },
            el('a', { href: `https://www.google.com/maps?q=${lat},${lon}`, target: '_blank', style: 'background: var(--card); border: 1px solid var(--line); color: var(--dim); border-radius: 6px; width: 28px; height: 28px; display: grid; place-items: center; text-decoration: none;', title: 'Google Maps' }, '↗')
          )
        ),
        el('div', { style: 'font-family: ui-monospace, monospace; font-size: 12px; color: var(--dim); margin-bottom: 8px;' }, `${lat.toFixed(5)}, ${lon.toFixed(5)}`),
        el('div', { id: 'miniHarita', style: 'height: 220px; width: 100%; border-radius: 8px; overflow: hidden; border: 1px solid var(--line); z-index: 1;' })
      )
    )
  );

  arka.append(kutu);
  document.body.append(arka);

  const kapat = () => {
    arka.remove();
    document.removeEventListener('keydown', escHandler);
  };
  kapatBtn.addEventListener('click', kapat);
  arka.addEventListener('click', (e) => { if (e.target === arka) kapat(); });
  const escHandler = (e) => { if (e.key === 'Escape') kapat(); };
  document.addEventListener('keydown', escHandler);

  let miniMap = null;
  setTimeout(() => {
    if (typeof L !== 'undefined') {
      miniMap = L.map('miniHarita', { zoomControl: true, attributionControl: false }).setView([lat, lon], 16);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(miniMap);
      
      const icon = L.divIcon({
        className: '',
        html: `<div style="background: var(--accent2); color: #fff; padding: 5px 12px; border-radius: 12px; font-weight: 800; font-size: 12.5px; white-space: nowrap; border: 2px solid #fff; box-shadow: 0 3px 10px rgba(0,0,0,.5); font-family: system-ui; display: inline-block;">${x.kapino || 'Araç'} (${x.hatkodu})</div>`,
        iconSize: [140, 30],
        iconAnchor: [70, 15]
      });

      L.marker([lat, lon], { icon }).addTo(miniMap);
      
      setTimeout(() => { if(miniMap) miniMap.invalidateSize(); }, 200);
    }
  }, 100);
}

async function _hatAraclariHaritaGoster(hatKodu, vurguKapi) {
  if (typeof L === 'undefined') { alert('Harita kütüphanesi yüklenemedi.'); return; }
  const arka = el('div', { class: 'modal-arka' });
  const kapatBtn = el('button', { class: 'modal-kapat', type: 'button' }, '×');
  const haritaDiv = el('div', { style: 'height:540px;width:100%;border-radius:0 0 16px 16px;overflow:hidden;' });
  const altEl = el('div', { class: 'modal-alt' }, 'Yükleniyor...');
  const kutu = el('div', { class: 'modal-kutu', style: 'max-width:960px;' },
    el('div', { class: 'modal-head' },
      el('div', { style: 'flex:1;min-width:0' }, el('div', { class: 'modal-baslik' }, `${hatKodu} — Canlı Araçlar`), altEl),
      kapatBtn
    ),
    el('div', { class: 'modal-body', style: 'padding:0;overflow:hidden;' }, haritaDiv)
  );
  arka.append(kutu); document.body.append(arka);
  
  const kapat = () => { arka.remove(); document.removeEventListener('keydown', escHandler); };
  kapatBtn.addEventListener('click', kapat);
  arka.addEventListener('click', (e) => { if (e.target === arka) kapat(); });
  const escHandler = (e) => { if (e.key === 'Escape') kapat(); };
  document.addEventListener('keydown', escHandler);

  const map = L.map(haritaDiv, { zoomControl: true }).setView([41.0082, 28.9784], 11);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);

  try {
    const araclar = await api(`/api/filo/hat/${hatKodu}`);
    if (!Array.isArray(araclar) || !araclar.length) { altEl.textContent = 'Şu an bu hatta aktif araç yok.'; return; }
    const konumluAraclar = araclar.filter(a => {
      if (!a || typeof a !== 'object') return false;
      const lat = parseFloat(a.Enlem ?? a.ENLEM ?? a.enlem ?? a.Y ?? a.y ?? a.LAT ?? a.lat);
      const lng = parseFloat(a.Boylam ?? a.BOYLAM ?? a.boylam ?? a.X ?? a.x ?? a.LNG ?? a.lng);
      return isFinite(lat) && isFinite(lng) && !(lat === 0 && lng === 0);
    });
    altEl.textContent = `${konumluAraclar.length}/${araclar.length} araç konumda`;
    if (!konumluAraclar.length) { altEl.textContent = `${araclar.length} araç var ama konum bilgisi yok.`; return; }
    const latlngs = []; let vurguMarker = null;
    konumluAraclar.forEach(a => {
      const lat = parseFloat(a.Enlem ?? a.ENLEM ?? a.enlem ?? a.Y ?? a.y ?? a.LAT ?? a.lat);
      const lng = parseFloat(a.Boylam ?? a.BOYLAM ?? a.boylam ?? a.X ?? a.x ?? a.LNG ?? a.lng);
      let kapi = '';
      for (const f of ['KapiNo','KAPINO','kapino','Kapi_No','KAPI_NO']) { if (a[f] != null && String(a[f]).trim()) { kapi = String(a[f]).trim(); break; } }
      if (!kapi) { for (const [k, v] of Object.entries(a)) { if (k.toUpperCase().includes('KAPI') && String(v).trim()) { kapi = String(v).trim(); break; } } }
      const guzergah = String(a.gKodu || a.guzergahkodu || a.GUZERGAHKODU || a.GuzergahKodu || '').trim();
      const iettYon = String(a.Yon ?? a.YON ?? a.yon ?? '').trim();
      const yon = yonTuret(guzergah, iettYon);
      const hiz = parseFloat(a.Hiz ?? a.HIZ ?? a.hiz ?? 0);
      const vurgulu = vurguKapi && kapi === vurguKapi;
      const ll = [lat, lng]; latlngs.push(ll);
      const renk = vurgulu ? '#7c5cff' : '#4ea1ff';
      const fontSize = vurgulu ? 12 : 11; const padding = vurgulu ? '5px 11px' : '4px 9px';
      const icon = L.divIcon({ 
        className: '', 
        html: `<div style="background:${renk};color:#fff;padding:${padding};border-radius:14px;font-weight:800;font-size:${fontSize}px;white-space:nowrap;border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.5);font-family:system-ui;display:inline-block;">🚌 ${_htmlEsc(kapi || hatKodu)}</div>`, 
        iconSize: [100, 26], 
        iconAnchor: [50, 13] 
      });
      const marker = L.marker(ll, { icon, zIndexOffset: vurgulu ? 1000 : 0 }).addTo(map).bindPopup(`<div style="font-family:system-ui,sans-serif;min-width:160px;"><b style="color:${renk}">${_htmlEsc(hatKodu)}</b><br><span style="color:#666">Kapı:</span> ${_htmlEsc(kapi || '—')}<br><span style="color:#666">Yön:</span> <b>${_htmlEsc(yon)}</b><br><span style="color:#666">Hız:</span> ${isFinite(hiz) ? hiz : 0} km/s${guzergah ? `<br><span style="color:#999;font-size:11px;font-family:ui-monospace,monospace">${_htmlEsc(guzergah)}</span>` : ''}</div>`);
      if (vurgulu) vurguMarker = marker;
    });
    setTimeout(() => {
      map.invalidateSize();
      if (latlngs.length > 1) { try { map.fitBounds(L.latLngBounds(latlngs).pad(0.2), { maxZoom: 13 }); } catch {} }
      else if (latlngs.length === 1) { map.setView(latlngs[0], 15, { animate: true }); }
      if (vurguMarker) setTimeout(() => vurguMarker.openPopup(), 250);
    }, 200);
  } catch (e) { altEl.textContent = 'Hata: ' + e.message; }
}

function _parseSaat(raw) {
  const s = String(raw || '').trim();
  const star = s.startsWith('*');
  const clean = star ? s.slice(1) : s;
  const m = clean.match(/^(\d{1,2}:\d{2})\s*(.*)$/);
  return { display: m ? m[1] : clean, note: m ? (m[2] || '').trim() : '', star, raw: s };
}

function _makeSeferCard(b, operator) {
  const dir = b.direction || 'Sefer';
  const dayData = {
    workday:  Array.isArray(b.workday)  ? b.workday  : [],
    saturday: Array.isArray(b.saturday) ? b.saturday : [],
    sunday:   Array.isArray(b.sunday)   ? b.sunday   : [],
  };
  const total = dayData.workday.length + dayData.saturday.length + dayData.sunday.length;
  const eslesme = (operator && operator.eslesmeler) || {};

  const chipsContainer = el('div', { class: 'sefer-chips' });
  const tabsContainer  = el('div', { class: 'sefer-daytabs' });

  function renderDay(day) {
    chipsContainer.innerHTML = '';
    const list = dayData[day] || [];
    if (!list.length) {
      chipsContainer.append(el('div', { class: 'dim2', style: 'padding:8px 0;grid-column:1/-1' }, 'Bu gün için sefer yok.'));
      return;
    }
    list.forEach(t => {
      const p = _parseSaat(t);
      const op = eslesme[p.display] || null;
      const classes = ['chip-time'];
      if (p.star) classes.push('star');
      if (p.note) classes.push('note');
      if (op === 'garaj') classes.push('opr-garaj');
      else if (op === 'oho') classes.push('opr-oho');
      else if (op === 'karisik') classes.push('opr-karisik');

      const titleMap = { garaj: 'İETT garaj aracı', oho: 'Özel Halk Otobüsü (ÖHO)', karisik: 'Karışık işletme' };
      const title = [p.star ? 'Değişken saat' : null, p.note ? `Not: ${p.note}` : null, op ? titleMap[op] : null].filter(Boolean).join(' · ') || '';

      const chip = el('span', { class: classes.join(' '), title }, p.display);
      if (p.note) {
        const badgeText = p.note.replace(/[()]/g, '').trim() || '!';
        chip.append(el('span', { class: 'note-badge' }, badgeText));
      }
      chipsContainer.append(chip);
    });
  }

  const dayDefs = [{ key: 'workday', label: 'İş Günleri' }, { key: 'saturday', label: 'Cumartesi' }, { key: 'sunday', label: 'Pazar' }];
  let activeDay = dayDefs.find(d => (dayData[d.key] || []).length > 0)?.key || 'workday';

  dayDefs.forEach(d => {
    const count = (dayData[d.key] || []).length;
    const btn = el('button', {
      class: 'day-tab' + (d.key === activeDay ? ' active' : ''),
      'data-day': d.key,
      disabled: count === 0,
      onclick: () => {
        activeDay = d.key;
        tabsContainer.querySelectorAll('.day-tab').forEach(x => x.classList.toggle('active', x.dataset.day === d.key));
        renderDay(d.key);
      }
    }, d.label);
    btn.append(el('span', { class: 'cnt' }, String(count)));
    tabsContainer.append(btn);
  });

  renderDay(activeDay);

  const head = el('div', { class: 'sefer-head' },
    el('div', { class: 'sefer-dir' },
      el('span', { class: 'sefer-arrow' }, '▶'),
      el('span', { class: 'sefer-text' }, dir)
    ),
    el('span', { class: 'sefer-total' }, `${total} sefer`)
  );

  const hasOpr = Object.keys(eslesme).length > 0;
  const legendItems = [
    el('span', {}, el('span', { class: 'dot' }), 'normal'),
    el('span', {}, el('span', { class: 'dot star' }), 'değişken'),
    el('span', {}, el('span', { class: 'dot note' }), 'önceki gün'),
  ];
  if (hasOpr) {
    legendItems.push(el('span', {}, el('span', { class: 'dot garaj' }), 'garaj'));
    legendItems.push(el('span', {}, el('span', { class: 'dot oho' }), 'ÖHO'));
  }
  const legend = el('div', { class: 'sefer-legend' }, ...legendItems);

  return el('div', { class: 'sefer-card' }, head, tabsContainer, chipsContainer, legend);
}

$('#hatBtn').addEventListener('click', hatSorgula);

async function _durakKoduBulIsimle(ad) {
  try {
    const r = await fetch(`/api/durak-ara/${encodeURIComponent(ad)}`);
    if (!r.ok) return null;
    const j = await r.json();
    const liste = j.sonuclar || [];
    const upAd = ad.toLocaleUpperCase('tr-TR');
    const tam = liste.find(x => x.ad && x.ad.toLocaleUpperCase('tr-TR') === upAd);
    const bas = liste.find(x => x.ad && x.ad.toLocaleUpperCase('tr-TR').startsWith(upAd));
    return (tam || bas || liste[0])?.kod || null;
  } catch { return null; }
}

function _icDuraklar(duraklar) {
  const wrap = el('div');
  const yonObj = (duraklar && duraklar.yonler) || {};
  const ykList = Object.keys(yonObj);

  if (!ykList.length) {
    wrap.append(info('Bu hat için durak listesi bulunamadı.'));
    return wrap;
  }

  const defaultYk = ykList.includes('G_D0') ? 'G_D0' : ykList.includes('G') ? 'G' : ykList[0];

  const yonbar = el('div', { class: 'yonbar' }, el('span', { class: 'lab' }, 'Yön:'));
  const grid = el('div', { class: 'durak-grid' });

  function renderDuraklar(y) {
    grid.innerHTML = '';
    (y.duraklar || []).forEach((d, i) => {
      const kod = (d.kod || '').trim();
      const ad  = (d.ad  || '').trim();
      const meta = [];
      if (kod)    meta.push('Kod: ' + kod);
      if (d.ilce) meta.push(d.ilce);

      const item = el('div', { class: 'durak-item tiklanabilir' },
        el('div', { class: 'durak-no' }, String(i + 1)),
        el('div', { class: 'durak-info' },
          el('div', { class: 'durak-name' }, ad || '(bilinmiyor)'),
          meta.length ? el('div', { class: 'durak-meta' }, meta.join(' · ')) : null
        ),
        el('div', { class: 'durak-ok' }, '→')
      );
      if (kod) {
        item.addEventListener('click', () => _durakDetayGoster(kod, ad));
      }
      grid.appendChild(item);
    });
  }

  ykList.forEach(yk => {
    const btn = el('button', { class: 'chip' + (yk === defaultYk ? ' active' : ''), 'data-yk': yk, type: 'button' }, `${yonObj[yk].ad} (${yonObj[yk].duraklar.length})`);
    btn.addEventListener('click', () => {
      yonbar.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.yk === yk));
      renderDuraklar(yonObj[yk]);
    });
    yonbar.append(btn);
  });

  renderDuraklar(yonObj[defaultYk]);
  wrap.append(yonbar, grid);
  return wrap;
}

function _icHarita(kod, duraklarData) {
  const wrap = el('div');
  const yonObj = (duraklarData && duraklarData.yonler) || {};
  const ykList = Object.keys(yonObj);

  if (!ykList.length) {
    wrap.append(info('Bu hat için harita verisi bulunamadı.'));
    return wrap;
  }

  const defaultYk = ykList.includes('G_D0') ? 'G_D0' : ykList.includes('G') ? 'G' : ykList[0];

  const yonbar = el('div', { class: 'yonbar' }, el('span', { class: 'lab' }, 'Yön:'));
  const haritaDiv = el('div', { id: `hatHarita_${kod}`, style: 'height: 500px; width: 100%; border-radius: 12px; border: 1px solid var(--line); margin-top: 10px; z-index: 1; background: var(--card2);' });
  
  let cizimKatmani = null;

  function renderHarita(y) {
    if (!haritaDiv._leaflet_map) {
      haritaDiv._leaflet_map = L.map(haritaDiv).setView([41.0, 29.0], 11);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(haritaDiv._leaflet_map);
      cizimKatmani = L.layerGroup().addTo(haritaDiv._leaflet_map);
    }
    
    cizimKatmani.clearLayers();
    const latlngs = [];
    
    (y.duraklar || []).forEach((d, i) => {
      if (d.lat && d.lng) {
        const ll = [parseFloat(d.lat), parseFloat(d.lng)];
        latlngs.push(ll);
        
        const marker = L.circleMarker(ll, { 
          radius: 6, color: '#fff', fillColor: '#4ea1ff', fillOpacity: 1, weight: 2 
        }).addTo(cizimKatmani);
        
        marker.bindPopup(`<b>${i + 1}. ${d.ad}</b><br><span style="color:#666">Kod: ${d.kod || '—'}</span>`);
      }
    });

    if (latlngs.length > 0) {
      L.polyline(latlngs, { color: '#4ea1ff', weight: 4, opacity: 0.8, lineJoin: 'round' }).addTo(cizimKatmani);
      haritaDiv._leaflet_map.fitBounds(L.latLngBounds(latlngs), { padding: [30, 30] });
    } else {
      const uyari = el('div', { class: 'dim2', style: 'margin-top:10px; color:var(--warn)' }, 'Dikkat: Bu hattın duraklarında koordinat bilgisi eksik olduğu için haritada çizilemiyor.');
      if (!wrap.querySelector('.dim2')) wrap.prepend(uyari);
    }
  }

  ykList.forEach(yk => {
    const btn = el('button', { class: 'chip' + (yk === defaultYk ? ' active' : ''), 'data-yk': yk, type: 'button' }, `${yonObj[yk].ad} (${yonObj[yk].duraklar.length})`);
    btn.addEventListener('click', () => {
      yonbar.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.yk === yk));
      renderHarita(yonObj[yk]);
      setTimeout(() => { if(haritaDiv._leaflet_map) haritaDiv._leaflet_map.invalidateSize(); }, 100);
    });
    yonbar.append(btn);
  });

  wrap.append(yonbar, haritaDiv);
  
  setTimeout(() => {
    renderHarita(yonObj[defaultYk]);
    if (haritaDiv._leaflet_map) {
      haritaDiv._leaflet_map.invalidateSize();
    }
  }, 300);

  return wrap;
}

function _icSeferler(sefer, operator) {
  const wrap = el('div');
  const bloklar = (sefer && sefer.yonler) || [];
  if (!bloklar.length) {
    const dbg = (sefer && sefer.debug) || [];
    wrap.append(info('Bu hat için sefer saati bulunamadı.'));
    if (dbg.length) {
      wrap.append(el('div', { class: 'dim2', style: 'margin-top:8px' },
        el('div', { style: 'font-weight:700;color:var(--dim);margin-bottom:6px' }, 'Tanılama:'),
        ...dbg.map(d => el('div', { style: 'font-family:ui-monospace,monospace;font-size:12px' }, '• ' + d))
      ));
    }
    return wrap;
  }
  bloklar.forEach(b => wrap.append(_makeSeferCard(b, operator)));
  return wrap;
}

function _icAktifAraclar(kod) {
  const wrap = el('div');
  wrap.append(loader());
  (async () => {
    try {
      const d = await api(`/api/filo/hat/${kod}`);
      wrap.innerHTML = '';
      if (!Array.isArray(d) || !d.length) {
        wrap.append(info('Bu hatta şu an aktif araç yok.'));
        return;
      }
      
      const stats = el('div', { class: 'stats', style: 'margin-bottom:15px;' },
        el('div', { class: 'stat' },
          el('b', {}, String(d.length)),
          el('span', {}, 'aktif araç')
        )
      );
      wrap.append(stats);
      
      const t = el('table', { style: 'width:100%; font-size:13px; text-align:left;' });
      t.append(el('thead', {}, el('tr', {}, 
        el('th', {}, 'Kapı Kodu'), 
        el('th', {}, 'Yön'), 
        el('th', {}, 'Hız'), 
        el('th', {}, 'Son Güncelleme')
      )));
      
      const tb = el('tbody');
      d.forEach(x => {
        const yonHtml = `<div style="font-weight:600; color:var(--accent);">${x.yon || '—'}</div>` +
                        (x.gKodu ? `<div style="font-size:10px; color:var(--dim2); font-family:monospace;">${x.gKodu}</div>` : '');

        tb.append(el('tr', { style: 'border-bottom: 1px solid var(--line);' }, 
          el('td', { style: 'padding: 10px 8px; font-weight: bold; color: var(--fg);' }, x.kapi || '—'),
          el('td', { style: 'padding: 10px 8px;', html: yonHtml }),
          el('td', { style: 'padding: 10px 8px;' }, `${x.hiz || 0} km/s`),
          el('td', { style: 'padding: 10px 8px; color: var(--dim);' }, x.saat || '—')
        ));
      });
      t.append(tb);
      
      wrap.append(t);
    } catch (e) {
      wrap.innerHTML = '';
      wrap.append(hata(e.message));
    }
  })();
  return wrap;
}

function _icDeparlar(dep) {
  const wrap = el('div');
  if (!Array.isArray(dep) || !dep.length) {
    wrap.append(info('Bu hat için depar bilgisi bulunamadı.'));
    return wrap;
  }
  const t = el('table');
  t.append(el('thead', {}, el('tr', {},
    el('th', { style: 'width:50px' }, '#'),
    el('th', { style: 'width:90px' }, 'Yön'),
    el('th', { style: 'width:80px' }, 'İşaret'),
    el('th', { style: 'width:180px' }, 'Kod'),
    el('th', {}, 'Ad')
  )));
  const tb = el('tbody');
  dep.forEach((d, n) => {
    const cls = d.yon === 'Gidiş' ? 'g' : d.yon === 'Dönüş' ? 'd' : 'n';
    tb.append(el('tr', {},
      el('td', { class: 'dim' }, String(n + 1)),
      el('td', {}, el('span', { class: 'badge ' + cls }, d.yon)),
      el('td', {}, d.isaret || '—'),
      el('td', { style: 'font-family:ui-monospace,monospace;font-size:12px' }, d.kod || ''),
      el('td', { class: 'dim' }, d.ad || '')
    ));
  });
  t.append(tb);
  wrap.append(t);
  return wrap;
}

function _icDuyurular(kod) {
  const wrap = el('div');
  wrap.append(loader());
  (async () => {
    try {
      const d = await api(`/api/hat/${kod}/duyurular?nocache=1`);
      wrap.innerHTML = '';
      const liste = (d && Array.isArray(d.duyurular)) ? d.duyurular : [];

      if (!liste.length) {
        let genelSayi = 0;
        let ornekHatlar = [];
        try {
          const genel = await api('/api/duyurular');
          const rows = Array.isArray(genel) ? genel : [];
          genelSayi = rows.length;
          const gorulen = new Set();
          for (const r of rows) {
            const h = String(r.HATKODU || '').trim();
            if (!h || gorulen.has(h)) continue;
            gorulen.add(h);
            ornekHatlar.push(h);
            if (ornekHatlar.length >= 3) break;
          }
        } catch {}

        const bos = el('div', { class: 'durak-bos-mesaj' },
          el('span', { class: 'ic-buyuk' }, '📢'),
          el('div', { style: 'font-weight:700;color:var(--fg);margin-bottom:8px;font-size:15px' }, `${kod} için aktif duyuru yok`),
          el('div', { class: 'dim2', style: 'line-height:1.6;max-width:480px;margin:0 auto' }, genelSayi > 0 ? `Şu an İstanbul genelinde ${genelSayi} duyuru var ama bu hatla ilgili değil.` : 'Şu an sistemde hiç aktif duyuru yok.')
        );

        if (ornekHatlar.length) {
          bos.append(el('div', { style: 'margin-top:16px' },
            el('div', { class: 'dim2', style: 'margin-bottom:8px' }, 'Duyurusu olan hatlar:'),
            el('div', { style: 'display:flex;gap:6px;justify-content:center;flex-wrap:wrap' },
              ...ornekHatlar.map(h => el('button', {
                type: 'button', class: 'chip',
                onclick: () => {
                  const icerik = $('#hatSonuc')?.querySelector('.sub-icerik');
                  if (icerik) { icerik.innerHTML = ''; icerik.append(_icDuyurular(h)); }
                }
              }, h))
            )
          ));
        }
        wrap.append(bos);
        return;
      }

      const duyWrap = el('div', { class: 'durak-duyurular' });
      liste.forEach(x => {
        duyWrap.append(el('div', { class: 'duyuru-kart' },
          el('div', { class: 'duyuru-ust' },
            el('span', { class: 'duyuru-hat' }, x.HAT || kod),
            x.TIP && el('span', { class: 'duyuru-tip' }, x.TIP),
            x.GUNCELLEME_SAATI && el('span', { class: 'duyuru-zaman' }, x.GUNCELLEME_SAATI)
          ),
          el('div', { class: 'duyuru-mesaj' }, x.MESAJ || '')
        ));
      });

      wrap.append(el('div', { class: 'dim2', style: 'margin-bottom:12px;font-size:12px;font-variant-numeric:tabular-nums' }, `${liste.length} duyuru`));
      wrap.append(duyWrap);
    } catch (e) {
      wrap.innerHTML = '';
      wrap.append(hata(e.message));
    }
  })();
  return wrap;
}

function _icPlanlananSeferler(kod) {
  const wrap = el('div');
  wrap.append(loader());
  (async () => {
    try {
      const d = await api(`/api/hat/${kod}/planlanan-seferler`);
      wrap.innerHTML = '';
      const gruplar = (d && Array.isArray(d.gruplar)) ? d.gruplar : [];
      if (!gruplar.length) {
        wrap.append(info('Bu hat için planlanan sefer saati bulunamadı.'));
        return;
      }
      const yonAd = { 'G': 'Gidiş', 'D': 'Dönüş' };
      const gunAd = { 'I': 'İş Günleri', 'C': 'Cumartesi', 'P': 'Pazar' };
      const yonMap = {};
      gruplar.forEach(g => {
        const y = g.yon || '?';
        if (!yonMap[y]) yonMap[y] = [];
        yonMap[y].push(g);
      });
      for (const [yon, yonGruplar] of Object.entries(yonMap)) {
        const dayTabs = el('div', { class: 'sefer-daytabs' });
        const chipsWrap = el('div', { class: 'sefer-chips' });
        const card = el('div', { class: 'sefer-card' });

        const baslik = el('div', { class: 'sefer-head' },
          el('div', { class: 'sefer-dir' }, el('span', { class: 'sefer-arrow' }, yon === 'G' ? '▶' : '◀'), el('span', { class: 'sefer-text' }, yonAd[yon] || yon || 'Yön')),
          el('span', { class: 'sefer-total' }, `${yonGruplar.reduce((t, g) => t + g.saatler.length, 0)} sefer`)
        );

        function renderSaatler(g) {
          chipsWrap.innerHTML = '';
          g.saatler.forEach(s => { chipsWrap.append(el('span', { class: 'chip-time' }, s)); });
        }

        let aktifGun = null;
        yonGruplar.forEach((g, i) => {
          const gun = g.gun || '?';
          const btn = el('button', {
            class: 'day-tab' + (i === 0 ? ' active' : ''),
            'data-gun': gun,
            onclick: () => {
              dayTabs.querySelectorAll('.day-tab').forEach(x => x.classList.toggle('active', x.dataset.gun === gun));
              renderSaatler(g);
            }
          }, gunAd[gun] || gun);
          btn.append(el('span', { class: 'cnt' }, String(g.saatler.length)));
          dayTabs.append(btn);
          if (i === 0) aktifGun = g;
        });

        if (aktifGun) renderSaatler(aktifGun);
        card.append(baslik, dayTabs, chipsWrap);
        wrap.append(card);
      }
    } catch (e) {
      wrap.innerHTML = '';
      wrap.append(hata(e.message));
    }
  })();
  return wrap;
}

function _sekmeAdet(id, duraklar, sefer, dep) {
  if (id === 'duraklar') { const y = (duraklar && duraklar.yonler) || {}; return Object.values(y).reduce((t, x) => t + (x.duraklar?.length || 0), 0); }
  if (id === 'seferler') { const b = (sefer && sefer.yonler) || []; return b.reduce((t, x) => t + (x.workday?.length || 0) + (x.saturday?.length || 0) + (x.sunday?.length || 0), 0); }
  if (id === 'dep') return Array.isArray(dep) ? dep.length : 0;
  return 0;
}

function _makeSubTabCard(kod, duraklar, sefer, dep, operator) {
  const sekmeler = [
    { id: 'duraklar',   ad: 'Duraklar',           icerik: () => _icDuraklar(duraklar) },
    { id: 'harita',     ad: 'Güzergah Haritası',  icerik: () => _icHarita(kod, duraklar) },
    { id: 'seferler',   ad: 'Sefer Saatleri',     icerik: () => _icSeferler(sefer, operator) },
    { id: 'planlanan',  ad: 'Planlanan Seferler', icerik: () => _icPlanlananSeferler(kod) },
    { id: 'araclar',    ad: 'Aktif Araçlar',      icerik: () => _icAktifAraclar(kod) },
    { id: 'dep',        ad: 'Deparlar',           icerik: () => _icDeparlar(dep) },
    { id: 'duyurular',  ad: 'Duyurular',          icerik: () => _icDuyurular(kod) },
  ];
  const tabBar = el('div', { class: 'sub-tabs' });
  const icerikDiv = el('div', { class: 'sub-icerik' });
  
  sekmeler.forEach((s, i) => {
    const count = _sekmeAdet(s.id, duraklar, sefer, dep);
    const btn = el('button', {
      class: 'sub-tab' + (i === 0 ? ' active' : ''),
      'data-sekme': s.id,
      onclick: () => {
        tabBar.querySelectorAll('.sub-tab').forEach(x => x.classList.toggle('active', x.dataset.sekme === s.id));
        icerikDiv.innerHTML = '';
        icerikDiv.append(s.icerik());
        
        if (s.id === 'harita') {
          setTimeout(() => {
            const mapEl = document.getElementById(`hatHarita_${kod}`);
            if (mapEl && mapEl._leaflet_map) {
              mapEl._leaflet_map.invalidateSize();
            }
          }, 200);
        }
      }
    }, s.ad);
    
    if (count > 0) btn.append(el('span', { class: 'cnt' }, String(count)));
    tabBar.append(btn);
  });
  
  icerikDiv.append(sekmeler[0].icerik());
  return el('div', { class: 'card' }, tabBar, icerikDiv);
}

async function hatSorgula() {
  const kod = $('#hatKod').value.trim().toUpperCase();
  if (!kod) return;
  _gecmisKaydet('hat', { kod });
  _sonKullanimlariYukle();
  const out = $('#hatSonuc');
  out.innerHTML = '';
  out.append(loader());
  $('#hatBtn').disabled = true;

  try {
    const [infoR, durakR, seferR, depR] = await Promise.allSettled([
      api(`/api/hat/${kod}`),
      api(`/api/hat/${kod}/duraklar`),
      api(`/api/hat/${kod}/seferler`),
      api(`/api/hat/${kod}/deparlar`)
    ]);

    const info_    = infoR.status  === 'fulfilled' ? infoR.value  : null;
    const duraklar = durakR.status === 'fulfilled' ? durakR.value : null;
    const sefer    = seferR.status === 'fulfilled' ? seferR.value : null;
    const dep      = depR.status   === 'fulfilled' ? depR.value   : null;

    out.innerHTML = '';
    if (info_) {
      const i = Array.isArray(info_) ? info_[0] : info_;
      if (i && i.SHATKODU) {
        _gecmisKaydet('hat', { kod, ad: i.SHATADI || kod });
        _sonKullanimlariYukle();
        const favoriMi = _hatFavoriler().some(f => String(f.kod) === String(kod));
        const favoriBtn = el('button', {
          class: 'chip',
          type: 'button',
          onclick: (e) => {
            const list = _hatFavoriler();
            const mevcut = list.some(f => String(f.kod) === String(kod));
            const yeni = list.filter(f => String(f.kod) !== String(kod));
            if (!mevcut) yeni.push({ kod, ad: i.SHATADI || '' });
            try { localStorage.setItem('kactakalkar_hat_fav', JSON.stringify(yeni)); } catch {}
            e.currentTarget.textContent = mevcut ? '☆ Favori Hat' : '★ Favori Hat';
            _sonKullanimlariYukle();
          }
        }, favoriMi ? '★ Favori Hat' : '☆ Favori Hat');
        out.append(el('div', { class: 'card hero' },
          el('h2', {}, 'Hat'),
          el('div', { class: 'hero-line' },
            el('span', { class: 'hero-code' }, i.SHATKODU),
            el('span', { class: 'hero-ad' }, i.SHATADI || '')
          ),
          el('div', { class: 'hero-meta' },
            i.TARIFE       && el('span', { class: 'badge' }, i.TARIFE),
            i.HAT_UZUNLUGU && el('span', { class: 'badge' }, i.HAT_UZUNLUGU + ' km'),
            i.SEFER_SURESI && el('span', { class: 'badge' }, Math.round(i.SEFER_SURESI) + ' dk'),
            favoriBtn
          )
        ));
      }
    }
    out.append(_makeSubTabCard(kod, duraklar, sefer, dep, { eslesmeler: {} }));
    _operatorAsyncYukle(kod, out);
  } catch (e) {
    out.innerHTML = '';
    out.append(hata(e.message));
  } finally {
    $('#hatBtn').disabled = false;
  }
}

async function _operatorAsyncYukle(kod, out) {
  try {
    const operator = await api(`/api/hat/${kod}/sefer-operator?gun=7&tol=3`);
    if (!operator || !operator.eslesmeler) return;
    const chipMap = operator.eslesmeler;
    let eklenen = 0;
    out.querySelectorAll('.chip-time').forEach(chip => {
      let saat = '';
      for (const node of chip.childNodes) {
        if (node.nodeType === 3) { saat = node.nodeValue.trim(); break; }
      }
      if (!saat) saat = chip.textContent.trim().slice(0, 5);
      const op = chipMap[saat];
      if (!op) return;
      
      chip.classList.remove('opr-garaj', 'opr-oho', 'opr-karisik');
      if (op === 'garaj') { chip.classList.add('opr-garaj'); eklenen++; }
      else if (op === 'oho') { chip.classList.add('opr-oho'); eklenen++; }
      else if (op === 'karisik') chip.classList.add('opr-karisik');

      const titleMap = { garaj: 'İETT garaj aracı', oho: 'Özel Halk Otobüsü (ÖHO)', karisik: 'Karışık işletme' };
      if (titleMap[op]) {
        const cur = chip.getAttribute('title') || '';
        chip.setAttribute('title', (cur ? cur + ' · ' : '') + titleMap[op]);
      }
    });
    if (eklenen > 0) {
      out.querySelectorAll('.sefer-legend').forEach(legend => {
        if (legend.querySelector('.dot.garaj')) return;
        legend.append(el('span', {}, el('span', { class: 'dot garaj' }), 'garaj'), el('span', {}, el('span', { class: 'dot oho' }), 'ÖHO'));
      });
    }
  } catch (e) {}
}

$('#filoBtn').addEventListener('click', filoGetir);

async function filoGetir() {
  const kod = $('#filoKod').value.trim().toUpperCase();
  if (!kod) return;
  const out = $('#filoSonuc');
  out.innerHTML = '';
  out.append(loader());
  $('#filoBtn').disabled = true;
  try {
    const d = await api(`/api/filo/hat/${kod}`);
    out.innerHTML = '';
    
    if (!Array.isArray(d) || !d.length) {
      out.append(el('div', { class: 'card' }, 'Bu hatta şu an aktif araç bulunamadı.'));
      return;
    }
    
    const t = el('table', { style: 'width:100%; font-size:13px; text-align:left;' });
    t.append(el('thead', {}, el('tr', {}, 
      el('th', {}, 'Kapı Kodu'), 
      el('th', {}, 'Yön'), 
      el('th', {}, 'Hız'), 
      el('th', {}, 'Son Güncelleme')
    )));
    
    const tb = el('tbody');
    d.forEach(x => {
      tb.append(el('tr', { style: 'border-bottom: 1px solid var(--line);' }, 
        el('td', { style: 'padding: 8px; font-weight: bold; color: var(--accent);' }, x.kapi || '—'),
        el('td', { style: 'padding: 8px;' }, x.yon || '—'),
        el('td', { style: 'padding: 8px;' }, `${x.hiz || 0} km/s`),
        el('td', { style: 'padding: 8px; color: var(--dim);' }, x.saat || '—')
      ));
    });
    t.append(tb);
    
    out.append(el('div', { class: 'card' },
      el('h2', {}, `Canlı Filo — ${kod} (${d.length} araç)`),
      t
    ));
  } catch (e) {
    out.innerHTML = '';
    out.append(hata(e.message));
  } finally {
    $('#filoBtn').disabled = false;
  }
}

async function duyuruYukle() {
  const out = $('#duyuruSonuc');
  out.innerHTML = '';
  out.append(loader());
  $('#duyuruBtn').disabled = true;
  try {
    const d = await api('/api/duyurular?nocache=1');
    out.innerHTML = '';
    if (!Array.isArray(d) || !d.length) {
      out.append(el('div', { class: 'card' }, 'Duyuru yok.'));
      return;
    }
    const t = el('table');
    t.append(el('thead', {}, el('tr', {},
      el('th', { style: 'width:90px' }, 'Hat'),
      el('th', { style: 'width:80px' }, 'Tip'),
      el('th', { style: 'width:180px' }, 'Saat'),
      el('th', {}, 'Mesaj')
    )));
    const tb = el('tbody');
    d.slice(0, 200).forEach(x => {
      const id = _duyuruIdBul(x.URL);
      const mesaj = id
        ? el('button', {
          class: 'duyuru-detay-buton',
          type: 'button',
          title: 'Tam duyuru metnini aç',
          onclick: () => _duyuruDetayGoster(x, id)
        }, x.MESAJ || 'Duyuru ayrıntısını aç')
        : (x.MESAJ || '');
      tb.append(el('tr', {},
        el('td', {}, el('b', { style: 'color:var(--accent)' }, x.HATKODU || '')),
        el('td', {}, x.TIP || ''),
        el('td', { class: 'dim' }, x.GUNCELLEME_SAATI || ''),
        el('td', {}, mesaj)
      ));
    });
    t.append(tb);
    
    out.append(el('div', { class: 'card' }, el('h2', {}, `Duyurular (${d.length})`), t));
    
    const now = new Date();
    const p = n => String(n).padStart(2, '0');
    $('#duyuruTs').textContent = `Son güncelleme: ${p(now.getHours())}:${p(now.getMinutes())}`;
  } catch (e) {
    out.innerHTML = '';
    out.append(hata(e.message));
  } finally {
    $('#duyuruBtn').disabled = false;
  }
}

function _duyuruIdBul(value) {
  try {
    const url = new URL(value, 'https://iett.istanbul');
    if (url.origin !== 'https://iett.istanbul') return null;
    return url.pathname.match(/^\/(?:tr\/)?Announcement\/Detail\/(\d+)$/i)?.[1] || null;
  } catch {
    return null;
  }
}

async function _duyuruDetayGoster(duyuru, id) {
  const arka = el('div', { class: 'modal-arka', role: 'presentation' });
  const kutu = el('div', { class: 'modal-kutu duyuru-detay-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'duyuruDetayBaslik' });
  const baslik = el('h2', { id: 'duyuruDetayBaslik' }, duyuru.MESAJ || 'Duyuru ayrıntısı');
  const tarih = el('div', { class: 'dim duyuru-detay-tarih' }, duyuru.GUNCELLEME_SAATI || '');
  const icerik = el('div', { class: 'duyuru-detay-metin' }, loader());
  const kapatBtn = el('button', { class: 'modal-kapat', type: 'button', 'aria-label': 'Duyuruyu kapat' }, '×');
  const kapat = () => {
    arka.remove();
    document.removeEventListener('keydown', escHandler);
  };
  const escHandler = event => {
    if (event.key === 'Escape') kapat();
  };

  kutu.append(
    el('div', { class: 'modal-head duyuru-detay-baslik' }, baslik, kapatBtn),
    tarih,
    icerik,
    el('a', {
      class: 'duyuru-detay-kaynak',
      href: `https://iett.istanbul/Announcement/Detail/${id}`,
      target: '_blank',
      rel: 'noopener noreferrer'
    }, 'İETT duyuru sayfası')
  );
  arka.append(kutu);
  document.body.append(arka);
  kapatBtn.addEventListener('click', kapat);
  arka.addEventListener('click', event => {
    if (event.target === arka) kapat();
  });
  document.addEventListener('keydown', escHandler);

  try {
    const detail = await api(`/api/duyuru/${encodeURIComponent(id)}`);
    baslik.textContent = detail.baslik || duyuru.MESAJ || 'Duyuru ayrıntısı';
    tarih.textContent = detail.tarih || duyuru.GUNCELLEME_SAATI || '';
    icerik.textContent = detail.icerik;
  } catch (error) {
    icerik.replaceChildren(hata(error.message));
  }
}

$('#duyuruBtn').addEventListener('click', () => {
  duyuruLoaded = true;
  duyuruYukle();
});

$('#arsivBtn').addEventListener('click', arsivGetir);

async function arsivGetir() {
  const ymd = _date2ymd($('#arsivTarih').value);
  const h = $('#arsivHat').value.trim().toUpperCase();
  const a = $('#arsivArac').value.trim().toUpperCase();
  const out = $('#arsivSonuc');
  
  if (!/^\d{8}$/.test(ymd)) {
    out.innerHTML = '';
    out.append(hata('Lütfen tarih seçin'));
    return;
  }
  
  out.innerHTML = '';
  out.append(loader());
  $('#arsivBtn').disabled = true;
  
  try {
    const url = `/api/arsiv/${ymd}?hat=${encodeURIComponent(h)}&arac=${encodeURIComponent(a)}`;
    const d = await api(url);
    out.innerHTML = '';
    if (d.stale) out.append(info('İBB kaynağına şu anda ulaşılamıyor; aynı sorgunun kayıtlı sonucu gösteriliyor.'));
    if (d.uyarı) {
      out.append(hata(d.uyarı));
      return;
    }
    
    const etiket = { T: 'Tamamlandı', I: 'İptal', A: 'Aktif', B: 'Bekliyor' };
    const stats = el('div', { class: 'stats' });
    stats.append(el('div', { class: 'stat' }, el('b', {}, String(d.toplam || 0)), el('span', {}, 'toplam sefer')));
    
    for (const [k, v] of Object.entries(d.durumlar || {})) {
      stats.append(el('div', { class: 'stat' }, el('b', {}, String(v)), el('span', {}, etiket[k] || k)));
    }
    
    out.append(el('div', { class: 'card' },
      el('h2', {}, `Arşiv — ${d.tarih}${d.hat ? ' (' + d.hat + ')' : ''}${d.arac ? ' - Araç: ' + d.arac : ''}`),
      stats
    ));
    
    const kayitlar = d.kayitlar || [];
    if (kayitlar.length) {
      const durumAd = { T: 'Tamamlandı', I: 'İptal', A: 'Aktif', B: 'Bekliyor' };
      const t3 = el('table');
      t3.append(el('thead', {}, el('tr', {}, 
        el('th', { style: 'width:80px' }, 'Hat'), 
        el('th', {}, 'Güzergah'), 
        el('th', { style: 'width:100px' }, 'Kapı'), 
        el('th', { style: 'width:180px' }, 'Başlangıç'), 
        el('th', { style: 'width:110px' }, 'Durum')
      )));
      const tb = el('tbody');
      kayitlar.forEach(r => tb.append(el('tr', {}, 
        el('td', {}, el('b', { style: 'color:var(--accent)' }, String(r.SHATKODU || ''))),
        el('td', { class: 'dim', style: 'font-family:ui-monospace,monospace;font-size:12px' }, String(r.SGUZERGAHKODU || '')),
        el('td', {}, String(r.SKAPINUMARA || '')),
        el('td', {}, String(r.DTBASLAMAZAMANI || '')),
        el('td', {}, durumAd[r.SGOREVDURUM] || r.SGOREVDURUM || '')
      )));
      t3.append(tb);
      out.append(el('div', { class: 'card' }, el('h2', {}, `Seferler (${kayitlar.length})`), t3));
    }
  } catch (e) {
    out.innerHTML = '';
    out.append(hata(e.message));
  } finally {
    $('#arsivBtn').disabled = false;
  }
}

$$('.hizli-arsiv').forEach(b => {
  b.addEventListener('click', () => {
    const n = parseInt(b.dataset.gun, 10);
    $('#arsivTarih').value = _gunOnceDate(n);
    $('#arsivHat').value = '';
    $('#arsivArac').value = '';
    arsivGetir();
  });
});

$('#populerBtn').addEventListener('click', populerGetir);

async function populerGetir() {
  const ymd = _date2ymd($('#populerTarih').value);
  const lim = parseInt($('#populerLimit').value, 10) || 50;
  const out = $('#populerSonuc');
  
  if (!/^\d{8}$/.test(ymd)) {
    out.innerHTML = '';
    out.append(hata('Lütfen tarih seçin'));
    return;
  }
  
  out.innerHTML = '';
  out.append(loader());
  $('#populerBtn').disabled = true;
  
  try {
    const d = await api(`/api/populer/${ymd}?limit=${lim}`);
    out.innerHTML = '';
    if (d.stale) out.append(info('İBB kaynağına şu anda ulaşılamıyor; aynı sorgunun kayıtlı sonucu gösteriliyor.'));
    out.append(el('div', { class: 'card' },
      el('h2', {}, `Popüler Hatlar — ${d.tarih}`),
      el('div', { class: 'stats' },
        el('div', { class: 'stat' },
          el('b', {}, (d.toplamYolculuk || 0).toLocaleString('tr-TR')),
          el('span', {}, 'toplam yolculuk')),
        el('div', { class: 'stat' },
          el('b', {}, String(d.hatSayisi || 0)),
          el('span', {}, 'hat'))
      )
    ));
    
    const hatlar = d.hatlar || [];
    if (hatlar.length) {
      const maxYol = hatlar[0].yolculuk || 1;
      const t2 = el('table');
      t2.append(el('thead', {}, el('tr', {},
        el('th', { style: 'width:50px' }, '#'),
        el('th', { style: 'width:100px' }, 'Hat'),
        el('th', { style: 'width:150px' }, 'Yolculuk'),
        el('th', {}, 'Yoğunluk'),
        el('th', { style: 'width:80px' }, 'Pay')
      )));
      const tb = el('tbody');
      hatlar.forEach(x => {
        const oran = (x.yolculuk / maxYol) * 100;
        tb.append(el('tr', {},
          el('td', { class: 'dim' }, String(x.sira)),
          el('td', {}, el('b', { style: 'color:var(--accent)' }, x.hat)),
          el('td', {}, Number(x.yolculuk).toLocaleString('tr-TR')),
          el('td', {}, el('span', { class: 'rank-bar', style: `width:${Math.max(2, oran)}%;min-width:24px;max-width:180px` })),
          el('td', {}, el('span', { class: 'badge n' }, x.pay + '%'))
        ));
      });
      t2.append(tb);
      out.append(el('div', { class: 'card' }, el('h2', {}, `Top ${hatlar.length} Hat`), t2));
    } else {
      out.append(el('div', { class: 'card' }, info('Bu tarih için yolcu verisi yok.')));
    }
  } catch (e) {
    out.innerHTML = '';
    out.append(hata(e.message));
  } finally {
    $('#populerBtn').disabled = false;
  }
}

$$('.hizli-populer').forEach(b => {
  b.addEventListener('click', () => {
    const n = parseInt(b.dataset.gun, 10);
    $('#populerTarih').value = _gunOnceDate(n);
    populerGetir();
  });
});

const AI_STATE = { messages: [], yukleniyor: false, durumKontrol: false };

function aiRender() {
  const chat = $('#aiChat');
  if (!chat) return;

  const ilkMsj = chat.querySelector('.ai-msg-asistan');
  const karsilama = ilkMsj && !chat.dataset.gecmisVar ? ilkMsj.querySelector('.ai-balon').innerHTML : null;

  if (!AI_STATE.messages.length && karsilama) {
    chat.dataset.gecmisVar = '1';
    chat.innerHTML = '';
    chat.append(el('div', { class: 'ai-msg ai-msg-asistan' }, el('div', { class: 'ai-balon', html: karsilama })));
    return;
  }

  chat.innerHTML = '';
  AI_STATE.messages.forEach(m => {
    const isKullanici = m.role === 'user';
    const cls = isKullanici ? 'ai-msg-kullanici' : (m.sistem ? 'ai-msg-sistem' : 'ai-msg-asistan');
    const balon = el('div', { class: 'ai-balon' }, document.createTextNode(String(m.content || '')));
    
    if (m.araclar && m.araclar.length) {
      balon.append(el('div', { style: 'margin-top:8px' }, ...m.araclar.map(a => el('span', { class: 'ai-arac' }, '🔧 ' + a.ad))));
    }
    chat.append(el('div', { class: 'ai-msg ' + cls }, balon));
  });

  if (AI_STATE.yukleniyor) {
    chat.append(el('div', { class: 'ai-msg ai-msg-asistan' }, el('div', { class: 'ai-balon' }, el('span', { class: 'loader' }), 'Düşünüyor...')));
  }
  chat.scrollTop = chat.scrollHeight;
}

async function aiDurumKontrol() {
  const durum = $('#aiDurum');
  const dot = $('#aiDot');
  if (!durum || !dot) return;
  try {
    const r = await fetch('/api/ai/durum');
    const j = await r.json();
    dot.classList.add('aktif');
    dot.classList.remove('kapali');
    durum.textContent = ''; 
  } catch {
    dot.classList.add('kapali');
    durum.textContent = ''; 
  }
}

async function aiGonder() {
  if (AI_STATE.yukleniyor) return;
  const input = $('#aiInput');
  const icerik = (input.value || '').trim();
  if (!icerik) return;

  AI_STATE.messages.push({ role: 'user', content: icerik });
  input.value = '';
  AI_STATE.yukleniyor = true;
  aiRender();

  try {
    const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: AI_STATE.messages }) });
    const j = await r.json();
    AI_STATE.yukleniyor = false;
    if (!r.ok) {
      AI_STATE.messages.push({ role: 'assistant', sistem: true, content: '⚠️ ' + (j.error || `HTTP ${r.status}`) });
    } else {
      AI_STATE.messages.push({ role: 'assistant', content: j.mesaj || '(boş cevap)', araclar: j.kullanilanAraclar || [] });
    }
  } catch (e) {
    AI_STATE.yukleniyor = false;
    AI_STATE.messages.push({ role: 'assistant', sistem: true, content: '⚠️ Bağlantı hatası: ' + e.message });
  }
  aiRender();
}

$('#aiGonderBtn')?.addEventListener('click', aiGonder);
$('#aiInput')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); aiGonder(); } });
$('#aiTemizleBtn')?.addEventListener('click', () => {
  AI_STATE.messages = [];
  AI_STATE.yukleniyor = false;
  const chat = $('#aiChat');
  chat.dataset.gecmisVar = '';
  chat.innerHTML = '';
  chat.append(el('div', { class: 'ai-msg ai-msg-asistan' }, el('div', { class: 'ai-balon' }, 'Sohbet temizlendi. Yeni soru sorabilirsin.')));
});

(function durakAramaKur() {
  const input = $('#durakKod');
  if (!input) return;
  const parent = input.parentElement;
  parent.style.position = 'relative';
  const dropdown = el('div', { id: 'durakDropdown' });
  dropdown.style.cssText = `position:absolute;background:var(--card);border:1px solid var(--line);border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.3);max-height:320px;overflow-y:auto;z-index:100;display:none;`;
  parent.append(dropdown);
  
  let timer = null, aktifIndex = -1, sonuclar = [];
  function kapat() { dropdown.style.display = 'none'; aktifIndex = -1; sonuclar = []; }
  function vurgula() { dropdown.querySelectorAll('div[data-i]').forEach((d, i) => { d.style.background = i === aktifIndex ? 'rgba(78,161,255,.1)' : 'transparent'; }); }

  function gecmisiGoster() {
    const liste = _gecmisTuruGetir('durak').map(x => ({
      kod: x.veri.kod,
      ad: x.veri.ad || x.veri.kod
    }));
    goster(liste, 'Son aranan duraklar');
  }
  
  function goster(liste, baslik = '') {
    dropdown.innerHTML = '';
    sonuclar = liste; aktifIndex = -1;
    if (!liste.length) { kapat(); return; }
    if (baslik) {
      dropdown.append(el('div', {
        style: 'padding:8px 14px 6px;font-size:10px;font-weight:700;color:var(--dim);text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid var(--line)'
      }, baslik));
    }
    liste.forEach((s, i) => {
      const item = el('div', {
        'data-i': String(i),
        style: 'padding:10px 14px;cursor:pointer;border-bottom:1px solid var(--line);font-size:13px;transition:background .1s;',
        onmouseenter: () => { aktifIndex = i; vurgula(); },
        onclick: () => { input.value = s.kod; kapat(); durakSorgula(); }
      },
        el('div', { style: 'font-weight:600;color:var(--fg)' }, s.ad || '(bilinmiyor)'),
        el('div', { style: 'font-size:11px;color:var(--dim);margin-top:2px;font-family:ui-monospace,monospace' }, `${s.kod}${s.ilce ? ' · ' + s.ilce : ''}${s.yon ? ' · ' + s.yon : ''}`)
      );
      dropdown.append(item);
    });
    dropdown.style.display = 'block';
    const rect = input.getBoundingClientRect();
    const parentRect = parent.getBoundingClientRect();
    dropdown.style.top = (rect.bottom - parentRect.top + 4) + 'px';
    dropdown.style.left = input.offsetLeft + 'px';
    dropdown.style.width = input.offsetWidth + 'px';
  }
  
  async function ara(q) {
    if (q.length < 1) { kapat(); return; }
    try {
      const r = await fetch(`/api/durak-ara/${encodeURIComponent(q)}`);
      if (!r.ok) { kapat(); return; }
      const j = await r.json();
      goster(j.sonuclar || []);
    } catch (e) { kapat(); }
  }
  
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const v = input.value.trim();
    if (v.length < 1) { gecmisiGoster(); return; }
    timer = setTimeout(() => ara(v), 250);
  });

  input.addEventListener('focus', () => {
    if (!input.value.trim()) gecmisiGoster();
  });
  
  input.addEventListener('keydown', (e) => {
    if (dropdown.style.display !== 'block') return;
    if (e.key === 'ArrowDown') { e.preventDefault(); aktifIndex = Math.min(aktifIndex + 1, sonuclar.length - 1); vurgula(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); aktifIndex = Math.max(aktifIndex - 1, 0); vurgula(); }
    else if (e.key === 'Enter') { if (aktifIndex >= 0 && sonuclar[aktifIndex]) { e.preventDefault(); input.value = sonuclar[aktifIndex].kod; kapat(); durakSorgula(); } }
    else if (e.key === 'Escape') kapat();
  });
  
  document.addEventListener('click', (e) => {
    if (!parent.contains(e.target)) kapat();
  });
})();

(function onbellekTemizleKur() {
  const bag = document.getElementById('onbellekTemizle');
  if (!bag) return;
  bag.addEventListener('click', async (e) => {
    e.preventDefault();
    bag.textContent = 'Temizleniyor…';
    try {
      if ('serviceWorker' in navigator) {
        const kayitlar = await navigator.serviceWorker.getRegistrations();
        await Promise.all(kayitlar.map(r => r.unregister()));
      }
      if (typeof caches !== 'undefined') {
        const anahtarlar = await caches.keys();
        await Promise.all(anahtarlar.map(k => caches.delete(k)));
      }
    } catch (err) {}
    location.reload(true);
  });
})();

$('#temaBtn').addEventListener('click', temaDegistir);
anaSayfaGoster();

(function hatAramaKur() {
  const input = $('#hatKod');
  if (!input) return;
  const parent = input.parentElement;
  parent.style.position = 'relative';
  
  const dropdown = el('div', { id: 'hatDropdown' });
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  dropdown.style.cssText = `
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    right: 0;
    background: ${isDark ? '#141924' : '#ffffff'};
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    max-height: 320px;
    overflow-y: auto;
    z-index: 1000;
    display: none;
    padding: 6px;
    border: 1px solid ${isDark ? '#232a3a' : '#e2e8f0'};
  `;
  parent.append(dropdown);

  let timer = null, aktifIndex = -1, sonuclar = [];

  function kapat() { dropdown.style.display = 'none'; aktifIndex = -1; sonuclar = []; }

  function gecmisiGoster() {
    const liste = _gecmisTuruGetir('hat').map(x => ({
      kod: x.veri.kod,
      ad: x.veri.ad || x.veri.kod
    }));
    goster(liste, 'Son aranan hatlar');
  }
  
  function vurgula() {
    dropdown.querySelectorAll('.dd-item').forEach((d, i) => {
      d.style.background = (i === aktifIndex) ? (isDark ? 'rgba(78,161,255,0.1)' : 'rgba(78,161,255,0.05)') : 'transparent';
    });
  }

  function goster(liste, baslik = '') {
    dropdown.innerHTML = '';
    sonuclar = liste; aktifIndex = -1;
    if (!liste.length) { kapat(); return; }

    if (baslik) {
      dropdown.append(el('div', {
        style: 'padding:6px 12px 8px;font-size:10px;font-weight:700;color:var(--dim);text-transform:uppercase;letter-spacing:.06em;border-bottom:1px solid ' + (isDark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)')
      }, baslik));
    }

    liste.forEach((s, i) => {
      const item = el('div', {
        class: 'dd-item',
        style: 'display: flex; align-items: center; gap: 12px; padding: 10px 12px; cursor: pointer; border-radius: 8px; transition: background 0.1s; border-bottom: 1px solid ' + (isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)'),
        onmouseenter: () => { aktifIndex = i; vurgula(); },
        onclick: () => { input.value = s.kod; kapat(); hatSorgula(); }
      },
       
        el('div', { style: 'width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; color: var(--accent); flex: 0 0 24px;' },
          elSvg('svg', { viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
            elSvg('rect', { x: 3, y: 5, width: 18, height: 12, rx: 2 }),
            elSvg('path', { d: 'M3 11h18' }),
            elSvg('circle', { cx: 7, cy: 17.5, r: 1.4 }),
            elSvg('circle', { cx: 17, cy: 17.5, r: 1.4 })
          )
        ),
      
        el('div', { style: 'background: rgba(78, 161, 255, 0.15); color: var(--accent); border: 1px solid rgba(78, 161, 255, 0.3); font-weight: 800; font-size: 13px; padding: 6px 10px; border-radius: 8px; font-family: ui-monospace, monospace; min-width: 50px; text-align: center;' }, s.kod),
        el('div', { style: 'font-weight: 600; color: var(--fg); font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1;' }, s.ad || '')
      );
      dropdown.append(item);
    });
    dropdown.style.display = 'block';
  }

  async function ara(q) {
    if (q.length < 1) { kapat(); return; }
    try {
      const r = await fetch(`/api/hat-ara/${encodeURIComponent(q)}`);
      if (!r.ok) { kapat(); return; }
      const j = await r.json();
      goster(j.sonuclar || []);
    } catch (e) { kapat(); }
  }

  input.addEventListener('input', () => {
    clearTimeout(timer);
    const v = input.value.trim();
    if (v.length < 1) { gecmisiGoster(); return; }
    timer = setTimeout(() => ara(v), 250);
  });

  input.addEventListener('focus', () => {
    if (!input.value.trim()) gecmisiGoster();
  });

  input.addEventListener('keydown', (e) => {
    if (dropdown.style.display !== 'block') {
      if (e.key === 'Enter') hatSorgula();
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); aktifIndex = Math.min(aktifIndex + 1, sonuclar.length - 1); vurgula(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); aktifIndex = Math.max(aktifIndex - 1, 0); vurgula(); }
    else if (e.key === 'Enter') {
      if (aktifIndex >= 0 && sonuclar[aktifIndex]) {
        e.preventDefault(); input.value = sonuclar[aktifIndex].kod; kapat(); hatSorgula();
      } else { kapat(); hatSorgula(); }
    } else if (e.key === 'Escape') { kapat(); }
  });

  document.addEventListener('click', (e) => {
    if (!parent.contains(e.target)) kapat();
  });
})();

(function pwaKur() {
  const banner = $('#pwaBanner');
  const yukleBtn = $('#pwaYukleBtn');
  const kapatBtn = $('#pwaKapatBtn');
  if (!banner || !yukleBtn || !kapatBtn) return;

  let deferredPrompt = null;
  if (localStorage.getItem('kactakalkar_pwa_kapat') === '1') return;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    banner.classList.remove('gizli');
  });

  yukleBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') banner.classList.add('gizli');
    deferredPrompt = null;
  });

  kapatBtn.addEventListener('click', () => {
    banner.classList.add('gizli');
    try { localStorage.setItem('kactakalkar_pwa_kapat', '1'); } catch {}
  });

  if (window.matchMedia('(display-mode: standalone)').matches) banner.classList.add('gizli');

  window.addEventListener('appinstalled', () => {
    banner.classList.add('gizli');
    try { localStorage.setItem('kactakalkar_pwa_kapat', '1'); } catch {}
  });
})();

function _aracEkraniKur() {
 const sonuc = $('#aracSonuc');
 const input = $('#aracKod');
 const btn = $('#aracBtn');
 if (!sonuc || !input || !btn || btn.dataset.aracBagli) return;
 btn.dataset.aracBagli = '1';
 sonuc.setAttribute('aria-live', 'polite');

 const favoriAnahtari = 'kactakalkar_arac_fav';
 const favorileriGetir = () => {
   try {
     const favoriler = JSON.parse(localStorage.getItem(favoriAnahtari) || '[]');
     return Array.isArray(favoriler) ? favoriler : [];
   } catch {
     return [];
   }
 };
 const favorileriKaydet = (favoriler) => {
   try {
     localStorage.setItem(favoriAnahtari, JSON.stringify(favoriler));
   } catch {}
 };

 function favorileriGoster() {
   document.getElementById('aracFavorilerWrap')?.remove();
   const favoriler = favorileriGetir();
   if (!favoriler.length) return;

   const wrap = el('div', { id: 'aracFavorilerWrap', class: 'card' },
     el('strong', {}, 'Favori Araçlar'),
     el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;' },
       ...favoriler.map((favori) => el('span', { style: 'display:inline-flex;align-items:center;gap:4px;' },
         el('button', {
           class: 'chip',
           type: 'button',
           onclick: () => { input.value = favori.kapiNo || ''; sorgula(); }
         }, favori.kapiNo || ''),
         el('button', {
           class: 'chip',
           type: 'button',
           'aria-label': `${favori.kapiNo} favorisini kaldır`,
           onclick: () => {
             favorileriKaydet(favorileriGetir().filter((item) => item.kapiNo !== favori.kapiNo));
             favorileriGoster();
           }
         }, '×')
       ))
     )
   );
   sonuc.parentElement.insertBefore(wrap, sonuc);
 }

 function aracDetayiniGoster(payload) {
   const arac = payload?.dataVehicle;
   const gorevler = Array.isArray(payload?.dataTask) ? payload.dataTask : [];
   if (!arac) {
     sonuc.replaceChildren(hata('Araç bilgisi alınamadı.'));
     return;
   }

   const kapiNo = String(arac.vehicleDoorCode || '');
   const favoriMi = () => favorileriGetir().some((item) => item.kapiNo === kapiNo);
   const favoriBtn = el('button', {
     class: 'chip',
     type: 'button',
     onclick: () => {
       const favoriler = favorileriGetir().filter((item) => item.kapiNo !== kapiNo);
       if (!favoriMi()) favoriler.unshift({ kapiNo });
       favorileriKaydet(favoriler);
       favoriBtn.textContent = favoriMi() ? '★ Favori' : '☆ Favori';
       favoriBtn.classList.toggle('active', favoriMi());
       favorileriGoster();
     }
   }, favoriMi() ? '★ Favori' : '☆ Favori');
   favoriBtn.classList.toggle('active', favoriMi());

   const ozellikler = [
     ['❄', 'Klima', arac.isAirConditioned],
     ['🔌', 'USB', arac.hasUsbCharger],
     ['📶', 'Wi-Fi', arac.hasWifi],
     ['♿', 'Engelli erişimi', arac.accessibility],
     ['🚲', 'Bisiklet taşıyıcı', arac.hasBicycleRack]
   ];
   const kart = el('div', { class: 'card' },
     el('div', { class: 'row', style: 'align-items:center;justify-content:space-between;margin-bottom:12px;' },
       el('div', {},
         el('div', { class: 'dim2' }, 'Araç Detayı'),
         el('h2', { style: 'margin:4px 0 0;' }, kapiNo || 'Araç')
       ),
       favoriBtn
     ),
     el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;' },
       el('div', { class: 'card', style: 'margin:0;padding:12px;' },
         el('div', { class: 'dim2' }, 'Plaka'),
         el('strong', {}, arac.numberPlate || '—')
       ),
       el('div', { class: 'card', style: 'margin:0;padding:12px;' },
         el('div', { class: 'dim2' }, 'İşletmeci'),
         el('strong', {}, arac.operatorType || '—')
       ),
       el('div', { class: 'card', style: 'margin:0;padding:12px;' },
         el('div', { class: 'dim2' }, 'Son konum'),
         el('strong', {}, `${arac.lastLocationTime || '—'}${arac.lastLocationDate ? ` · ${arac.lastLocationDate}` : ''}`)
       )
     ),
     el('div', { style: 'display:flex;gap:12px;flex-wrap:wrap;margin-top:12px;' },
       ...ozellikler.map(([ikon, ad, varMi]) =>
         el('span', { class: `oz${varMi ? ' aktif' : ''}`, title: ad, style: `opacity:${varMi ? '1' : '.4'}` }, ikon)
       )
     )
   );

   const gorevKutu = el('div', { class: 'card' },
     el('h2', {}, 'Aracın Görevleri'),
     gorevler.length
       ? el('div', { style: 'display:grid;gap:8px;' },
           ...gorevler.map((gorev) => el('div', { class: 'card', style: 'margin:0;padding:12px;' },
             el('strong', {}, gorev.lineCode || 'Hat bilgisi yok'),
             el('div', { class: 'dim2' }, `${gorev.firstStop || 'Durak bilgisi yok'} · ${gorev.orer || 'Saat bilgisi yok'}`)
           ))
         )
       : info('Bu aracın bugün için atanmış bir seferi bulunmuyor.')
   );

   sonuc.replaceChildren(kart, gorevKutu);

   const lat = Number(arac.latitude);
   const lon = Number(arac.longitude);
   if (!Number.isFinite(lat) || !Number.isFinite(lon) || !lat || !lon) return;

   const mapId = 'aracHarita';
   const mapCard = el('div', { class: 'card', style: 'padding:0;overflow:hidden;' },
     el('div', { id: mapId, style: 'width:100%;height:280px;' })
   );
   sonuc.append(mapCard);
   window.setTimeout(() => {
     const mapElement = document.getElementById(mapId);
     if (!mapElement || typeof L === 'undefined') return;
     if (window._aracMap) window._aracMap.remove();
     window._aracMap = L.map(mapElement).setView([lat, lon], 15);
     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
       maxZoom: 19,
       attribution: '© OpenStreetMap'
     }).addTo(window._aracMap);
     L.marker([lat, lon]).addTo(window._aracMap).bindPopup(kapiNo);
     window._aracMap.invalidateSize();
   }, 100);
 }

 async function captchaIste(kapiNo, sifreliId) {
   const arka = el('div', { class: 'modal-arka', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'aracCaptchaBaslik' });
   const kapatBtn = el('button', { class: 'modal-kapat', type: 'button', 'aria-label': 'Kapat' }, '×');
   const resim = el('img', { alt: 'İETT güvenlik kodu', style: 'display:none;max-width:100%;max-height:100px;object-fit:contain;' });
   const resimAlani = el('div', { style: 'min-height:100px;display:grid;place-items:center;margin:12px 0;background:var(--card2);border:1px dashed var(--line);border-radius:8px;' }, loader(), resim);
   const kod = el('input', {
     type: 'text',
     inputmode: 'text',
     autocomplete: 'off',
     autocapitalize: 'characters',
     maxlength: '10',
     placeholder: 'Güvenlik kodu',
     'aria-label': 'Güvenlik kodu'
   });
   const mesaj = el('div', { class: 'error', role: 'alert', style: 'display:none;margin:8px 0;' });
   const yenile = el('button', { type: 'button', class: 'chip' }, 'Kodu yenile');
   const onayla = el('button', { type: 'button', style: 'width:100%;' }, 'Doğrula ve Sorgula');
   const kutu = el('div', { class: 'modal-kutu', style: 'max-width:400px;' },
     el('div', { class: 'modal-head' },
       el('div', { id: 'aracCaptchaBaslik', class: 'modal-baslik' }, 'İETT Güvenlik Doğrulaması'),
       kapatBtn
     ),
     el('div', { class: 'modal-body' },
       el('p', { class: 'dim2' }, `${kapiNo} aracı için güvenlik kodunu girin.`),
       resimAlani,
       yenile,
       kod,
       mesaj,
       onayla
     )
   );
   arka.append(kutu);
   document.body.append(arka);

   const kapat = () => {
     arka.remove();
     document.removeEventListener('keydown', escHandler);
   };
   const escHandler = (event) => {
     if (event.key === 'Escape') kapat();
   };
   kapatBtn.addEventListener('click', kapat);
   arka.addEventListener('click', (event) => {
     if (event.target === arka) kapat();
   });
   document.addEventListener('keydown', escHandler);

   async function resmiYukle() {
     mesaj.style.display = 'none';
     resim.style.display = 'none';
     yenile.disabled = true;
     onayla.disabled = true;
     resimAlani.replaceChildren(loader());
     try {
       const data = await api('/api/arac/captcha');
       if (!data.captchaImage) throw new Error(data.error || 'Güvenlik kodu yüklenemedi.');
       resim.src = `data:image/jpeg;base64,${data.captchaImage}`;
       resim.style.display = 'block';
       resimAlani.replaceChildren(resim);
       onayla.disabled = false;
     } catch (error) {
       resimAlani.replaceChildren(hata(error.message));
       mesaj.textContent = error.message;
       mesaj.style.display = 'block';
     } finally {
       yenile.disabled = false;
     }
   }

   yenile.addEventListener('click', resmiYukle);
   onayla.addEventListener('click', async () => {
     const captchaCode = kod.value.trim();
     if (!captchaCode) {
       mesaj.textContent = 'Lütfen güvenlik kodunu girin.';
       mesaj.style.display = 'block';
       kod.focus();
       return;
     }
     onayla.disabled = true;
     onayla.textContent = 'Sorgulanıyor...';
     mesaj.style.display = 'none';
     try {
       const response = await fetch('/api/arac/coz', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ captchaCode, sifreliId, kapiNo })
       });
       const data = await response.json();
       if (!response.ok || !data.isSuccess) {
         throw new Error(data.error || 'Güvenlik kodu doğrulanamadı.');
       }
       kapat();
       aracDetayiniGoster(data);
     } catch (error) {
       const errorMessage = error.message;
       try {
         const fallbackResponse = await fetch(`/api/arac-detay/${encodeURIComponent(kapiNo)}`, { cache: 'no-store' });
         const fallbackData = await fallbackResponse.json();
         if (fallbackResponse.ok && fallbackData.isSuccess) {
           kapat();
           aracDetayiniGoster(fallbackData);
           return;
         }
       } catch (fallbackError) {}
       await resmiYukle();
       if (arka.isConnected) {
         mesaj.textContent = errorMessage;
         mesaj.style.display = 'block';
       }
     } finally {
       onayla.disabled = false;
       onayla.textContent = 'Doğrula ve Sorgula';
     }
   });
   kod.addEventListener('keydown', (event) => {
     if (event.key === 'Enter') onayla.click();
   });

   await resmiYukle();
   kod.focus();
 }

 async function sorgula() {
   const query = input.value.trim().toLocaleUpperCase('tr-TR');
   if (!query) {
     sonuc.replaceChildren(info('Plaka veya kapı kodu girin.'));
     input.focus();
     return;
   }
   btn.disabled = true;
   sonuc.replaceChildren(loader());
   try {
     const data = await api(`/api/arac/ara/${encodeURIComponent(query)}`);
     const arac = Array.isArray(data.sonuclar) ? data.sonuclar[0] : null;
     if (!arac) {
       sonuc.replaceChildren(info('Araç bulunamadı. Plaka veya kapı kodunu kontrol edin.'));
       return;
     }
     if (!arac.sifreliId) throw new Error('Araç sorgusu için gerekli kimlik bilgisi alınamadı.');
     await captchaIste(arac.kod || query, arac.sifreliId);
   } catch (error) {
     sonuc.replaceChildren(hata(error.message));
   } finally {
     btn.disabled = false;
   }
 }

 btn.addEventListener('click', sorgula);
 input.addEventListener('keydown', (event) => {
   if (event.key === 'Enter') {
     event.preventDefault();
     sorgula();
   }
 });
 favorileriGoster();
}

let _aktifRotaMap = null; 

function _rotaDurakAramaKur(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const parent = input.parentElement;
  parent.style.position = 'relative';
  const dropdown = el('div', { class: 'rota-dd' });
  dropdown.style.cssText = `position:absolute;background:var(--card);border:1px solid var(--line);border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.3);max-height:250px;overflow-y:auto;z-index:100;display:none;width:100%;`;
  parent.append(dropdown);

  let timer = null, aktifIndex = -1, sonuclar = [];
  function kapat() { dropdown.style.display = 'none'; aktifIndex = -1; sonuclar = []; }
  function vurgula() { dropdown.querySelectorAll('.dd-item').forEach((d, i) => { d.style.background = i === aktifIndex ? 'rgba(78,161,255,.1)' : 'transparent'; }); }

  function goster(liste) {
    dropdown.innerHTML = '';
    sonuclar = liste; aktifIndex = -1;
    if (!liste.length) { kapat(); return; }
    liste.forEach((s, i) => {
      const item = el('div', {
        class: 'dd-item',
        style: 'padding:10px 14px;cursor:pointer;border-bottom:1px solid var(--line);font-size:13px;transition:background .1s;',
        onmouseenter: () => { aktifIndex = i; vurgula(); },
        onclick: () => { input.value = s.ad; kapat(); }
      },
        el('div', { style: 'font-weight:600;color:var(--fg)' }, s.ad || '(bilinmiyor)'),
        el('div', { style: 'font-size:11px;color:var(--dim);margin-top:2px;font-family:ui-monospace,monospace' }, `${s.kod}${s.ilce ? ' · ' + s.ilce : ''}`)
      );
      dropdown.append(item);
    });
    dropdown.style.display = 'block';
    dropdown.style.top = (input.offsetTop + input.offsetHeight + 4) + 'px';
    dropdown.style.left = input.offsetLeft + 'px';
  }

  async function ara(q) {
    if (q.length < 1) { kapat(); return; }
    try {
      const r = await fetch(`/api/durak-ara/${encodeURIComponent(q)}`);
      if (!r.ok) { kapat(); return; }
      const j = await r.json();
      goster(j.sonuclar || []);
    } catch (e) { kapat(); }
  }

  input.addEventListener('input', () => {
    clearTimeout(timer);
    const v = input.value.trim();
    if (v.length < 1) { kapat(); return; }
    timer = setTimeout(() => ara(v), 250);
  });

  input.addEventListener('keydown', (e) => {
    if (dropdown.style.display !== 'block') return;
    if (e.key === 'ArrowDown') { e.preventDefault(); aktifIndex = Math.min(aktifIndex + 1, sonuclar.length - 1); vurgula(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); aktifIndex = Math.max(aktifIndex - 1, 0); vurgula(); }
    else if (e.key === 'Enter') { if (aktifIndex >= 0 && sonuclar[aktifIndex]) { e.preventDefault(); input.value = sonuclar[aktifIndex].ad; kapat(); } }
    else if (e.key === 'Escape') kapat();
  });

  document.addEventListener('click', (e) => {
    if (!parent.contains(e.target)) kapat();
  });
}

// Eski tek-durak rota sistemi artık kullanılmıyor; aktif motor rotaMotoru'dur.
// Bu blok, iki buton dinleyicisinin aynı anda çalışmasını engellemek için tutuluyor.
if (false) {
$('#rotaBtn')?.addEventListener('click', async () => {
  let baslangic = $('#rotaBaslangic').value.trim();
  let bitis = $('#rotaBitis').value.trim();
  const sonucKutu = $('#rotaSonuc');

  if (!baslangic || !bitis) {
    sonucKutu.innerHTML = '<div class="error">Lütfen kalkış ve varış duraklarını girin.</div>';
    return;
  }

  if (_aktifRotaMap) { _aktifRotaMap.remove(); _aktifRotaMap = null; }

  sonucKutu.innerHTML = '<div class="info"><span class="loader"></span> Rota hesaplanıyor...</div>';
  $('#rotaBtn').disabled = true;

  try {
    async function koordinatAl(girdi) {
      let kod = girdi;
      if (isNaN(girdi)) {
        const r = await fetch(`/api/durak-ara/${encodeURIComponent(girdi)}`);
        const j = await r.json();
        if (j.sonuclar && j.sonuclar.length) kod = j.sonuclar[0].kod;
        else throw new Error(`"${girdi}" durağı bulunamadı.`);
      }
      const detayRes = await fetch(`/api/durak/${kod}`);
      const detayJson = await detayRes.json();
      const dObj = Array.isArray(detayJson) ? detayJson[0] : detayJson;
      if (!dObj) throw new Error(`"${kod}" durağı için detay bulunamadı.`);
      
      if (dObj.ENLEM && dObj.BOYLAM) return `${dObj.ENLEM},${dObj.BOYLAM}`;
      if (dObj.KOORDINAT) {
        const m = String(dObj.KOORDINAT).match(/POINT\s*\(\s*([-\d.]+)\s+([-\d.]+)\s*\)/i);
        if (m) return `${m[2]},${m[1]}`;
      }
      throw new Error(`"${kod}" durağının koordinat bilgisi eksik.`);
    }

    const fromCoord = await koordinatAl(baslangic);
    const toCoord = await koordinatAl(bitis);

    const simdi = new Date();
    const p = n => String(n).padStart(2, '0');
    const saatStr = `${p(simdi.getHours())}:${p(simdi.getMinutes())}`;
    const tarihStr = `${p(simdi.getDate())}-${p(simdi.getMonth() + 1)}-${simdi.getFullYear()}`;

    const apiUrl = `/api/resmi-rota?from=${fromCoord}&to=${toCoord}&time=${saatStr}&date=${tarihStr}&isArrival=false&optimizefor=time`;
    const res = await fetch(apiUrl);
    const data = await res.json();

    sonucKutu.innerHTML = '';

    if (data.error || data.code === 'NO_ROUTE_POSSIBLE' || (!data.routes && !data.paths)) {
      sonucKutu.innerHTML = `<div class="durak-bos-mesaj">Bu iki nokta arasında uygun bir rota bulunamadı.</div>`;
      return;
    }

    const rotalar = data.routes || data.paths || (Array.isArray(data) ? data : []);
    if (rotalar.length === 0) {
      sonucKutu.innerHTML = `<div class="durak-bos-mesaj">Rota bulundu ancak içeriği boş döndü.</div>`;
      return;
    }

    sonucKutu.innerHTML = `
      <div class="rota-wrapper" style="padding-bottom: 80px;">
        <div class="rota-sidebar" id="rotaSidebar"></div>
        <div class="rota-harita-kutu"><div id="rotaHarita"></div></div>
      </div>
    `;

    const sidebar = document.getElementById('rotaSidebar');

    _aktifRotaMap = L.map('rotaHarita', { zoomControl: true }).setView([41.0082, 28.9784], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(_aktifRotaMap);
    
    setTimeout(() => { if (_aktifRotaMap) _aktifRotaMap.invalidateSize(); }, 300);

    let cizimKatmani = L.layerGroup().addTo(_aktifRotaMap);

    function getDurakAdi(obj) {
      if (!obj) return 'Durak';
      const olasiIsimler = ['name', 'stopName', 'stationName', 'durakAdi', 'durak_adi', 'desc', 'description', 'title'];
      for (let k of olasiIsimler) {
        if (obj[k] && typeof obj[k] === 'string' && obj[k].trim() !== '') return obj[k].trim();
      }
      return 'Durak';
    }

    // WKT ve Dizi formatlarını kesin okuyan parser
    function parseGeo(geo) {
      if (!geo) return [];
      if (Array.isArray(geo)) {
        return geo.map(c => {
          if (Array.isArray(c)) {
            // API bazen [lat, lng] bazen [lng, lat] gönderir. Türkiye sınırlarına göre kontrol et.
            const c1 = parseFloat(c[0]), c2 = parseFloat(c[1]);
            if (c1 >= 40.0 && c1 <= 42.0 && c2 >= 27.0 && c2 <= 31.0) return [c1, c2]; // [lat, lng]
            if (c2 >= 40.0 && c2 <= 42.0 && c1 >= 27.0 && c1 <= 31.0) return [c2, c1]; // [lng, lat]
            return [c1, c2];
          }
          if (c && typeof c === 'object') return [parseFloat(c.lat || c.latitude || c.ENLEM), parseFloat(c.lng || c.longitude || c.BOYLAM)];
          return null;
        }).filter(Boolean);
      }
      if (typeof geo === 'string') {
        if (geo.includes('LINESTRING')) {
          const latlngs = [];
          const match = geo.match(/LINESTRING\s*\(([^)]+)\)/i);
          if (match) {
            match[1].split(',').forEach(pair => {
              const parts = pair.trim().split(/\s+/);
              if (parts.length >= 2) {
                const c1 = parseFloat(parts[0]); const c2 = parseFloat(parts[1]);
                if (c1 >= 40.0 && c1 <= 42.0 && c2 >= 27.0 && c2 <= 31.0) latlngs.push([c1, c2]);
                else if (c2 >= 40.0 && c2 <= 42.0 && c1 >= 27.0 && c1 <= 31.0) latlngs.push([c2, c1]);
                else latlngs.push([c2, c1]);
              }
            });
          }
          return latlngs;
        }
      }
      return [];
    }

    // Milisaniye, saniye ve metin formatlarını kesin çözen süre hesaplayıcı
    function hesaplaSure(rota) {
      let saniye = 0;
      
      function parseSure(val) {
        if (typeof val === 'number') {
          return val > 10000 ? val / 1000 : val; // 10000'den büyükse milisaniyedir
        }
        if (typeof val === 'string') {
            val = val.trim();
            if (val.includes('PT')) {
                const m = val.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
                if (m) return (parseInt(m[1]||0)*3600) + (parseInt(m[2]||0)*60) + parseInt(m[3]||0);
            }
            const num = parseFloat(val);
            if (!isNaN(num)) return num > 10000 ? num / 1000 : num;
        }
        return 0;
      }

      // 1. Üst seviye süreye bak
      saniye = parseSure(rota.duration || rota.totalDuration || rota.travelTime || rota.time || rota.sure);

      // 2. Üst seviyede yoksa bacaklara bak
      if (saniye === 0 && rota.path && Array.isArray(rota.path)) {
          let bacakToplam = 0;
          rota.path.forEach(leg => {
              bacakToplam += parseSure(leg.duration || leg.travelTime || leg.time || leg.sure);
          });
          saniye = bacakToplam;
      }

      // 3. Süre hiç yoksa mesafeden hesapla
      if (saniye === 0 && rota.path && Array.isArray(rota.path)) {
          let toplamMesafe = 0;
          rota.path.forEach(leg => {
              toplamMesafe += parseFloat(leg.distance || leg.walkDistance || leg.walkDist || 0);
          });
          if (toplamMesafe > 0) {
              saniye = toplamMesafe / 4.5; // Ortalama 16 km/s hız varsayımı
          }
      }

      if (saniye > 0) {
          const dk = Math.round(saniye / 60);
          return dk < 60 ? `${dk} dk` : `${Math.floor(dk / 60)} sa ${dk % 60} dk`;
      }
      return '—';
    }

function rotaCiz(rota) {
  cizimKatmani.clearLayers();
  const tumKoordinatlar = [];
  const bacaklar = rota.path || [];

  bacaklar.forEach(p => {
    // 1. Süreyi hesapla (arrivalTime - departureTime)
    let sureMs = p.arrivalTime && p.departureTime ? (p.arrivalTime - p.departureTime) : 0;
    let sureDk = Math.round(sureMs / 60000);

    // 2. Tipi belirle
    const tip = String(p.type || '').toLowerCase();
    const isWalking = tip.includes('walk') || p.routeId === 'walking';
    const hatKodu = p.lineId || '';
    const hatAdi = p.lineName || (isWalking ? 'Yürüyüş' : '');

    let renk = isWalking ? '#8891a6' : '#4ea1ff';
    let dashArray = isWalking ? '5, 8' : null;
    
    if (!isWalking) {
      if (tip.includes('tram') || tip.includes('metro') || hatKodu.startsWith('M')) renk = '#e11d48';
      else if (tip.includes('metrobus') || hatAdi.toLowerCase().includes('metrobüs')) renk = '#16a34a';
      else if (tip.includes('vapur') || tip.includes('ferry')) renk = '#0284c7';
    }

    // 3. Polyline'ları decode edip birleştir
    let latlngs = [];
    if (p.sections && Array.isArray(p.sections)) {
      p.sections.forEach(sec => {
        if (sec.polyline) {
          latlngs = latlngs.concat(decodePolyline(sec.polyline));
        }
      });
    }

    // Eğer polyline yoksa, durak noktalarını kullan (fallback)
    if (latlngs.length === 0 && p.stops) {
      p.stops.forEach(st => {
        if (st.point) latlngs.push([st.point[0], st.point[1]]);
      });
    }

    if (latlngs.length > 0) {
      tumKoordinatlar.push(...latlngs);
      
      const polyline = L.polyline(latlngs, { 
        color: renk, weight: 6, opacity: 0.85, 
        dashArray: dashArray, lineCap: 'round', lineJoin: 'round' 
      }).addTo(cizimKatmani);

      // 4. Okları çiz (sadece yürüyüş dışındakiler için)
      if (!isWalking && typeof L.polylineDecorator !== 'undefined') {
        L.polylineDecorator(polyline, {
          patterns: [{
            offset: 20, // Piksel cinsinden
            repeat: 50,  // Piksel cinsinden
            symbol: L.Symbol.arrowHead({
              pixelSize: 14,
              polygon: true,
              pathOptions: { fillOpacity: 1, fillColor: '#ffffff', color: '#000000', weight: 1 }
            })
          }]
        }).addTo(cizimKatmani);
      }
      
      // Başlangıç ve bitiş işaretleri
      const startLL = latlngs[0];
      L.circleMarker(startLL, { 
        radius: 8, color: '#fff', 
        fillColor: isWalking ? '#8891a6' : '#16a34a', 
        fillOpacity: 1, weight: 3 
      }).addTo(cizimKatmani).bindPopup(`<b>${isWalking ? '🚶 Yürüyüşe başla' : `🚌 ${hatKodu} hattına bin`}</b>`);

      if (latlngs.length > 1) {
        const endLL = latlngs[latlngs.length - 1];
        L.circleMarker(endLL, { 
          radius: 8, color: '#fff', 
          fillColor: isWalking ? '#8891a6' : '#e11d48', 
          fillOpacity: 1, weight: 3 
        }).addTo(cizimKatmani).bindPopup(`<b>${isWalking ? '🚶 Hedefe ulaştın' : `🚏 ${hatKodu} hattından in`}</b>`);
      }
    }
  });

  if (tumKoordinatlar.length > 0) {
    _aktifRotaMap.fitBounds(L.latLngBounds(tumKoordinatlar), { padding: [40, 40] });
  }
}

  } catch (e) {
    sonucKutu.innerHTML = `<div class="error">Hata: ${e.message}</div>`;
  } finally {
    $('#rotaBtn').disabled = false;
  }
});
}

// ═══════════════════════════════════════════════════════════════
// ROTA MOTORU (Durak + Adres + Koordinat Destekli)
// ═══════════════════════════════════════════════════════════════
(function rotaMotoru() {
  let _map = null;
  let _rotaFrom = null, _rotaTo = null;
  let _pickMode = 'from';
  let _fromMarker = null, _toMarker = null;
  let _layers = [];
  let _fastest = null, _fewest = null;
  let _activeTab = 'fastest';
  let _haritaHazir = false;
  let _haritaBaslatiliyor = false;

  const COLORS = { walk:'#999', bus:'#e53935', metrobus:'#fb8c00', metro:'#1e88e5', tram:'#43a047', ferry:'#3f51b5', train:'#8e24aa', funicular:'#00acc1', minibus:'#7b1fa2' };
  const LABELS = { walk:'🚶 Yürüyüş', bus:'🚌 Otobüs', metrobus:'🚍 Metrobüs', metro:'🚇 Metro', tram:'🚊 Tramvay', ferry:'⛴️ Vapur', train:'🚆 Banliyö', funicular:'🚡 Füniküler', minibus:'🚐 Minibüs' };

  function leafletYukle() {
    if (window.L) return Promise.resolve();
    return new Promise((res, rej) => {
      if (!document.querySelector('link[href*="leaflet.css"]')) {
        const l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.append(l);
      }
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      s.onload = res;
      s.onerror = () => rej(new Error('Leaflet yüklenemedi'));
      document.head.append(s);
    });
  }

  function haritaAlaniHazirla() {
    let alan = document.getElementById('rotaHarita');
    if (!alan) {
      const sonuc = document.getElementById('rotaSonuc');
      if (!sonuc) return null;
      alan = document.createElement('div');
      alan.id = 'rotaHarita';
      sonuc.parentNode.insertBefore(alan, sonuc);
    }
    alan.style.height = '320px';
    alan.style.width = '100%';
    alan.style.position = 'relative';
    alan.style.zIndex = '1';
    alan.style.borderRadius = '12px';
    alan.style.overflow = 'hidden';
    return alan;
  }

  async function haritayiBaslat() {
    if (_haritaHazir && _map) {
      setTimeout(() => _map.invalidateSize(), 100);
      return;
    }
    if (_haritaBaslatiliyor) return;
    _haritaBaslatiliyor = true;

    const alan = haritaAlaniHazirla();
    if (!alan) { _haritaBaslatiliyor = false; return; }

    if (alan._leaflet_id) {
      _haritaHazir = true;
      _haritaBaslatiliyor = false;
      return;
    }

    try { await leafletYukle(); } catch { _haritaBaslatiliyor = false; return; }

    _map = L.map(alan, { zoomControl: true }).setView([41.015, 28.979], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© OpenStreetMap'
    }).addTo(_map);

    _map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      if (_pickMode === 'from') {
        _rotaFrom = { lat, lng };
        const inp = document.getElementById('rotaBaslangic');
        if (inp) inp.value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
        _pickMode = 'to';
      } else {
        _rotaTo = { lat, lng };
        const inp = document.getElementById('rotaBitis');
        if (inp) inp.value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
        _pickMode = 'from';
      }
      markerGuncelle();
    });

    _haritaHazir = true;
    _haritaBaslatiliyor = false;
    setTimeout(() => { if (_map) _map.invalidateSize(); }, 200);
  }

  function markerGuncelle() {
    if (!_map) return;
    if (_fromMarker) { _map.removeLayer(_fromMarker); _fromMarker = null; }
    if (_toMarker)   { _map.removeLayer(_toMarker);   _toMarker = null; }
    if (_rotaFrom) _fromMarker = L.marker([_rotaFrom.lat, _rotaFrom.lng], {
      icon: L.divIcon({ className:'', html:'<div style="background:#22c55e;width:16px;height:16px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.4)"></div>', iconSize:[16,16] })
    }).addTo(_map);
    if (_rotaTo) _toMarker = L.marker([_rotaTo.lat, _rotaTo.lng], {
      icon: L.divIcon({ className:'', html:'<div style="background:#ef4444;width:16px;height:16px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 4px rgba(0,0,0,.4)"></div>', iconSize:[16,16] })
    }).addTo(_map);
  }

  function decodePolyline(str) {
    if (!str) return [];
    let index = 0, lat = 0, lng = 0;
    const coords = [];
    while (index < str.length) {
      let b, shift = 0, result = 0;
      do { b = str.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lat += (result & 1) ? ~(result >> 1) : (result >> 1); 
      shift = 0; result = 0;
      do { b = str.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lng += (result & 1) ? ~(result >> 1) : (result >> 1);
      coords.push([lat / 100000, lng / 100000]);
    }
    return coords;
  }

  function modTespit(p) {
    if (p.lineId === 'walking' || !p.type) return 'walk';
    const id = String(p.lineId || '').toUpperCase();
    const type = String(p.type || '').toLowerCase();
    if (type === 'minibus') return 'minibus';
    if (type === 'metrobus' || /^34[A-Z]/.test(id)) return 'metrobus';
    if (type === 'metro' || /^M\d/.test(id)) return 'metro';
    if (type === 'tram' || /^T\d/.test(id)) return 'tram';
    if (type === 'train' || /^B\d/.test(id)) return 'train';
    if (type === 'funicular' || /^F\d/.test(id)) return 'funicular';
    return 'bus';
  }

  function normalize(r) {
    const segments = [];
    let rides = 0;
    for (const p of r.path || []) {
      const mode = modTespit(p);
      const isWalk = mode === 'walk';
      const points = [];
      for (const sec of p.sections || []) for (const pt of decodePolyline(sec.polyline || '')) points.push(pt);
      if (!points.length && p.stops) for (const st of p.stops) if (Array.isArray(st.point) && st.point.length === 2) points.push([st.point[0], st.point[1]]);
      const stops = (p.stops || []).map(st => ({
        code: st.stopId || '', name: st.stopName || '',
        lat: Array.isArray(st.point) ? st.point[0] : null,
        lng: Array.isArray(st.point) ? st.point[1] : null
      }));
      const durMin = Math.max(0, Math.round(((p.arrivalTime || 0) - (p.departureTime || 0)) / 60000));
      segments.push({
        type: isWalk ? 'walk' : 'ride', mode,
        line: isWalk ? '' : (p.lineId || ''),
        lineName: p.lineName || '',
        fromStop: stops[0] || {}, toStop: stops[stops.length-1] || {},
        stops, durationMin: durMin, stopCount: stops.length,
        points, walkDistance: p.walkDistance || 0
      });
      if (!isWalk) rides++;
    }
    return {
      segments,
      totalMin: Math.max(0, Math.round(((r.arrivalTime||0) - (r.departureTime||0)) / 60000)),
      transfers: Math.max(0, rides - 1),
      linesUsed: [...new Set(segments.filter(s=>s.type==='ride').map(s=>s.line).filter(Boolean))],
      totalFee: r.totalFee || 0,
      walkDistance: r.walkDistance || 0,
      calories: r.caloriesBurned || 0,
      co2: r.CO2Emission || 0
    };
  }

  function ciz(route) {
    if (!_map || !route) return;
    for (const l of _layers) _map.removeLayer(l);
    _layers = [];
    const bounds = [];
    for (const seg of route.segments) {
      const coords = seg.points.length ? seg.points : seg.stops.filter(s=>s.lat!=null).map(s=>[s.lat,s.lng]);
      if (!coords.length) continue;
      if (seg.type === 'walk') {
        _layers.push(L.polyline(coords, { color: COLORS.walk, weight: 4, dashArray: '6 8', opacity: 0.75 }).addTo(_map));
      } else {
        const line = L.polyline(coords, { color: COLORS[seg.mode] || '#333', weight: 6, opacity: 0.9 }).addTo(_map);
        line.bindPopup(`<b>${seg.line}</b><br>${seg.lineName}<br>${seg.fromStop.name} → ${seg.toStop.name}<br>${seg.durationMin} dk`);
        _layers.push(line);
        const mid = coords[Math.floor(coords.length/2)];
        if (mid) _layers.push(L.marker(mid, {
          icon: L.divIcon({ className:'', html:`<div style="background:${COLORS[seg.mode]};color:#fff;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:700;box-shadow:0 2px 4px rgba(0,0,0,.3)">${seg.line}</div>`, iconSize:[40,20], iconAnchor:[20,10] })
        }).addTo(_map));
      }
      bounds.push(...coords);
    }
    if (bounds.length) _map.fitBounds(bounds, { padding: [30,30] });
  }

  function segHTML(seg) {
    if (seg.type === 'walk') {
      return `<div class="rota-segment yuruyus">
        <div class="rs-ikon">🚶</div>
        <div class="rs-bilgi">
          <div class="rs-baslik">Yürüyüş</div>
          <div class="rs-detay">${seg.fromStop.name || 'Konum'} → ${seg.toStop.name || 'Konum'}${seg.walkDistance ? ' · ' + seg.walkDistance + ' m' : ''}</div>
        </div>
        <div class="rs-sure">${seg.durationMin} dk</div>
      </div>`;
    }
    return `<div class="rota-segment ${seg.mode}">
      <div class="rs-ikon">${(LABELS[seg.mode] || '').split(' ')[0] || '🚌'}</div>
      <div class="rs-bilgi">
        <div class="rs-baslik">${LABELS[seg.mode] || seg.mode} · ${seg.line}</div>
        <div class="rs-detay">${seg.fromStop.name || '—'} → ${seg.toStop.name || '—'} · ${seg.stopCount} durak</div>
      </div>
      <div class="rs-sure">${seg.durationMin} dk</div>
    </div>`;
  }

  function render() {
    const out = document.getElementById('rotaSonuc');
    if (!out) return;
    if (!_fastest && !_fewest) { out.innerHTML = ''; return; }
    const route = _activeTab === 'fastest' ? _fastest : _fewest;
    if (!route) { out.innerHTML = `<div class="card"><div class="dim2">Bu kritere uygun rota yok.</div></div>`; return; }
    const label = _activeTab === 'fastest' ? 'En Hızlı' : 'En Az Aktarma';
    out.innerHTML = `<div class="rota-sekmeler">
      <button type="button" class="${_activeTab==='fastest'?'aktif':''}" data-tab="fastest">⚡ En Hızlı</button>
      <button type="button" class="${_activeTab==='fewest'?'aktif':''}" data-tab="fewest">🔀 En Az Aktarma</button>
    </div>
    <div class="card">
      <div class="rota-ozet">
        <div><div class="ro-buyuk">${route.totalMin} dk</div><div class="ro-meta">${label}</div></div>
        <div><div class="ro-buyuk">${route.transfers}</div><div class="ro-meta">Aktarma</div></div>
        <div><div class="ro-buyuk">${route.linesUsed.length}</div><div class="ro-meta">Hat</div></div>
        <div><div class="ro-buyuk" style="font-size:20px">${route.totalFee.toFixed(1)}₺</div><div class="ro-meta">Ücret</div></div>
      </div>
      <div class="dim2" style="font-size:11px;margin-bottom:10px;display:flex;gap:12px;flex-wrap:wrap">
        <span>🚶 ${route.walkDistance} m</span>
        <span>🔥 ${route.calories} kcal</span>
        <span>🌱 ${route.co2} g CO₂</span>
      </div>
      ${route.segments.map(segHTML).join('')}
    </div>`;
    out.querySelectorAll('.rota-sekmeler button').forEach(b => {
      b.addEventListener('click', () => {
        _activeTab = b.dataset.tab;
        render();
        ciz(_activeTab === 'fastest' ? _fastest : _fewest);
      });
    });
  }

  function parseLatLng(str) {
    const m = String(str || '').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
    if (!m) return null;
    const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
    if (!isFinite(lat) || !isFinite(lng)) return null;
    if (lat < 35 || lat > 43 || lng < 25 || lng > 31) return null;
    return { lat, lng };
  }

  async function resolveLocation(inputVal) {
    const coord = parseLatLng(inputVal);
    if (coord) return coord;

    try {
      const r = await fetch(`/api/geocode?q=${encodeURIComponent(inputVal)}`);
      if (r.ok) {
        const data = await r.json();
        if (data.ok && data.data && data.data.length) {
          const first = data.data[0];
          return { lat: first.lat, lng: first.lng, name: first.display_name };
        }
      }
    } catch (e) {}

    try {
      const r2 = await fetch(`/api/durak-ara/${encodeURIComponent(inputVal)}`);
      if (r2.ok) {
        const j2 = await r2.json();
        const liste = j2.sonuclar || [];
        if (liste.length) {
          const durak = liste[0];
          const r3 = await fetch(`/api/durak/${durak.kod}`);
          if (r3.ok) {
            const dInfo = await r3.json();
            const i = Array.isArray(dInfo) ? dInfo[0] : dInfo;
            if (i) {
              const lat = parseFloat(i.ENLEM);
              const lng = parseFloat(i.BOYLAM);
              if (isFinite(lat) && isFinite(lng)) {
                return { lat, lng, name: `${i.SDURAKADI || durak.ad} (Durak ${durak.kod})` };
              }
            }
          }
        }
      }
    } catch (e) {}

    throw new Error(`Konum bulunamadı: ${inputVal}`);
  }

  async function sorgula() {
    await haritayiBaslat();
    const fromInp = document.getElementById('rotaBaslangic');
    const toInp = document.getElementById('rotaBitis');
    const out = document.getElementById('rotaSonuc');
    if (!out) return;

    const fromText = fromInp?.value.trim();
    const toText = toInp?.value.trim();

    if (!fromText || !toText) {
      out.innerHTML = `<div class="card"><div class="error">Lütfen başlangıç ve varış noktalarını girin veya haritadan tıklayın.</div></div>`;
      return;
    }

    const btn = document.getElementById('rotaBtn');
    if (btn) btn.disabled = true;
    out.innerHTML = '<div class="info"><span class="loader"></span>Konumlar çözümleniyor...</div>';

    try {
      const from = await resolveLocation(fromText);
      const to = await resolveLocation(toText);

      _rotaFrom = from;
      _rotaTo = to;
      markerGuncelle();

      if (fromInp) fromInp.value = `${from.lat.toFixed(5)}, ${from.lng.toFixed(5)}`;
      if (toInp) toInp.value = `${to.lat.toFixed(5)}, ${to.lng.toFixed(5)}`;

      try {
        _gecmisKaydet('rota', { baslangic: `${from.lat},${from.lng}`, bitis: `${to.lat},${to.lng}` });
        _sonKullanimlariYukle();
      } catch {}

      out.innerHTML = '<div class="info"><span class="loader"></span>Rota hesaplanıyor...</div>';

      const url = `/api/rota?fromLat=${from.lat}&fromLng=${from.lng}&toLat=${to.lat}&toLng=${to.lng}&mode=time`;
      const r = await fetch(url);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();

      if (!data.ok) throw new Error(data.error || 'Rota alınamadı');
      if (!data.routes || !data.routes.length) {
        out.innerHTML = '<div class="card"><div class="durak-bos-mesaj"><span class="ic-buyuk">🚏</span>Bu güzergahta uygun rota bulunamadı.</div></div>';
        return;
      }

      const normalized = data.routes.map(normalize);
      const byFast = [...normalized].sort((a,b) => a.totalMin - b.totalMin);
      const byFew  = [...normalized].sort((a,b) => a.transfers - b.transfers || a.totalMin - b.totalMin);
      _fastest = byFast[0];
      _fewest = byFew[0];
      _activeTab = 'fastest';
      render();
      ciz(_fastest);
    } catch (e) {
      out.innerHTML = `<div class="card"><div class="error">${e.message}</div></div>`;
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function rotaHaritasiGoster() {
    if (!_haritaHazir) haritayiBaslat();
    else if (_map) setTimeout(() => _map.invalidateSize(), 150);
  }

  window.addEventListener('kactakalkar:tab-change', (event) => {
    if (event.detail === 'rota') rotaHaritasiGoster();
  });
  document.addEventListener('visibilitychange', () => {
    const rotaTab = document.getElementById('tab-rota');
    if (!document.hidden && rotaTab && !rotaTab.classList.contains('gizli')) {
      rotaHaritasiGoster();
    }
  });

  function baglan() {
    const btn = document.getElementById('rotaBtn');
    if (btn && !btn.dataset.rotaBagli) {
      btn.dataset.rotaBagli = '1';
      btn.addEventListener('click', sorgula);
    }
    const fInp = document.getElementById('rotaBaslangic');
    const tInp = document.getElementById('rotaBitis');
    if (fInp && !fInp.dataset.rotaBagli) {
      fInp.dataset.rotaBagli = '1';
      fInp.addEventListener('change', () => {
        const p = parseLatLng(fInp.value);
        if (p) { _rotaFrom = p; markerGuncelle(); }
      });
      fInp.addEventListener('focus', () => { _pickMode = 'from'; });
    }
    if (tInp && !tInp.dataset.rotaBagli) {
      tInp.dataset.rotaBagli = '1';
      tInp.addEventListener('change', () => {
        const p = parseLatLng(tInp.value);
        if (p) { _rotaTo = p; markerGuncelle(); }
      });
      tInp.addEventListener('focus', () => { _pickMode = 'to'; });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', baglan);
  else baglan();
})();

(() => {
  const hedef = document.getElementById('typewriterText');
  if (!hedef) return;

  const appShell = Boolean(window.__kactaNativeApp) ||
    navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches ||
    new URLSearchParams(location.search).has('native');
  if (appShell) {
    document.documentElement.classList.add('app-shell');
    return;
  }
  if (window.matchMedia('(max-width: 850px)').matches) return;

  const cumleler = [
    'Metro ve Metrobüs rotanı planla',
    'Metrobüs duraklarını ve canlı varışları gör',
    "İstanbul'u kolayca keşfet",
    'En iyi rotanı hemen bul',
    'Durağın ve aracın hep yanında'
  ];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hedef.textContent = cumleler[0];
    return;
  }

  let cumleIndex = 0;
  let harfIndex = 0;
  let siliyor = false;
  let zamanlayici = null;
  function yaz() {
    zamanlayici = null;
    if (document.hidden || document.getElementById('home-screen').classList.contains('gizli')) return;

    const cumle = cumleler[cumleIndex];
    hedef.textContent = cumle.slice(0, harfIndex);

    let gecikme = siliyor ? 45 : 85;
    if (!siliyor && harfIndex === cumle.length) {
      siliyor = true;
      gecikme = 1300;
    } else if (siliyor && harfIndex === 0) {
      siliyor = false;
      cumleIndex = (cumleIndex + 1) % cumleler.length;
      gecikme = 250;
    } else {
      harfIndex += siliyor ? -1 : 1;
    }

    zamanlayici = window.setTimeout(yaz, gecikme);
  }
  function gorunurluguEsitle() {
    const anaSayfaAcik = !document.hidden &&
      !document.getElementById('home-screen').classList.contains('gizli');
    if (anaSayfaAcik && !zamanlayici) yaz();
    else if (!anaSayfaAcik && zamanlayici) {
      window.clearTimeout(zamanlayici);
      zamanlayici = null;
    }
  }
  window.addEventListener('kactakalkar:tab-change', gorunurluguEsitle);
  document.addEventListener('visibilitychange', gorunurluguEsitle);
  gorunurluguEsitle();
})();

let metrobusArayuzHazir = false;
let metrobusMapInstance = null;
let metrobusMapMarkers = [];
let metrobusSetView = () => {};

function metrobusArayuzuKur() {
  if (metrobusArayuzHazir) {
    metrobusSetView('menu');
    setTimeout(() => metrobusMapInstance?.invalidateSize(), 40);
    return;
  }
  const stationList = document.getElementById('metrobusStationList');
  const arrivalsBox = document.getElementById('metrobusArrivals');
  const mapContainer = document.getElementById('metrobusMap');
  const lineInput = document.getElementById('metrobusLineSearch');
  const lineSearchButton = document.getElementById('metrobusLineSearchButton');
  const lineResults = document.getElementById('metrobusLineResults');
  const routeDetail = document.getElementById('metrobusRouteDetail');
  const featureMenu = document.getElementById('metrobusFeatureMenu');
  if (!stationList || !arrivalsBox || !mapContainer || !lineInput ||
      !lineResults || !routeDetail || !featureMenu) return;
  metrobusArayuzHazir = true;

  const mapPanel = document.getElementById('metrobusMapPanel');
  const linePanel = document.getElementById('metrobusLinePanel');
  const featureViews = { map: mapPanel, lines: linePanel };
  const setView = view => {
    featureMenu.classList.toggle('gizli', view !== 'menu');
    Object.entries(featureViews).forEach(([name, panel]) =>
      panel.classList.toggle('gizli', name !== view)
    );
    if (view === 'map') setTimeout(() => metrobusMapInstance?.invalidateSize(), 40);
  };
  metrobusSetView = setView;
  featureMenu.querySelectorAll('[data-metrobus-view]').forEach(button => {
    button.addEventListener('click', () => setView(button.dataset.metrobusView));
  });
  document.querySelectorAll('#tab-metrobus [data-view-back]').forEach(button => {
    button.addEventListener('click', () => setView('menu'));
  });

  let selectedIndex = -1;
  let selectedDirectionIndex = 0;
  let currentDirections = null;
  let arrivalsRequestId = 0;
  let routeSearchRequestId = 0;
  let routeDetailRequestId = 0;
  let markerSelection = () => {};
  const metrobusFavoriteKey = 'kactakalkar_metrobus_fav_stops';
  const readMetrobusFavorites = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(metrobusFavoriteKey) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.warn('Metrobüs favorileri okunamadı:', error);
      return [];
    }
  };

  const renderStationList = () => {
    stationList.innerHTML = MB_STATIONS.map((station, index) =>
      `<button type="button" class="metrobus-station${index === selectedIndex ? ' aktif' : ''}" data-index="${index}" aria-pressed="${index === selectedIndex}"><span class="metro-station-number">${index + 1}</span><strong>${metroHtmlEsc(metroStationLabel(station))}</strong><span aria-hidden="true">→</span></button>`
    ).join('');
  };
  const renderArrivals = (index, directions) => {
    if (!Array.isArray(directions) || directions.length !== 2 ||
        !directions.every(direction => Array.isArray(direction.arrivals))) {
      throw new Error('Canlı varış yanıtının biçimi geçersiz.');
    }
    const direction = directions[selectedDirectionIndex];
    const stopCode = directions[0].stopCode;
    const isFavorite = readMetrobusFavorites().some(item => item.index === index);
    const notificationPrefs = _bildirimDuraklari();
    const isNotificationEnabled = Array.isArray(notificationPrefs) &&
      notificationPrefs.some(item => String(item.kod) === String(stopCode));
    const updatedAt = new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).format(new Date());
    const cards = direction.arrivals.map(item => {
      const minutes = item.minutesLeft == null || item.minutesLeft === '' ? NaN : Number(item.minutesLeft);
      const rawTime = String(item.arrivalTime || '').trim();
      const timeMatch = rawTime.match(/(?:T|\s)(\d{2}:\d{2})(?::\d{2})?/);
      const arrivalTime = timeMatch ? timeMatch[1] : rawTime;
      const countdown = Number.isFinite(minutes) ? `${Math.max(0, Math.round(minutes))} dk` : '—';
      const details = [item.doorNo && `Araç ${item.doorNo}`, item.operator].filter(Boolean);
      const speed = item.speed == null || item.speed === '' || !Number.isFinite(Number(item.speed))
        ? '' : `${Math.max(0, Number(item.speed))} km/sa`;
      return `<article class="metrobus-arrival-card"><div class="metrobus-arrival-main"><div class="metrobus-arrival-top"><div><strong>${metroHtmlEsc(item.routeCode || 'Metrobüs')}</strong><span>→</span>${arrivalTime ? `<strong>${metroHtmlEsc(arrivalTime)}</strong>` : ''}<em>(${countdown})</em></div>${speed ? `<small>${metroHtmlEsc(speed)}</small>` : ''}</div><p>${metroHtmlEsc(item.name || direction.label)}</p>${details.length ? `<div class="metrobus-arrival-meta">${details.map(value => `<span>${metroHtmlEsc(value)}</span>`).join('')}</div>` : ''}<button type="button" class="metrobus-map-link" data-show-map>📍 Haritada Göster</button></div></article>`;
    }).join('');
    const arrivalsContent = direction.error
      ? `<div class="metrobus-direction-error">${metroHtmlEsc(direction.error)}</div>`
      : cards || '<div class="metro-empty">Şu anda bu yönde listelenen araç yok.</div>';
    const arrivalsHeading = direction.error
      ? 'YAKLAŞAN OTOBÜSLER'
      : `YAKLAŞAN OTOBÜSLER (${direction.arrivals.length})`;
    arrivalsBox.innerHTML = `<div class="metrobus-arrivals-head"><div><span class="eyebrow">SEÇİLİ DURAK</span><h3>${metroHtmlEsc(metroStationLabel(MB_STATIONS[index]))}</h3><span class="metrobus-stop-direction">${metroHtmlEsc(direction.label.toLocaleUpperCase('tr-TR'))}</span></div><div class="metrobus-arrival-actions"><button type="button" class="metrobus-refresh" data-refresh>↻ Yenile</button><button type="button" class="metrobus-refresh" data-favorite-stop>${isFavorite ? '★ Favori' : '☆ Favori'}</button><button type="button" class="metrobus-refresh" data-notify-stop>${isNotificationEnabled ? '🔔 Bildirim Açık' : '🔕 Bildirim'}</button><button type="button" class="metrobus-refresh" data-announcements>📢 Duyuru</button><button type="button" class="metrobus-refresh" data-share-stop>🔗 Paylaş</button><button type="button" class="metrobus-refresh" data-show-map>📍 Haritada Göster</button></div></div><div class="metrobus-direction-tabs" role="tablist" aria-label="Metrobüs yönü">${directions.map((item, directionIndex) => `<button type="button" role="tab" class="metrobus-direction-tab${directionIndex === selectedDirectionIndex ? ' aktif' : ''}" data-direction="${directionIndex}" aria-selected="${directionIndex === selectedDirectionIndex}">${metroHtmlEsc(item.label)} <span>${item.error ? '!' : item.arrivals.length}</span></button>`).join('')}</div><section class="metrobus-direction-panel" role="tabpanel"><div class="metrobus-direction-heading"><div><span>${metroHtmlEsc(direction.label.toLocaleUpperCase('tr-TR'))}</span><h4>${metroHtmlEsc(arrivalsHeading)}</h4></div><small>Son güncelleme: ${updatedAt}</small></div>${arrivalsContent}</section>`;
  };

  const loadArrivals = async index => {
    const currentRequest = ++arrivalsRequestId;
    arrivalsBox.innerHTML = `<div class="metrobus-arrivals-head"><div><span class="eyebrow">SEÇİLİ DURAK</span><h3>${metroHtmlEsc(metroStationLabel(MB_STATIONS[index]))}</h3></div></div><div class="info">Canlı varışlar getiriliyor…</div>`;
    try {
      const response = await fetch(`/api/metrobus/stations/${index}/arrivals`, { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);
      if (!data || data.stationIndex !== index) throw new Error('Canlı varış yanıtı durağa uymuyor.');
      if (currentRequest === arrivalsRequestId) {
        currentDirections = data.directions;
        const notificationArrivals = data.directions.flatMap(direction => direction.arrivals.map(item => ({
          dakika: item.minutesLeft,
          hatkodu: item.routeCode,
          kapino: item.doorNo
        })));
        if (Array.isArray(_bildirimDuraklari())) {
          _yaklasanBildirimKontrol(data.directions[0].stopCode, notificationArrivals);
        }
        renderArrivals(index, data.directions);
      }
    } catch (error) {
      if (currentRequest === arrivalsRequestId) {
        arrivalsBox.innerHTML = `<div class="error">Canlı varış bilgisi alınamadı: ${metroHtmlEsc(error.message)}</div><button type="button" class="metrobus-refresh" data-refresh>Tekrar dene</button>`;
      }
    }
  };

  const selectStation = index => {
    if (!Number.isInteger(index) || !MB_STATIONS[index]) return;
    if (selectedIndex !== index) selectedDirectionIndex = 0;
    selectedIndex = index;
    currentDirections = null;
    renderStationList();
    markerSelection(index);
    loadArrivals(index);
    arrivalsBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  stationList.addEventListener('click', event => {
    const button = event.target.closest('[data-index]');
    if (button) selectStation(Number(button.dataset.index));
  });
  arrivalsBox.addEventListener('click', event => {
    const directionTab = event.target.closest('[data-direction]');
    if (directionTab && currentDirections) {
      selectedDirectionIndex = Number(directionTab.dataset.direction);
      renderArrivals(selectedIndex, currentDirections);
    } else if (event.target.closest('[data-favorite-stop]') && selectedIndex >= 0) {
      const favorites = readMetrobusFavorites();
      const existing = favorites.some(item => item.index === selectedIndex);
      const next = favorites.filter(item => item.index !== selectedIndex);
      if (!existing) next.push({ index: selectedIndex, name: metroStationLabel(MB_STATIONS[selectedIndex]) });
      try {
        localStorage.setItem(metrobusFavoriteKey, JSON.stringify(next));
        if (currentDirections) renderArrivals(selectedIndex, currentDirections);
      } catch (error) {
        console.error('Metrobüs durağı favorilere kaydedilemedi:', error);
        window.alert('Favori kaydedilemedi. Tarayıcı depolama alanını kontrol edin.');
      }
    } else if (event.target.closest('[data-notify-stop]') && selectedIndex >= 0 && currentDirections) {
      (async () => {
        if (!('Notification' in window)) {
          window.alert('Bu tarayıcı bildirimleri desteklemiyor.');
          return;
        }
        try {
          let permission = Notification.permission;
          if (permission === 'default') permission = await Notification.requestPermission();
          if (permission !== 'granted') {
            window.alert('Bildirim izni verilmedi.');
            return;
          }
          const stopCode = currentDirections[0].stopCode;
          const savedNotifications = _bildirimDuraklari();
          const notifications = Array.isArray(savedNotifications)
            ? savedNotifications.filter(item => String(item.kod) !== String(stopCode))
            : [];
          const wasEnabled = Array.isArray(savedNotifications) &&
            savedNotifications.some(item => String(item.kod) === String(stopCode));
          if (!wasEnabled) notifications.push({ kod: stopCode, ad: metroStationLabel(MB_STATIONS[selectedIndex]) });
          localStorage.setItem('kactakalkar_bildirim_durak', JSON.stringify(notifications));
          renderArrivals(selectedIndex, currentDirections);
        } catch (error) {
          console.error('Metrobüs bildirimi ayarlanamadı:', error);
          window.alert('Bildirim ayarı kaydedilemedi.');
        }
      })();
    } else if (event.target.closest('[data-announcements]')) {
      document.querySelector('.nav-item[data-tab="duyuru"]')?.click();
    } else if (event.target.closest('[data-share-stop]') && selectedIndex >= 0) {
      const stationName = metroStationLabel(MB_STATIONS[selectedIndex]);
      const shareData = { title: `Metrobüs - ${stationName}`, text: `${stationName} Metrobüs durağı`, url: location.href };
      if (navigator.share) {
        navigator.share(shareData).catch(error => {
          if (error.name !== 'AbortError') console.warn('Metrobüs durağı paylaşılamadı:', error);
        });
      } else if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(`${shareData.text} — ${shareData.url}`).catch(error => {
          console.error('Metrobüs durağı bağlantısı kopyalanamadı:', error);
          window.alert('Paylaşım bağlantısı kopyalanamadı.');
        });
      } else {
        window.alert(`${shareData.text}\n${shareData.url}`);
      }
    } else if (event.target.closest('[data-show-map]') && selectedIndex >= 0) {
      setView('map');
      const point = stationCoordForLine(MB_STATIONS[selectedIndex], 'MB');
      metrobusMapInstance?.setView(point, 14);
    } else if (event.target.closest('[data-refresh]') && selectedIndex >= 0) {
      loadArrivals(selectedIndex);
    }
  });
  renderStationList();

  if (typeof L !== 'undefined') {
    const points = MB_STATIONS.map(station => stationCoordForLine(station, 'MB'));
    metrobusMapInstance = L.map(mapContainer, { zoomControl: true }).setView(points[0], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19, attribution: '© OpenStreetMap'
    }).addTo(metrobusMapInstance);
    L.polyline(points, { color: '#6366f1', weight: 5, opacity: 0.85 }).addTo(metrobusMapInstance);
    metrobusMapMarkers = MB_STATIONS.map((station, index) => {
      const marker = L.circleMarker(points[index], {
        radius: 6, color: '#fff', weight: 2, fillColor: '#6366f1', fillOpacity: 1
      }).addTo(metrobusMapInstance);
      marker.bindTooltip(metroStationLabel(station), { direction: 'top' });
      marker.on('click', () => selectStation(index));
      return marker;
    });
    markerSelection = index => metrobusMapMarkers.forEach((marker, markerIndex) => {
      marker.setStyle({
        radius: markerIndex === index ? 9 : 6,
        fillColor: markerIndex === index ? '#10b981' : '#6366f1'
      });
    });
    metrobusMapInstance.fitBounds(L.latLngBounds(points), { padding: [18, 18] });
  } else {
    mapContainer.textContent = 'Harita yüklenemedi; durak arama ve canlı varış bilgileri kullanılabilir.';
  }

  const metrobusRouteCodes = new Set(['34', '34A', '34AS', '34B', '34BZ', '34C', '34G', '34T', '34U', '34Z']);
  let lineSearchTimer;
  let routeSearchPending = false;
  let lastRouteQuery = '';
  const searchRoutes = async () => {
    clearTimeout(lineSearchTimer);
    const query = lineInput.value.trim();
    if (query && query === lastRouteQuery && routeSearchPending) return;
    lastRouteQuery = query;
    const currentRequest = ++routeSearchRequestId;
    routeDetailRequestId++;
    routeSearchPending = Boolean(query);
    routeDetail.innerHTML = '';
    if (!query) {
      lineResults.innerHTML = '';
      return;
    }
    lineResults.innerHTML = '<div class="info">Hatlar aranıyor…</div>';
    try {
      const response = await fetch(`/api/hat-ara/${encodeURIComponent(query)}`, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const routes = Array.isArray(data.sonuclar) ? data.sonuclar.filter(route =>
        metrobusRouteCodes.has(String(route.kod || '').toLocaleUpperCase('tr-TR'))
      ) : [];
      if (currentRequest !== routeSearchRequestId) return;
      lineResults.innerHTML = routes.length
        ? routes.map(route => `<button type="button" class="metrobus-route-card" data-code="${metroHtmlEsc(route.kod)}" data-name="${metroHtmlEsc(route.ad || route.kod)}"><span class="metrobus-route-code">${metroHtmlEsc(route.kod)}</span><span><strong>${metroHtmlEsc(route.ad || route.kod)}</strong><small>Metrobüs hattı</small></span><span aria-hidden="true">→</span></button>`).join('')
        : '<div class="metro-empty">Eşleşen Metrobüs hattı bulunamadı.</div>';
    } catch (error) {
      if (currentRequest === routeSearchRequestId) {
        lineResults.innerHTML = `<div class="error">Hatlar aranamadı: ${metroHtmlEsc(error.message)}</div>`;
      }
    } finally {
      if (currentRequest === routeSearchRequestId) routeSearchPending = false;
    }
  };
  lineInput.addEventListener('input', () => {
    clearTimeout(lineSearchTimer);
    lineSearchTimer = setTimeout(searchRoutes, 250);
  });
  lineInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') searchRoutes();
  });
  lineSearchButton.addEventListener('click', searchRoutes);
  lineResults.addEventListener('click', async event => {
    const button = event.target.closest('[data-code]');
    if (!button) return;
    const code = button.dataset.code;
    const routeName = button.dataset.name || code;
    lineResults.innerHTML = '';
    const currentRequest = ++routeDetailRequestId;
    routeDetail.innerHTML = '<div class="info">Hat durakları yükleniyor…</div>';
    try {
      const [infoResult, stopsResult, schedulesResult, departuresResult] = await Promise.allSettled([
        api(`/api/hat/${encodeURIComponent(code)}`),
        api(`/api/hat/${encodeURIComponent(code)}/duraklar`),
        api(`/api/hat/${encodeURIComponent(code)}/seferler`),
        api(`/api/hat/${encodeURIComponent(code)}/deparlar`)
      ]);
      const routeInfo = infoResult.status === 'fulfilled' ? infoResult.value : null;
      const stops = stopsResult.status === 'fulfilled' ? stopsResult.value : null;
      const schedules = schedulesResult.status === 'fulfilled' ? schedulesResult.value : null;
      const departures = departuresResult.status === 'fulfilled' ? departuresResult.value : null;
      if (!routeInfo && !stops && !schedules && !departures) {
        throw new Error('Metrobüs hattı ayrıntıları şu anda alınamıyor.');
      }
      if (currentRequest !== routeDetailRequestId) return;
      const details = Array.isArray(routeInfo) ? routeInfo[0] : routeInfo;
      const favorite = _hatFavoriler().some(item => String(item.kod) === String(code));
      const favoriteButton = el('button', {
        class: 'chip',
        type: 'button',
        onclick: event => {
          const list = _hatFavoriler();
          const exists = list.some(item => String(item.kod) === String(code));
          const next = list.filter(item => String(item.kod) !== String(code));
          if (!exists) next.push({ kod: code, ad: details?.SHATADI || routeName });
          try {
            localStorage.setItem('kactakalkar_hat_fav', JSON.stringify(next));
            event.currentTarget.textContent = exists ? '☆ Favori Hat' : '★ Favori Hat';
          } catch (error) {
            console.error('Metrobüs hattı favorilere kaydedilemedi:', error);
            window.alert('Favori hat kaydedilemedi.');
          }
        }
      }, favorite ? '★ Favori Hat' : '☆ Favori Hat');
      routeDetail.innerHTML = '';
      routeDetail.append(el('div', { class: 'card hero' },
        el('h2', {}, 'Hat'),
        el('div', { class: 'hero-line' },
          el('span', { class: 'hero-code' }, details?.SHATKODU || code),
          el('span', { class: 'hero-ad' }, details?.SHATADI || routeName)
        ),
        el('div', { class: 'hero-meta' },
          details?.TARIFE && el('span', { class: 'badge' }, details.TARIFE),
          details?.HAT_UZUNLUGU && el('span', { class: 'badge' }, `${details.HAT_UZUNLUGU} km`),
          details?.SEFER_SURESI && el('span', { class: 'badge' }, `${Math.round(details.SEFER_SURESI)} dk`),
          favoriteButton
        )
      ));
      routeDetail.append(_makeSubTabCard(code, stops, schedules, departures, { eslesmeler: {} }));
      _operatorAsyncYukle(code, routeDetail);
    } catch (error) {
      if (currentRequest === routeDetailRequestId) {
        routeDetail.innerHTML = `<div class="error">Hat durakları alınamadı: ${metroHtmlEsc(error.message)}</div>`;
      }
    }
  });

  setView('menu');
}

let metroArayuzHazir = false;

function metroArayuzunuKur() {
  if (metroArayuzHazir) return;
  const fromInput = document.getElementById('metroFrom');
  const toInput = document.getElementById('metroTo');
  const findButton = document.getElementById('metroFind');
  const recentBox = document.getElementById('metroRecent');
  if (!fromInput || !toInput || !findButton) return;
  metroArayuzHazir = true;

  const stations = [...new Set(Object.values(LINES).flatMap(line => line.stations))]
    .sort((a, b) => a.localeCompare(b, 'tr'));
  for (const station of stations) {
    fromInput.add(new Option(metroStationLabel(station), station));
    toInput.add(new Option(metroStationLabel(station), station));
  }
  fromInput.value = 'Beykent';
  toInput.value = 'Beylikdüzü';

  const recentKey = 'kactakalkar_metro_gecmis';
  const readRecent = () => {
    try {
      const value = JSON.parse(localStorage.getItem(recentKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.warn('Metro geçmişi okunamadı:', error);
      return [];
    }
  };
  const showRecent = () => {
    if (!recentBox) return;
    recentBox.innerHTML = '';
    const items = readRecent().slice(0, 5);
    if (!items.length) return;
    recentBox.append(document.createTextNode('Son rotalar'));
    items.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.textContent = `${metroStationLabel(item.from)} → ${metroStationLabel(item.to)}`;
      button.addEventListener('click', () => {
        fromInput.value = item.from;
        toInput.value = item.to;
        findButton.click();
      });
      recentBox.append(button);
    });
  };
  globalThis.recordRecentSearch = (from, to) => {
    const next = [{ from, to }, ...readRecent().filter(item => item.from !== from || item.to !== to)].slice(0, 8);
    try {
      localStorage.setItem(recentKey, JSON.stringify(next));
    } catch (error) {
      console.warn('Metro geçmişi kaydedilemedi:', error);
      const note = document.getElementById('routeTimeNote');
      if (note) note.textContent += ' Son rota cihaza kaydedilemedi.';
      return;
    }
    showRecent();
  };

  const modeButtons = document.querySelectorAll('.metro-mode button');
  modeButtons.forEach(button => button.addEventListener('click', () => {
    state.criterion = button.dataset.mode;
    modeButtons.forEach(item => item.classList.toggle('aktif', item === button));
    if (state.fromStation && state.toStation) renderRoute();
  }));
  document.getElementById('metroSwap')?.addEventListener('click', () => {
    [fromInput.value, toInput.value] = [toInput.value, fromInput.value];
  });
  findButton.addEventListener('click', () => {
    state.fromStation = fromInput.value;
    state.toStation = toInput.value;
    renderRoute();
    if (globalThis.map && typeof globalThis.map.fitBounds === 'function' && state.lastRoute) {
      const coords = routeCoordinateList(state.lastRoute);
      if (coords.length > 1) globalThis.map.fitBounds(coords, { padding: [30, 30] });
    }
  });

  const feature = document.getElementById('metroFeature');
  const menu = document.getElementById('metroMenu');
  const routePanel = document.getElementById('metroRoutePanel');
  const favoritesKey = 'kactakalkar_metro_favoriler';
  const readFavorites = () => {
    try {
      const value = JSON.parse(localStorage.getItem(favoritesKey) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.warn('Metro favorileri okunamadı:', error);
      return [];
    }
  };
  const writeFavorites = value => {
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn('Metro favorileri kaydedilemedi:', error);
      alert('Favoriler cihaza kaydedilemedi.');
      return false;
    }
  };
  const openRoutePanel = () => {
    routePanel.classList.remove('gizli');
    feature?.classList.add('gizli');
    initMetroMap();
    setTimeout(() => globalThis.metroMapInstance?.invalidateSize(), 40);
  };
  const renderFeature = (tool) => {
    if (!feature) return;
    const titles = { route: 'Metro Rota', lines: 'Metro Hatları', nearby: 'Yakınım', favorites: 'Favoriler', status: 'Hat Durumu' };
    if (!titles[tool]) return;
    _metroAltEkran = tool;
    menu.classList.add('gizli');
    document.getElementById('sayfaBaslik').textContent = titles[tool];
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (tool === 'route') return openRoutePanel();
    routePanel.classList.add('gizli');
    feature.classList.remove('gizli');
    if (tool === 'lines') {
      feature.innerHTML = `<div class="metro-feature-head"><div><span class="eyebrow">AĞ BİLGİSİ</span><h2>Hatlar ve duraklar</h2></div><input id="metroLineSearch" type="search" placeholder="Hat veya durak ara" aria-label="Hat veya durak ara"></div><div id="metroLineList" class="metro-line-filters" aria-label="Hat seçimi"></div><div id="metroLineDetail" aria-live="polite"></div>`;
      const filters = document.getElementById('metroLineList');
      const detail = document.getElementById('metroLineDetail');
      const displayLines = { ...LINES, ...INFO_LINES };
      let selectedLine = 'M1A';
      const renderLineDetail = line => {
        const category = { METRO: 'Metro', TRAM: 'Tramvay', FUNICULAR: 'Füniküler', BUS_RAIL: line.id === 'MB' ? 'Metrobüs' : 'Marmaray' }[line.cat] || 'Hat';
        detail.innerHTML = `<div class="metro-line-summary">
          <div>${metroLineBadge(line.id)}<span class="metro-line-category">${category}</span><strong>${metroHtmlEsc(line.name)}</strong></div>
          <span>${line.stations.length} istasyon</span>
        </div>${line.notice ? `<p class="metro-note">${metroHtmlEsc(line.notice)}</p>` : ''}<ol class="metro-stations${line.id === 'M9' || line.id === 'M12' ? ' metro-stations-dark' : ''}" style="--line-color:${line.color}">${line.stations.map((station, index) =>
          `<li><span class="metro-station-number">${index + 1}</span><strong>${metroHtmlEsc(metroStationLabel(station))}</strong></li>`
        ).join('')}</ol>`;
      };
      const renderLines = query => {
        const normalized = String(query || '').toLocaleLowerCase('tr-TR');
        const list = Object.values(displayLines).filter(line =>
          !normalized || metroLineLabel(line.id).toLocaleLowerCase('tr-TR').includes(normalized) ||
          line.name.toLocaleLowerCase('tr-TR').includes(normalized) ||
          line.stations.some(station => metroStationLabel(station).toLocaleLowerCase('tr-TR').includes(normalized))
        );
        if (!list.some(line => line.id === selectedLine)) selectedLine = list[0]?.id;
        filters.innerHTML = list.map(line => `<button type="button" class="metro-line-filter${line.id === selectedLine ? ' aktif' : ''}" data-line="${metroHtmlEsc(line.id)}" aria-pressed="${line.id === selectedLine}">${metroHtmlEsc(metroLineLabel(line.id))}</button>`).join('');
        if (!selectedLine) {
          detail.innerHTML = '<div class="metro-empty">Eşleşen hat bulunamadı.</div>';
          return;
        }
        renderLineDetail(displayLines[selectedLine]);
      };
      filters.addEventListener('click', event => {
        const button = event.target.closest('[data-line]');
        if (!button || !displayLines[button.dataset.line]) return;
        selectedLine = button.dataset.line;
        renderLines(document.getElementById('metroLineSearch').value);
        filters.querySelector(`[data-line="${selectedLine}"]`)?.focus();
      });
      document.getElementById('metroLineSearch')?.addEventListener('input', event => renderLines(event.target.value));
      renderLines('');
      return;
    }
    if (tool === 'nearby') {
      feature.innerHTML = `<div class="metro-feature-head"><div><span class="eyebrow">KONUM</span><h2>Yakındaki duraklar</h2></div><button id="metroLocate" type="button">Konumumu bul</button></div><div id="metroNearbyList"></div>`;
      document.getElementById('metroLocate')?.addEventListener('click', () => {
        const target = document.getElementById('metroNearbyList');
        const locateButton = document.getElementById('metroLocate');
        locateButton.disabled = true;
        locateButton.textContent = 'Konum alınıyor…';
        target.innerHTML = '<div class="info">Konum alınıyor…</div>';
        _konumAl().then(position => {
          const candidates = Object.entries(OFFICIAL_GEO_COORDS)
            .flatMap(([lineId, coords]) => Object.entries(coords).filter(([station]) => LINES[lineId]?.stations.includes(station)).map(([station, point]) => ({
              station, lineId, point, km: haversineKm([position.lat, position.lng], point)
            })))
            .sort((a, b) => a.km - b.km);
          const nearby = [];
          for (const candidate of candidates) {
            const existing = nearby.find(item => item.station === candidate.station && haversineKm(item.point, candidate.point) <= 0.3);
            if (existing) existing.lineIds.push(candidate.lineId);
            else nearby.push({ ...candidate, lineIds: [candidate.lineId] });
          }
          target.innerHTML = nearby.slice(0, 12).map(item => `<button type="button" class="metro-nearby-item" data-station="${metroHtmlEsc(item.station)}"><span><strong>${metroHtmlEsc(metroStationLabel(item.station))}</strong><span class="metro-nearby-lines">${item.lineIds.map(metroLineBadge).join('')}</span></span><b>${item.km.toFixed(2)} km</b></button>`).join('');
          target.querySelectorAll('.metro-nearby-item').forEach(button => button.addEventListener('click', () => {
            fromInput.value = button.dataset.station;
            renderFeature('route');
            toInput.focus();
          }));
        }).catch(error => {
          target.innerHTML = `<div class="error">${metroHtmlEsc(_konumHataMesaji(error))}</div>`;
        }).finally(() => {
          if (locateButton.isConnected) {
            locateButton.disabled = false;
            locateButton.textContent = 'Konumumu bul';
          }
        });
      });
      return;
    }
    if (tool === 'favorites') {
      const favorites = readFavorites();
      feature.innerHTML = `<div class="metro-feature-head"><div><span class="eyebrow">KAYITLI</span><h2>Favori rotalar</h2></div></div><div id="metroFavoriteList"></div>`;
      const list = document.getElementById('metroFavoriteList');
      if (!favorites.length) {
        list.innerHTML = '<div class="metro-empty">Henüz favori rota yok. Rota ekranından bir rotayı kaydedebilirsin.</div>';
        return;
      }
      list.innerHTML = favorites.map((item, index) => {
        const route = findShortestRoute(item.from, item.to, 'fastest');
        return `<div class="metro-favorite-item"><button type="button" data-open="${index}"><strong>${metroHtmlEsc(metroStationLabel(item.from))} → ${metroHtmlEsc(metroStationLabel(item.to))}</strong><small>${route ? `${route.minutes} dk · ${route.transfers} aktarma` : 'Rota bilgisi bulunamadı'}</small></button><button type="button" class="metro-delete-favorite" data-delete="${index}" aria-label="Favoriyi sil">×</button></div>`;
      }).join('');
      list.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
        const item = favorites[Number(button.dataset.open)];
        fromInput.value = item.from;
        toInput.value = item.to;
        renderFeature('route');
        findButton.click();
      }));
      list.querySelectorAll('[data-delete]').forEach(button => button.addEventListener('click', () => {
        favorites.splice(Number(button.dataset.delete), 1);
        if (writeFavorites(favorites)) renderFeature('favorites');
      }));
      return;
    }
    if (tool === 'status') {
      feature.innerHTML = `<div class="metro-feature-head"><div><span class="eyebrow">PROGRAM</span><h2>Hat çalışma saatleri</h2></div></div><p class="metro-note">Saatler kayıtlı programdır; canlı işletme durumunu göstermez.</p><div class="metro-status-grid">${Object.values(LINES).map(line => `<div class="metro-status-item">${metroLineBadge(line.id)}<div><strong>${metroHtmlEsc(line.name)}</strong><small>${metroHtmlEsc(line.hours)} · ${metroHtmlEsc(line.frequency)}</small></div></div>`).join('')}</div>`;
    }
  };

  document.querySelectorAll('.metro-tools button').forEach(button => button.addEventListener('click', () => {
    renderFeature(button.dataset.tool);
  }));
  document.getElementById('metroSaveFavorite')?.addEventListener('click', () => {
    if (!state.lastRoute) {
      alert('Önce bir rota oluşturun.');
      return;
    }
    const favorites = readFavorites();
    if (favorites.some(item => item.from === state.fromStation && item.to === state.toStation)) {
      alert('Bu rota zaten favorilerde.');
      return;
    }
    favorites.unshift({ from: state.fromStation, to: state.toStation });
    if (writeFavorites(favorites.slice(0, 12))) alert('Rota favorilere eklendi.');
  });

  function initMetroMap() {
    if (typeof L !== 'undefined' && !globalThis.metroMapInstance) {
      const container = document.getElementById('metroMap');
      if (container) {
        globalThis.metroMapInstance = L.map(container, { zoomControl: false }).setView([41.015, 28.979], 10);
        globalThis.map = globalThis.metroMapInstance;
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '© OpenStreetMap'
        }).addTo(globalThis.map);
        globalThis.linesGrp = L.layerGroup().addTo(globalThis.map);
        globalThis.routeGrp = L.layerGroup().addTo(globalThis.map);
        globalThis.stationsGrp = L.layerGroup().addTo(globalThis.map);
        globalThis.pinsGrp = L.layerGroup().addTo(globalThis.map);
      }
    } else if (typeof L === 'undefined') {
      const container = document.getElementById('metroMap');
      if (container) container.textContent = 'Harita yüklenemedi; rota hesaplaması kullanılabilir.';
    }
  }
  showRecent();
}

const _baslangicTab = new URLSearchParams(location.search).get('tab');
if (_baslangicTab === 'rota' || _baslangicTab === 'yakin' || _baslangicTab === 'metro') {
  bolumGoster(_baslangicTab);
}
}