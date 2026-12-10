// Renders an AMS common template page (conferencemodule/commontemplate/:id):
// its HTML `description` written in the admin panel's rich-text editor, plus
// any `sections` ({ title, description }) the admin adds below it.
export default function TemplateContent({ page }) {
  const sections = Array.isArray(page?.sections) ? page.sections.filter((s) => s?.description || s?.title) : [];
  return (
    <>
      {page?.description && (
        // HTML authored by organisers in the AMS admin panel, as on MAC2027.
        <div className="prose" dangerouslySetInnerHTML={{ __html: page.description }} />
      )}
      {sections.map((s, i) => (
        <div key={s._id || i} className="prose">
          {s.title && <h3>{s.title}</h3>}
          {s.description && <div dangerouslySetInnerHTML={{ __html: s.description }} />}
        </div>
      ))}
    </>
  );
}

export const hasTemplateContent = (page) =>
  Boolean(page?.description?.replace(/<[^>]*>|&nbsp;|\s/g, '') || page?.description?.includes('<iframe') || page?.sections?.length);
