"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, px } from "framer-motion";
import styles from "./page.module.css";
import { CATS, GARNI, STEAK_DATA, CHEF_DATA } from "../data/originalData";

// --- Icons ---
const MazaBadgeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 200 170" fill="currentColor">
    <path d="M121.18 93.45c1.82,-9.18 7.35,-26.33 12.35,-40.12 1.15,-3.05 2.77,-7.04 4.84,-11.96l10.03 -24.92c0.39,-0.72 0.81,-1.69 1.27,-2.91 1.39,-4.21 2.08,-7.2 2.08,-8.97 0,-3.05 -1.5,-4.57 -4.5,-4.57 -1.69,0 -3.84,0.91 -6.46,2.74 -4.08,2.77 -11.65,9.97 -22.72,21.6 -2.23,2.27 -11.34,12.13 -27.33,29.57 -4.15,4.48 -7.3,7.78 -9.46,9.88 -5,4.6 -7.92,6.9 -8.76,6.9 -0.69,0 -1.04,-1.16 -1.04,-3.49 0,-3.77 0.93,-10.72 2.77,-20.85 0.92,-4.38 1.38,-7.81 1.38,-10.3 0,-3.99 -1.61,-5.98 -4.84,-5.98 -1.23,0 -2.67,0.4 -4.32,1.2 -1.65,0.81 -4,2.66 -7.03,5.57 -3.04,2.91 -6.13,6.22 -9.28,9.93 -7.92,9.96 -17.87,24.2 -29.87,42.7 -2.84,4.26 -4.5,6.77 -4.96,7.52 -0.46,0.74 -0.98,1.58 -1.56,2.49 -0.57,0.92 -1.1,1.73 -1.56,2.45 -0.61,1.11 -1.23,2.13 -1.84,3.07 -1.38,2.05 -2.19,3.07 -2.42,3.07l0 -0.08c0,-1.05 0.69,-4.24 2.07,-9.55 3.46,-14.06 6.42,-24.76 8.88,-32.06 4.69,-13.73 8.49,-23.45 11.42,-29.16 0.46,-1 0.96,-2.19 1.5,-3.57 1.46,-3.32 2.56,-5.23 3.28,-5.73 0.73,-0.5 1.1,-1.15 1.1,-1.95 0,-0.8 0.08,-1.82 0.23,-3.03l0.11 -1.33c0,-0.33 -0.07,-0.55 -0.23,-0.66 -0.16,-0.11 -0.41,-0.22 -0.75,-0.34 -0.35,-0.11 -0.64,-0.17 -0.87,-0.17 -0.69,0 -1.42,0.39 -2.19,1.17 -0.77,0.78 -1.89,2.49 -3.35,5.15 -9.53,18.11 -16.91,36.63 -22.14,55.57l-1.38 5.4c-3.77,12.57 -5.65,21.68 -5.65,27.33 0,2.49 0.46,4.01 1.39,4.57 0.61,0.44 1.61,0.67 2.99,0.67 1.77,0 3.31,-0.69 4.61,-2.08 1.61,-1.83 4.61,-6.09 8.99,-12.79 4,-6.37 8.57,-13.4 13.72,-21.1l2.88 -4.41c13.37,-20.1 23.83,-33.67 31.37,-40.7 1.53,-1.44 2.42,-2.16 2.65,-2.16 0.15,0 0.23,0.22 0.23,0.67 0,2.33 -0.65,6.26 -1.96,11.8 -1.69,7.03 -2.54,12.63 -2.54,16.78 0,3.77 0.69,6.34 2.08,7.72 0.61,0.67 1.44,1.25 2.48,1.74 1.04,0.5 1.94,0.75 2.71,0.75 0.84,0 2.03,-0.31 3.57,-0.92 2.92,-1.22 5.86,-3.18 8.82,-5.9 2.96,-2.71 10.28,-10.41 21.97,-23.09 23.6,-25.47 36.17,-38.21 37.71,-38.21 0.07,0 0.12,0.05 0.12,0.17 0,0.16 -0.44,1.37 -1.33,3.61 -0.88,2.25 -1.9,4.81 -3.06,7.69 -1.38,3.6 -3.04,7.67 -4.96,12.21 -0.54,1 -1.46,3.3 -2.77,6.9l-1.73 4.65c-1.38,3.21 -4.77,10.25 -8.18,21.77 -3.95,13.3 -8.42,36.49 -9.17,47.17 -0.25,3.62 -1.25,12.23 -0.65,26.66 0.18,4.34 2.4,26.5 7.64,33.75 1.27,0.88 2.7,0.72 3.61,0.35 2.17,-0.9 3.75,-4.07 1.34,-6.27 -1,-0.9 -1.67,-0.35 -2.28,0.08 -1.56,-2.75 -2.07,-4.26 -2.45,-6.42 -1.07,-3.79 -3.22,-13.68 -3.22,-23.69 0,-12.24 2.39,-32.39 4.61,-43.56z" />
  </svg>
);

