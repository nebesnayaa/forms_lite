import { db } from "./store";
import { Form, Answer, QuestionInput } from "@repo/shared-types";

export const resolvers = {
  Query: {
    forms: (
      _parent: unknown
    ) => db.getForms(),

    form: (
      _parent: unknown,
      { id }: { id: string }
    ) => db.getFormById(id),

    responses: (
      _parent: unknown,
      { formId }: { formId: string }
    ) => db.getResponseByFormId(formId)
  },

  Mutation: {
    createForm: (
      _parent: unknown,
      {
        title,
        description,
        questions
      }: {
        title: string;
        description?: string;
        questions: QuestionInput[];
      }
    ) => {
      if (!title.trim()) {
        throw new Error("Form title is required");
      }

      if (!questions.length) {
        throw new Error("Form must have at least one question");
      }

      const newForm: Form = {
        id: crypto.randomUUID(),
        title,
        description,
        questions: questions.map((question) => ({
          id: crypto.randomUUID(),
          ...question,
        })),
      };

      return db.createForm(newForm);
    },
    submitResponse: (
      _parent: unknown,
      {
        formId,
        answers
      }: {
        formId: string,
        answers: Answer[]
      }
    ) => {
      const form = db.getFormById(formId);
      if (!form) {
        throw new Error("Form not found");
      }
      const response = {
        id: crypto.randomUUID(),
        formId,
        answers
      }

      return db.addResponse(response);
    }
  },
};