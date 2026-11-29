import { LuchiProp } from '../luchi/LuchiSprite'
import { EXPEDIENTE_OPEN_DATE } from '../expediente/ExpedienteCover'
import './ClinicChrome.css'

const BASE = import.meta.env.BASE_URL

const fields = [
  ['Paciente', 'PAULINA'],
  ['Historia clínica N°', 'HC 001/2026'],
  ['Servicio', 'Cardiología Emocional'],
  ['Sala / cama', 'Sala 4 · Cama 02'],
  ['Profesional responsable', 'Lic. Luchi · Enfermería'],
  ['Fecha de ingreso', EXPEDIENTE_OPEN_DATE],
  ['Cobertura', 'Amor Pleno · Plan Siempre'],
  ['Estado', 'En seguimiento'],
]

export default function PatientBanner() {
  return (
    <section className="patient-banner" aria-label="Datos de identificación del paciente">
      <div className="patient-banner__photo">
        <img src={`${BASE}fotos/paciente.jpg`} alt="Fotografía del paciente" />
        <span>PACIENTE</span>
      </div>

      <dl className="patient-banner__fields">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div className="patient-banner__alert">
          <dt>Alergias / alertas</dt>
          <dd>
            <b>Sin alergias conocidas</b> · Sensible a abrazos y mimos
          </dd>
        </div>
      </dl>

      <div className="patient-banner__side">
        <div className="patient-banner__nurse">
          <LuchiProp name="clipboard" />
          <span>
            <small>Enfermero a cargo</small>
            <b>LUCHI</b>
          </span>
        </div>
        <div className="patient-banner__barcode" aria-hidden="true" />
        <span className="patient-banner__code">*HC001-2026-PAU*</span>
      </div>
    </section>
  )
}