const SpicyIcon = () => (
  <svg width="18" height="18" viewBox="830 5 210 130" fill="currentColor">
    <path d="M991.17 39.77c4.77,-7.05 11.64,-8.35 18.86,-9.71 1.72,-0.33 3.49,-0.65 5.2,-1.08 -0.44,0.89 -0.99,1.7 -1.64,2.37 -3.11,3.1 -7.32,4.17 -11.77,5.29 -1.38,0.35 -2.75,0.69 -4.07,1.09 -1.97,0.56 -4.28,1.21 -6.58,2.04zm-13.01 13.82c-0.21,0 -0.42,0.01 -0.63,0.02l-0.07 0c-1.33,0 -2.42,-0.87 -2.68,-2.15 -0.33,-1.66 -1.02,-3.24 -2.01,-4.64 1.85,-0.3 4.56,-0.23 7.67,1.42l0.4 0.22c3.46,1.98 4.24,4.75 4.24,6.81 -2.2,-1.1 -4.55,-1.68 -6.93,-1.68zm-143.14 66.1c0,0 0.07,-0.03 0.26,-0.03 0.5,0 1.26,0.22 2.09,0.6 27.39,12.67 67.86,12.36 105.3,-61.04 5.06,-9.94 12.57,-15.29 19.88,-14.26 4.35,0.59 7.66,3.44 8.43,7.27 0.64,3.16 3.53,5.39 6.68,5.25 0.14,-0.01 0.28,-0.01 0.42,-0.01 4.7,0 9.16,2.95 11.18,7.43 2.31,5.13 0.92,10.9 -3.8,15.84 -68.92,72 -123.03,56.48 -149.13,40.8 -1.03,-0.61 -1.31,-1.7 -1.31,-1.85zm194.82 -107.74c-0.82,1.94 -1.74,4.16 -3.04,5.94l-0.01 0.01c-4.07,5.69 -10.37,6.89 -17.05,8.16 -8.64,1.64 -17.56,3.35 -21.81,15 -2.39,1.06 -4.34,2.25 -5.95,3.61 -5.57,-2.86 -10.21,-1.84 -12.39,-1.03 -1.89,-1.32 -4.13,-2.2 -6.54,-2.52 -9.12,-1.25 -18.01,4.87 -23.86,16.34 -22.06,43.25 -47.32,65.19 -75.09,65.19l-0.01 0c-8.2,0 -16.64,-1.99 -25.11,-5.9 -5.2,-2.42 -7.02,0.44 -7.33,1.04 -1.19,2.26 0.02,5.51 2.66,7.1 10.39,6.24 27.31,13.67 48.88,13.67 5.58,0 11.29,-0.5 16.96,-1.49 29.29,-5.12 58.92,-23.16 88.08,-53.63 5.89,-6.14 7.53,-13.47 4.54,-20.12 -0.95,-2.11 -2.35,-4.02 -4.08,-5.57 0.42,-2.24 0.73,-7.4 -3.94,-11.26 3.65,-2.21 7.98,-3.3 12.56,-4.46 6.66,-1.68 13.54,-3.42 18.25,-8.95 1.05,-1.36 1.79,-2.93 2.15,-4.58l0.16 0 0 -0.25c5.32,-1.72 8.86,-4.43 11.41,-8.77 1.04,-1.89 1.79,-4.11 2.36,-6.96l1.85 -9.35 -3.67 8.79z" />
    <path d="M961.55 55.61l6.88 -5.73 -7.94 4.14c-16.01,8.34 -26.82,26.76 -30.43,41.31l1.81 0.62c7.37,-16.51 17.35,-30.09 29.68,-40.34z" />
  </svg>
);

