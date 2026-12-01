import React from 'react'
import { cn } from '@/lib/cn'

type Props = {
  title: string
  description: string
  items?: string[]
  icon?: React.ReactNode
  className?: string
}

export function ServiceCard({ title, description, items, icon, className }: Props) {
  return (
    <div className={cn('reveal flex flex-col rounded-xl border border-primary-100 bg-white p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-subtle dark:border-primary-800 dark:bg-primary-900', className)}>
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary dark:bg-primary-800 dark:text-accent">
        {icon}
      </div>
      <h3 className="mb-2 text-base font-semibold text-primary dark:text-white">{title}</h3>
      <p className="text-sm text-primary-600 dark:text-primary-300">{description}</p>
      {items && items.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-primary-100 pt-4 text-sm text-primary-700 dark:border-primary-800 dark:text-primary-200">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
