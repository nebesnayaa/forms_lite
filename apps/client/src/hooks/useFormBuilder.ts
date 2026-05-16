import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import type { QuestionInput } from "@repo/shared-types";
import { useCreateFormMutation } from "../services/api";
import { validateForm } from "../utils/validation";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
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
  type DraftQuestion,
} from "../features/forms/formsSlice";

export function useFormBuilder() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [createForm, { isLoading, error: saveError }] =
    useCreateFormMutation();
  const state = useAppSelector((s) => s.forms.draft);
  const errors = useAppSelector((s) => s.forms.errors);

  const handleSave = useCallback(async () => {
    const validationErrors = validateForm(state);
    if (Object.keys(validationErrors).length > 0) {
      dispatch(setDraftErrors(validationErrors));
      return;
    }

    const questions: QuestionInput[] = state.questions.map((q) => ({
      title: q.title,
      type: q.type,
      options: q.options.length > 0 ? q.options : undefined,
    }));

    const result = await createForm({
      title: state.title,
      description: state.description || undefined,
      questions,
    });

    if (result.data) {
      dispatch(resetDraft());
      navigate(`/forms/${result.data.id}/fill`);
    }
  }, [state, createForm, navigate, dispatch]);

  return {
    state,
    errors,
    isLoading,
    saveError,
    setTitle: (title: string) => dispatch(setDraftTitle(title)),
    setDescription: (desc: string) => dispatch(setDraftDescription(desc)),
    addQuestion: () => dispatch(addDraftQuestion()),
    removeQuestion: (localId: string) => dispatch(removeDraftQuestion(localId)),
    updateQuestion: (localId: string, updates: Partial<Omit<DraftQuestion, "localId">>) =>
      dispatch(updateDraftQuestion({ localId, updates })),
    addOption: (localId: string) => dispatch(addDraftOption(localId)),
    updateOption: (localId: string, idx: number, value: string) =>
      dispatch(updateDraftOption({ localId, idx, value })),
    removeOption: (localId: string, idx: number) =>
      dispatch(removeDraftOption({ localId, idx })),
    handleSave,
  };
}