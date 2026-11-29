import LuchiSprite from '../luchi/LuchiSprite'
import { EXPEDIENTE_OPEN_DATE } from '../expediente/ExpedienteCover'
import './ClinicChrome.css'

export default function ClinicFooter() {
  return (
    <footer className="clinic-footer">
      <div className="clinic-footer__signatures">
        <div className="clinic-footer__sign">
          <div className="clinic-footer__sign-line">
            <LuchiSprite poseIndex={1} className="clinic-footer__avatar" label="Luchi, enfermero responsable" />
          </div>
          <strong>Lic. Luchi</strong>
          <small>Enfermero responsable · Firma y sello</small>
        </div>
        <div className="clinic-footer__sign">
          <div className="clinic-footer__sign-line clinic-footer__sign-line--paulina">
            <span aria-hidden="true">Paulina ♡</span>
          </div>
          <strong>Paulina</strong>
          <small>Paciente · Conformidad y consentimiento</small>
        </div>
      </div>

      <div className="clinic-footer__legal">
        <p>
          <b>CLÍNICA LOVE CARE</b> · Historia clínica electrónica HC 001/2026 · Apertura {EXPEDIENTE_OPEN_DATE}
        </p>
        <p>
          Documento confidencial de uso exclusivo del paciente y su equipo de cuidado. Su reproducción o
          divulgación sin autorización queda reservada al corazón de quien lo escribió.
        </p>
        <p className="clinic-footer__tag">Hecho a mano con código, amor y un poquito de locura. ♡</p>
      </div>
    </footer>
  )
}
