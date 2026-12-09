import { useRef } from 'react';
import SEO from '@/components/SEO';
import Layout from '@/components/Layout';
import BackToOrderButton from '@/components/BackToOrderButton';
import ContactForm, { ContactFormRef } from '@/components/ContactForm';
import AnimatedImage from '@/components/AnimatedImage';
import CircularRevealCard from '@/components/CircularRevealCard';
import CardServiceCalculator from '@/components/CardServiceCalculator';
import { useLanguage } from '@/i18n/LanguageContext';
import { CalculatorItem } from '@/types/calculator';
import { Sofa, ShieldCheck, Sparkles, Truck, CheckCircle2, Wind, Droplets, HelpCircle, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useSeoSelfCheck } from '@/hooks/useSeoSelfCheck';
import { servicePrice } from '@/data/servicePrices';
import { img } from '@/utils/imageMap';
import heroImage from '@/assets/hero-upholstery-cleaning.jpg';
import sofaBa from '@/assets/sofa-before-after.jpg';

type Lang = 'pl' | 'ru' | 'en' | 'uk';

interface Copy {
  label: string;
  h1: string;
  subtitle: string;
  chip: string;
  introTitle: string;
  intro: string[];
  whyTitle: string;
  benefits: string[];
  typesTitle: string;
  types: { title: string; text: string }[];
  processTitle: string;
  steps: { n: string; t: string; d: string }[];
  calcTitle: string;
  calcSubtitle: string;
  gallery: string;
  formTitle: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDesc: string;
  seoKw: string;
  heroAlt: string;
  ctaOrder: string;
  ctaCall: string;
  areaTitle: string;
  area: string[];
  areaList: string;
}

