import Reveal from "./Reveal";
import KineticText from "./KineticText";

type WishesProps = {
  subtitle: string;
  intro: string;
  wishes: string[];
};

export default function Wishes({ subtitle, intro, wishes }: WishesProps) {
  return (
    <section className="section section--coral" id="wishes" aria-label="A list of wishes">
      <Reveal as="p" className="section__eyebrow" exitAtTop>
        {subtitle}
      </Reveal>
      <h2 className="section__title">
        <KineticText text="A List of Wishes" exitAtTop />
      </h2>
      <Reveal as="p" className="wishes__intro" exitAtTop>
        {intro}
      </Reveal>

      <ul className="wishes__grid">
        {wishes.map((wish, index) => (
          <Reveal as="li" variant="wiggle" key={index} delay={index * 90} className="wishes__card" exitAtTop>
            {wish}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
