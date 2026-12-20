export interface ProblemDetails {
  readonly type: string;
  readonly title: string;
  readonly status: number;
  readonly detail: string;
  readonly code: string;
  readonly instance?: string;
  readonly requestId?: string;
  readonly fields?: Readonly<Record<string, string>>;
}

export interface AppErrorOptions {
  readonly status: number;
  readonly code: string;
  readonly publicDetail: string;
  readonly typeUri?: string;
  readonly fields?: Readonly<Record<string, string>>;
  readonly cause?: unknown;
}

export interface ProblemOptions {
  readonly instance?: string;
  readonly requestId?: string;
  readonly nodeEnv?: string;
}

const STATUS_TITLES: Readonly<Record<number, string>> = {
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  413: "Payload Too Large",
  422: "Unprocessable Entity",
  429: "Too Many Requests",
  500: "Internal Server Error",
  503: "Service Unavailable",
};

const resolveTitle = (status: number): string => STATUS_TITLES[status] ?? "Error";

export class AppError extends Error {
  readonly status: number;
  readonly code: string;
  readonly typeUri: string;
  readonly publicDetail: string;
  readonly fields: Readonly<Record<string, string>> | undefined;

  constructor(message: string, options: AppErrorOptions) {
    if (options.cause !== undefined) {
      super(message, { cause: options.cause });
    } else {
      super(message);
    }
    this.name = "AppError";
    this.status = options.status;
    this.code = options.code;
    this.typeUri = options.typeUri ?? "about:blank";
    this.publicDetail = options.publicDetail;
    this.fields = options.fields;
  }
}

export const toProblemDetails = (error: unknown, options: ProblemOptions = {}): ProblemDetails => {
  const isProd = (options.nodeEnv ?? process.env.NODE_ENV) === "production";
  const baseMeta = {
    ...(options.instance !== undefined ? { instance: options.instance } : {}),
    ...(options.requestId !== undefined ? { requestId: options.requestId } : {}),
  };

  if (error instanceof AppError) {
    const isServerError = error.status >= 500;
    const detail =
      isServerError && isProd ? "An unexpected internal error occurred." : error.publicDetail;

    return {
      type: error.typeUri,
      title: resolveTitle(error.status),
      status: error.status,
      detail,
      code: error.code,
      ...baseMeta,
      ...(!isServerError && error.fields !== undefined ? { fields: error.fields } : {}),
    };
  }

  const fallbackDetail = isProd
    ? "An unexpected internal error occurred."
    : error instanceof Error
      ? error.message
      : "Unknown internal error.";

  return {
    type: "about:blank",
    title: resolveTitle(500),
    status: 500,
    detail: fallbackDetail,
    code: "INTERNAL_ERROR",
    ...baseMeta,
  };
};

export const createProblemResponse = (error: unknown, options: ProblemOptions = {}): Response => {
  const problem = toProblemDetails(error, options);
  return new Response(JSON.stringify(problem), {
    status: problem.status,
    headers: {
      "content-type": "application/problem+json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
};
