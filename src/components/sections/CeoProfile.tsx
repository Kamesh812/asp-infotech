import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CircleCheck,
  Eye,
  Globe,
  Handshake,
  Mail,
  Phone,
  Target,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { ceoProfile, serviceHref, services } from "@/lib/content";
import ceoPhoto from "@/assets/about/asp-founders.webp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HexIcon } from "@/components/ui/HexIcon";
import { HoverPart, Item, Stagger } from "@/components/motion/Motion";

/** Icons for the four leadership cards, in the order of `ceoProfile.leadership`. */
const leadershipIcons: LucideIcon[] = [TrendingUp, Workflow, Handshake, Users];

/**
 * Meet Our CEO: the leadership profile on the About Us page.
 *
 * 1. Profile: the CEO's photograph (the same approved photo as the homepage
 *    About section) on the left; name, designation, experience, headline,
 *    introduction, About Me and highlights on the right.
 * 2. My Leadership: four cards.
 * 3. About ASP Information Technologies: the company text, its five services
 *    (linked to their pages), tagline and website, then Vision and Mission.
 * 4. Contact: email, mobile and website links and the closing statement.
 *
 * All on light backgrounds. Motion: content rises in as it scrolls into view,
 * the photo opens out of a mask, and the cards lift gently on hover. Reduced
 * motion is respected by the page's MotionProvider; its <noscript> rule
 * shows everything when JavaScript is off.
 */
