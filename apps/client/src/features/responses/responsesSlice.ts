import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AnswerErrors } from "../../utils/validation";

type AnswerMap = Record<string, string[]>;

interface ResponsesState {
  answerDraft: AnswerMap;
  errors: AnswerErrors;
};

const initialState: ResponsesState = {
  answerDraft: {},
  errors: {},
};

const responsesSlice = createSlice({
  name: "responses",
  initialState,
  reducers: {
    setSingleAnswer(
      state,
      action: PayloadAction<{ questionId: string; value: string }>,
    ) {
      const { questionId, value } = action.payload;
      state.answerDraft[questionId] = [value];
      delete state.errors[questionId];
    },

    toggleCheckboxAnswer(
      state,
      action: PayloadAction<{ questionId: string; value: string }>,
    ) {
      const { questionId, value } = action.payload;
      const current = state.answerDraft[questionId] ?? [];
      state.answerDraft[questionId] = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      delete state.errors[questionId];
    },

    setAnswerErrors(state, action: PayloadAction<AnswerErrors>) {
      state.errors = action.payload;
    },

    resetAnswerDraft(state) {
      state.answerDraft = {};
      state.errors = {};
    },
  },
});

export const {
  setSingleAnswer,
  toggleCheckboxAnswer,
  setAnswerErrors,
  resetAnswerDraft,
} = responsesSlice.actions;

export default responsesSlice.reducer;