const VeganIcon = () => (
  <svg width="18" height="18" viewBox="1350 5 140 130" fill="currentColor">
    <path d="M1411.73 112.66c-11.31,4.74 -25.16,5.21 -34.77,-3.62 8.22,10.78 24.15,11.92 36.21,7.52 25,-8.86 42.52,-31.95 51.12,-56.17 4.34,-12.22 6.4,-25.12 6.34,-37.9 -2.02,12.61 -5.4,24.85 -10.23,36.39 -9.64,22.46 -25.69,43.97 -48.67,53.78z" />
    <path d="M1389.3 88.23c12.95,-9.49 29.01,-16.6 40.26,-28.81 3.72,-4.19 6.78,-9 8.47,-14.27 -2.46,4.95 -5.73,9.38 -9.74,13.02 -12.44,11.18 -28.72,15.44 -42.15,25.74 -18.74,13.06 -29.07,35.66 -29.7,58.05 4.4,-21.35 14.52,-41.44 32.85,-53.74z" />
    <path d="M1446.33 21.6c-48.93,7.68 -86.32,22.34 -80.66,79.83 0.91,-29.96 11.57,-54.24 41.15,-64.72 21.18,-9.8 66.03,-9.44 75.76,-32.86 -7.47,12.44 -23.06,14.88 -36.25,17.75z" />
  </svg>
);

const ChildIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
  </svg>
);

type FilterType = "ALL" | "SPICY" | "VEGAN" | "CHEF" | "CHILD";

