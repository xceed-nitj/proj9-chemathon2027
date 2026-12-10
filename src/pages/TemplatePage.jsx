import { useParams } from 'react-router-dom';
import Section from '../components/Section';
import TemplateContent, { hasTemplateContent } from '../components/TemplateContent';
import useConfData from '../hooks/useConfData';
import useScrollToHash from '../hooks/useScrollToHash';
import Home from './Home';

const OBJECT_ID = /^[a-f0-9]{24}$/i;

// /:id — an AMS common template page. Admin-panel navbar items of type
// "template" link here (same as MAC2027). Any other single-segment path falls
// back to the home page, as before.
export default function TemplateRoute() {
  const { id } = useParams();
  return OBJECT_ID.test(id || '') ? <TemplatePage id={id} /> : <Home />;
}

function TemplatePage({ id }) {
  useScrollToHash();
  const { data: page, loading } = useConfData(() => `commontemplate/${id}`);
  return (
    <main className="location-page">
      <Section id="page" num="01" sym="Pg" cat="n" title={page?.pageTitle || (loading ? 'Loading…' : 'Page not found')}>
        {loading ? (
          <div className="skeleton" aria-label="Loading"><span /><span /><span /><span /></div>
        ) : hasTemplateContent(page) ? (
          <TemplateContent page={page} />
        ) : (
          <p className="muted body">This page has no content yet.</p>
        )}
      </Section>
    </main>
  );
}
