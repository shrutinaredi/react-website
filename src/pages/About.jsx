import { about } from "../data/about.js";
import { links } from "../data/profile.js";
import { Arrow } from "../components/Icon.jsx";

export default function About() {
  const { poem } = about;
  return (
    <>
      <header className={`about-head wrap rise${about.photo ? " with-photo" : ""}`}>
        <div>
          <p className="eyebrow">About</p>
          <h1>{about.title}</h1>
          <p className="about-lede">{about.lede}</p>
        </div>
        {about.photo && <img className="about-photo" src={about.photo} alt={about.photoAlt} />}
      </header>

      {poem.text && (
        <section className="wrap about-poem" aria-labelledby="poem">
          <p className="eyebrow" id="poem">A poem</p>
          <figure>
            {poem.title && <p className="poem-title">{poem.title}</p>}
            <blockquote>{poem.text}</blockquote>
            {poem.note && <figcaption>{poem.note}</figcaption>}
          </figure>
        </section>
      )}

      {about.cares.length > 0 && (
        <section className="wrap about-cares" aria-labelledby="cares">
          <h2 id="cares">What I care about</h2>
          <div className="cares">
            {about.cares.map((c) => (
              <div key={c.k}>
                <p className="eyebrow">{c.k}</p>
                <p className="care-t">{c.title}</p>
                {c.body && <p className="care-b">{c.body}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {links.email && (
        <section className="wrap about-hello">
          <p>Say hello: <a href={`mailto:${links.email}`}>{links.email}</a></p>
          <div className="about-links">
            {links.linkedin && <a className="more" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>}
            {links.github && <a className="more" href={links.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>}
          </div>
        </section>
      )}
    </>
  );
}
