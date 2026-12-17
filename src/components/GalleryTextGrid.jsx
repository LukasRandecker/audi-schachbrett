import { asset } from '../lib/asset';

/** 8/4 statt 7/5 Spalten, und das Hochformat wird per Aspect-Ratio auf die Hoehe des Breitbilds gedeckelt, damit darunter keine Luecke aufreisst. */
const GalleryTextGrid = ({ headline, galleryItems }) => {
  if (!galleryItems?.length) return null;

  return (
    <section className="shell py-block">
      {headline && (
        <h2 className="max-w-2xl text-display-3 text-ink text-balance">{headline}</h2>
      )}

      <div className="mt-12 grid gap-x-6 gap-y-16 md:grid-cols-12">
        {galleryItems.map((item, index) => (
          <figure
            key={item.img ?? index}
            className={`flex flex-col ${item.isWide ? 'md:col-span-8' : 'md:col-span-4'}`}
          >
            <div className={`media ${item.isWide ? 'aspect-[16/9]' : 'aspect-[3/4] md:aspect-[8/9]'}`}>
              <picture>
                <source srcSet={asset(item.img.replace(/\.jpg$/, '.webp'))} type="image/webp" />
                <img
                  src={asset(item.img)}
                  alt={item.alt ?? ''}
                  width={item.isWide ? 804 : 436}
                  height={503}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </picture>
            </div>

            <figcaption className="mt-6 max-w-prose text-ui text-ink-muted text-pretty">
              {item.text}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default GalleryTextGrid;
