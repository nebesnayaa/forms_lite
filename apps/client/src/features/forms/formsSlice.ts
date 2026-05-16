import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { QuestionType } from "@repo/shared-types";
import type { FormErrors } from "../../utils/validation";

export interface DraftQuestion {
  localId: string;
  title: string;
  type: QuestionType;
  options: string[];
};

interface FormDraft {
  title: string;
  description: string;
  questions: DraftQuestion[];
};

interface FormsState {
  draft: FormDraft;
  errors: FormErrors;
};

const makeQuestion = (): DraftQuestion => ({
  localId: crypto.randomUUID(),
  title: "",
  type: QuestionType.TEXT,
  options: [],
});

const initialState: FormsState = {
  draft: {
    title: "",
    description: "",
    questions: [makeQuestion()],
  },
  errors: {},
};

const formsSlice = createSlice({
  name: "forms",
  initialState,
  reducers: {
    setDraftTitle(state, action: PayloadAction<string>) {
      state.draft.title = action.payload;
      state.errors.title = undefined;
    },

    setDraftDescription(state, action: PayloadAction<string>) {
      state.draft.description = action.payload;
    },

    addDraftQuestion(state) {
      state.draft.questions.push(makeQuestion());
    },

    removeDraftQuestion(state, action: PayloadAction<string>) {
      state.draft.questions = state.draft.questions.filter(
        (q) => q.localId !== action.payload,
      );
    },

    updateDraftQuestion(
      state,
      action: PayloadAction<{
        localId: string;
        updates: Partial<Omit<DraftQuestion, 'localId'>>;
      }>,
    ) {
      const { localId, updates } = action.payload;
      const q = state.draft.questions.find((q) => q.localId === localId);
      if (!q) return;

      Object.assign(q, updates);

      if (updates.title !== undefined) {
        state.errors.questions?.[localId] &&
          (state.errors.questions[localId].title = undefined);
      }
    },

    addDraftOption(state, action: PayloadAction<string>) {
      const q = state.draft.questions.find((q) => q.localId === action.payload);
      if (q) q.options.push('');
    },

    updateDraftOption(
      state,
      action: PayloadAction<{ localId: string; idx: number; value: string }>,
    ) {
      const { localId, idx, value } = action.payload;
      const q = state.draft.questions.find((q) => q.localId === localId);

      if (!q) return;

      q.options[idx] = value;

      const err = state.errors.questions?.[localId];
      if (err?.options) {
        const validOptions = q.options.filter((o) => o.trim());
        if (validOptions.length >= 2) {
          err.options = undefined;
        }
      }
    },

    removeDraftOption(
      state,
      action: PayloadAction<{ localId: string; idx: number }>,
    ) {
      const { localId, idx } = action.payload;
      const q = state.draft.questions.find((q) => q.localId === localId);
      if (q) q.options.splice(idx, 1);
    },

    setDraftErrors(state, action: PayloadAction<FormErrors>) {
      state.errors = action.payload;
    },

    resetDraft(state) {
      state.draft = { title: '', description: '', questions: [makeQuestion()] };
      state.errors = {};
    },
  },
});

export const {
  setDraftTitle,
  setDraftDescription,
  addDraftQuestion,
  removeDraftQuestion,
  updateDraftQuestion,
  addDraftOption,
  updateDraftOption,
  removeDraftOption,
  setDraftErrors,
  resetDraft,
} = formsSlice.actions;

export default formsSlice.reducer;