const COPY: Record<Lang, Copy> = {
  pl: {
    label: 'Pranie kanap',
    h1: 'Pranie kanap Wrocław — u Ciebie w domu',
    subtitle: 'Głębokie pranie ekstrakcyjne kanap, sof, narożników i foteli sprzętem Santoemma i Kärcher. Usuwamy plamy, zapachy i kurz z tapicerki — przyjeżdżamy do Ciebie we Wrocławiu i okolicach.',
    chip: 'Wrocław · Smolec · Dolny Śląsk',
    introTitle: 'Dlaczego warto oddać kanapę do profesjonalnego prania?',
    intro: [
      'Kanapa to mebel, z którego korzystamy codziennie: siedzimy na niej, jemy, odpoczywamy z dziećmi i zwierzętami. W tkaninie gromadzą się kurz, pot, sierść, roztocza i resztki jedzenia, a z czasem pojawiają się zacieki i nieprzyjemny zapach. Odkurzacz zbiera tylko to, co leży na powierzchni.',
      'Pranie ekstrakcyjne działa inaczej: profesjonalny preparat rozpuszcza brud we włóknach, a maszyna płucze tkaninę wodą i od razu odsysa ją razem z zabrudzeniami. Dzięki temu tapicerka odzyskuje kolor i świeżość, a kanapa jest tylko lekko wilgotna po zakończeniu pracy. Przed praniem sprawdzamy rodzaj tkaniny i dobieramy środki tak, aby nie uszkodzić materiału.',
    ],
    whyTitle: 'Co otrzymujesz, zamawiając pranie kanapy u nas',
    benefits: [
      'Głębokie pranie ekstrakcyjne całej powierzchni, także poduszek i oparć',
      'Usuwanie plam: kawa, wino, tłuszcz, ślady po dzieciach i zwierzętach',
      'Neutralizacja zapachów, w tym moczu zwierząt',
      'Hipoalergiczne środki bezpieczne dla dzieci i zwierząt',
      'Dobór preparatów do tkaniny: welur, szenil, mikrofibra, len, skóra',
      'Zamówienie przez formularz — automatyczny rabat −10%',
    ],
    typesTitle: 'Co pierzemy',
    types: [
      { title: 'Kanapy i sofy 2- i 3-osobowe', text: 'Pierzemy siedziska, oparcia, boki i poduszki. Zdejmowane pokrowce czyścimy na miejscu, bez wywożenia mebla.' },
      { title: 'Narożniki małe i duże', text: 'Duże narożniki z funkcją spania i pojemnikiem — dokładnie, również w zakamarkach i przy szwach.' },
      { title: 'Fotele i pufy', text: 'Fotele wypoczynkowe, uszaki i pufy pierzemy tą samą metodą, więc cały komplet wygląda jednakowo świeżo.' },
      { title: 'Kanapy skórzane', text: 'Skórę czyścimy delikatnymi środkami i zabezpieczamy preparatem pielęgnującym, który chroni ją przed wysychaniem.' },
    ],
    processTitle: 'Jak wygląda pranie kanapy w domu',
    steps: [
      { n: '1', t: 'Oględziny i odkurzanie', d: 'Sprawdzamy tkaninę i plamy, odkurzamy kurz, sierść i okruchy.' },
      { n: '2', t: 'Preparat i plamy', d: 'Nakładamy środek dobrany do tkaniny i osobno traktujemy trudne plamy.' },
      { n: '3', t: 'Pranie ekstrakcyjne', d: 'Maszyna Santoemma płucze tapicerkę i od razu odsysa brudną wodę.' },
      { n: '4', t: 'Schnięcie', d: 'Kanapa zostaje lekko wilgotna; najlepiej przewietrzyć pomieszczenie.' },
    ],
    calcTitle: 'Cennik prania kanap, narożników i foteli',
    calcSubtitle: 'Ceny dla wybranego miasta. Kliknij „Zamów", aby dodać pozycję — zamówienie przez formularz daje rabat −10%.',
    gallery: 'Efekt przed i po praniu kanapy',
    formTitle: 'Zamów pranie kanapy — automatyczny rabat −10%',
    faqTitle: 'Najczęściej zadawane pytania',
    faqs: [
      { q: 'Ile kosztuje pranie kanapy we Wrocławiu?', a: 'We Wrocławiu i Smolcu: kanapa 2-osobowa 160 zł, 3-osobowa 185 zł, narożnik 240 zł, duży narożnik 290 zł, fotel 70 zł. W innych miastach cena może się różnić — aktualny cennik dla Twojego miasta widzisz powyżej. Zamówienie przez formularz — rabat −10%.' },
      { q: 'Czy można zamówić ozonowanie kanapy?', a: 'Tak — ozonowanie kanapy wykonujemy jako dodatek do prania, podczas tej samej wizyty. Kosztuje 100 zł i neutralizuje zapachy dymu, zwierząt i wilgoci w tapicerce.' },
      { q: 'Ile schnie kanapa po praniu?', a: 'Maszyna odsysa większość wody już w trakcie prania. Czas schnięcia zależy od tkaniny, temperatury i wentylacji — przewietrzenie pomieszczenia wyraźnie go skraca.' },
      { q: 'Czy usuniecie każdą plamę?', a: 'Większość plam z kawy, wina, tłuszczu czy moczu udaje się usunąć lub wyraźnie rozjaśnić. Stare plamy, przebarwienia i uszkodzenia włókien mogą jednak pozostać — ocenimy to na miejscu przed praniem.' },
      { q: 'Czy środki są bezpieczne dla dzieci i zwierząt?', a: 'Tak. Używamy hipoalergicznych preparatów. Po wyschnięciu kanapa jest gotowa do normalnego użytku.' },
      { q: 'Czy muszę coś przygotować?', a: 'Wystarczy zdjąć z kanapy koce i drobne przedmioty oraz zapewnić dostęp do miejsca pracy. Mamy własną stację zasilania, więc możemy pracować także bez Twojego prądu.' },
    ],
    seoTitle: 'Pranie kanap Wrocław z dojazdem – cennik | MasterClean',
    seoDesc: 'Pranie kanap Wrocław u Ciebie w domu: kanapy, narożniki, sofy i fotele. Pranie ekstrakcyjne Santoemma, plamy i zapachy. Kanapa 160 zł, rabat −10% online.',
    seoKw: 'pranie kanapy wrocław, pranie kanap, pranie narożnika wrocław, pranie sofy, czyszczenie kanapy wrocław, pranie tapicerki meblowej, pranie foteli wrocław, pranie kanapy cena',
    heroAlt: 'Pranie kanapy w domu klienta we Wrocławiu — MasterClean',
    ctaOrder: 'Zamów pranie kanapy',
    ctaCall: 'Zadzwoń: 575 211 401',
    areaTitle: 'Pranie kanap we Wrocławiu i okolicach',
    area: [
      'Pranie kanap wykonujemy we wszystkich dzielnicach Wrocławia: na Krzykach, Fabrycznej, Psim Polu, Śródmieściu i Starym Mieście. Przyjeżdżamy z własnym sprzętem i własną stacją zasilania, więc wystarczy nam dostęp do mebla — kanapy nie trzeba nigdzie wywozić.',
      'Dojeżdżamy też do miejscowości pod Wrocławiem. Ceny prania kanap podane w cenniku obowiązują we Wrocławiu i Smolcu; dla innych miast cennik przelicza się automatycznie po wyborze miasta.',
    ],
    areaList: 'Smolec · Bielany Wrocławskie · Kąty Wrocławskie · Siechnice · Tyniec Mały · Oława · Środa Śląska',
  },
  ru: {
    label: 'Химчистка диванов',
    h1: 'Химчистка диванов и угловых диванов во Вроцлаве — на дому',
    subtitle: 'Глубокая экстракторная чистка диванов, софа, угловых диванов и кресел оборудованием Santoemma и Kärcher. Удаляем пятна, запахи и пыль — приезжаем к вам во Вроцлаве и окрестностях.',
    chip: 'Вроцлав · Смолец · Нижняя Силезия',
    introTitle: 'Зачем отдавать диван в профессиональную химчистку?',
    intro: [
      'Диваном пользуются каждый день: на нём сидят, едят, отдыхают с детьми и животными. В ткани накапливаются пыль, пот, шерсть, клещи и крошки, со временем появляются разводы и неприятный запах. Пылесос собирает только то, что лежит на поверхности.',
      'Экстракторная чистка работает иначе: профессиональное средство растворяет грязь в волокнах, а машина промывает ткань водой и сразу же вытягивает её вместе с загрязнениями. Обивка возвращает цвет и свежесть, а диван после работы остаётся лишь слегка влажным. Перед чисткой мы проверяем тип ткани и подбираем средства, чтобы не повредить материал.',
    ],
    whyTitle: 'Что вы получаете, заказывая химчистку дивана у нас',
    benefits: [
      'Глубокая экстракторная чистка всей поверхности, включая подушки и спинки',
      'Удаление пятен: кофе, вино, жир, следы от детей и животных',
      'Нейтрализация запахов, в том числе мочи животных',
      'Гипоаллергенные средства, безопасные для детей и животных',
      'Подбор средств под ткань: велюр, шенилл, микрофибра, лён, кожа',
      'Заказ через форму — автоматическая скидка −10%',
    ],
    typesTitle: 'Что мы чистим',
    types: [
      { title: 'Диваны и софы на 2 и 3 места', text: 'Чистим сиденья, спинки, боковины и подушки. Съёмные чехлы обрабатываем на месте, без вывоза мебели.' },
      { title: 'Угловые диваны, малые и большие', text: 'Большие угловые диваны со спальным местом и ящиком — тщательно, в том числе в труднодоступных местах и у швов.' },
      { title: 'Кресла и пуфы', text: 'Кресла и пуфы чистим тем же методом, чтобы весь комплект выглядел одинаково свежо.' },
      { title: 'Кожаные диваны', text: 'Кожу чистим деликатными средствами и обрабатываем защитным составом, который предохраняет её от пересыхания.' },
    ],
    processTitle: 'Как проходит химчистка дивана на дому',
    steps: [
      { n: '1', t: 'Осмотр и пылесос', d: 'Проверяем ткань и пятна, убираем пыль, шерсть и крошки.' },
      { n: '2', t: 'Средство и пятна', d: 'Наносим средство под тип ткани и отдельно обрабатываем сложные пятна.' },
      { n: '3', t: 'Экстракция', d: 'Машина Santoemma промывает обивку и сразу вытягивает грязную воду.' },
      { n: '4', t: 'Высыхание', d: 'Диван остаётся слегка влажным; лучше проветрить комнату.' },
    ],
    calcTitle: 'Цены на химчистку диванов, угловых диванов и кресел',
    calcSubtitle: 'Цены для выбранного города. Нажмите «Заказать», чтобы добавить позицию — заказ через форму даёт скидку −10%.',
    gallery: 'Результат до и после химчистки дивана',
    formTitle: 'Заказать химчистку дивана — автоматическая скидка −10%',
    faqTitle: 'Часто задаваемые вопросы',
    faqs: [
      { q: 'Сколько стоит химчистка дивана во Вроцлаве?', a: 'Во Вроцлаве и Смольце: диван на 2 места 160 zł, на 3 места 185 zł, угловой 240 zł, большой угловой 290 zł, кресло 70 zł. В других городах цена может отличаться — актуальный прайс для вашего города показан выше. Заказ через форму — скидка −10%.' },
      { q: 'Можно ли заказать озонирование дивана?', a: 'Да — озонирование дивана делаем как дополнение к химчистке, в тот же визит. Стоит 100 zł и нейтрализует запахи дыма, животных и сырости в обивке.' },
      { q: 'Сколько сохнет диван после чистки?', a: 'Машина вытягивает большую часть воды уже во время чистки. Время высыхания зависит от ткани, температуры и вентиляции — проветривание заметно его сокращает.' },
      { q: 'Вы удалите любое пятно?', a: 'Большинство пятен от кофе, вина, жира или мочи удаётся удалить или заметно осветлить. Старые пятна, выцветание и повреждения волокон могут остаться — оценим это на месте до начала работы.' },
      { q: 'Средства безопасны для детей и животных?', a: 'Да. Мы используем гипоаллергенные препараты. После высыхания диваном можно пользоваться как обычно.' },
      { q: 'Нужно ли что-то подготовить?', a: 'Достаточно убрать с дивана пледы и мелкие вещи и обеспечить доступ к месту работы. У нас своя электростанция, поэтому можем работать и без вашего электричества.' },
    ],
    seoTitle: 'Химчистка диванов во Вроцлаве на дому | MasterClean',
    seoDesc: 'Химчистка диванов, угловых диванов и кресел во Вроцлаве у вас дома. Экстракторная чистка Santoemma, удаление пятен и запахов. Цены и скидка −10% онлайн.',
    seoKw: 'химчистка дивана вроцлав, чистка дивана на дому, химчистка углового дивана, чистка мягкой мебели вроцлав, химчистка кресел, цена химчистки дивана',
    heroAlt: 'Химчистка дивана на дому во Вроцлаве — MasterClean',
    ctaOrder: 'Заказать химчистку дивана',
    ctaCall: 'Позвонить: 575 211 401',
    areaTitle: 'Химчистка диванов во Вроцлаве и окрестностях',
    area: [
      'Чистим диваны во всех районах Вроцлава: Кшики, Фабрычна, Псе Поле, Сьрудместье и Старе Място. Приезжаем со своим оборудованием и собственной электростанцией — нужен только доступ к мебели, вывозить диван никуда не нужно.',
      'Выезжаем и в населённые пункты под Вроцлавом. Цены в прайсе действуют во Вроцлаве и Смольце; для других городов прайс пересчитывается автоматически после выбора города.',
    ],
    areaList: 'Smolec · Bielany Wrocławskie · Kąty Wrocławskie · Siechnice · Tyniec Mały · Oława · Środa Śląska',
  },
  en: {
    label: 'Sofa cleaning',
    h1: 'Sofa and corner sofa cleaning in Wrocław — at your home',
    subtitle: 'Deep extraction cleaning of sofas, couches, corner sofas and armchairs with Santoemma and Kärcher equipment. We remove stains, odours and dust — we come to you in Wrocław and nearby.',
    chip: 'Wrocław · Smolec · Lower Silesia',
    introTitle: 'Why have your sofa professionally cleaned?',
    intro: [
      'A sofa is used every day: we sit, eat and relax on it with children and pets. Dust, sweat, pet hair, mites and crumbs build up in the fabric, and over time water marks and unpleasant smells appear. A vacuum only picks up what lies on the surface.',
      'Extraction cleaning works differently: a professional solution loosens dirt inside the fibres, and the machine rinses the fabric and immediately sucks the water back out together with the dirt. The upholstery regains its colour and freshness, and the sofa is only slightly damp when we finish. Before cleaning we check the fabric type and choose products that will not damage it.',
    ],
    whyTitle: 'What you get when you book sofa cleaning with us',
    benefits: [
      'Deep extraction cleaning of the whole surface, cushions and backrests included',
      'Stain removal: coffee, wine, grease, marks left by children and pets',
      'Odour neutralisation, including pet urine',
      'Hypoallergenic products safe for children and pets',
      'Products matched to the fabric: velour, chenille, microfibre, linen, leather',
      'Order via the form — automatic 10% discount',
    ],
    typesTitle: 'What we clean',
    types: [
      { title: '2- and 3-seater sofas', text: 'We clean seats, backrests, arms and cushions. Removable covers are cleaned on site, with no need to take the furniture away.' },
      { title: 'Small and large corner sofas', text: 'Large corner sofas with a sleeping function and storage — thoroughly, including corners and seams.' },
      { title: 'Armchairs and poufs', text: 'Armchairs and poufs are cleaned with the same method, so the whole set looks equally fresh.' },
      { title: 'Leather sofas', text: 'Leather is cleaned with gentle products and finished with a conditioner that protects it from drying out.' },
    ],
    processTitle: 'How sofa cleaning at home works',
    steps: [
      { n: '1', t: 'Inspection and vacuum', d: 'We check the fabric and stains, then remove dust, hair and crumbs.' },
      { n: '2', t: 'Pre-treatment', d: 'We apply a product suited to the fabric and treat tough stains separately.' },
      { n: '3', t: 'Extraction', d: 'The Santoemma machine rinses the upholstery and instantly removes dirty water.' },
      { n: '4', t: 'Drying', d: 'The sofa is left slightly damp; airing the room helps.' },
    ],
    calcTitle: 'Sofa, corner sofa and armchair cleaning prices',
    calcSubtitle: 'Prices for the selected city. Click "Order" to add an item — booking via the form gives a 10% discount.',
    gallery: 'Sofa cleaning before and after',
    formTitle: 'Book sofa cleaning — automatic 10% discount',
    faqTitle: 'Frequently asked questions',
    faqs: [
      { q: 'How much does sofa cleaning cost in Wrocław?', a: 'In Wrocław and Smolec: 2-seater sofa 160 zł, 3-seater 185 zł, corner sofa 240 zł, large corner sofa 290 zł, armchair 70 zł. Prices may differ in other cities — the current price list for your city is shown above. Booking via the form — 10% discount.' },
      { q: 'Can I order sofa ozonation?', a: 'Yes — sofa ozonation is an add-on to cleaning, done during the same visit. It costs 100 zł and neutralises smoke, pet and damp odours in the upholstery.' },
      { q: 'How long does a sofa take to dry?', a: 'The machine removes most of the water during cleaning. Drying time depends on the fabric, temperature and ventilation — airing the room shortens it noticeably.' },
      { q: 'Will you remove every stain?', a: 'Most coffee, wine, grease or urine stains can be removed or clearly lightened. Old stains, discolouration and damaged fibres may remain — we assess this on site before cleaning.' },
      { q: 'Are the products safe for children and pets?', a: 'Yes. We use hypoallergenic products. Once dry, the sofa is ready for normal use.' },
      { q: 'Do I need to prepare anything?', a: 'Just remove blankets and small items from the sofa and give us access to the work area. We bring our own power station, so we can work without your electricity.' },
    ],
    seoTitle: 'Sofa Cleaning in Wrocław at Your Home | MasterClean',
    seoDesc: 'Sofa, corner sofa and armchair cleaning in Wrocław at your home. Santoemma extraction cleaning, stain and odour removal. Check prices and get 10% off online.',
    seoKw: 'sofa cleaning wroclaw, couch cleaning wroclaw, corner sofa cleaning, upholstery cleaning wroclaw, armchair cleaning, sofa cleaning price',
    heroAlt: 'Sofa cleaning at a customer\'s home in Wrocław — MasterClean',
    ctaOrder: 'Book sofa cleaning',
    ctaCall: 'Call: 575 211 401',
    areaTitle: 'Sofa cleaning in Wrocław and nearby towns',
    area: [
      'We clean sofas in every district of Wrocław: Krzyki, Fabryczna, Psie Pole, Śródmieście and Stare Miasto. We bring our own equipment and our own power station, so all we need is access to the furniture — the sofa never leaves your home.',
      'We also travel to towns around Wrocław. The prices in the price list apply in Wrocław and Smolec; for other towns the price list recalculates automatically once you choose your city.',
    ],
    areaList: 'Smolec · Bielany Wrocławskie · Kąty Wrocławskie · Siechnice · Tyniec Mały · Oława · Środa Śląska',
  },
  uk: {
    label: 'Хімчистка диванів',
    h1: 'Хімчистка диванів і кутових диванів у Вроцлаві — вдома',
    subtitle: 'Глибока екстракторна чистка диванів, соф, кутових диванів і крісел обладнанням Santoemma і Kärcher. Видаляємо плями, запахи й пил — приїжджаємо до вас у Вроцлаві та околицях.',
    chip: 'Вроцлав · Смолець · Нижня Сілезія',
    introTitle: 'Навіщо віддавати диван у професійну хімчистку?',
    intro: [
      'Диваном користуються щодня: на ньому сидять, їдять, відпочивають із дітьми й тваринами. У тканині накопичуються пил, піт, шерсть, кліщі та крихти, з часом з’являються розводи й неприємний запах. Пилосос збирає лише те, що лежить на поверхні.',
      'Екстракторна чистка працює інакше: професійний засіб розчиняє бруд у волокнах, а машина промиває тканину водою й одразу витягує її разом із забрудненнями. Оббивка повертає колір і свіжість, а диван після роботи лише злегка вологий. Перед чисткою ми перевіряємо тип тканини й підбираємо засоби, щоб не пошкодити матеріал.',
    ],
    whyTitle: 'Що ви отримуєте, замовляючи хімчистку дивана в нас',
    benefits: [
      'Глибока екстракторна чистка всієї поверхні, включно з подушками та спинками',
      'Видалення плям: кава, вино, жир, сліди від дітей і тварин',
      'Нейтралізація запахів, зокрема сечі тварин',
      'Гіпоалергенні засоби, безпечні для дітей і тварин',
      'Підбір засобів під тканину: велюр, шеніл, мікрофібра, льон, шкіра',
      'Замовлення через форму — автоматична знижка −10%',
    ],
    typesTitle: 'Що ми чистимо',
    types: [
      { title: 'Дивани та софи на 2 і 3 місця', text: 'Чистимо сидіння, спинки, боковини й подушки. Знімні чохли обробляємо на місці, без вивезення меблів.' },
      { title: 'Кутові дивани, малі й великі', text: 'Великі кутові дивани зі спальним місцем і шухлядою — ретельно, зокрема у важкодоступних місцях і біля швів.' },
      { title: 'Крісла та пуфи', text: 'Крісла й пуфи чистимо тим самим методом, щоб увесь комплект виглядав однаково свіжо.' },
      { title: 'Шкіряні дивани', text: 'Шкіру чистимо делікатними засобами й обробляємо захисним складом, що запобігає пересиханню.' },
    ],
    processTitle: 'Як проходить хімчистка дивана вдома',
    steps: [
      { n: '1', t: 'Огляд і пилосос', d: 'Перевіряємо тканину й плями, прибираємо пил, шерсть і крихти.' },
      { n: '2', t: 'Засіб і плями', d: 'Наносимо засіб під тип тканини й окремо обробляємо складні плями.' },
      { n: '3', t: 'Екстракція', d: 'Машина Santoemma промиває оббивку й одразу витягує брудну воду.' },
      { n: '4', t: 'Висихання', d: 'Диван залишається злегка вологим; краще провітрити кімнату.' },
    ],
    calcTitle: 'Ціни на хімчистку диванів, кутових диванів і крісел',
    calcSubtitle: 'Ціни для вибраного міста. Натисніть «Замовити», щоб додати позицію — замовлення через форму дає знижку −10%.',
    gallery: 'Результат до і після хімчистки дивана',
    formTitle: 'Замовити хімчистку дивана — автоматична знижка −10%',
    faqTitle: 'Часті запитання',
    faqs: [
      { q: 'Скільки коштує хімчистка дивана у Вроцлаві?', a: 'У Вроцлаві та Смольці: диван на 2 місця 160 zł, на 3 місця 185 zł, кутовий 240 zł, великий кутовий 290 zł, крісло 70 zł. В інших містах ціна може відрізнятися — актуальний прайс для вашого міста показано вище. Замовлення через форму — знижка −10%.' },
      { q: 'Чи можна замовити озонування дивана?', a: 'Так — озонування дивана робимо як доповнення до хімчистки, під час того ж візиту. Коштує 100 zł і нейтралізує запахи диму, тварин і вологи в оббивці.' },
      { q: 'Скільки сохне диван після чистки?', a: 'Машина витягує більшу частину води вже під час чистки. Час висихання залежить від тканини, температури й вентиляції — провітрювання помітно його скорочує.' },
      { q: 'Ви видалите будь-яку пляму?', a: 'Більшість плям від кави, вина, жиру чи сечі вдається видалити або помітно освітлити. Старі плями, вицвітання й пошкодження волокон можуть залишитися — оцінимо це на місці до початку роботи.' },
      { q: 'Чи безпечні засоби для дітей і тварин?', a: 'Так. Ми використовуємо гіпоалергенні препарати. Після висихання диваном можна користуватися як звичайно.' },
      { q: 'Чи треба щось підготувати?', a: 'Достатньо прибрати з дивана пледи й дрібні речі та забезпечити доступ до місця роботи. Маємо власну електростанцію, тож можемо працювати й без вашої електрики.' },
    ],
    seoTitle: 'Хімчистка диванів у Вроцлаві вдома | MasterClean',
    seoDesc: 'Хімчистка диванів, кутових диванів і крісел у Вроцлаві у вас удома. Екстракторна чистка Santoemma, видалення плям і запахів. Ціни та знижка −10% онлайн.',
    seoKw: 'хімчистка дивана вроцлав, чистка дивана вдома, хімчистка кутового дивана, чистка м’яких меблів вроцлав, хімчистка крісел, ціна хімчистки дивана',
    heroAlt: 'Хімчистка дивана вдома у Вроцлаві — MasterClean',
    ctaOrder: 'Замовити хімчистку дивана',
    ctaCall: 'Зателефонувати: 575 211 401',
    areaTitle: 'Хімчистка диванів у Вроцлаві та околицях',
    area: [
      'Чистимо дивани в усіх районах Вроцлава: Кшики, Фабрична, Псе Поле, Сьрудмістя та Старе Місто. Приїжджаємо зі своїм обладнанням і власною електростанцією — потрібен лише доступ до меблів, вивозити диван нікуди не треба.',
      'Виїжджаємо й до населених пунктів під Вроцлавом. Ціни в прайсі діють у Вроцлаві та Смольці; для інших міст прайс перераховується автоматично після вибору міста.',
    ],
    areaList: 'Smolec · Bielany Wrocławskie · Kąty Wrocławskie · Siechnice · Tyniec Mały · Oława · Środa Śląska',
  },
};

