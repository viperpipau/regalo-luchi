import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './MemoriesGallery.css'

const BASE = import.meta.env.BASE_URL
const PHOTO_COUNT = 44

const photoCaptions = [
  'Mi lugar favorito: cerquita tuyo.',
  'Una sonrisa que quiero guardar.',
  'Así se siente estar en casa.',
  'Que nunca nos falten estos abrazos.',
  'Un plan simple, un recuerdo enorme.',
  'Vos y yo, y todo está bien.',
  'De esos días que se quedan.',
  'Mi persona favorita en mi lugar favorito.',
  'Un poquito de sol y mucho amor.',
  'Ojalá repetir este momento mil veces.',
  'La felicidad también se ve así.',
  'Un paseo para atesorar.',
  'Tu sonrisa siempre mejora la foto.',
  'No necesito más que este ratito.',
  'Qué lindo coincidir con vos.',
  'Mi corazón, en buenas manos.',
  'Un beso que dice todo.',
  'Así, juntitos, siempre.',
  'La vida se siente más linda a tu lado.',
  'Una aventura más para nuestra colección.',
  'Mi abrazo preferido.',
  'Gracias por tantos momentos bonitos.',
  'Y que vengan muchos días como este.',
  'Te elijo en cada recuerdo.',
  // Nuevas imágenes
  'Control de rutina en la cocina: abrazo sin contraindicaciones.',
  'Primer plano. Sonrisa en estado estable.',
  'Selfie de alta: paciente sonriente y de buen humor.',
  'Beso en la mejilla: dosis única, efecto prolongado.',
  'Cielo del atardecer: temperatura ideal para quedarse.',
  'Abrazo de a dos. Presión arterial: en calma.',
  'Paseo en moto: casco puesto, corazón a mil.',
  'Copiloto oficial, ruta sin apuro.',
  'Tablero de mandos: 20 km/h de puro amor.',
  'Otro atardecer sobre el manubrio.',
  'Asomándote detrás de mi hombro, como siempre.',
  'Mirada al horizonte y tu mano en mi hombro.',
  'Abrazo desde atrás: tratamiento de primera línea.',
  'Selfie en la moto, equipo completo.',
  'Beso en el cuello: prescripción de la tarde.',
  'Otro beso, mismo diagnóstico: enamoramiento.',
  'Cabecita apoyada: reposo absoluto.',
  'Mirada cómplice, sin necesidad de palabras.',
  'Un beso más antes del alta.',
  'Fotograma del archivo: beso junto a la puerta vieja.',
]

const videos = [
  {
    src: 'videos/video-01.mp4',
    poster: 'videos/video-01.jpg',
    caption: 'Registro en movimiento: beso en la cocina.',
    duration: '0:07',
  },
  {
    src: 'videos/video-02.mp4',
    poster: 'videos/video-02.jpg',
    caption: 'Registro en movimiento: beso junto a la puerta vieja.',
    duration: '0:15',
  },
]

const photos = Array.from({ length: PHOTO_COUNT }, (_, index) => ({
  type: 'photo',
  src: `fotos/recuerdos/recuerdo-${String(index + 1).padStart(2, '0')}.jpg`,
  caption: photoCaptions[index],
}))

const studies = [
  ...photos,
  ...videos.map((video) => ({ type: 'video', ...video })),
].map((study, index, all) => ({
  ...study,
  number: index + 1,
  total: all.length,
  code: `IMG-${String(index + 1).padStart(3, '0')}`,
}))

const FILTERS = [
  { id: 'all', label: 'Todos', test: () => true },
  { id: 'photo', label: 'Fotografías', test: (study) => study.type === 'photo' },
  { id: 'video', label: 'Videos', test: (study) => study.type === 'video' },
]

