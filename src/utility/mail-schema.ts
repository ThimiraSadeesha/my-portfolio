import { object, string, type InferType } from "yup";

export const mailSchema = object({
  name: string().trim().max(100).required("Enter your name"),
  email: string()
    .trim()
    .email("Enter a valid email address")
    .required("Enter your email address"),
  subject: string().trim().max(200).required("Enter a subject"),
  message: string().trim().max(5000).required("Write a message"),
});

export type MailValues = InferType<typeof mailSchema>;
