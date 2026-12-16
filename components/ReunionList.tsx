import Reveal from "./Reveal";
import KineticText from "./KineticText";

type ReunionListProps = {
  items: string[];
  intro: string;
};

export default function ReunionList({ items, intro }: ReunionListProps) {
  return (
    <section className="section section--turquoise" id="reunion" aria-label="When we finally meet">
      <Reveal as="p" className="section__eyebrow" exitAtTop>
        The plan
      </Reveal>
      <h2 className="section__title">
        <KineticText text="When We Finally Meet" exitAtTop />
      </h2>
      <Reveal as="p" className="section__lede" exitAtTop>
        {intro}
      </Reveal>

      <ol className="reunion__list">
        {items.map((item, index) => (
          <Reveal as="li" variant="bounce" key={index} delay={index * 90} className="reunion__item" exitAtTop>
            <span className="reunion__index" aria-hidden="true">
              {index + 1}
            </span>
            {item}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
