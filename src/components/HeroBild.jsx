import { asset } from '../lib/asset';

/** Kein Zuschnitt aufs Kinoformat wie beim Video-Hero, weil ein Crop den eingebrannten Schriftzug auf schmalen Viewports abschneiden wuerde. */
function HeroBild({ image, alt = '', width, height }) {
  return (
    <section className="w-full bg-surface">
      <picture>
        <source srcSet={asset(image.replace(/\.jpg$/, '.webp'))} type="image/webp" />
        <img
          src={asset(image)}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="h-auto w-full"
        />
      </picture>
    </section>
  );
}

export default HeroBild;
