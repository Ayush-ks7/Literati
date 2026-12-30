import { Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
import './ShilpiPage.css';

const SHILPI_PDF = '/publications/SHILPI-26.pdf';

export function ShilpiPage() {
  return (
    <main className="shilpi-reader">
      <header className="shilpi-reader-bar">
        <Link className="shilpi-back" to="/" aria-label="Return to Literati homepage">
          <ArrowLeft size={17} />
          <span>Literati</span>
        </Link>
        <div className="shilpi-title">
          <span>Annual College Magazine</span>
          <strong>Shilpi ’26</strong>
        </div>
        <a className="shilpi-download" href={SHILPI_PDF} download="SHILPI-26.pdf">
          <Download size={16} />
          <span>Download PDF</span>
        </a>
      </header>

      <section className="shilpi-viewer" aria-label="Shilpi 2026 publication">
        <iframe
          title="Shilpi 2026 annual college magazine"
          src={`${SHILPI_PDF}#toolbar=1&navpanes=0&view=FitH`}
        />
      </section>
    </main>
  );
}
