import React from 'react'
import { cn } from '../../utils/cn'
import type { SenTableAlign, SenTableProps } from './props'

const alignStyles: Record<SenTableAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}

export default function SenTable<
  TData extends Record<
    string,
    string | number | boolean | null | undefined | React.ReactNode
  >,
>({
  columns,
  data,
  zebra = true,
  onRowClick,
  showCheckbox = false,
  className,
  ...props
}: SenTableProps<TData>) {
  return (
    <div className="overflow-x-auto">
      <table
        className={cn(
          'w-full border-collapse text-left text-sm text-gray-800',
          className
        )}
        {...props}
      >
        <thead className="bg-gray-100">
          <tr>
            {showCheckbox && (
              <th scope="col" className="p-3">
                {/* Checkbox column header placeholder (can add "Select All" checkbox later) */}
              </th>
            )}
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                className={cn(
                  'p-3 font-semibold',
                  col.align && alignStyles[col.align]
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={String(rowIndex)}
              tabIndex={onRowClick ? 0 : undefined}
              role={onRowClick ? 'button' : undefined}
              className={cn(
                zebra && rowIndex % 2 !== 0 && 'bg-gray-50',
                onRowClick &&
                  'cursor-pointer focus:ring-2 focus:ring-blue-500 focus:outline'
              )}
              // No handlers without onRowClick, so the table also renders in a Server Component.
              onClick={onRowClick && (() => onRowClick(row))}
              onKeyDown={
                onRowClick &&
                ((e) => {
                  if (e.target !== e.currentTarget) return
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault() // Space would scroll the page.
                    onRowClick(row)
                  }
                })
              }
            >
              {showCheckbox && (
                <td className="p-3 align-middle">
                  {/* Add checkbox integration here */}
                </td>
              )}
              {columns.map((col) => {
                const cellValue = row[col.key]
                return (
                  <td
                    key={String(col.key)}
                    className={cn(
                      'p-3 align-middle',
                      col.align && alignStyles[col.align]
                    )}
                  >
                    {typeof col.render === 'function'
                      ? col.render(cellValue, row)
                      : isRenderable(cellValue)
                        ? cellValue
                        : String(cellValue)}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Only renderable values pass
function isRenderable(value: unknown): value is React.ReactNode {
  return (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    value === null ||
    value === undefined ||
    React.isValidElement(value)
  )
}
