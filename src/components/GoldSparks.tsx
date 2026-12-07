/** Decorative twinkling gold glints along a card outline; positions and timing live in CSS. */
const GoldSparks = ({ light = false }: { light?: boolean }) => (
  <span className={light ? 'home-sparks home-sparks-light' : 'home-sparks'} aria-hidden="true">
    {Array.from({ length: 6 }, (_, i) => <span key={i} className="home-spark" />)}
  </span>
);

export default GoldSparks;
