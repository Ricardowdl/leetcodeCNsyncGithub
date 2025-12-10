export const GET_SUBMISSION_DETAILS = `
query submissionDetail($submissionId: ID!) {
  submissionDetail(submissionId: $submissionId) {
    runtime
    runtimePercentile
    memory
    memoryPercentile
    code
    timestamp
    lang
    question {
      questionId
      acRate
      difficulty
      freqBar
      frontendQuestionId: questionFrontendId
      isFavor
      paidOnly: isPaidOnly
      content
      status
      title
      titleSlug
      topicTags {
        name
        id
        slug
      }
      hasVideoSolution
    }
  }
}
`;

export const GET_SUBMISSIONS = `query submissionList($offset: Int!, $limit: Int!, $lastKey: String, $questionSlug: String!, $lang: String, $status: SubmissionStatusEnum) {
  submissionList(
  offset: $offset
  limit: $limit
  lastKey: $lastKey
  questionSlug: $questionSlug
  lang: $lang
  status: $status
  ) {
    lastKey
    hasNext
    submissions {
      id
      statusDisplay
      lang
      runtime
      timestamp
      url
      isPending
      memory
    }
}
}
`;
