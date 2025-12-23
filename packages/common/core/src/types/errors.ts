export class BaseError extends Error {
  readonly code?: string;
  readonly details?: Record<string, unknown>;

  constructor(
    message: string,
    options?: {
      code?: string;
      details?: Record<string, unknown>;
      cause?: Error;
    }
  ) {
    super(message);

    this.name = "BaseError";
    this.code = options?.code;
    this.details = options?.details;

    // Maintain proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, BaseError);
    }

    // Set the cause if provided (for error chaining)
    if (options?.cause) {
      this.cause = options.cause;
    }
  }
}

export class ServerError extends BaseError {
  constructor(
    message: string,
    options?: {
      code?: string;
      details?: Record<string, unknown>;
      cause?: Error;
    }
  ) {
    super(message, {
      code: options?.code ?? "SERVER_ERROR",
      details: options?.details,
      cause: options?.cause,
    });
    this.name = "ServerError";
  }
}
