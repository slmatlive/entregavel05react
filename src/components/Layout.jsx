import { NavLink, Outlet } from 'react-router-dom'

function classeLink({ isActive }) {
  return isActive ? 'border-b-2 border-accent py-2 font-semibold text-accent' : 'border-b-2 border-transparent py-2 text-muted hover:text-ink'
}
export default function Layout() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 border-b border-rule bg-surface">
        <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8">
          <span className="font-serif text-xl font-semibold">Oficinas abertas</span>
          <nav aria-label="Principal" className="flex gap-4 text-sm">
            <NavLink
              to="/"
              end
              className={classeLink}
            >Início</NavLink>
            <NavLink to="/oficinas" className={classeLink}>Oficinas</NavLink>
          </nav>
        </div>
      </header>
      <div className="pt-16">
        <Outlet />
      </div>
      <footer className="mx-auto max-w-5xl border-t border-rule px-5 py-4 text-sm text-muted">Oficinas abertas · Catálogo de atividades</footer>
    </>
  )
}
