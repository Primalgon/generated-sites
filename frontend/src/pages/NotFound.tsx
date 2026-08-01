import { site } from '../site.config';

export default function NotFound() {
  return (
    <section className="section shell stack">
      <p className="eyebrow">404</p>
      <h1>That page is not here</h1>
      <p>The link may be out of date, or the address slightly off.</p>
      <p>
        <a href="/">Go to the homepage</a>
        {' \u00B7 '}
        <a href="#contact">Get in touch</a>
      </p>
      <p className="eyebrow" style={{ marginBlockStart: '2rem' }}>{site.name}</p>
    </section>
  );
}