const SofaCleaning = () => {
  const { t, language } = useLanguage();
  const formRef = useRef<ContactFormRef>(null);
  const formSectionRef = useRef<HTMLDivElement>(null);
  useSeoSelfCheck('SofaCleaning (/pranie-kanap)');

  const lang = (['pl', 'ru', 'en', 'uk'].includes(language) ? language : 'pl') as Lang;
  const c = COPY[lang];
  const it = t.prices?.items || ({} as Record<string, string>);

  const items = [
    { id: 'sofa2', name: it.sofa2 || 'Kanapa 2-osobowa', price: servicePrice('sofa2'), image: img('calc-sofa2.jpg') },
    { id: 'sofa3', name: it.sofa3 || 'Kanapa 3-osobowa', price: servicePrice('sofa3'), image: img('calc-sofa3.jpg') },
    { id: 'sofaCorner', name: it.sofaCorner || 'Narożnik', price: servicePrice('sofaCorner'), image: img('calc-sofa-corner.jpg') },
    { id: 'sofaCornerLarge', name: it.sofaCornerLarge || 'Duży narożnik', price: servicePrice('sofaCornerLarge'), image: img('calc-sofa-corner-large.jpg') },
    { id: 'armchair', name: it.armchair || 'Fotel', price: servicePrice('armchair'), image: img('calc-armchair.jpg') },
    { id: 'pouf', name: it.pouf || 'Pufa', price: servicePrice('pouf'), image: img('calc-pouf.jpg') },
    { id: 'leatherSofa2', name: it.leatherSofa2 || 'Kanapa skórzana 2-osobowa', price: servicePrice('leatherSofa2'), image: img('calc-leather-sofa2.jpg') },
    { id: 'leatherSofa3', name: it.leatherSofa3 || 'Kanapa skórzana 3-osobowa', price: servicePrice('leatherSofa3'), image: img('calc-leather-sofa3.jpg') },
  ];

  const handleSendToForm = (calcItems: CalculatorItem[], total: number) => {
    formRef.current?.setCalculatorData(calcItems, total);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEO
        title={c.seoTitle}
        description={c.seoDesc}
        keywords={c.seoKw}
        canonical="/pranie-kanap"
        image="/og-services.jpg"
        breadcrumbs={[{ name: c.label, path: '/pranie-kanap' }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: 'Sofa cleaning',
            name: c.h1,
            description: c.seoDesc,
            url: 'https://masterclean1885.com/pranie-kanap',
            offers: items.slice(0, 6).map((i) => ({
              '@type': 'Offer',
              name: i.name,
              price: i.price,
              priceCurrency: 'PLN',
              areaServed: 'Wrocław',
            })),
            areaServed: [
              { '@type': 'City', name: 'Wrocław' },
              { '@type': 'AdministrativeArea', name: 'Dolnośląskie' },
            ],
            provider: {
              '@type': 'LocalBusiness',
              name: 'MasterClean',
              telephone: '+48575211401',
              address: { '@type': 'PostalAddress', addressCountry: 'PL', addressRegion: 'dolnośląskie', addressLocality: 'Wrocław' },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: c.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ]}
      />

      <Layout>
        <BackToOrderButton />

        <section className="py-20 bg-gradient-section relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center shadow-glow" style={{ animation: 'float 3s ease-in-out infinite' }}>
                    <Sofa className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">{c.label}</span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary via-fresh to-primary bg-clip-text text-transparent bg-[length:200%_auto]" style={{ animation: 'shimmer 3s linear infinite' }}>
                  {c.h1}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">{c.subtitle}</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <Button size="lg" className="bg-gradient-hero text-primary-foreground shadow-glow" onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                    {c.ctaOrder}
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="tel:+48575211401"><Phone className="w-4 h-4 mr-2" />{c.ctaCall}</a>
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"><Truck className="w-4 h-4" /> {c.chip}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fresh/10 text-fresh text-sm font-medium"><ShieldCheck className="w-4 h-4" /> Santoemma · Kärcher</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"><Sparkles className="w-4 h-4" /> −10%</span>
                </div>
              </div>
              <CircularRevealCard index={0}>
                <div className="rounded-2xl overflow-hidden shadow-card border border-border bg-gradient-hero p-1">
                  <AnimatedImage src={heroImage} alt={c.heroAlt} className="w-full h-[24rem] md:h-[30rem] object-cover object-center rounded-xl bg-card" duration={800} />
                </div>
              </CircularRevealCard>
            </div>
          </div>
        </section>

        <section className="py-12 bg-card">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-5 text-center text-primary">{c.introTitle}</h2>
            <div className="space-y-4 text-base md:text-lg text-foreground/80 leading-relaxed">
              {c.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-section">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-10 text-primary">{c.whyTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {c.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-fresh shrink-0 mt-0.5" />
                  <p className="text-foreground/85 leading-snug">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-section">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-4 shadow-glow">
                <Droplets className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2 text-primary">{c.calcTitle}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">{c.calcSubtitle}</p>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-card border border-border">
              <CardServiceCalculator items={items} category="furniture" largeCards onSendToForm={handleSendToForm} />
            </div>
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-10 text-primary">{c.typesTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {c.types.map((typ, i) => (
                <article key={i} className="bg-card rounded-2xl border border-border shadow-card p-6">
                  <h3 className="font-serif text-xl font-bold mb-3 text-primary">{typ.title}</h3>
                  <p className="text-foreground/80 leading-relaxed">{typ.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-gradient-section">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-5 text-center text-primary">{c.areaTitle}</h2>
            <div className="space-y-4 text-base md:text-lg text-foreground/80 leading-relaxed">
              {c.area.map((p, i) => <p key={i}>{p}</p>)}
              <p className="flex items-start gap-2 text-primary font-medium"><MapPin className="w-5 h-5 shrink-0 mt-1" />{c.areaList}</p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-10 text-primary">{c.processTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {c.steps.map((step) => (
                <div key={step.n} className="bg-card rounded-2xl border border-border p-6 text-center shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-gradient-hero text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4">{step.n}</div>
                  <h3 className="font-serif text-lg font-bold mb-2">{step.t}</h3>
                  <p className="text-sm text-foreground/75 leading-snug">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14 bg-card">
          <div className="container mx-auto px-4">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-8 text-primary">{c.gallery}</h2>
            <div className="max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-elegant border border-border bg-muted">
              <img src={sofaBa} alt={c.gallery} loading="lazy" decoding="async" className="w-full h-auto block" />
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-section">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-4 shadow-glow">
                <HelpCircle className="w-7 h-7 text-primary-foreground" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">{c.faqTitle}</h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {c.faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-foreground/80 leading-relaxed">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section ref={formSectionRef} className="py-16 bg-card">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-hero flex items-center justify-center mx-auto mb-4 shadow-glow">
                <Wind className="w-7 h-7 text-primary-foreground" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">{c.formTitle}</h2>
            </div>
            <ContactForm ref={formRef} />
          </div>
        </section>
      </Layout>
    </>
  );
};

export default SofaCleaning;
