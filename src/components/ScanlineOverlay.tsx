/**
 * Fixed full-viewport CRT scanline + vignette layer. Mounted once at the
 * root so every page sits "behind glass," reinforcing the arcade-cabinet
 * framing without needing per-page effort.
 */
export default function ScanlineOverlay() {
  return (
    <>
      <div className="crt-scanlines crt-flicker" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />
    </>
  );
}
