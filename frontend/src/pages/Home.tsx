import { HeroVideo } from '../sections/HeroVideo';
import { FeatureGrid } from '../sections/FeatureGrid';
import { Menu } from '../sections/Menu';
import { Story } from '../sections/Story';
import { StatBand } from '../sections/StatBand';
import { ContactForm } from '../sections/ContactForm';
import { CtaBand } from '../sections/CtaBand';
import { SectionStyles } from '../sections/shared';

/**
 * Home — the single scrollable landing page for Slice House Pizza.
 * Sections ordered: video hero, stats, menu, story, features, contact, CTA.
 */
export default function Home() {
  return (
    <>
      <SectionStyles />
      <HeroVideo />

      <StatBand
        stats={[
          { value: '900\u00B0F', label: 'Oven temperature' },
          { value: '72hr', label: 'Dough fermentation' },
          { value: '100%', label: 'Real ingredients' },
        ]}
      />

      <Menu
        eyebrow="The menu"
        title="Every pie, built to order"
        lede="Hand-stretched dough, San Marzano sauce, and toppings that speak for themselves. Prices from the kitchen — never from a template."
      />

      <Story
        eyebrow="Our story"
        title="Started with one oven and a stubborn idea"
        paragraphs={[
          'Slice House opened in 2019 with a single wood-fired oven, sixty square feet of kitchen, and the conviction that a neighbourhood deserves pizza made without shortcuts. No frozen dough. No commodity cheese. No heat lamps.',
          'Every base starts as a 72-hour cold-fermented dough ball — long enough for the gluten to relax and the flavour to develop. We stretch by hand, never roll, because a roller crushes the air pockets that give the crust its chew.',
          'The oven runs at 900 degrees. A pie takes ninety seconds. The char is real, the centre is soft, and the mozzarella is still moving when it reaches your table.',
          'Five years later we still do one thing: make pizza we would drive across town to eat ourselves. That is the brief. Everything else follows from it.',
        ]}
        pullQuote="We make pizza we would drive across town to eat ourselves."
      />

      <FeatureGrid
        id="what-we-do"
        eyebrow="Why Slice House"
        title="What sets us apart"
        items={[
          { title: '72-hour dough', body: 'Cold-fermented for three days. The flavour develops slowly; the texture cannot be rushed.' },
          { title: 'Wood-fired at 900\u00B0F', body: 'Ninety seconds in a real flame. Leopard-spotted char, soft centre, no conveyor belt.' },
          { title: 'Whole ingredients', body: 'San Marzano tomatoes, fresh mozzarella, basil we grow out back. Nothing from a packet.' },
          { title: 'Made to order', body: 'No heat lamps, no holding station. Your pie is built when you ask for it.' },
        ]}
      />

      <ContactForm
        eyebrow="Get in touch"
        title="Catering, events, or just hungry?"
        lede="Large orders, private events, or questions about the menu — drop us a line."
      />

      <CtaBand
        title="Ready to eat?"
        sub="Walk in, call ahead, or order for delivery."
        primary={{ label: 'Order now', href: '#menu' }}
        secondary={{ label: 'Find us', href: '#contact' }}
      />
    </>
  );
}
