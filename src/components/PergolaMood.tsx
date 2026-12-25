import { copy } from "@/content/ar";
import { media, Photo } from "@/components/Photo";

export function PergolaMood() {
  return (
    <div className="mood-wrap">
      <div className="mood-toggle" role="radiogroup" aria-label="أجواء البرغولا">
        <input className="mood-input" type="radio" name="pergola-mood" id="mood-day" />
        <label htmlFor="mood-day">{copy.dayLabel}</label>
        <input className="mood-input" type="radio" name="pergola-mood" id="mood-night" defaultChecked />
        <label htmlFor="mood-night">{copy.nightLabel}</label>
      </div>
      <div className="mood">
        <Photo
          stem="aluminum-roof"
          alt="سقف مظلل نهاراً من أعمال يعقوب للمظلات"
          widths={[...media["aluminum-roof"].widths]}
          width={media["aluminum-roof"].width}
          height={media["aluminum-roof"].height}
          sizes="(min-width: 900px) 560px, 100vw"
        />
        <div className="night">
          <Photo
            stem="night-wide"
            alt="برغولا ليلية بإضاءة خطية"
            widths={[...media["night-wide"].widths]}
            width={media["night-wide"].width}
            height={media["night-wide"].height}
            sizes="(min-width: 900px) 560px, 100vw"
          />
        </div>
      </div>
    </div>
  );
}
