import {useEffect, useState} from 'react';
import {Link, useLoaderData} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import type {Route} from './+types/($locale).alp.$handle';
import {AddToCartButton} from '~/components/AddToCartButton';
import {BundleAddToCartButton} from '~/components/BundleAddToCartButton';
import {BundleConfigurator, type BundleItem} from '~/components/BundleConfigurator';
import {useAside} from '~/components/Aside';
import {RAMADAN_STOCKING_PATH} from '~/lib/season';
import {STOCKING_UI, getStockingOffer, pick} from '~/lib/stocking';
import {useTranslation} from '~/lib/translations';

/**
 * Ramadan stocking ad landing pages (V4.2 Guide 19), e.g. /alp/olive-duo.
 *
 * Only the seven stocking offers resolve here; every other handle is a 404.
 * The older ALPs (/alp/signature-box, …) are their own static routes and
 * take precedence over this one.
 *
 * Ad-only duplicates of the website pages: crawlable but noindex, with the
 * website detail page as canonical.
 */

export const meta: Route.MetaFunction = ({data}) => {
  if (!data) return [];
  const {offer, language, canonical} = data;
  return [
    {title: `${pick(offer.title, language)} | ${language === 'AR' ? 'تيتا عايدة' : 'Teta Aida'}`},
    {name: 'description', content: pick(offer.seo.description, language)},
    {name: 'robots', content: 'noindex, follow'},
    {tagName: 'link', rel: 'canonical', href: canonical},
  ];
};

