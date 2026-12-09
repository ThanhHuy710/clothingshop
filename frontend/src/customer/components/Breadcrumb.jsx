import { Link } from 'react-router-dom'

const baseItemClass = 'transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 rounded-sm'

export default function Breadcrumb({ items = [], className = '', trailing = null }) {
  const visibleItems = items.filter((item) => item?.label)

  return (
    <nav
      aria-label="Breadcrumb"
      className={`w-full bg-surface-pure py-space-sm px-margin-mobile lg:px-margin-desktop shadow-sm ${className}`.trim()}
    >
      <div className="max-w-max-width-content mx-auto flex min-w-0 items-start gap-3">
        <ol className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-body-sm font-body-sm text-text-muted">
          {visibleItems.map((item, index) => {
            const isCurrent = index === visibleItems.length - 1 || item.current
            const key = `${item.label}-${index}`

            return (
              <li key={key} className="flex min-w-0 max-w-full items-center gap-x-2">
                {index > 0 && (
                  <span aria-hidden="true" className="shrink-0 text-text-muted/70">
                    /
                  </span>
                )}
                {isCurrent || !item.to ? (
                  <span
                    aria-current={isCurrent ? 'page' : undefined}
                    className="min-w-0 max-w-full break-words text-text-primary font-headline-sm"
                    title={item.label}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className={`${baseItemClass} max-w-full break-words`}>
                    {item.label}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
        {trailing}
      </div>
    </nav>
  )
}
