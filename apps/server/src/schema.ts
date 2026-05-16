export const schema = `#graphql
  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  type Question {
    id: ID!
    title: String!
    type: QuestionType!
    options: [String!]
  }

  type Answer {
    questionId: ID!
    values: [String!]!
  }

  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question!]!
  }
  
  type Response {
    id: ID!
    formId: ID!
    answers: [Answer!]!
  }

  input QuestionInput {
    title: String!
    type: QuestionType!
    options: [String!]
  }

  input AnswerInput {
    questionId: ID!
    values: [String!]!
  }

  type Query {
    forms: [Form!]!
    form(id: ID!): Form
    responses(formId: ID!): [Response!]!
  }

  type Mutation {
    createForm(
      title: String!
      description: String
      questions: [QuestionInput!]!
    ): Form

    submitResponse(
      formId: ID!
      answers: [AnswerInput!]!
    ): Response
  }
`