export async function loader({context, params, request}: Route.LoaderArgs) {
  const offer = getStockingOffer(params.handle);
  if (!offer) throw new Response(null, {status: 404});

  const {storefront} = context;
  const {product} = await storefront.query(STOCKING_ALP_QUERY, {
    variables: {
      handle: offer.handle,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
  });
  if (!product?.id) throw new Response(null, {status: 404});

  const url = new URL(request.url);
  const prefix = url.pathname.split('/alp/')[0];
  return {
    offer,
    product,
    language: storefront.i18n.language as string,
    canonical: `${url.origin}${prefix}/products/${offer.handle}`,
  };
}

export default function StockingAlp() {
  const {offer, product} = useLoaderData<typeof loader>();
  const {t, locale} = useTranslation();
  const {open} = useAside();
  const lang = locale.language;
  const ui = STOCKING_UI;

  const [config, setConfig] = useState<Record<string, string>>({});
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const variant = product.selectedOrFirstAvailableVariant;
  const title = pick(offer.title, lang);

  // Same heat configuration and cart attributes as the detail page.
  let bundleItems: BundleItem[] = [];
  try {
    const raw = product.bundleItems?.value ? (JSON.parse(product.bundleItems.value) as BundleItem[]) : [];
    bundleItems = raw.map((item) => ({
      ...item,
      heatLevels: item.heatLevels || [],
      displayName: lang === 'AR' && item.arabic_title ? item.arabic_title : item.name,
    }));
  } catch {
    bundleItems = [];
  }
  const needsConfig = bundleItems.length > 0;
  const configComplete = bundleItems.every((item, i) => config[`${item.name}_${i}`]);
  const available = !!variant?.availableForSale;

  const cartProps = {
    disabled: !available || (needsConfig && !configComplete),
    onClick: () => open('cart'),
    lines: variant ? [{merchandiseId: variant.id, quantity: 1, selectedVariant: variant}] : [],
  };
  const label = !available
    ? pick(ui.collection.outOfStock, lang)
    : needsConfig && !configComplete
      ? t('product.selectHeatLevel')
      : pick(ui.detail.addBundle, lang);

  const AddButton = () =>
    needsConfig ? (
      <BundleAddToCartButton {...cartProps} customProperties={config} bundleItems={bundleItems}>
        {label}
      </BundleAddToCartButton>
    ) : (
      <AddToCartButton {...cartProps}>{label}</AddToCartButton>
    );

  const PriceLine = () =>
    variant ? (
      <p className="flex items-baseline gap-3">
        <span className="text-2xl font-bold text-primary">
          <Money data={variant.price} />
        </span>
        {variant.compareAtPrice && Number(variant.compareAtPrice.amount) > Number(variant.price.amount) && (
          <s className="text-dark/50">
            <Money data={variant.compareAtPrice} />
          </s>
        )}
        <span className="text-sm text-dark/60">
          {pick(offer.jars === 4 ? ui.collection.jars4 : ui.collection.jars2, lang)}
          {product.netWeight?.value ? ` · ${pick(ui.collection.netWeight, lang)}: ${product.netWeight.value}` : ''}
        </span>
      </p>
    ) : null;

  return (
    <div className="bg-[#F9F7F2] pb-28">
      {/* Hero and purchase area */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-4 md:grid-cols-2 md:gap-12 md:px-8">
        <div className="overflow-hidden rounded-xl bg-[#F0EFEB]">
          {product.featuredImage && (
            <Image
              data={product.featuredImage}
              alt={`${pick(ui.collection.alt, lang)} ${title}`}
              aspectRatio="1/1"
              loading="eager"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="flex flex-col gap-5">
          <h1 className="font-serif text-3xl text-primary md:text-4xl">{title}</h1>
          <p className="text-lg text-dark/75">{pick(offer.alpIntro, lang)}</p>
          <PriceLine />

          {needsConfig && <BundleConfigurator bundleItems={bundleItems} onConfigurationChange={setConfig} />}
          <AddButton />

          <div className="rounded-xl bg-white/70 p-5">
            <h2 className="font-serif text-lg font-bold text-primary">{pick(ui.detail.whyTitle, lang)}</h2>
            <ul className="mt-3 space-y-2">
              {offer.why.map((w, i) => (
                <li key={i} className="flex items-start gap-3 text-dark/80">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary" />
                  {pick(w, lang)}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-primary/10 pt-3 text-xs font-bold uppercase tracking-widest text-dark/60">
              {pick(ui.alp.trustRow, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="mx-auto mt-16 max-w-3xl px-4">
        <h2 className="font-serif text-2xl text-primary">{pick(ui.detail.inside, lang)}</h2>
        <ul className="mt-6 space-y-4">
          {offer.inside.map((item, i) => (
            <li key={i} className="rounded-lg bg-white/70 p-4">
              <p className="font-bold text-dark">
                {item.qty} × {pick(item.name, lang)}
              </p>
              <p className="mt-1 text-sm text-dark/70">{pick(item.note, lang)}</p>
            </li>
          ))}
        </ul>
        {product.ingredients?.value && (
          <p className="mt-4 text-sm text-dark/70">
            <span className="font-bold">{t('product.ingredients')}: </span>
            {product.ingredients.value}
          </p>
        )}
      </section>

      {/* Why you'll love it */}
      <section className="mx-auto mt-12 max-w-3xl px-4">
        <h2 className="font-serif text-2xl text-primary">{pick(ui.detail.love, lang)}</h2>
        <ul className="mt-6 space-y-3">
          {offer.love.map((l, i) => (
            <li key={i} className="flex items-start gap-3 text-dark/80">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary" />
              {pick(l, lang)}
            </li>
          ))}
        </ul>
      </section>

      {/* Usage moments */}
      <section className="mx-auto mt-12 max-w-3xl px-4">
        <h2 className="font-serif text-2xl text-primary">{pick(ui.detail.usage, lang)}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3">
          {offer.usage.map((u, i) => (
            <li key={i} className="rounded-lg bg-white/70 px-4 py-3 text-sm font-medium text-dark/80">
              {pick(u, lang)}
            </li>
          ))}
        </ul>
      </section>

      {/* Final purchase block */}
      <section className="mx-auto mt-16 flex max-w-md flex-col items-center gap-4 px-4 text-center">
        <PriceLine />
        <AddButton />
        <Link
          to={`${locale.pathPrefix}${RAMADAN_STOCKING_PATH}`}
          className="text-sm font-bold uppercase tracking-widest text-primary underline-offset-4 hover:underline"
        >
          {pick(ui.alp.browse, lang)}
        </Link>
      </section>

      {/* Sticky mobile CTA: sits above the WhatsApp button's corner */}
      {showSticky && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-dark/10 bg-[#F9F7F2]/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
          <div className="flex items-center gap-3 pe-16">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-primary">{title}</p>
              {variant && (
                <p className="text-sm text-dark/70">
                  <Money data={variant.price} />
                </p>
              )}
            </div>
            <div className="flex-shrink-0">
              <AddButton />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const STOCKING_ALP_QUERY = `#graphql
  query StockingAlp(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      handle
      title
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
      ingredients: metafield(namespace: "custom", key: "ingredients") {
        value
      }
      bundleItems: metafield(namespace: "custom", key: "bundle_items") {
        value
      }
      selectedOrFirstAvailableVariant {
        id
        title
        availableForSale
        price {
          amount
          currencyCode
        }
        compareAtPrice {
          amount
          currencyCode
        }
        image {
          id
          url
          altText
          width
          height
        }
        product {
          title
          handle
        }
        selectedOptions {
          name
          value
        }
      }
    }
  }
` as const;
