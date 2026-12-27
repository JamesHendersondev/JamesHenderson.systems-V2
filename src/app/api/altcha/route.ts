import { createProblemResponse } from "@/server/errors";
import { createAltchaChallenge } from "@/server/security/altcha";

export const GET = (): Response => {
  try {
    const challenge = createAltchaChallenge();
    return Response.json(challenge, {
      status: 200,
      headers: {
        "cache-control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    return createProblemResponse(error, { instance: "/api/altcha" });
  }
};