export function CeoProfile() {
  const p = ceoProfile;
  const companyServices = p.serviceIds
    .map((id) => services.find((service) => service.id === id))
    .filter((service) => service !== undefined);

  return (
    <>
      {/* 1. Profile */}
      <section id="ceo" aria-labelledby="ceo-title" className="relative isolate overflow-x-clip border-t border-line bg-white py-16 md:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Photograph */}
            <figure className="relative mx-auto w-full max-w-[400px] lg:sticky lg:top-28 lg:mx-0">
              <span aria-hidden="true" className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-2xl bg-brand-tint ring-1 ring-brand/20" />
              <Item self amount={0.05} variant="mask">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface shadow-[0_30px_70px_-30px_rgb(16_20_24/0.45)] ring-1 ring-line">
                  <HoverPart preset="unzoom" className="absolute inset-0 block">
                    <Image
                      src={ceoPhoto}
                      alt={p.photoAlt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 440px) 400px, 100vw"
                      className="object-cover object-top"
                    />
                  </HoverPart>
                </div>
              </Item>
              {/* Experience badge over the photo's lower edge */}
              <Item self delay={0.35} className="absolute -bottom-5 left-4 sm:left-6">
                <p className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgb(16_20_24/0.35)] ring-1 ring-line">
                  <span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-brand-strong text-white">
                    <Briefcase size={20} strokeWidth={1.9} />
                  </span>
                  <span className="text-[14px] leading-tight font-semibold text-ink">{p.experience}</span>
                </p>
              </Item>
              <figcaption className="sr-only">
                {p.name}, {p.contact.role}, {p.company}
              </figcaption>
            </figure>

            {/* Name, designation and biography */}
            <Stagger stagger={0.1} className="mt-6 lg:mt-0">
              <Item variant="fade">
                <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.16em] text-brand-deep uppercase">
                  <span aria-hidden="true" className="h-0.5 w-8 bg-brand" />
                  {p.eyebrow}
                </p>
              </Item>
              <Item>
                <h2 id="ceo-title" className="mt-4 text-[clamp(2rem,4vw,2.9rem)] leading-[1.1] font-bold tracking-[-0.01em] text-ink">
                  {p.name}
                </h2>
              </Item>
              <Item variant="fade">
                <p className="mt-3 text-[16px] font-semibold text-brand-strong md:text-[17px]">{p.designation}</p>
                <p className="mt-1 text-[15px] font-medium text-ink-soft">{p.company}</p>
              </Item>

              <Item>
                <p className="mt-7 border-l-4 border-sun pl-4 text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug font-bold text-ink">
                  {p.headline}
                </p>
              </Item>

              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink-soft">
                {p.introduction.map((paragraph, index) => (
                  <Item as="p" key={index}>
                    {paragraph}
                  </Item>
                ))}
              </div>

              <Item>
                <h3 className="mt-10 text-[20px] font-bold text-ink md:text-[22px]">{p.aboutMeHeading}</h3>
              </Item>
              <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-ink-soft">
                {p.aboutMe.map((paragraph, index) => (
                  <Item as="p" key={index}>
                    {paragraph}
                  </Item>
                ))}
              </div>

              <Item className="mt-10 rounded-xl bg-surface p-6 ring-1 ring-line md:p-7">
                <h3 className="text-[18px] font-bold text-ink md:text-[20px]">{p.highlightsHeading}</h3>
                {/* Each highlight rises in turn once the box is on screen */}
                <Stagger as="ul" stagger={0.08} delay={0.2} className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {p.highlights.map((highlight) => (
                    <Item as="li" variant="rise" key={highlight} className="flex items-start gap-2.5 text-[15px] leading-snug font-medium text-ink">
                      <CircleCheck aria-hidden="true" size={19} strokeWidth={2} className="mt-px shrink-0 text-brand-strong" />
                      {highlight}
                    </Item>
                  ))}
                </Stagger>
              </Item>
            </Stagger>
          </div>
        </Container>
      </section>

      {/* 2. My Leadership */}
      <section aria-labelledby="ceo-leadership-title" className="bg-surface py-16 md:py-24">
        <Container>
          <SectionHeading id="ceo-leadership-title" heading={p.leadershipHeading} />
          <Stagger as="ul" stagger={0.1} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
            {p.leadership.map((card, index) => (
              <Item as="li" key={card.title} variant="card" hover={-6} className="h-full">
                <div className="flex h-full flex-col rounded-xl bg-white p-6 shadow-[0_18px_40px_-28px_rgb(16_20_24/0.4)] ring-1 ring-line transition-shadow duration-300 hover:shadow-[0_28px_50px_-28px_rgb(0_119_200/0.45)]">
                  <HoverPart preset="icon" className="inline-block self-start">
                    <HexIcon icon={leadershipIcons[index]} />
                  </HoverPart>
                  <h3 className="mt-5 text-[18px] leading-snug font-bold text-ink">{card.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{card.text}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* 3. About ASP Information Technologies, Vision and Mission */}
      <section aria-labelledby="ceo-company-title" className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Stagger stagger={0.1}>
              <Item>
                <SectionHeading id="ceo-company-title" heading={p.companyHeading} align="left" />
              </Item>
              <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-ink-soft">
                {p.companyText.map((paragraph, index) => (
                  <Item as="p" key={index}>
                    {paragraph}
                  </Item>
                ))}
              </div>
              <Item className="mt-8 rounded-xl border-l-4 border-brand bg-brand-wash px-5 py-4">
                <p className="text-[17px] font-bold text-ink italic">{p.tagline}</p>
                <a
                  href={p.website.href}
                  className="mt-2 inline-flex items-center gap-2 text-[15px] font-semibold text-brand-strong underline-offset-4 hover:underline"
                >
                  <Globe aria-hidden="true" size={17} />
                  {p.website.label}
                </a>
              </Item>
            </Stagger>

            <Stagger stagger={0.08}>
              <Item>
                <h3 className="text-[20px] font-bold text-ink md:text-[22px]">{p.servicesHeading}</h3>
              </Item>
              <ol className="mt-4 space-y-3">
                {companyServices.map((service, index) => (
                  <Item as="li" key={service.id}>
                    <Link
                      href={serviceHref(service.id)}
                      className="group flex items-center gap-4 rounded-xl bg-white p-4 ring-1 ring-line transition-colors duration-200 hover:bg-brand-wash hover:ring-brand/40"
                    >
                      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-tint text-[14px] font-bold text-brand-strong">
                        {index + 1}
                      </span>
                      <span className="flex-1 text-[16px] font-semibold text-ink">{service.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={18}
                        className="shrink-0 text-ink-soft transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-strong"
                      />
                    </Link>
                  </Item>
                ))}
              </ol>
            </Stagger>
          </div>

          <Stagger stagger={0.12} className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
            <Item variant="card" className="rounded-xl bg-surface p-6 ring-1 ring-line md:p-8">
              <div className="flex items-center gap-3">
                <HexIcon icon={Eye} tone="soft" className="size-12" />
                <h3 className="text-[20px] font-bold text-ink">{p.visionHeading}</h3>
              </div>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">{p.vision}</p>
            </Item>
            <Item variant="card" className="rounded-xl bg-surface p-6 ring-1 ring-line md:p-8">
              <div className="flex items-center gap-3">
                <HexIcon icon={Target} tone="soft" className="size-12" />
                <h3 className="text-[20px] font-bold text-ink">{p.missionHeading}</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {p.mission.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-[16px] leading-snug text-ink-soft">
                    <CircleCheck aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-brand-strong" />
                    {line}
                  </li>
                ))}
              </ul>
            </Item>
          </Stagger>
        </Container>
      </section>

      {/* 4. Contact */}
      <section aria-labelledby="ceo-contact-title" className="bg-surface py-16 md:py-20">
        <Container>
          <Item self variant="card" className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-[0_30px_70px_-40px_rgb(16_20_24/0.45)] ring-1 ring-line">
            <div className="h-1.5 bg-gradient-to-r from-brand-strong via-brand to-sun" aria-hidden="true" />
            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr] md:gap-10 md:p-10">
              <div>
                <h2 id="ceo-contact-title" className="text-[clamp(1.4rem,2.4vw,1.75rem)] font-bold text-ink">
                  {p.contactHeading}
                </h2>
                <p className="mt-4 text-[18px] font-bold text-ink">{p.contact.name}</p>
                <p className="text-[15px] font-semibold text-brand-strong">{p.contact.role}</p>
                <p className="text-[15px] text-ink-soft">{p.contact.company}</p>
              </div>
              <ul className="space-y-3">
                {[
                  { icon: Mail, kind: "Email", text: p.contact.email.label, href: p.contact.email.href },
                  { icon: Phone, kind: "Mobile", text: p.contact.phone.label, href: p.contact.phone.href },
                  { icon: Globe, kind: "Website", text: p.website.label, href: p.website.href },
                ].map(({ icon: Icon, kind, text, href }) => (
                  <li key={kind}>
                    <a
                      href={href}
                      className="group flex items-center gap-4 rounded-xl p-3 ring-1 ring-line transition-colors duration-200 hover:bg-brand-wash hover:ring-brand/40"
                    >
                      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand-tint text-brand-strong transition-colors duration-200 group-hover:bg-brand-strong group-hover:text-white">
                        <Icon size={20} strokeWidth={1.9} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-bold tracking-[0.12em] text-ink-soft uppercase">{kind}</span>
                        <span className="block text-[16px] font-semibold break-words text-ink">{text}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-line bg-brand-wash px-6 py-5 text-center text-[16px] font-bold text-ink md:text-[18px]">
              {p.closing}
            </p>
          </Item>
        </Container>
      </section>
    </>
  );
}
