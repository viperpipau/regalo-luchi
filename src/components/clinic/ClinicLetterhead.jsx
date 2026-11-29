import { LuchiProp } from '../luchi/LuchiSprite'
import './ClinicChrome.css'

export default function ClinicLetterhead({ onShowCover }) {
  return (
    <header className="clinic-letterhead">
      <div className="clinic-letterhead__brand">
        <span className="clinic-logo">
          <LuchiProp name="stethoscope" />
        </span>
        <div>
          <strong>CLÍNICA LOVE CARE</strong>
          <small>Centro de Cardiología Emocional · Alta complejidad afectiva</small>
        </div>
      </div>

      <dl className="clinic-letterhead__meta">
        <div>
          <dt>Sistema</dt>
          <dd>HCE digital</dd>
        </div>
        <div>
          <dt>Guardia</dt>
          <dd>24 h · Sala 4</dd>
        </div>
        <div>
          <dt>Dirección médica</dt>
          <dd>Lic. Luchi</dd>
        </div>
      </dl>

      <div className="clinic-letterhead__actions">
        <span className="clinic-online">
          <i aria-hidden="true" /> Sistema en línea
        </span>
        <span className="clinic-case">CASO Nº 001</span>
        <button type="button" className="clinic-cover-button" onClick={onShowCover}>
          VER CARÁTULA
        </button>
      </div>
    </header>
  )
}
