import { configureStore } from "@reduxjs/toolkit";
import { api } from "../services/api";
import formsReducer from "../features/forms/formsSlice";
import responsesReducer from "../features/responses/responsesSlice";

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    forms: formsReducer,
    responses: responsesReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

