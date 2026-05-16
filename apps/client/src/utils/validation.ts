import { QuestionType } from "@repo/shared-types";
import type { Question } from "@repo/shared-types";

export interface FormErrors {
  title?: string;
  questions?: Record<string, QuestionFieldErrors>;
}

export interface QuestionFieldErrors {
  title?: string;
  options?: string;
}

export type AnswerErrors = Record<string, string>;

interface ValidatableQuestion {
  localId: string;
  title: string;
  type: QuestionType;
  options: string[];
}

interface ValidatableForm {
  title: string;
  questions: ValidatableQuestion[];
}

export function validateForm(form: ValidatableForm): FormErrors {
  const errors: FormErrors = {};

  if (!form.title.trim()) {
    errors.title = "Title is required";
  }

  const questionErrors: Record<string, QuestionFieldErrors> = {};

  for (const q of form.questions) {
    const qErrors: QuestionFieldErrors = {};

    if (!q.title.trim()) {
      qErrors.title = "Question title is required";
    }

    const needsOptions =
      q.type === QuestionType.MULTIPLE_CHOICE ||
      q.type === QuestionType.CHECKBOX;

    if (needsOptions && q.options.filter((o) => o.trim()).length < 2) {
      qErrors.options = "At least 2 non-empty options are required";
    }

    if (Object.keys(qErrors).length > 0) {
      questionErrors[q.localId] = qErrors;
    }
  }

  if (Object.keys(questionErrors).length > 0) {
    errors.questions = questionErrors;
  }

  return errors;
}

export function validateAnswers(
  questions: Question[],
  answers: Record<string, string[]>,
): AnswerErrors {
  const errors: AnswerErrors = {};

  for (const q of questions) {
    const values = answers[q.id] ?? [];
    const isEmpty = values.length === 0 || values.every((v) => !v.trim());
    if (isEmpty) {
      errors[q.id] = "This field is required";
    }
  }

  return errors;
}