import Reveal from "./Reveal";
import PhotoFrame from "./PhotoFrame";
import Sparkle from "./Sparkle";
import KineticText from "./KineticText";
import { ReplayIcon } from "./icons";
import type { Photo } from "@/data/content";

type ClosingProps = {
  partnerName: string;
  senderName: string;
  photo: Photo;
  onReplay: () => void;
};

export default function Closing({ partnerName, senderName, photo, onReplay }: ClosingProps) {
  return (
    <section className="section closing" id="closing" aria-label="Closing">
      <Reveal as="div" className="closing__title-wrap" exitAtTop>
        <Sparkle className="closing__sparkle" />
        <h2 className="closing__title">
          <KineticText text={`Happy birthday, ${partnerName}.`} exitAtTop />
        </h2>
      </Reveal>
      <Reveal as="p" delay={100} className="closing__thanks" exitAtTop>
        Thank you for being in my life.
      </Reveal>

      <Reveal as="div" variant="pop" delay={200} className="closing__frame" exitAtTop>
        <PhotoFrame photo={photo} showCaption={false} sizes="320px" />
      </Reveal>

      <Reveal as="div" delay={300} exitAtTop>
        <button type="button" className="btn btn--ghost closing__replay" onClick={onReplay}>
          <ReplayIcon />
          Watch it again from the start
        </button>
      </Reveal>

      <Reveal as="footer" className="footer" exitAtTop>
        Made with love by {senderName}
      </Reveal>
    </section>
  );
}
