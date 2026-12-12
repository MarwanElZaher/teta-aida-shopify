/**
 * Ramadan stocking offers (V4.2 release R1A, Guides 03, 04 and 19).
 *
 * Copy lives here, not in Shopify metafields, so it ships with the code
 * release and can be reviewed on staging without touching the live store.
 * Prices, stock, variants and photos still come from Shopify.
 *
 * Handles are the legacy Ramadan products (Guide 04: reuse legacy SKUs and
 * routes). The four-jar "Lovers" boxes are now "Family Stock"; they must
 * never be mapped to the new Olive/Lemon Lovers spread trios.
 */

export type Bi = {en: string; ar: string};
export type Lang = 'EN' | 'AR' | string;

export function pick(text: Bi, language: Lang): string {
  return language === 'AR' ? text.ar : text.en;
}

export type StockingItem = {qty: number; name: Bi; note: Bi};

export type StockingOffer = {
  handle: string;
  jars: 2 | 4;
  title: Bi;
  /** Collection card description. */
  card: Bi;
  /** Detail page and ALP hero tagline. */
  tagline: Bi;
  why: Bi[];
  inside: StockingItem[];
  love: Bi[];
  usage: Bi[];
  pairing: {handle: string; name: Bi; note: Bi};
  seo: {title: Bi; description: Bi};
  /** Ad landing page intro (Guide 19). */
  alpIntro: Bi;
};

const OLIVES: Bi = {en: 'Tuffaahy Olives — Signature Mix', ar: 'زيتون تفاحي بالخلطة المميزة'};
const LEMONS: Bi = {en: 'Half-Preserved Lemons with Harissa', ar: 'ليمون معصفر بالهريسة'};
const TURNIPS: Bi = {en: 'Vintage-Style Turnips', ar: 'لفت بطعم زمان'};

const CHEESE_OLIVE_MIX: Bi = {en: 'Cheese No 13 — Tuffaahy Olive Mix', ar: 'جبنة رقم ١٣ — بالزيتون التفاحي'};
const CHEESE_LEMON_OLIVE: Bi = {en: 'Cheese No 13 — Lemon & Olive', ar: 'جبنة رقم ١٣ — بالليمون والزيتون'};

export const STOCKING_PAIRING_HANDLES = [
  'signature-cheese-duo',
  'cheese-no-13-tuffaahy-olive-mix',
  'cheese-no-13-lemon-olive',
] as const;

/** Splits the guides' "a • b • c" / "a; b; c" / "a · b" lists into bullets. */
function list(en: string, ar: string, sep: RegExp): Bi[] {
  const e = en.split(sep).map((s) => s.trim().replace(/\.$/, ''));
  const a = ar.split(sep).map((s) => s.trim().replace(/\.$/, ''));
  if (e.length !== a.length) throw new Error(`Bullet count mismatch: ${en}`);
  return e.map((text, i) => ({en: text, ar: a[i]}));
}
const bullets = (en: string, ar: string) => list(en, ar, /\s*•\s*/);
const semis = (en: string, ar: string) => list(en, ar, /\s*[;؛]\s*/);
const dots = (en: string, ar: string) => list(en, ar, /\s*·\s*/);

