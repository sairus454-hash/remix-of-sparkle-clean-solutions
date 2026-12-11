import { useRef, lazy, Suspense } from 'react';
import SeoPageLongText from '@/components/SeoPageLongText';
import LazySection from '@/components/LazySection';
import MobilePromotionsCard from '@/components/MobilePromotionsCard';
import { useSplash } from '@/hooks/useSplash';
import SEO from '@/components/SEO';
import { useLanguage } from '@/i18n/LanguageContext';
import Layout from '@/components/Layout';
import BackToOrderButton from '@/components/BackToOrderButton';
import ContactForm, { ContactFormRef } from '@/components/ContactForm';
import QuickLeadForm from '@/components/QuickLeadForm';
import AutoSplash from '@/components/AutoSplash';
import HeroVideo from '@/components/HeroVideo';
import CircularRevealCard from '@/components/CircularRevealCard';
import Auto3DCarousel from '@/components/Auto3DCarousel';
import CardServiceCalculator from '@/components/CardServiceCalculator';
import { Car, Armchair, Layers, Sparkles, ArrowRight, Truck, MapPin, Wind, Wallet } from 'lucide-react';
import { BUSINESS_ADDRESS, BUSINESS_MAP_URL } from '@/lib/businessLocation';
import { Link } from 'react-router-dom';
import { useLocalizedNavigate } from '@/i18n/LocalizedLink';
import PromotionsSection from '@/components/PromotionsSection';
import { CalculatorItem } from '@/types/calculator';
import { AUTO_SEAT_PRICES, createAutoSeatPromoOrder } from '@/lib/autoSeatOrder';
import { Button } from '@/components/ui/button';
import autoCleaning1 from '@/assets/auto-cleaning-1.jpg';
import autoTruckVanBanner from '@/assets/auto-truck-van-banner.jpg';
import promoAutoOzoneGift from '@/assets/promo-auto-ozone-gift.jpg';
import powerStation from '@/assets/power_station.jpg';
import { Gift, Sparkle, ShieldCheck } from 'lucide-react';
import PageFaqSection from '@/components/PageFaqSection';
import { getSeoMeta, buildFaqJsonLd } from '@/lib/pageSeo';
import { AUTO_PAGE } from '../../supabase/functions/seo-prerender/autoPage';

// Auto calculator images
import calcAutoComplex from '@/assets/calc-auto-complex.jpg';
import calcAutoLeather from '@/assets/calc-auto-leather.jpg';
import calcAutoSeat from '@/assets/calc-auto-seat.jpg';
import calcAutoSeats from '@/assets/calc-auto-seats.jpg';
import calcAutoLeatherSeats from '@/assets/calc-auto-leather-seats.jpg';
import calcAutoDoor from '@/assets/calc-auto-door.jpg';
import calcAutoPlastics from '@/assets/calc-auto-plastics.jpg';
import calcAutoCeiling from '@/assets/calc-auto-ceiling.jpg';
import calcAutoFloor from '@/assets/calc-auto-floor.jpg';
import calcAutoTrunk from '@/assets/calc-auto-trunk.jpg';
import calcAutoOzone from '@/assets/calc-auto-ozone.jpg';
import calcAutoTruck from '@/assets/calc-auto-truck.jpg';
import calcAutoVan from '@/assets/calc-auto-van.jpg';
import calcCarseat from '@/assets/calc-carseat.jpg';
import calcCamperCleaning from '@/assets/calc-camper-cleaning.jpg';

