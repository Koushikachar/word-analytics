export default function Stats({ stat }) {
  return (
    <section className="stats">
      <Stat number={stat.numberOfWords} label="Word" />
      <Stat number={stat.numberOfCharacter} label="Characters" />
      <Stat number={stat.InstagramCharactersLeft} label="Instagram" />
      <Stat number={stat.FacebookCharacterLeft} label="Facebook" />
    </section>
  );
}
function Stat({ label, number }) {
  return (
    <section className="stat">
      <span
        className={`stat__number ${number < 0 ? "stat__number--limit" : ""}`}
      >
        {number}
      </span>
      <h2 className="second-heading">{label}</h2>
    </section>
  );
}
