import { Link } from 'react-router-dom'
import Moldura from '../components/Moldura'

export default function Home() {
  return (
    <Moldura titulo="O que vamos criar?" descricao="Conheça oficinas de fotografia, escrita e artes visuais para experimentar em casa ou em grupo.">
      <Link to="/oficinas" className="inline-block rounded bg-accent px-5 py-3 font-semibold text-white">Explorar oficinas</Link>
    </Moldura>
  )
}