const Auto = () => {
  const { t, language } = useLanguage();
  const { showSplash, handleSplashComplete } = useSplash('auto');
  const formRef = useRef<ContactFormRef>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);
  const navigate = useLocalizedNavigate();

  const autoItems = [
    { id: 'autoComplex', name: t.prices.items.autoComplex, price: 400, image: calcAutoComplex },
    { id: 'autoComplexLeather', name: t.prices.items.autoComplexLeather, price: 500, image: calcAutoLeather },
    { id: 'autoSeat', name: t.prices.items.autoSeat, price: 80, image: calcAutoSeat },
    { id: 'autoSeats', name: t.prices.items.autoSeats, price: AUTO_SEAT_PRICES.autoSeats, image: calcAutoSeats },
    { id: 'autoLeatherSeats', name: t.prices.items.autoLeatherSeats, price: AUTO_SEAT_PRICES.autoLeatherSeats, image: calcAutoLeatherSeats },
    { id: 'autoDoorCard', name: t.prices.items.autoDoorCard, price: 40, image: calcAutoDoor },
    { id: 'autoPlastics', name: t.prices.items.autoPlastics, price: 70, image: calcAutoPlastics },
    { id: 'autoCeiling', name: t.prices.items.autoCeiling, price: 100, image: calcAutoCeiling },
    { id: 'autoFloor', name: t.prices.items.autoFloor, price: 100, image: calcAutoFloor },
    { id: 'autoTrunk', name: t.prices.items.autoTrunk, price: 80, image: calcAutoTrunk },
    { id: 'autoOzone', name: t.prices.items.autoOzone, price: 120, image: calcAutoOzone },
    { id: 'autoTruckCabin', name: t.prices.items.autoTruckCabin, price: 650, image: calcAutoTruck },
    { id: 'autoVanCabin', name: t.prices.items.autoVanCabin, price: 400, image: calcAutoVan },
    { id: 'camperCleaning', name: t.prices.items.camperCleaning, price: 400, image: calcCamperCleaning, priceText: '400–1000 zł' },
    { id: 'carseat', name: t.prices.items.carseat, price: 80, image: calcCarseat },
  ];

  const services = [
    { icon: Car, title: t.auto.interior, description: t.auto.interiorDesc },
    { icon: Armchair, title: t.auto.leather, description: t.auto.leatherDesc },
    { icon: Layers, title: t.auto.carpet, description: t.auto.carpetDesc },
    { icon: Sparkles, title: t.auto.detailing, description: t.auto.detailingDesc },
  ];

  const handleSendToForm = (items: CalculatorItem[], total: number) => {
    formRef.current?.setCalculatorData(items, total);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const seoMeta = getSeoMeta('auto', language);
  const autoPage = AUTO_PAGE[language];
  const pageUrl = `https://masterclean1885.com${language === 'pl' ? '' : `/${language}`}/auto`;

  return (
    <>
      <SEO
        title={seoMeta.title}
        description={seoMeta.description}
        keywords={seoMeta.keywords}
        canonical="/auto"
        image="https://masterclean1885.com/og-auto.jpg"
        breadcrumbs={[{ name: t.nav.auto, path: '/auto' }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: autoPage.headline,
            name: autoPage.headline,
            description: autoPage.description,
            url: pageUrl,
            inLanguage: language,
            mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
            provider: {
              '@type': 'LocalBusiness',
              name: 'MasterClean',
              telephone: '+48575211401',
              address: { '@type': 'PostalAddress', addressCountry: 'PL', addressRegion: 'dolnośląskie', addressLocality: 'Wrocław' },
            },
            areaServed: [
              { '@type': 'City', name: 'Wrocław' },
              { '@type': 'City', name: 'Opole' },
              { '@type': 'City', name: 'Legnica' },
              { '@type': 'City', name: 'Kalisz' },
            ],
            offers: [
              { '@type': 'Offer', name: 'Pranie foteli samochodowych', price: String(AUTO_SEAT_PRICES.autoSeats), priceCurrency: 'PLN' },
              { '@type': 'Offer', name: 'Kompleksowe czyszczenie wnętrza', price: '500', priceCurrency: 'PLN' },
              { '@type': 'Offer', name: 'Czyszczenie kabiny ciężarówki (TIR)', price: '650', priceCurrency: 'PLN' },
              { '@type': 'Offer', name: 'Czyszczenie kabiny busa', price: '400', priceCurrency: 'PLN' },
            ],
          },
          buildFaqJsonLd('auto', language),
        ]}
      />
      <Layout>
        <BackToOrderButton />
        {showSplash && <AutoSplash onComplete={handleSplashComplete} />}

         {/* Hero */}
         <section className="relative min-h-[calc(100vh-120px)] overflow-hidden">
           <div className="absolute inset-0">
             <HeroVideo src="/hero-auto-video.mp4" fallbackImage={autoCleaning1} />
           </div>
           <div className="relative z-10 h-full flex items-center">
             <div className="container mx-auto px-4 w-full">
               <div className="max-w-3xl mx-auto text-center">
                 <div className="flex justify-center mb-4 sm:mb-6 animate-fade-up">
                   <div className="relative">
                     <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-hero flex items-center justify-center shadow-glow" style={{ animation: 'float 3s ease-in-out infinite' }}>
                       <Car className="w-8 h-8 sm:w-10 sm:h-10 text-primary-foreground" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
                     </div>
                     <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-fresh rounded-full opacity-75" />
                     <div className="absolute -bottom-1 -left-1 w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full opacity-60" />
                   </div>
                 </div>
                 <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 animate-fade-up text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" style={{ animation: 'float 3s ease-in-out infinite' }}>
                   {autoPage.headline}
                 </h1>
                 <p className="text-base sm:text-lg animate-fade-up text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" style={{ animationDelay: '0.1s', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                   {t.auto.subtitle}
                 </p>
               </div>
             </div>
           </div>
         </section>

        <QuickLeadForm service="auto" />

        {/* 0a. Promo banner: BEZ PRĄDU. BEZ WODY. BEZ PROBLEMU! */}
        <section className="py-10 sm:py-14 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-fresh/40 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-primary-foreground/20 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center">
              <div className="text-center md:text-left">
                <h2 className="font-serif text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tight text-primary-foreground leading-tight drop-shadow-md">
                  {autoPage.power.h}
                </h2>
                <p className="mt-4 text-primary-foreground/90 text-base sm:text-lg font-medium leading-relaxed">
                  {autoPage.power.p}
                </p>
                <button
                  onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="mt-6 sm:mt-8 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-foreground text-primary font-semibold shadow-glow hover:shadow-card-hover hover:scale-[1.02] transition-all"
                >
                  {t.hero?.bannerCta || 'Zamów teraz'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex justify-center md:justify-end">
                <img
                  src={powerStation}
                  alt={autoPage.power.alt}
                  loading="lazy"
                  className="w-52 h-52 sm:w-72 sm:h-72 object-cover rounded-3xl shadow-glow border-4 border-primary-foreground/20"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pt-10 sm:pt-14">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">{autoPage.parking.h}</h2>
            <p className="text-muted-foreground mb-6">{autoPage.parking.p}</p>
            <div className="grid gap-4 sm:grid-cols-2 text-left">
              <div className="rounded-xl border border-border p-5">
                <div className="flex items-center gap-2 mb-2"><Truck className="w-5 h-5 text-primary" aria-hidden="true" /><h3 className="font-semibold text-foreground">{autoPage.parking.mobileH}</h3></div>
                <p className="text-sm text-muted-foreground">{autoPage.parking.mobileP}</p>
              </div>
              <div className="rounded-xl border-2 border-primary/40 bg-primary/5 p-5">
                <div className="flex items-center gap-2 mb-2"><MapPin className="w-5 h-5 text-primary" aria-hidden="true" /><h3 className="font-semibold text-foreground">{autoPage.parking.parkingH}</h3></div>
                <p className="text-sm text-muted-foreground mb-2">{autoPage.parking.parkingP}</p>
                <a href={BUSINESS_MAP_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary underline">{BUSINESS_ADDRESS}</a>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-10 sm:py-14">
          <img src="/og-auto.jpg" alt={autoPage.imageAlt} width={1129} height={630} loading="lazy" className="mx-auto mb-8 w-full max-w-2xl rounded-lg object-cover aspect-video" />
          <div className="grid gap-8 md:grid-cols-2">
            {autoPage.sections.map(section => (
              <section key={section.h}>
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">{section.h}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.p}</p>
              </section>
            ))}
          </div>
        </div>

        {/* 0. Camper Cleaning SEO intro */}
        <section className="py-10 sm:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-center">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-card border border-border order-1 lg:order-2">
                <img
                  src={calcCamperCleaning}
                  alt={t.auto?.camperSeoImageAlt || 'Химчистка кемпера'}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="w-full h-full object-cover aspect-square"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-glow">
                  400–1000 zł
                </div>
              </div>
              <div className="order-2 lg:order-1">
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {t.auto?.camperSeoTitle}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                  {t.auto?.camperSeoP1}
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {t.auto?.camperSeoP2}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ozone Gift Promo */}
        <LazySection minHeight="400px">
        <section className="py-12 sm:py-20 bg-gradient-section relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-fresh/30 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 relative">
            <CircularRevealCard index={0}>
              <div className="max-w-6xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-fresh shadow-glow border border-primary/40 relative">
                <Sparkle className="hidden sm:block absolute top-6 right-6 w-6 h-6 text-primary-foreground/80 animate-pulse" />
                <Sparkle className="hidden sm:block absolute bottom-10 left-10 w-4 h-4 text-primary-foreground/60 animate-pulse" style={{ animationDelay: '0.7s' }} />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative h-64 sm:h-80 lg:h-auto min-h-[320px] overflow-hidden">
                    <img
                      src={promoAutoOzoneGift}
                      alt={t.auto?.ozonePromoImageAlt || 'Promo'}
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-primary/70 via-primary/20 to-transparent" />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400 text-amber-950 text-xs font-bold shadow-glow uppercase tracking-wide" style={{ animation: 'pulse 2s ease-in-out infinite' }}>
                      <Gift className="w-3.5 h-3.5" />
                      {t.auto?.ozonePromoBadge || 'Акция'}
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center text-primary-foreground">
                    <div className="inline-flex items-center gap-2 self-start mb-4 px-3 py-1 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-xs font-bold uppercase tracking-wider">
                      <Sparkle className="w-3.5 h-3.5" />
                      {t.auto?.ozonePromoBadge || 'Акция месяца'}
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 leading-tight drop-shadow-md">
                      {t.auto?.ozonePromoTitle}
                    </h2>
                    <p className="text-sm sm:text-base text-primary-foreground/90 mb-6 leading-relaxed">
                      {t.auto?.ozonePromoDesc}
                    </p>
                    <ul className="space-y-3 mb-6">
                      {[
                        { icon: Sparkle, text: t.auto?.ozonePromoBenefit1 },
                        { icon: Gift, text: t.auto?.ozonePromoBenefit2 },
                        { icon: ShieldCheck, text: t.auto?.ozonePromoBenefit3 },
                      ].map((b, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center">
                            <b.icon className="w-4 h-4 text-primary-foreground" />
                          </div>
                          <p className="text-sm sm:text-base text-primary-foreground/95 font-medium pt-1">{b.text}</p>
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => {
                        const order = createAutoSeatPromoOrder(
                          t.prices.items.autoSeats,
                          `${t.prices.items.autoOzone} (${t.auto?.ozonePromoBadge || 'Акция'} — gratis)`,
                        );
                        try {
                          sessionStorage.setItem('mc_calculator_items', JSON.stringify(order.items));
                          sessionStorage.setItem('mc_calculator_total', String(order.total));
                          window.dispatchEvent(new Event('mc_calculator_updated'));
                        } catch {}
                        navigate('/contacts');
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-foreground text-primary font-bold shadow-card-hover hover:scale-[1.03] transition-all w-full sm:w-auto self-start"
                    >
                      <Gift className="w-4 h-4" />
                      {t.auto?.ozonePromoCta || 'Заказать со скидкой'}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CircularRevealCard>
          </div>
        </section>
        </LazySection>

        {/* 1. Truck & Van Cabin Banner */}
        <LazySection minHeight="400px">
        <section className="py-12 sm:py-20 bg-card">
          <div className="container mx-auto px-4">
            <CircularRevealCard index={0}>
              <div className="max-w-6xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-primary/5 via-card to-fresh/5 border border-border shadow-card">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 sm:h-80 lg:h-auto min-h-[300px] overflow-hidden">
                    <img
                      src={autoTruckVanBanner}
                      alt={t.auto?.truckBannerTitle || 'Химчистка кабин грузовиков и микроавтобусов'}
                      loading="lazy"
                      width={1280}
                      height={896}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-background/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-glow">
                      <Truck className="w-3.5 h-3.5" />
                      {t.auto?.truckBannerBadge || 'Для водителей TIR и бусов'}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4">
                      {t.auto?.truckBannerTitle || 'Химчистка кабин грузовиков и микроавтобусов'}
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                      {t.auto?.truckBannerDesc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                      {[
                        { icon: MapPin, title: t.auto?.truckBenefit1Title, desc: t.auto?.truckBenefit1Desc },
                        { icon: Sparkles, title: t.auto?.truckBenefit2Title, desc: t.auto?.truckBenefit2Desc },
                        { icon: Wind, title: t.auto?.truckBenefit3Title, desc: t.auto?.truckBenefit3Desc },
                        { icon: Wallet, title: t.auto?.truckBenefit4Title, desc: t.auto?.truckBenefit4Desc },
                      ].map((b, i) => (
                        <div key={i} className="flex gap-3">
                          <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-hero flex items-center justify-center shadow-glow">
                            <b.icon className="w-4.5 h-4.5 text-primary-foreground" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-foreground leading-tight">{b.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{b.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-card-hover hover:scale-[1.02] transition-all w-full sm:w-auto self-start"
                    >
                      {t.auto?.truckBannerCta || 'Заказать химчистку кабины'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </CircularRevealCard>
          </div>
        </section>
        </LazySection>

        {/* 2. Promotions */}
        <MobilePromotionsCard />
        <div className="hidden sm:block">
          <PromotionsSection />
        </div>

        {/* 2. Price Calculator */}
        <section className="py-12 sm:py-20 bg-card">
          <div className="container mx-auto px-4">
            <CircularRevealCard index={0}>
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center shadow-glow" style={{ animation: 'float 3s ease-in-out infinite' }}>
                    <Car className="w-7 h-7 text-primary-foreground" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                      {t.prices.autoCleaning}
                    </h2>
                    <p className="text-muted-foreground text-sm">{t.auto.subtitle}</p>
                  </div>
                </div>
                <CardServiceCalculator
                  items={autoItems}
                  category="auto"
                  onSendToForm={handleSendToForm}
                />
              </div>
            </CircularRevealCard>
          </div>
        </section>

        {/* 3. Contact Form */}
        <LazySection minHeight="300px">
        <section ref={formSectionRef} className="py-12 sm:py-20 bg-gradient-section">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-primary via-fresh to-primary bg-clip-text text-transparent bg-[length:200%_auto]" style={{ animation: 'float 3s ease-in-out infinite, shimmer 3s linear infinite' }}>
                  {t.form.title}
                </h2>
              </div>
              <CircularRevealCard index={0}>
                <div className="bg-gradient-card p-4 sm:p-8 rounded-xl sm:rounded-2xl shadow-card border border-border">
                  <ContactForm ref={formRef} />
                </div>
              </CircularRevealCard>
            </div>
          </div>
        </section>
        </LazySection>

        {/* 4. Services */}
        <LazySection minHeight="300px">
        <section className="py-12 sm:py-20 bg-gradient-section">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground text-center mb-8">
              {{ pl: 'Zakres czyszczenia wnętrza auta', ru: 'Что входит в чистку салона авто', uk: 'Що входить у чищення салону авто', en: 'Car interior cleaning services' }[language]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
              {services.map((service, index) => (
                <CircularRevealCard key={index} index={index}>
                  <div className="group flex gap-3 sm:gap-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-card border border-border hover:shadow-card-hover transition-all duration-300 h-full">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl bg-gradient-hero flex items-center justify-center flex-shrink-0 shadow-glow group-hover:scale-110 transition-transform" style={{ animation: 'float 3s ease-in-out infinite' }}>
                      <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-foreground mb-1 sm:mb-2">{service.title}</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </CircularRevealCard>
              ))}
            </div>
          </div>
        </section>
        </LazySection>

        {/* 5. Important Note */}
        <section className="py-8 sm:py-12 bg-amber-50 dark:bg-amber-900/20 border-t border-b border-amber-200 dark:border-amber-900">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto flex items-start gap-3 sm:gap-4">
              <div className="flex-shrink-0 mt-1">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-amber-600 dark:text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h2 className="font-semibold text-amber-900 dark:text-amber-100 mb-1 sm:mb-2">{t.auto?.noteTitle || 'Чистим только тканевые коврики'}</h2>
                <p className="text-sm sm:text-base text-amber-800 dark:text-amber-200">{t.auto?.noteDesc || 'Мы специализируемся на чистке тканевых ковриков и ковровых покрытий. Резиновые коврики мы не чистим — их можно вымыть самостоятельно дома.'}</p>
              </div>
            </div>
          </div>
        </section>


        {/* 7. 3D Carousel */}
        <Auto3DCarousel />
      <PageFaqSection page="auto" />
      <SeoPageLongText variant="auto" />
      </Layout>
    </>
  );
};

export default Auto;
