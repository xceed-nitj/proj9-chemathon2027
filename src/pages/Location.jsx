import Section from '../components/Section';
import useConfData from '../hooks/useConfData';
import useScrollToHash from '../hooks/useScrollToHash';
import { useFinale } from '../hooks/useDates';
import { site, templatePages } from '../content';
import TemplateContent, { hasTemplateContent } from '../components/TemplateContent';

// Location page. Content comes from AMS, first match wins:
//   1. the common template page templatePages.location (admin → Common Template):
//      its title, HTML and the map embedded in it
//   2. conferencemodule/location/:confId (MAC2027's location module) + the map below
//   3. a "coming soon" line + the map below
// "Nearby Attractions" ← conferencemodule/images/conference/:confId [{ name, imgLink }]
const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3407.1377287966196!2d75.53326491497945!3d31.39686998141244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a5747a9eb91%3A0xee7a6c0cae52768!2sDr%20B%20R%20Ambedkar%20National%20Institute%20of%20Technology%20Jalandhar!5e0!3m2!1sen!2sin!4v1679911376371!5m2!1sen!2sin';

export default function Location() {
  useScrollToHash();
  const finale = useFinale();
  const tplId = templatePages.location;
  const { data: tpl, loading: tplLoading } = useConfData(() => (tplId ? `commontemplate/${tplId}` : null));
  const { data: reach, loading: reachLoading } = useConfData((id) => `location/${id}`);
  const { data: images } = useConfData((id) => `images/conference/${id}`);
  const attractions = Array.isArray(images) ? images.filter((i) => i?.name) : [];

  const useTpl = hasTemplateContent(tpl);
  const loading = tplLoading || (!useTpl && reachLoading);
  // The template carries its own map; show ours only when it has none.
  const tplHasMap = useTpl && /<iframe/i.test(tpl.description || '');
  const title = (useTpl && tpl.pageTitle) || 'How to Reach NIT Jalandhar';

  const venue = (
    <div className="card">
      <p className="label">Venue</p>
      <strong className="big">{site.venue}</strong>
      <p className="muted">Grand Finale · {finale.long}</p>
    </div>
  );

  return (
    <main className="location-page">
      <Section id="reach" num="01" sym="Lc" cat="a" title={title}>
        {loading ? (
          <div className="skeleton" aria-label="Loading travel details">
            <span /><span /><span /><span />
          </div>
        ) : tplHasMap ? (
          <div className="stack">
            {venue}
            <TemplateContent page={tpl} />
          </div>
        ) : (
          <div className="split">
            <div className="stack">
              {venue}
              {useTpl ? (
                <TemplateContent page={tpl} />
              ) : reach?.description ? (
                <div className="prose" dangerouslySetInnerHTML={{ __html: reach.description }} />
              ) : (
                <p className="muted body">Travel details will be posted here soon.</p>
              )}
            </div>
            <div className="map card">
              <iframe
                title="Map of Dr. B. R. Ambedkar NIT Jalandhar"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </Section>

      {attractions.length > 0 && (
        <Section id="attractions" num="02" sym="Na" cat="e" title="Nearby Attractions">
          <div className="grid grid-3">
            {attractions.map((a) => (
              <figure key={a.name} className="card attraction">
                {a.imgLink && <img src={a.imgLink} alt={a.name} loading="lazy" />}
                <figcaption>{a.name}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}
    </main>
  );
}
