import { Link } from 'react-router-dom'
import { oficinas } from '../oficinas'
import Moldura from '../components/Moldura'

export default function Listagem() {
  return (
    <Moldura titulo="Oficinas" descricao="Escolha uma atividade para ver a duração e a lista de materiais.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{oficinas.map((oficina) => (
        <article key={oficina.id} className="rounded-lg border border-rule bg-surface p-6">
          <p className="text-sm font-semibold text-accent">{oficina.area}</p>
          <h2 className="my-2 font-serif text-3xl">{oficina.nome}</h2>
          <p className="mb-5 text-muted">{oficina.duracao}</p>
          <Link
            to={`/oficinas/${oficina.id}`}
            aria-label={`Ver ${oficina.nome}`}
            className="font-semibold text-accent underline underline-offset-4"
          >Ver oficina</Link>
        </article>
))}</div>
    </Moldura>
  )
}
