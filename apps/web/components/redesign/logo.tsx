/** The mark: an S with a resting text cursor. The cursor blinks once on load, then stays. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <span className="rd-mark" style={{ width: size, height: size }} aria-hidden="true">
      <span className="rd-mark-s">S</span>
      <span className="rd-mark-caret" />
    </span>
  );
}
