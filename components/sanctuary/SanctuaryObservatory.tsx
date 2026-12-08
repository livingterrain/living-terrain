import Image from "next/image";
import { ObservatoryStudio } from "@/components/observatory/ObservatoryStudio";
import { SanctuaryNav } from "@/components/sanctuary/SanctuaryNav";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";
import "@/components/observatory/observatory-studio.css";

export function SanctuaryObservatory() {
  return (
    <SanctuaryShell>
      <div className="lt-sanctuary">
        <SanctuaryNav />
        <section className="sanctuary-obs sanctuary-obs--studio" aria-labelledby="sanctuary-obs-title">
          <div className="sanctuary-obs__media" aria-hidden>
            <Image
              src="/images/sanctuary/sanctuary-observatory-study.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 959px) 100vw, 42vw"
              style={{ objectFit: "cover", objectPosition: "center 42%" }}
            />
          </div>

          <header className="sanctuary-obs__panel">
            <h1 id="sanctuary-obs-title" className="sanctuary-obs__title">
              The Observatory
            </h1>
            <p className="sanctuary-obs__lede">
              Ideas and investigations still forming — research as it exists
              before it becomes a map.
            </p>
          </header>

          <div className="sanctuary-obs__work">
            <ObservatoryStudio />
          </div>
        </section>
      </div>
    </SanctuaryShell>
  );
}
