import { useEffect, useState } from 'react'
import { propertyData } from '../data/property'
import Folder, { type FolderItem } from './Folder'
import { SectionTitle } from './SectionTitle'

const TERRAIN_TITLES = ['Portada', 'Vista 01', 'Vista 02', 'Vista 03']
const ENTORNO_TITLES = ['Entorno 01', 'Entorno 02']

const SMALL_QUERY = '(max-width: 360px)'
const MEDIUM_QUERY = '(max-width: 410px)'
const COARSE_QUERY = '(pointer: coarse)'
// Escala de las carpetas según el ancho: así las fotos abiertas y ampliadas caben completas
const folderSizeFor = (width: number) => (width <= 360 ? 0.92 : width <= 410 ? 1.06 : 1.2)

export const Gallery = () => {
  const [folderSize, setFolderSize] = useState(() =>
    typeof window !== 'undefined' ? folderSizeFor(window.innerWidth) : 1.2,
  )
  // En pantallas táctiles se desactiva el arrastre: así deslizar sobre una foto desplaza la página
  const [canDrag, setCanDrag] = useState(
    () => !(typeof window !== 'undefined' && window.matchMedia(COARSE_QUERY).matches),
  )

  useEffect(() => {
    const small = window.matchMedia(SMALL_QUERY)
    const medium = window.matchMedia(MEDIUM_QUERY)
    const coarse = window.matchMedia(COARSE_QUERY)
    const sync = () => {
      setFolderSize(folderSizeFor(window.innerWidth))
      setCanDrag(!coarse.matches)
    }
    sync()
    small.addEventListener('change', sync)
    medium.addEventListener('change', sync)
    coarse.addEventListener('change', sync)
    return () => {
      small.removeEventListener('change', sync)
      medium.removeEventListener('change', sync)
      coarse.removeEventListener('change', sync)
    }
  }, [])
  const terrainItems: FolderItem[] = propertyData.gallery
    .filter((image) => /portada|terreno/.test(image.src))
    .map((image, index) => ({
      title: TERRAIN_TITLES[index] ?? `Vista ${index + 1}`,
      image: image.src,
      alt: image.alt,
    }))

  const entornoItems: FolderItem[] = propertyData.gallery
    .filter((image) => /indiana/.test(image.src))
    .map((image, index) => ({
      title: ENTORNO_TITLES[index] ?? `Entorno ${index + 1}`,
      image: image.src,
      alt: image.alt,
    }))

  return (
    <section id="galeria" className="overflow-x-clip bg-[var(--blanco-calido)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p
            data-reveal="fade"
            className="mb-4 text-xs uppercase tracking-[0.2em] text-[var(--oliva)]"
          >
            PRESENTACIÓN VISUAL
          </p>
          <SectionTitle>GALERÍA FOTOGRÁFICA</SectionTitle>
        </div>

        <div className="flex flex-col items-center justify-center gap-24 py-4 md:flex-row md:items-center md:gap-16 lg:gap-28">
          <div className="flex flex-col items-center" data-reveal="left">
            <Folder
              label="Terreno"
              items={terrainItems}
              mode="book"
              variant="glass"
              color="#14251D"
              paperColor="#FFFFFF"
              tabPosition="left"
              layout="spread"
              size={folderSize}
              openOn="click"
              frost={0.25}
              tilt={0.5}
              speed={1}
              bounce={0.4}
              peek
              intro
              draggable={canDrag}
              zoomOnClick
              theme="light"
            />
            <p className="mt-8 text-center text-[13px] text-[var(--oliva)]">Fotos del terreno</p>
          </div>

          <div className="flex flex-col items-center" data-reveal="right">
            <Folder
              label="Entorno"
              items={entornoItems}
              mode="flap"
              variant="solid"
              color="#5B6E62"
              paperColor="#FFFFFF"
              tabPosition="right"
              layout="spread"
              size={folderSize}
              openOn="click"
              tilt={0.5}
              speed={1}
              bounce={0.4}
              peek
              intro
              draggable={canDrag}
              zoomOnClick
              theme="light"
            />
            <p className="mt-8 text-center text-[13px] text-[var(--oliva)]">
              Entorno y paisaje de Indiana
            </p>
          </div>
        </div>

        <p className="mt-10 text-center text-[13px] text-[var(--oliva)]" data-reveal="fade">
          Toca o haz clic en cada carpeta para descubrir sus fotos.
        </p>
      </div>
    </section>
  )
}
