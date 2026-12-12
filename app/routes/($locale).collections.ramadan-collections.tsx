import {Link, useLoaderData, type MetaFunction} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import type {Route} from './+types/($locale).collections.ramadan-collections';
import {useTranslation} from '~/lib/translations';
import {STOCKING_OFFERS, STOCKING_UI, pick, type StockingOffer} from '~/lib/stocking';

/**
 * Ramadan Stocking Collections (V4.2 Guide 03): the seven stocking offers in
 * a fixed order. Copy comes from lib/stocking; price, stock and photos from
 * Shopify. Cards link to the website detail pages, never to ad pages.
 */

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const language = data?.language ?? 'EN';
  return [
    {title: pick(STOCKING_UI.collection.seoTitle, language)},
    {name: 'description', content: pick(STOCKING_UI.collection.seoDescription, language)},
  ];
};

export async function loader({context}: Route.LoaderArgs) {
  const {storefront} = context;
  const data = await storefront.query(STOCKING_PRODUCTS_QUERY, {
    variables: {country: storefront.i18n.country, language: storefront.i18n.language},
  });
  const nodes = Object.values(data).filter(Boolean) as NonNullable<(typeof data)['p1']>[];

  // Fixed Guide 03 order; offers missing from the catalog are left out
  // rather than replaced with another product.
  const cards = STOCKING_OFFERS.map((offer) => ({
    offer,
    product: nodes.find((p) => p.handle === offer.handle) ?? null,
  })).filter((c): c is {offer: StockingOffer; product: NonNullable<typeof c.product>} => !!c.product);

  return {cards, language: storefront.i18n.language as string};
}

export default function RamadanStockingCollections() {
  const {cards} = useLoaderData<typeof loader>();
  const {locale} = useTranslation();
  const lang = locale.language;
  const ui = STOCKING_UI.collection;

  return (
    <div className="bg-[#F9F7F2] pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl pt-6 pb-10 text-center">
          <h1 className="font-serif text-3xl text-primary md:text-5xl">{pick(ui.h1, lang)}</h1>
          <p className="mt-4 text-base leading-relaxed text-dark/75 md:text-lg">{pick(ui.intro, lang)}</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-dark/60">{pick(ui.microTrust, lang)}</p>
        </header>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {cards.map(({offer, product}, index) => {
            const variant = product.selectedOrFirstAvailableVariant;
            const href = `${locale.pathPrefix}/products/${product.handle}`;
            const title = pick(offer.title, lang);
            const netWeight = product.netWeight?.value;
            const compareAt = variant?.compareAtPrice;
            const hasSaving =
              !!compareAt && !!variant && Number(compareAt.amount) > Number(variant.price.amount);

            return (
              <li key={offer.handle} className="flex flex-col">
                <Link to={href} className="group block overflow-hidden rounded-lg bg-[#F0EFEB]">
                  {product.featuredImage ? (
                    <Image
                      data={product.featuredImage}
                      alt={`${pick(ui.alt, lang)} ${title}`}
                      aspectRatio="4/5"
                      loading={index < 4 ? 'eager' : 'lazy'}
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="aspect-[4/5]" />
                  )}
                </Link>

                <div className="mt-4 flex flex-1 flex-col text-center">
                  <h2 className="font-serif text-base leading-tight text-primary md:text-lg">
                    <Link to={href}>{title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm text-dark/70">{pick(offer.card, lang)}</p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wide text-dark/60">
                    {pick(offer.jars === 4 ? ui.jars4 : ui.jars2, lang)}
                    {netWeight ? ` · ${pick(ui.netWeight, lang)}: ${netWeight}` : ''}
                  </p>

                  <div className="mt-auto pt-3">
                    {variant && (
                      <p className="flex items-center justify-center gap-2 text-sm">
                        <span className="text-lg font-bold text-primary">
                          <Money data={variant.price} />
                        </span>
                        {hasSaving && (
                          <s className="text-dark/50">
                            <Money data={compareAt} />
                          </s>
                        )}
                      </p>
                    )}
                    {product.availableForSale ? (
                      <Link to={href} className="btn-primary mt-3 w-full">
                        {pick(ui.shopNow, lang)}
                      </Link>
                    ) : (
                      <span className="mt-3 block w-full rounded-full border border-dark/20 px-4 py-3 text-sm font-bold uppercase tracking-wide text-dark/50">
                        {pick(ui.outOfStock, lang)}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-16 border-t border-dark/10 pt-8 text-center text-xs font-bold uppercase tracking-widest text-dark/60">
          {pick(ui.trustStrip, lang)}
        </p>
      </div>
    </div>
  );
}

// Handles must match STOCKING_OFFERS (checked by stocking.test.ts).
const STOCKING_CARD_FRAGMENT = `#graphql
  fragment StockingCard on Product {
    id
    handle
    title
    availableForSale
    featuredImage {
      id
      url
      altText
      width
      height
    }
    netWeight: metafield(namespace: "custom", key: "net_weight") {
      value
    }
    selectedOrFirstAvailableVariant {
      id
      price {
        amount
        currencyCode
      }
      compareAtPrice {
        amount
        currencyCode
      }
    }
  }
` as const;

export const STOCKING_PRODUCTS_QUERY = `#graphql
  query StockingProducts($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    p1: product(handle: "ramadan-signature-box") { ...StockingCard }
    p2: product(handle: "olive-lovers-box") { ...StockingCard }
    p3: product(handle: "lemon-lovers-box") { ...StockingCard }
    p4: product(handle: "turnip-lovers-box") { ...StockingCard }
    p5: product(handle: "olive-duo") { ...StockingCard }
    p6: product(handle: "lemon-duo") { ...StockingCard }
    p7: product(handle: "turnip-duo") { ...StockingCard }
  }
  ${STOCKING_CARD_FRAGMENT}
` as const;
