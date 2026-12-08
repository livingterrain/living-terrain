import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ObservatoryHub } from "@/components/observatory/ObservatoryV1";
import { SanctuaryNav } from "@/components/sanctuary/SanctuaryNav";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";

const PATHWAYS = [
  { href: "/observatory/growing", label: "Investigations still forming" },
  { href: "/observatory#obs-field", label: "Field notes" },
  { href: "/observatory/the-text", label: "The Text" },
  { href: "/threads", label: "Threads" },
] as const;

export function SanctuaryObservatory() {
  return (
    <SanctuaryShell>
      <div className="lt-sanctuary">
        <SanctuaryNav />
        <section className="sanctuary-obs" aria-labelledby="sanctuary-obs-title">
          <div className="sanctuary-obs__media" aria-hidden>
            <Image
              src="/images/sanctuary/sanctuary-observatory-study.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 959px) 100vw, 58vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>

          <aside className="sanctuary-obs__panel">
            <h1 id="sanctuary-obs-title" className="sanctuary-obs__title">
              The Observatory
            </h1>
            <p className="sanctuary-obs__lede">
              Ideas and investigations still forming — research as it exists
              before it becomes a map.
            </p>
            <p className="sanctuary-obs__organize">
              Investigations, field notes, instruments, and threads.
            </p>
            <ul className="sanctuary-obs__list">
              {PATHWAYS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span>{item.label}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          <div className="sanctuary-obs__bench">
            <Container className="max-w-[46rem]">
              <ObservatoryHub />
            </Container>
          </div>
        </section>
      </div>
    </SanctuaryShell>
  );
}
