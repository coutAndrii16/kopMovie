import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './index'

// Типізовані версії хуків: у компонентах імпортуємо лише їх.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()