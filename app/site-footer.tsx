/** Closing contacts. The addresses are the links, so they can be opened from the page. */
export function SiteFooter() {
  return (
    <footer className="site-footer" id="contatti">
      <p className="site-footer-label">Contatti</p>
      <ul>
        <li>
          <span>Email</span>
          <a href="mailto:davidecuc@hotmail.it">davidecuc@hotmail.it</a>
        </li>
        <li>
          <span>Telefono</span>
          <a href="tel:+393467036081">346 703 6081</a>
        </li>
      </ul>
    </footer>
  );
}