export const STOCKING_OFFERS: readonly StockingOffer[] = [
  {
    handle: 'ramadan-signature-box',
    jars: 4,
    title: {en: 'Ramadan Signature Collection', ar: 'تشكيلة خزين رمضان المميزة'},
    card: {
      en: 'A balanced selection of our most-loved pickles, ready for your Ramadan table.',
      ar: 'أكتر نكهاتنا اللي بتحبوها في تشكيلة واحدة… تكمل سفرة رمضان.',
    },
    tagline: {
      en: 'A balanced selection of our most-loved pickles, crafted for your Ramadan table.',
      ar: 'أكتر نكهاتنا اللي بتحبوها في تشكيلة واحدة… تكمل سفرة رمضان.',
    },
    why: bullets(
      'For families who love variety • For everyday Ramadan tables • Three distinctive flavors in four jars',
      'للعيلة اللي بتحب التنويع • لسفرة رمضان كل يوم • تلات نكهات مختلفة في أربع برطمانات',
    ),
    inside: [
      {
        qty: 2,
        name: OLIVES,
        note: {
          en: 'Rich, aromatic olives, gently crushed and blended with our signature seasoning.',
          ar: 'زيتون تفاحي مدقوق برفق، بخلطتنا المميزة وطعم غني.',
        },
      },
      {
        qty: 1,
        name: LEMONS,
        note: {
          en: 'Bold, tangy preserved lemons with a distinctive harissa flavor.',
          ar: 'ليمون معصفر بطعم قوي ولمسة هريسة مميزة.',
        },
      },
      {
        qty: 1,
        name: TURNIPS,
        note: {
          en: 'Crisp, light turnips with a familiar, refreshing taste.',
          ar: 'لفت مقرمش بطعم زمان، خفيف ومنعش.',
        },
      },
    ],
    love: semis(
      'A lovely introduction to our flavors; balanced variety; suitable for family tables; ready to serve; four jars for flexible stocking.',
      'تجربة حلوة لنكهاتنا؛ تنويع مظبوط؛ مناسب لسفرة العيلة؛ جاهز للتقديم؛ أربع برطمانات لخزين على قد احتياجكم.',
    ),
    usage: dots(
      'Iftar tables · Family dinners · Mezze plates · Everyday Ramadan meals',
      'سفرة الفطار · عشا العيلة · أطباق المقبلات · أكل رمضان كل يوم',
    ),
    pairing: {
      handle: 'signature-cheese-duo',
      name: {en: 'Signature Cheese Duo', ar: 'ثنائي الجبن المميز'},
      note: {
        en: 'A creamy and fresh cheese pairing to complement the variety.',
        ar: 'ثنائي جبن بطعم يكمل تنوّع التشكيلة.',
      },
    },
    seo: {
      title: {
        en: 'Ramadan Signature Collection | Ramadan Pickles | Teta Aida',
        ar: 'تشكيلة خزين رمضان المميزة | تيتا عايدة',
      },
      description: {
        en: 'Four jars of Teta Aida signature pickles: Tuffaahy olives, preserved lemons with harissa and vintage-style turnips.',
        ar: 'تشكيلة خزين رمضان من تيتا عايدة: أربع برطمانات من الزيتون التفاحي والليمون المعصفر بالهريسة واللفت بطعم زمان.',
      },
    },
    alpIntro: {
      en: 'Get your Ramadan table ready with three signature flavors. 2 Tuffaahy Olives + 1 Harissa Lemons + 1 Vintage-Style Turnips. For families who love variety.',
      ar: 'تشكيلة خزين رمضان المميزة: جهّزوا سفرتكم بتلات نكهات بنحبها. برطمانين زيتون تفاحي، برطمان ليمون معصفر وبرطمان لفت بطعم زمان. للعيلة اللي بتحب التنويع.',
    },
  },
  {
    handle: 'olive-lovers-box',
    jars: 4,
    title: {en: 'Olive Family Stock', ar: 'تشكيلة خزين الزيتون للعيلة'},
    card: {
      en: 'Four jars of our signature Tuffaahy olives, for families who always keep olives on the table.',
      ar: 'أربع برطمانات من زيتوننا التفاحي بالخلطة المميزة… للعيلة اللي الزيتون عندها أساسي على السفرة.',
    },
    tagline: {
      en: 'Four jars of our signature Tuffaahy olives, for families who always keep olives on the table.',
      ar: 'أربع برطمانات من زيتوننا التفاحي بالخلطة المميزة… للعيلة اللي الزيتون عندها أساسي على السفرة.',
    },
    why: bullets(
      'For olive-loving families • For everyday meals • Four jars of one signature flavor',
      'للعيلة اللي بتحب الزيتون • لأكل كل يوم • أربع برطمانات من نفس النكهة المميزة',
    ),
    inside: [
      {
        qty: 4,
        name: OLIVES,
        note: {
          en: 'Gently crushed Tuffaahy olives blended with vegetables and our aromatic signature seasoning.',
          ar: 'زيتون تفاحي مدقوق برفق مع الخضار وخلطتنا المميزة.',
        },
      },
    ],
    love: semis(
      'Made for olive lovers; generous family quantity; familiar signature flavor; versatile at meals; ready-to-serve jars.',
      'لعشّاق الزيتون؛ كمية مناسبة للعيلة؛ نفس نكهتنا المميزة؛ يكمل وجبات كتير؛ برطمانات جاهزة للتقديم.',
    ),
    usage: dots(
      'Iftar tables · Mezze plates · Family gatherings · Everyday meals',
      'سفرة الفطار · أطباق المقبلات · لمّة العيلة · أكل كل يوم',
    ),
    pairing: {
      handle: 'cheese-no-13-tuffaahy-olive-mix',
      name: CHEESE_OLIVE_MIX,
      note: {
        en: 'Enjoy the signature olive flavor in a different texture.',
        ar: 'استمتعوا بطعم الزيتون المميز بطريقة مختلفة مع الجبنة.',
      },
    },
    seo: {
      title: {
        en: 'Olive Family Stock | Tuffaahy Olives | Teta Aida',
        ar: 'تشكيلة خزين الزيتون للعيلة | تيتا عايدة',
      },
      description: {
        en: "Stock up with four jars of Teta Aida's signature Tuffaahy olives, gently crushed and crafted with care.",
        ar: 'جهّزوا خزين الزيتون بأربع برطمانات من زيتون تيتا عايدة التفاحي بالخلطة المميزة.',
      },
    },
    alpIntro: {
      en: 'Keep your favorite olive flavor ready for Ramadan. Four jars of Tuffaahy Olives — Signature Mix, for households that reach for olives every day.',
      ar: 'تشكيلة خزين الزيتون للعيلة: أربع برطمانات زيتون تفاحي بالخلطة المميزة، لخزين على قد احتياج العيلة اللي بتحب الزيتون.',
    },
  },
  {
    handle: 'lemon-lovers-box',
    jars: 4,
    title: {en: 'Lemon Family Stock', ar: 'تشكيلة خزين الليمون للعيلة'},
    card: {
      en: 'Four jars of bold, tangy preserved lemons with a distinctive touch of harissa.',
      ar: 'أربع برطمانات من الليمون المعصفر بالهريسة… بطعم مظبوط يكمل أكل العيلة.',
    },
    tagline: {
      en: 'Four jars of bold, tangy preserved lemons with a distinctive touch of harissa.',
      ar: 'أربع برطمانات من الليمون المعصفر بالهريسة… بطعم مظبوط يكمل أكل العيلة.',
    },
    why: bullets(
      'For preserved-lemon lovers • For family meals • Four jars of our signature lemon flavor',
      'للي بيحبوا الليمون المعصفر • لأكل العيلة • أربع برطمانات من نكهة الليمون المميزة',
    ),
    inside: [
      {
        qty: 4,
        name: LEMONS,
        note: {
          en: 'Half-preserved lemons infused with harissa for a bold, tangy flavor and satisfying bite.',
          ar: 'ليمون معصفر بالهريسة، بطعم غني وحموضة مظبوطة.',
        },
      },
    ],
    love: semis(
      'Distinctive harissa flavor; generous quantity; complements rich dishes; familiar flavor in every jar; ready to serve.',
      'نكهة هريسة مميزة؛ كمية سخية؛ يكمل الأكلات الدسمة؛ نفس الطعم اللي بتحبوه؛ جاهز للتقديم.',
    ),
    usage: dots(
      'Iftar tables · Mezze plates · Fish meals · Family dinners',
      'سفرة الفطار · المقبلات · أكلات السمك · عشا العيلة',
    ),
    pairing: {
      handle: 'cheese-no-13-lemon-olive',
      name: CHEESE_LEMON_OLIVE,
      note: {
        en: 'A creamy pairing with familiar lemon notes.',
        ar: 'جبنة كريمي بلمسة ليمون تكمل التجربة.',
      },
    },
    seo: {
      title: {
        en: 'Lemon Family Stock | Harissa Lemons | Teta Aida',
        ar: 'تشكيلة خزين الليمون للعيلة | تيتا عايدة',
      },
      description: {
        en: 'Four jars of half-preserved lemons with harissa, prepared with care for your family table.',
        ar: 'أربع برطمانات ليمون معصفر بالهريسة، معمول بعناية علشان يكمل سفرة العيلة.',
      },
    },
    alpIntro: {
      en: 'A generous selection for lovers of preserved lemons. Four jars of Half-Preserved Lemons with Harissa.',
      ar: 'تشكيلة خزين الليمون للعيلة: أربع برطمانات ليمون معصفر بالهريسة، لعشّاق طعم الليمون المميز.',
    },
  },
  {
    handle: 'turnip-lovers-box',
    jars: 4,
    title: {en: 'Turnip Family Stock', ar: 'تشكيلة خزين اللفت للعيلة'},
    card: {
      en: 'Four jars of light, refreshing vintage-style turnips, with the familiar taste of home.',
      ar: 'أربع برطمانات من اللفت بطعم زمان… خفيف ومظبوط ويكمل السفرة.',
    },
    tagline: {
      en: 'Four jars of light, refreshing vintage-style turnips, with the familiar taste of home.',
      ar: 'أربع برطمانات من اللفت بطعم زمان… خفيف ومظبوط ويكمل السفرة.',
    },
    why: bullets(
      'For traditional pickle lovers • For family tables • Four jars of a familiar flavor',
      'للي بيحبوا مخلل زمان • لسفرة العيلة • أربع برطمانات من طعم بنحبه',
    ),
    inside: [
      {
        qty: 4,
        name: TURNIPS,
        note: {
          en: 'Crisp, lightly pickled turnips, balanced and refreshing with the familiar taste of home.',
          ar: 'لفت مقرمش بطعم خفيف ومظبوط، زي اللي اتعودنا عليه في البيت.',
        },
      },
    ],
    love: semis(
      'Familiar traditional taste; refreshing crunch; complements rich or fried dishes; generous household quantity; ready for serving.',
      'طعم زمان؛ قرمشة منعشة؛ يكمل الأكلات الدسمة والمحمّرة؛ كمية مناسبة للبيت؛ جاهز للتقديم.',
    ),
    usage: dots(
      'Iftar tables · Fried dishes · Mezze plates · Everyday meals',
      'سفرة الفطار · الأكلات المحمّرة · المقبلات · أكل كل يوم',
    ),
    pairing: {
      handle: 'cheese-no-13-lemon-olive',
      name: CHEESE_LEMON_OLIVE,
      note: {
        en: 'Creamy cheese alongside the familiar crunch of turnips.',
        ar: 'جبنة كريمي مع قرمشة اللفت اللي بنحبها.',
      },
    },
    seo: {
      title: {
        en: 'Turnip Family Stock | Vintage-Style Turnips | Teta Aida',
        ar: 'تشكيلة خزين اللفت للعيلة | تيتا عايدة',
      },
      description: {
        en: 'Four jars of crisp vintage-style turnip pickles, inspired by the familiar taste of home.',
        ar: 'أربع برطمانات من اللفت المقرمش بطعم زمان، مستوحى من طعم أكل البيت.',
      },
    },
    alpIntro: {
      en: 'Stock a familiar favorite for your family table. Four jars of Vintage-Style Turnips.',
      ar: 'تشكيلة خزين اللفت للعيلة: أربع برطمانات لفت بطعم زمان، من النكهات اللي بتكمل سفرتنا.',
    },
  },
  {
    handle: 'olive-duo',
    jars: 2,
    title: {en: 'Olive Duo', ar: 'ثنائي الزيتون'},
    card: {
      en: 'Two jars of our signature Tuffaahy olives, a simple choice for smaller households.',
      ar: 'برطمانين من زيتوننا التفاحي بالخلطة المميزة… اختيار مناسب للأسر الصغيرة.',
    },
    tagline: {
      en: 'Two jars of our signature Tuffaahy olives, a simple choice for smaller households.',
      ar: 'برطمانين من زيتوننا التفاحي بالخلطة المميزة… اختيار مناسب للأسر الصغيرة.',
    },
    why: bullets(
      'For smaller households • For daily meals • Two jars without larger stocking',
      'للأسر الصغيرة • لأكل كل يوم • برطمانين من غير خزين كبير',
    ),
    inside: [
      {
        qty: 2,
        name: OLIVES,
        note: {
          en: 'Gently crushed Tuffaahy olives with vegetables and our aromatic signature seasoning.',
          ar: 'زيتون تفاحي مدقوق برفق مع الخضار وخلطتنا المميزة.',
        },
      },
    ],
    love: semis(
      'Practical quantity; signature olive flavor; easy to pair; suitable for smaller tables; ready to serve.',
      'كمية عملية؛ نكهة الزيتون المميزة؛ يكمل أكلات كتير؛ مناسب للسفرة الصغيرة؛ جاهز للتقديم.',
    ),
    usage: dots(
      'Iftar tables · Mezze plates · Everyday meals · Small gatherings',
      'سفرة الفطار · المقبلات · أكل كل يوم · اللمة الصغيرة',
    ),
    pairing: {
      handle: 'cheese-no-13-tuffaahy-olive-mix',
      name: CHEESE_OLIVE_MIX,
      note: {
        en: 'Discover another way to enjoy our signature olive flavor.',
        ar: 'جرّبوا نكهة الزيتون المميزة بطريقة تانية مع الجبنة.',
      },
    },
    seo: {
      title: {en: 'Olive Duo | Tuffaahy Olives | Teta Aida', ar: 'ثنائي الزيتون | تيتا عايدة'},
      description: {
        en: 'Two jars of Teta Aida signature Tuffaahy olives for everyday family meals and Ramadan tables.',
        ar: 'برطمانين من زيتون تيتا عايدة التفاحي بالخلطة المميزة، لأكل كل يوم وسفرة رمضان.',
      },
    },
    alpIntro: {
      en: 'Two jars of the olive flavor you love. A smaller stocking selection of Tuffaahy Olives for everyday tables.',
      ar: 'ثنائي الزيتون: برطمانين زيتون تفاحي بالخلطة المميزة، لخزين بكمية أصغر تناسب احتياجكم.',
    },
  },
  {
    handle: 'lemon-duo',
    jars: 2,
    title: {en: 'Lemon Duo', ar: 'ثنائي الليمون'},
    card: {
      en: 'Two jars of preserved lemons with harissa, for everyday Ramadan tables.',
      ar: 'برطمانين ليمون معصفر بالهريسة… لمسة طعم تكمل سفرتكم كل يوم.',
    },
    tagline: {
      en: 'Two jars of preserved lemons with harissa, for everyday Ramadan tables.',
      ar: 'برطمانين ليمون معصفر بالهريسة… لمسة طعم تكمل سفرتكم كل يوم.',
    },
    why: bullets(
      'For smaller households • For everyday meals • Two jars of distinctive lemon flavor',
      'للأسر الصغيرة • لأكل كل يوم • برطمانين من نكهة الليمون المميزة',
    ),
    inside: [
      {
        qty: 2,
        name: LEMONS,
        note: {
          en: 'Bold, tangy half-preserved lemons infused with harissa.',
          ar: 'ليمون معصفر بالهريسة، بطعم غني وحموضة مظبوطة.',
        },
      },
    ],
    love: semis(
      'Practical quantity; distinctive lemon flavor; complements rich or fried dishes; easy to serve; same signature recipe.',
      'كمية عملية؛ نكهة ليمون مميزة؛ يكمل الأكلات الدسمة والمحمّرة؛ سهل التقديم؛ نفس وصفتنا المميزة.',
    ),
    usage: dots(
      'Iftar tables · Fish meals · Mezze plates · Everyday meals',
      'سفرة الفطار · أكلات السمك · المقبلات · أكل كل يوم',
    ),
    pairing: {
      handle: 'cheese-no-13-lemon-olive',
      name: CHEESE_LEMON_OLIVE,
      note: {
        en: 'Bring creamy texture to the familiar lemon flavor.',
        ar: 'نكهة ليمون بتحبوها، مع قوام الجبنة الكريمي.',
      },
    },
    seo: {
      title: {
        en: 'Lemon Duo | Preserved Lemons with Harissa | Teta Aida',
        ar: 'ثنائي الليمون | تيتا عايدة',
      },
      description: {
        en: 'Two jars of half-preserved lemons with harissa, a distinctive addition to everyday Ramadan tables.',
        ar: 'برطمانين ليمون معصفر بالهريسة من تيتا عايدة، نكهة مميزة تكمل سفرة رمضان.',
      },
    },
    alpIntro: {
      en: 'Two jars of distinctive preserved lemon flavor. A smaller selection for everyday meals.',
      ar: 'ثنائي الليمون: برطمانين ليمون معصفر بالهريسة، بكمية أصغر تكمل سفرتكم.',
    },
  },
  {
    handle: 'turnip-duo',
    jars: 2,
    title: {en: 'Turnip Duo', ar: 'ثنائي اللفت'},
    card: {
      en: 'Two jars of vintage-style turnips, a familiar favorite for everyday meals.',
      ar: 'برطمانين لفت بطعم زمان… نكهة بنحبها مع أكل كل يوم.',
    },
    tagline: {
      en: 'Two jars of vintage-style turnips, a familiar favorite for everyday meals.',
      ar: 'برطمانين لفت بطعم زمان… نكهة بنحبها مع أكل كل يوم.',
    },
    why: bullets(
      'For smaller households • For everyday meals • Two jars of vintage-style crunch',
      'للأسر الصغيرة • لأكل كل يوم • برطمانين بقرمشة وطعم زمان',
    ),
    inside: [
      {
        qty: 2,
        name: TURNIPS,
        note: {
          en: 'Crisp, lightly pickled turnips with a balanced, refreshing flavor.',
          ar: 'لفت مقرمش بطعم خفيف ومظبوط، زي بتاع زمان.',
        },
      },
    ],
    love: semis(
      'Familiar taste; refreshing crunch; pairs with rich dishes; practical smaller quantity; ready to serve.',
      'طعم زمان؛ قرمشة منعشة؛ يكمل الأكلات الدسمة؛ كمية عملية للبيت؛ جاهز للتقديم.',
    ),
    usage: dots(
      'Iftar tables · Fried dishes · Light mezze · Everyday meals',
      'سفرة الفطار · الأكلات المحمّرة · المقبلات الخفيفة · أكل كل يوم',
    ),
    pairing: {
      handle: 'cheese-no-13-lemon-olive',
      name: CHEESE_LEMON_OLIVE,
      note: {
        en: 'A creamy contrast to the crisp turnips.',
        ar: 'جبنة كريمي تكمل قرمشة اللفت.',
      },
    },
    seo: {
      title: {
        en: 'Turnip Duo | Vintage-Style Turnip Pickles | Teta Aida',
        ar: 'ثنائي اللفت | تيتا عايدة',
      },
      description: {
        en: 'Two jars of crisp vintage-style turnips, bringing the familiar taste of home to everyday meals.',
        ar: 'برطمانين من اللفت المقرمش بطعم زمان من تيتا عايدة، يكملوا أكل كل يوم.',
      },
    },
    alpIntro: {
      en: 'Two jars of a familiar favorite. Crisp vintage-style turnips for everyday meals.',
      ar: 'ثنائي اللفت: برطمانين لفت بطعم زمان، بكمية تناسب أكل كل يوم.',
    },
  },
];

