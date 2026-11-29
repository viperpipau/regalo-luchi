// Cada pose de Luchi está recortada completa (con sus corazones, chispas y
// globos de texto) en su propio archivo: src/assets/luchi/poses/pose-XX.webp.
// Así ninguna pose se corta, sin importar su tamaño dentro de la hoja original.
const assets = import.meta.glob('../../assets/luchi/poses/*.webp', {
  eager: true,
  import: 'default',
})

const assetFor = (name) => assets[`../../assets/luchi/poses/${name}.webp`]

export const LUCHI_POSES = Array.from({ length: 16 }, (_, index) =>
  assetFor(`pose-${String(index).padStart(2, '0')}`),
)

export const LUCHI_PROPS = {
  stethoscope: assetFor('prop-stethoscope'),
  syringe: assetFor('prop-syringe'),
  kit: assetFor('prop-kit'),
  heart: assetFor('prop-heart'),
  pill: assetFor('prop-pill'),
  bandage: assetFor('prop-bandage'),
  clipboard: assetFor('prop-clipboard'),
}

export function LuchiProp({ name, className, label = '' }) {
  return (
    <img
      className={className}
      src={LUCHI_PROPS[name]}
      alt={label}
      aria-hidden={label ? undefined : 'true'}
      draggable="false"
      decoding="async"
    />
  )
}

export default function LuchiSprite({ poseIndex = 0, className, label = 'Ilustración de Luchi' }) {
  const safeIndex = ((poseIndex % LUCHI_POSES.length) + LUCHI_POSES.length) % LUCHI_POSES.length

  return (
    <img
      className={className}
      src={LUCHI_POSES[safeIndex]}
      alt={label}
      draggable="false"
      decoding="async"
    />
  )
}
