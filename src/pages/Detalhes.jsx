import { Link, useParams } from 'react-router-dom'
import { oficinas } from '../oficinas'
import Moldura from '../components/Moldura'

export function NaoEncontrada() {
  return (
    <Moldura titulo="Página não encontrada" descricao="Este endereço não corresponde a uma oficina do catálogo.">
      <Link to="/oficinas" className="text-accent underline">Voltar para oficinas</Link>
    </Moldura>
  )
}
export default function Detalhes() {
  const { id } = useParams()
  const oficina = oficinas.find((item) => item.id === id)
  if (!oficina) return <NaoEncontrada />
  return (
    <Moldura titulo={oficina.nome} descricao={oficina.texto}>
      <dl className="mb-6 grid max-w-2xl gap-4 rounded-lg border border-rule bg-surface p-6">
        <div>
          <dt className="text-sm font-semibold text-accent">Duração</dt>
          <dd>{oficina.duracao}</dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-accent">Materiais</dt>
          <dd>{oficina.material}</dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-accent">Identificador na URL</dt>
          <dd>
            <code>{id}</code>
          </dd>
        </div>
      </dl>
      <Link to="/oficinas" className="text-accent underline">Voltar para oficinas</Link>
    </Moldura>
  )
}
