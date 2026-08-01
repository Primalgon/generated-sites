import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import Home from './pages/Home';

/**
 * Single-page scrollable landing for Slice House Pizza.
 * No router needed — all sections live on one page with anchor nav.
 */
export default function App() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Home />
      </main>
      <SiteFooter />
    </>
  );
}