export default function Home() {
  const [showCover, setShowCover] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [lang, setLang] = useState<"tr" | "en" | "de" | "ru">("tr");

  useEffect(() => {
    if (showCover) {
      const timer = setTimeout(() => setShowCover(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showCover]);

  // Helper to get localized string
  const l = (obj: any): string => {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj["tr"] || "";
  };

  // Helper to parse text with badges
  const parseBadges = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\{m\}|\{s\}|\{v\}|\{c\})/g);
    return parts.map((part, i) => {
      if (part === "{m}") return <span key={i} className={styles.badgeIcon}><MazaBadgeIcon /></span>;
      if (part === "{s}") return <span key={i} className={styles.badgeIcon}><SpicyIcon /></span>;
      if (part === "{v}") return <span key={i} className={styles.badgeIcon}><VeganIcon /></span>;
      if (part === "{c}") return <span key={i} className={styles.badgeIcon}><ChildIcon /></span>;
      return part;
    });
  };

  const renderPrice = (p: any) => {
    if (!p) return null;
    const pStr = p.toString().trim();
    if (pStr === "-" || pStr === "—" || pStr === "") return pStr;
    if (pStr.includes("₺")) return pStr;
    return `${pStr} ₺`;
  };

  // Helper to check if an item passes the filter
  const passesFilter = (item: any) => {
    if (activeFilter === "ALL") return true;
    const nStr = JSON.stringify(item.n || "");
    const dStr = JSON.stringify(item.d || "");
    if (activeFilter === "SPICY" && (nStr.includes("{s}") || dStr.includes("{s}"))) return true;
    if (activeFilter === "VEGAN" && (nStr.includes("{v}") || dStr.includes("{v}"))) return true;
    if (activeFilter === "CHEF" && (nStr.includes("{m}") || dStr.includes("{m}"))) return true;
    if (activeFilter === "CHILD" && (nStr.includes("{c}") || dStr.includes("{c}"))) return true;
    return false;
  };

  const filteredData = useMemo(() => {
    return CATS.map(cat => {
      if (cat.isAbout || cat.isChef || cat.isSteak || cat.isWine || cat.isCocktail) {
        if (activeFilter !== "ALL" && !cat.isChef) return null;
        if (activeFilter !== "ALL" && cat.isChef && activeFilter !== "CHEF") return null;
        return cat;
      }

      if (cat.items) {
        const fItems = cat.items.filter(passesFilter);
        if (fItems.length === 0) return null;
        return { ...cat, items: fItems };
      }

      if (activeFilter !== "ALL") return null;

      return cat;
    }).filter(Boolean);
  }, [activeFilter, lang]);

  return (
    <main className={styles.main}>
      {/* Cover Screen */}
      <AnimatePresence>
        {showCover && (
          <motion.div
            className={styles.cover}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            onClick={() => setShowCover(false)}
          >
            <img src="/indir.png" alt="Splash" className={styles.coverBgFull} />
            <div className={styles.coverContent}>
              <motion.button
                className={styles.coverBtn}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              >
                {lang === "tr" ? "Menüyü Keşfet" : lang === "en" ? "Explore Menu" : lang === "de" ? "Menü entdecken" : "Посмотреть меню"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logoText}>
          <img src="/logo.png" alt="Maza Logo" style={{ height: "45px", width: "auto", mixBlendMode: "screen" }} />
        </div>
        <div className={styles.langSwitcher}>
          {(["tr", "en", "de", "ru"] as const).map((l) => (
            <button
              key={l}
              className={`${styles.langBtn} ${lang === l ? styles.langBtnActive : ""}`}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      {/* Category Navigation */}
      <div className={styles.navContainer}>
        <nav className={`${styles.nav} no-scrollbar`}>
          <button
            className={`${styles.navPill} ${activeCategory === "ALL" ? styles.navPillActive : ''}`}
            onClick={(e) => {
              setActiveCategory("ALL");
              window.scrollTo({ top: 0, behavior: 'smooth' });
              e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }}
          >
            {lang === "tr" ? "Tümü" : lang === "en" ? "All" : lang === "de" ? "Alle" : "Все"}
          </button>
          {filteredData.map((cat: any) => (
            <button
              key={cat.id}
              className={`${styles.navPill} ${activeCategory === cat.id ? styles.navPillActive : ''}`}
              onClick={(e) => {
                setActiveCategory(cat.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
                e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              }}
            >
              {l(cat.label)}
            </button>
          ))}
        </nav>
      </div>

      {/* Menu Content */}
      <div className={`${styles.content} no-scrollbar`}>
        {filteredData.length === 0 ? (
          <div className={styles.emptyState}>
            {lang === "tr" ? "Seçilen filtreye uygun ürün bulunamadı." : lang === "en" ? "No items match your filter." : lang === "de" ? "Keine Artikel entsprechen Ihrem Filter." : "Нет товаров, соответствующих вашему фильтру."}
          </div>
        ) : (
          filteredData
            .filter((category: any) => activeCategory === "ALL" || category.id === activeCategory)
            .map((category: any) => (
              <div
                key={category.id}
                id={category.id}
                className={styles.section}
                style={category.isWine ? { background: 'linear-gradient(180deg, var(--bg) 0%, #1e1520 12%, #2a1f24 50%, #1e1520 88%, var(--bg) 100%)', margin: activeCategory === category.id ? '-20px -20px -120px -20px' : '-20px -20px 0 -20px', padding: activeCategory === category.id ? '40px 20px 140px 20px' : '40px 20px 40px 20px', minHeight: '100vh' } : {}}
              >
                {category.isAbout ? (
                  <div className={styles.abt}>
                    <div className={styles.abtContent}>
                      {lang === "tr" && (
                        <>
                          <p className={styles.abtP}>Kuzey Kıbrıs turizminin gelişiminde önemli bir rol üstlenen, Uluslararası sürdürülebilir turizm standartlarına sahip Acapulco Otel'in kurucusu <span className={styles.abtBold}>Sn. Ünal Çağıner</span>; turizmi, sadece konaklama hizmeti sunmak değil; bulunduğu coğrafyanın köklü değerlerini, yerel üretimini ve yaşam biçimini misafirlerle paylaşmak olarak tanımlardı. Gerçek misafirperverliğin, coğrafya'nın aidiyetlik değerlerine sahip çıkmak ve geleceği düşünerek planlamakla mümkün olduğuna inanırdı ve ardından Acapulco Ailesi'ne yalnızca öz kaynaklar değil; paylaşımı, emeği ve sürdürülebilirliği merkeze alan Kıbrısın Gastronomi merkezi olma hedefinde güçlü bir vizyon bıraktı.</p>
                          <p className={styles.abtP}><span className={styles.abtBold}>Maza Ocakbaşı</span>, bu anlayıştan ilhamla hayat buldu. Yerel üreticilerle kurulan güçlü ilişkiler, Kardeş işletmemiz olan Tarsan çiftliğinden gelen ürünler ve sürdürülebilir bir mutfak yaklaşımıyla şekillenen her tabak; ateşin sıcaklığını, üretimin değerini ve birlikte geçirilen zamanın kıymetini bugün hâlâ yaşatan bir hikâyeye dönüşür.</p>
                        </>
                      )}
                      {lang === "en" && (
                        <>
                          <p className={styles.abtP}><span className={styles.abtBold}>Mr. Ünal Çağıner</span>, founder of Acapulco Hotel, defined tourism as more than providing accommodation — it was about sharing the deep-rooted values, local production and lifestyle of the geography with guests.</p>
                          <p className={styles.abtP}><span className={styles.abtBold}>Maza Ocakbaşı</span> was brought to life inspired by this philosophy. Strong relationships with local producers, products from Tarsan Farm and a sustainable culinary approach — every dish becomes a story that carries the warmth of the fire and the value of time spent together.</p>
                        </>
                      )}
                      {lang === "de" && (
                        <>
                          <p className={styles.abtP}>Der Gründer des Acapulco Hotels, <span className={styles.abtBold}>Herr Ünal Çağıner</span>, verstand Tourismus nicht nur als Beherbergung — sondern als das Teilen der tief verwurzelten Werte, der lokalen Produktion und der Lebensweise der Region mit seinen Gästen.</p>
                          <p className={styles.abtP}><span className={styles.abtBold}>Maza Ocakbaşı</span> wurde von dieser Philosophie inspiriert. Starke Beziehungen zu lokalen Erzeugern, Produkte vom Tarsan-Hof und ein nachhaltiger kulinarischer Ansatz — jedes Gericht erzählt eine Geschichte von der Wärme des Feuers und dem Wert gemeinsam verbrachter Zeit.</p>
                        </>
                      )}
                      {lang === "ru" && (
                        <>
                          <p className={styles.abtP}>Основатель отеля Acapulco <span className={styles.abtBold}>г-н Юнал Чагынер</span> определял туризм не просто как предоставление жилья — а как возможность поделиться с гостями глубокими ценностями, местным производством и образом жизни региона.</p>
                          <p className={styles.abtP}><span className={styles.abtBold}>Maza Ocakbaşı</span> был создан по вдохновению этой философии. Крепкие связи с местными производителями, продукты с фермы Тарсан и устойчивый кулинарный подход — каждое блюдо становится историей о тепле огня и ценности совместно проведённого времени.</p>
                        </>
                      )}
                    </div>
                    <img src="/hikayemiz.png" alt="Maza Ocakbaşı Hikayemiz" className={styles.abtImg} />
                  </div>
                ) : (
                  <>
                    <h2 className={styles.sectionTitle} style={category.isWine ? { textAlign: 'center', alignItems: 'center' } : {}}>
                      {l(category.label)}
                      <span className={styles.sectionLine} style={category.isWine ? { background: '#d4a0a0' } : {}}></span>
                    </h2>

                    {category.isChef && (
                      <div>
                        <p className={styles.abtP} style={{ marginBottom: 20 }}>{l(CHEF_DATA.intro)}</p>
                        {CHEF_DATA.courses.map((c: any, i: number) => (
                          <div key={i} style={{ marginBottom: 15, paddingBottom: 15, borderBottom: '1px solid rgba(201,169,110,.08)' }}>
                            <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: 'var(--tx)', marginBottom: 5 }}>{l(c.t)}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--tx2)', lineHeight: 1.7 }}>{parseBadges(l(c.c))}</div>
                          </div>
                        ))}
                        <div style={{ border: '1px solid rgba(201,169,110,.3)', borderRadius: 10, marginTop: 20, overflow: 'hidden' }}>
                          {CHEF_DATA.prices.map((p: any, i: number) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: i === 0 ? '1px solid rgba(201,169,110,.3)' : 'none' }}>
                              <div style={{ fontSize: '0.85rem', color: 'var(--tx2)' }}>{l(p.l)}</div>
                              <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.25rem', color: 'var(--gd)' }}>{renderPrice(p.v)}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {category.isSteak && (
                      <div>
                        <p className={styles.itemDesc} style={{ marginBottom: 20, color: 'var(--tx2)' }}>{l(STEAK_DATA.intro)}</p>
                        <p style={{ fontFamily: 'var(--font-cormorant)', color: 'var(--tx)', fontSize: '1.1rem', marginBottom: 20 }}>{l(STEAK_DATA.sub)}</p>
                        {STEAK_DATA.items.map((s: any, i: number) => (
                          <div key={i} style={{ padding: '15px 0', borderTop: '1px solid rgba(201,169,110,.1)' }}>
                            <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem', color: 'var(--gd)', marginBottom: 10 }}>{l(s.name)}</div>
                            <div className={styles.itemDesc}>{l(s.d)}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {category.items && (
                      <div>
                        {category.items.map((item: any, i: number) => (
                          <motion.div
                            key={i}
                            className={styles.menuItem}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                          >
                            <div className={styles.itemInfo}>
                              <div className={styles.itemHeader}>
                                <span className={styles.itemName}>{parseBadges(l(item.n))}</span>
                              </div>
                              {item.d && <p className={styles.itemDesc}>{parseBadges(l(item.d))}</p>}
                            </div>
                            {item.p && <div className={styles.itemPrice}>{renderPrice(item.p)}</div>}
                          </motion.div>
                        ))}
                      </div>
                    )}

                    {category.hasExt && (
                      <div className={styles.exBox}>
                        <div className={styles.exTitle}>{l(category.extTitle)}</div>
                        {category.extItems.map((e: any, i: number) => (
                          <div key={i} className={styles.exRow}>
                            <div className={styles.exRowN}>{l(e.n)}</div>
                            <div className={styles.exRowP}>{renderPrice(e.p)}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {category.garni && (
                      <div className={styles.gBox}>
                        <div className={styles.gTitle}>{l(GARNI.t)}</div>
                        {GARNI.items.map((g: any, i: number) => (
                          <div key={i} className={styles.gi}>
                            <span className={styles.giN}>{l(g)} — {renderPrice(g.p)}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {category.tableData && (
                      <table className={styles.dTbl}>
                        <tbody>
                          {category.tableData.map((r: any, i: number) => (
                            <tr key={i}>
                              <td>{l(r.n)}</td>
                              <td className={styles.pr}>{renderPrice(r.p)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {(category.tableData2col || category.tableData3col) && (
                      <table className={styles.dTbl}>
                        <tbody>
                          {(category.tableData2col || category.tableData3col).map((r: any, i: number) => {
                            if (r.isHeader) {
                              return (
                                <tr key={i} className={styles.dTblHeaderRow}>
                                  <td colSpan={r.c3 ? 4 : 3}>
                                    <div className={styles.dTblHeader}>{l(r.n)}</div>
                                  </td>
                                </tr>
                              );
                            }
                            return (
                              <tr key={i}>
                                <td>{l(r.n)}</td>
                                <td className={styles.pr}>{renderPrice(r.c1)}</td>
                                <td className={styles.pr}>{renderPrice(r.c2)}</td>
                                {r.c3 && <td className={styles.pr}>{renderPrice(r.c3)}</td>}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    )}

                    {category.isCocktail && category.cocktails && (
                      <div>
                        {category.cocktails.map((c: any, i: number) => (
                          <div key={i} className={styles.menuItem} style={{ flexDirection: 'column', gap: 5 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                              <span className={styles.itemName} style={{ fontSize: '1rem' }}>{l(c.n)}</span>
                              <span className={styles.itemPrice}>{renderPrice(c.p)}</span>
                            </div>
                            <div className={styles.itemDesc} style={{ fontStyle: 'italic' }}>{l(c.d)}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {category.isWine && category.wines && (
                      <div style={{ marginTop: 20 }}>
                        {['champagne', 'rose', 'white', 'red'].map(type => {
                          const wines = category.wines[type];
                          if (!wines || !wines.length) return null;
                          const wTitles: any = { rose: { tr: 'Roze Şaraplar', en: 'Rosé Wines', de: 'Roséweine', ru: 'Розовые Вина' }, champagne: { tr: 'Şampanyalar', en: 'Champagnes', de: 'Champagner', ru: 'Шампанское' }, white: { tr: 'Beyaz Şaraplar', en: 'White Wines', de: 'Weißweine', ru: 'Белые Вина' }, red: { tr: 'Kırmızı Şaraplar', en: 'Red Wines', de: 'Rotweine', ru: 'Красные Вина' } };
                          return (
                            <div key={type} style={{ marginBottom: 25 }}>
                              <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', color: '#d4a0a0', borderBottom: '1px solid rgba(212,160,160,.15)', paddingBottom: 6, marginBottom: 10 }}>{l(wTitles[type])}</div>
                              {wines.map((w: any, i: number) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(212,160,160,.06)' }}>
                                  <div>
                                    <span style={{ fontSize: '0.9rem', color: 'rgba(242,237,229,.9)' }}>{w.n}</span>
                                    <span style={{ fontSize: '0.6rem', color: '#d4a0a0', background: 'rgba(212,160,160,.1)', padding: '2px 6px', borderRadius: 4, marginLeft: 8, verticalAlign: 'middle' }}>{w.o}</span>
                                    <div style={{ fontSize: '0.7rem', color: 'rgba(212,160,160,.5)', marginTop: 4 }}>{w.s}</div>
                                  </div>
                                  <div style={{ fontSize: '1.1rem', color: '#d4a0a0', fontFamily: 'var(--font-cormorant)' }}>{renderPrice(w.p)}</div>
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    )}

                  </>
                )}
              </div>
            ))
        )}

        {/* Legend at Bottom */}
        {(activeCategory === "ALL" || (CATS.find(c => c.id === activeCategory) && !CATS.find(c => c.id === activeCategory)?.noLeg && activeCategory !== "about")) && (
          <div className={styles.legend} style={{ position: 'relative', zIndex: 2, borderTop: activeCategory === 'saraplar' ? 'none' : '1px solid rgba(201,169,110,.1)' }}>
            <div className={styles.legendItem}>
              <MazaBadgeIcon /> <span style={{ fontSize: '0.9rem' }}>Maza Special</span>
            </div>
            <div className={styles.legendItem}>
              <SpicyIcon /> <span style={{ fontSize: '0.9rem' }}>{lang === 'tr' ? 'Acılı' : lang === 'en' ? 'Spicy' : lang === 'de' ? 'Scharf' : 'Острое'}</span>
            </div>
            <div className={styles.legendItem}>
              <VeganIcon /> <span style={{ fontSize: '0.9rem' }}>{lang === 'tr' ? 'Vejetaryen' : lang === 'en' ? 'Vegetarian' : lang === 'de' ? 'Vegetarisch' : 'Вегетарианское'}</span>
            </div>
            <div className={styles.legendItem}>
              <ChildIcon /> <span style={{ fontSize: '0.9rem' }}>{lang === 'tr' ? 'Çocuk' : lang === 'en' ? 'Child' : lang === 'de' ? 'Kind' : 'Детское'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button className={styles.fab} onClick={() => setIsFilterModalOpen(true)}>
        <FilterIcon />
        {lang === 'tr' ? 'Filtrele' : lang === 'en' ? 'Filter' : lang === 'de' ? 'Filter' : 'Фильтр'}
      </button>

      {/* Filter Modal */}
      <AnimatePresence>
        {isFilterModalOpen && (
          <div className={styles.modalOverlay} onClick={() => setIsFilterModalOpen(false)}>
            <motion.div
              className={styles.modalContent}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                {lang === 'tr' ? 'Filtreleme' : lang === 'en' ? 'Filter Menu' : lang === 'de' ? 'Filtermenü' : 'Фильтр меню'}
                <button className={styles.modalClose} onClick={() => setIsFilterModalOpen(false)}>×</button>
              </div>
              <div className={styles.filterOptions}>
                <button
                  className={`${styles.filterBtn} ${activeFilter === "ALL" ? styles.filterBtnActive : ''}`}
                  onClick={() => { setActiveFilter("ALL"); setIsFilterModalOpen(false); }}
                >
                  <span>{lang === 'tr' ? 'Tümü' : lang === 'en' ? 'All Items' : lang === 'de' ? 'Alle Artikel' : 'Все блюда'}</span>
                </button>
                <button
                  className={`${styles.filterBtn} ${activeFilter === "SPICY" ? styles.filterBtnActive : ''}`}
                  onClick={() => { setActiveFilter("SPICY"); setIsFilterModalOpen(false); }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><SpicyIcon /> {lang === 'tr' ? 'Acılı' : lang === 'en' ? 'Spicy' : lang === 'de' ? 'Scharf' : 'Острое'}</span>
                </button>
                <button
                  className={`${styles.filterBtn} ${activeFilter === "VEGAN" ? styles.filterBtnActive : ''}`}
                  onClick={() => { setActiveFilter("VEGAN"); setIsFilterModalOpen(false); }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><VeganIcon /> {lang === 'tr' ? 'Vejetaryen' : lang === 'en' ? 'Vegetarian' : lang === 'de' ? 'Vegetarisch' : 'Вегетарианское'}</span>
                </button>
                <button
                  className={`${styles.filterBtn} ${activeFilter === "CHEF" ? styles.filterBtnActive : ''}`}
                  onClick={() => { setActiveFilter("CHEF"); setIsFilterModalOpen(false); }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><MazaBadgeIcon /> Maza Special</span>
                </button>
                <button
                  className={`${styles.filterBtn} ${activeFilter === "CHILD" ? styles.filterBtnActive : ''}`}
                  onClick={() => { setActiveFilter("CHILD"); setIsFilterModalOpen(false); }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><ChildIcon /> {lang === 'tr' ? 'Çocuk' : lang === 'en' ? 'Child' : lang === 'de' ? 'Kind' : 'Детское'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
}