function MemoriesGallery() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const returnFocusRef = useRef(null)
  const dialogRef = useRef(null)

  const visible = useMemo(
    () => studies.filter(FILTERS.find((item) => item.id === filter).test),
    [filter],
  )
  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((item) => [item.id, studies.filter(item.test).length])),
    [],
  )

  const open = (study, event) => {
    returnFocusRef.current = event.currentTarget
    setSelected(study.number)
  }

  const close = useCallback(() => {
    setSelected(null)
    returnFocusRef.current?.focus?.()
  }, [])

  const move = useCallback(
    (direction) => {
      setSelected((current) => {
        if (current === null) return current
        const position = visible.findIndex((study) => study.number === current)
        const next = (Math.max(position, 0) + direction + visible.length) % visible.length
        return visible[next].number
      })
    },
    [visible],
  )

  useEffect(() => {
    if (selected === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }

    window.addEventListener('keydown', handleKeyDown)
    dialogRef.current?.focus()
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selected, close, move])

  const current = selected === null ? null : studies[selected - 1]
  const position = current ? visible.findIndex((study) => study.number === current.number) : -1

  return (
    <section className="module memories-section" id="recuerdos">
      <div className="memories-heading">
        <span className="memories-kicker">
          ARCHIVO DE IMÁGENES · {PHOTO_COUNT} FOTOGRAFÍAS · {videos.length} VIDEOS
        </span>
        <h2>Registro fotográfico del paciente</h2>
        <p>
          Cada imagen guarda un pedacito de lo feliz que me hace compartir la vida con vos.
          Estudios archivados con cariño, para revisar cuantas veces haga falta.
        </p>
      </div>

      <div className="memories-toolbar" role="group" aria-label="Filtrar estudios">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? 'is-active' : ''}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label} <span>{counts[item.id]}</span>
          </button>
        ))}
      </div>

      <div className="memories-grid">
        {visible.map((study) => (
          <button
            className={`memory-card memory-card--${study.type}`}
            key={study.code}
            type="button"
            onClick={(event) => open(study, event)}
            aria-label={`Abrir ${study.type === 'video' ? 'video' : 'imagen'} ${study.number}: ${study.caption}`}
          >
            <img
              src={`${BASE}${study.type === 'video' ? study.poster : study.src}`}
              alt={study.caption}
              loading="lazy"
              decoding="async"
            />
            <span className="memory-tag memory-tag--tl">PAULINA · HC 001</span>
            <span className="memory-tag memory-tag--tr">{study.code}</span>
            {study.type === 'video' && (
              <span className="memory-play" aria-hidden="true">
                ▶ <b>{study.duration}</b>
              </span>
            )}
            <span className="memory-caption">
              <i>HALLAZGO</i>
              {study.caption}
            </span>
          </button>
        ))}
      </div>

      <p className="memories-signoff">
        Observación final: mi parte favorita de cada día sigue siendo vos. <span>♥</span>
      </p>

      {current && createPortal(
        <div
          className="memory-lightbox"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <section
            className="memory-viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Visor de imágenes"
            tabIndex={-1}
            ref={dialogRef}
          >
            <header className="memory-viewer__bar">
              <span>VISOR DE IMÁGENES · PAULINA · HC 001/2026</span>
              <b>
                {current.code} · {String(position + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
              </b>
              <button className="memory-close" type="button" onClick={close} aria-label="Cerrar visor">
                ×
              </button>
            </header>

            <div className="memory-viewer__stage">
              <button
                className="memory-arrow memory-arrow-left"
                type="button"
                onClick={() => move(-1)}
                aria-label="Imagen anterior"
              >
                ‹
              </button>
              {current.type === 'video' ? (
                <video
                  key={current.src}
                  src={`${BASE}${current.src}`}
                  poster={`${BASE}${current.poster}`}
                  controls
                  playsInline
                  autoPlay
                  loop
                />
              ) : (
                <img key={current.src} src={`${BASE}${current.src}`} alt={current.caption} />
              )}
              <button
                className="memory-arrow memory-arrow-right"
                type="button"
                onClick={() => move(1)}
                aria-label="Imagen siguiente"
              >
                ›
              </button>
            </div>

            <div className="memory-viewer__info">
              <span>HALLAZGO</span>
              <p>{current.caption}</p>
            </div>
          </section>
        </div>,
        document.body,
      )}
    </section>
  )
}

export default MemoriesGallery
