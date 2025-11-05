import { configureStore } from '@reduxjs/toolkit'
import { subscriptionsReducer } from '../entities/subscription'

export const store = configureStore({
  reducer: {
    subscriptions: subscriptionsReducer,
  },
})

export type AppStore = typeof store
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']