export function getStockingOffer(handle: string | undefined | null): StockingOffer | undefined {
  return STOCKING_OFFERS.find((o) => o.handle === handle);
}

/** Shared interface copy for the collection, detail pages and ALPs. */
export const STOCKING_UI = {
  collection: {
    seoTitle: {en: 'Ramadan Stocking Collections | Teta Aida', ar: 'تيتا عايدة | تشكيلات خزين رمضان والمخللات المميزة'},
    seoDescription: {
      en: "Prepare your Ramadan table with Teta Aida's curated pickle selections. Discover signature assortments, four-jar family selections and two-jar duos of olives, preserved lemons and turnips.",
      ar: 'جهّزوا خزين رمضان مع تشكيلات تيتا عايدة المميزة. اختاروا من تشكيلات الزيتون والليمون المعصفر واللفت، بأربع برطمانات أو ثنائي برطمانين.',
    },
    h1: {en: 'Ramadan Stocking Collections', ar: 'خزين رمضان مع تيتا عايدة'},
    intro: {
      en: "Your favorite flavors, ready for the tables and gatherings we've been waiting for. Choose a mixed selection or stock up on the flavors your family loves most.",
      ar: 'رمضان قرب… وجهّزنالكم تشكيلات خزين رمضان بالنكهات اللي بتحبوها. اختاروا تشكيلة متنوعة أو خزين من النوع اللي عيلتكم بتحبه أكتر.',
    },
    microTrust: {
      en: 'Small-batch crafted · Carefully selected ingredients · Carefully packed',
      ar: 'معمول بعناية · مكونات مختارة بعناية · تغليف بعناية',
    },
    trustStrip: {
      en: 'Small-batch crafted · Clean ingredients · Carefully packed',
      ar: 'معمول بعناية · مكونات مختارة بعناية · تغليف بعناية',
    },
    shopNow: {en: 'Shop Now', ar: 'تسوّقوا الآن'},
    jars4: {en: '4 jars', ar: '٤ برطمانات'},
    jars2: {en: '2 jars', ar: 'برطمانين'},
    netWeight: {en: 'Net weight', ar: 'الوزن الصافي'},
    outOfStock: {en: 'Out of Stock', ar: 'غير متوفر حاليًا'},
    alt: {en: 'Jars of', ar: 'برطمانات من'},
  },
  detail: {
    whyTitle: {en: 'Why This Box Works', ar: 'ليه التشكيلة دي؟'},
    recommended: {en: "Teta Aida's Recommended Selection", ar: 'اختيار تيتا عايدة'},
    trustRow: {
      en: 'Small-batch crafted · Clean ingredients · Fresh delivery across Cairo',
      ar: 'معمول بعناية · مكونات مختارة بعناية · توصيل داخل القاهرة',
    },
    inside: {en: "What's Inside", ar: 'محتويات التشكيلة'},
    love: {en: "Why You'll Love It", ar: 'ليه هتحبوها؟'},
    usage: {en: 'Usage Moments', ar: 'أوقات تستمتعوا فيها بالطعم'},
    pairing: {en: 'Complete the Experience: Recommended Pairing', ar: 'كمّلوا التجربة: اختيار يكمل الطعم'},
    addBundle: {en: 'Add Bundle to Cart', ar: 'أضف التشكيلة للسلة'},
    exploreAll: {en: 'Explore Ramadan Stocking Collections', ar: 'كل تشكيلات خزين رمضان'},
    breadcrumbHome: {en: 'Home', ar: 'الرئيسية'},
    viewProduct: {en: 'View', ar: 'شوفوا'},
  },
  alp: {
    trustRow: {
      en: 'Carefully selected ingredients · Small-batch crafted · Delivery across Cairo',
      ar: 'مكونات مختارة بعناية · معمول بعناية · توصيل داخل القاهرة',
    },
    browse: {en: 'Browse full collection', ar: 'اكتشفوا كل التشكيلة'},
  },
} as const satisfies Record<string, Record<string, Bi>>;
