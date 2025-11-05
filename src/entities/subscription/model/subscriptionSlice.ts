import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchSubscriptions } from '../../../shared/api'
import type { Subscription } from './types'

type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed'

type SubscriptionsState = {
  items: Subscription[]
  loading: LoadingState
  error?: string
}

const initialState: SubscriptionsState = {
  items: [],
  loading: 'idle',
  error: undefined,
}

export const fetchSubscriptionsThunk = createAsyncThunk(
  'subscriptions/fetchAll',
  async () => {
    const data = await fetchSubscriptions()
    return data as Subscription[]
  }
)

const slice = createSlice({
  name: 'subscriptions',
  initialState,
  reducers: {
    cancelSubscription(state, action: PayloadAction<string>) {
      const id = action.payload
      const item = state.items.find((s) => s.id === id)
      if (item && item.status !== 'cancelled') {
        item.status = 'cancelled'
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubscriptionsThunk.pending, (state) => {
        state.loading = 'pending'
        state.error = undefined
      })
      .addCase(fetchSubscriptionsThunk.fulfilled, (state, action) => {
        state.loading = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchSubscriptionsThunk.rejected, (state, action) => {
        state.loading = 'failed'
        state.error = action.error.message || 'Failed to load subscriptions'
      })
  },
})

export const subscriptionsReducer = slice.reducer
export const { cancelSubscription } = slice.actions

export const selectSubscriptions = (state: { subscriptions: SubscriptionsState }) => state.subscriptions.items
export const selectSubscriptionsLoading = (state: { subscriptions: SubscriptionsState }) => state.subscriptions.loading
export const selectSubscriptionsError = (state: { subscriptions: SubscriptionsState }) => state.subscriptions.error


