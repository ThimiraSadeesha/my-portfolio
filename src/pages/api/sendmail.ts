import { NextApiRequest, NextApiResponse } from "next";

import { ValidationError } from "yup";

import { mailSchema, type MailValues } from "@/utility/mail-schema";
import { rateLimiterApi, getUserId } from "@/utility/rate-limiter";
import { sendMail } from "@/utility/sendMail";

const REQUEST_PER_HOUR = 5 as const;
const RATELIMIT_DURATION = 3600000 as const;
const MAX_USER_PER_SECOND = 100 as const;

const limiter = rateLimiterApi({
  interval: RATELIMIT_DURATION,
  uniqueTokenPerInterval: MAX_USER_PER_SECOND,
  getUserId,
});

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse<{ status: number; message: string | string[] }>,
) => {
  try {
    const { method } = req;
    if (method !== "POST") {
      res.status(405).json({
        status: 405,
        message: `[${method}] is not allowed`,
      });
      return;
    }
    const isRateLimited = await limiter.check(res, req, REQUEST_PER_HOUR);
    if (isRateLimited.status !== 200) return;

    let body: MailValues;
    try {
      body = await mailSchema.validate(req.body, { abortEarly: false });
    } catch (validationError) {
      if (validationError instanceof ValidationError) {
        res.status(422).json({
          status: 422,
          message: validationError.errors,
        });
      } else {
        res.status(500).json({
          status: 500,
          message: "Internal server error",
        });
      }
      return;
    }

    const { name, email, subject, message } = body;

    const response = await sendMail(name, email, subject, message);
    res.status(response.status).send(response);
  } catch (error) {
    const status = (error as { status?: number } | null)?.status;
    if (status === 429) {
      res.status(429).json({ status: 429, message: "Rate limit exceeded" });
    } else {
      console.error("sendmail error:", error);
      res.status(500).json({ status: 500, message: "Internal server error" });
    }
  }
};

export default handler;
