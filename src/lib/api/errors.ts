export class ApiError extends Error {
  constructor(
    public status: number,
    message?: string,
  ) {
    super(message || userMessageForStatus(status));
    this.name = "ApiError";
  }
}

export function userMessageForStatus(status: number) {
  if (status === 401) return "Please sign in to continue.";
  if (status === 403)
    return "You do not have permission to perform this action.";
  if (status === 404) return "The requested item could not be found.";
  if (status === 409)
    return "This action conflicts with an existing record. You may already be enrolled.";
  if (status >= 500)
    return "Something went wrong on the server. Please try again.";
  return "We could not complete that request. Please check your information and try again.";
}

export function getApiErrorMessage(error: unknown) {
  return error instanceof ApiError
    ? error.message
    : "Something went wrong. Please try again.";
}
