import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { resetFilters, setFilter, type FilterChange } from '../store/slices/filtersSlice'
import { selectIsFiltersDirty } from '../store/selectors'
import type { FilterValues } from '../types/filters'

// Тонкий шар над store: фільтри читаються селекторами, змінюються через dispatch.
export function useFiltersForm() {
  const dispatch = useAppDispatch()
  const values = useAppSelector((s) => s.filters)
  const isDirty = useAppSelector(selectIsFiltersDirty)

  const setField = useCallback(
      <K extends keyof FilterValues>(field: K, value: FilterValues[K]) =>
          dispatch(setFilter({ field, value } as FilterChange)),
      [dispatch],
  )
  const reset = useCallback(() => dispatch(resetFilters()), [dispatch])

  return { values, setField, reset, isDirty }
}