import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Automobile Components",
  "Valve Bodies",
  "Valve Parts",
  "Pump Components",
  "General Industrial",
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(140, "Company name must be under 140 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s\-()]{8,20}$/,
      "Please enter a valid phone or mobile number (8–20 digits)."
    ),
  serviceRequired: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please select a machining service." }),
  }),
  requirementDescription: z
    .string()
    .trim()
    .min(10, "Please describe your component, batch quantity, or machining requirement (at least 10 characters).")
    .max(2000, "Requirement description must be under 2000 characters."),
  // Honeypot spam field (must stay empty)
  website: z.string().max(0, "Spam submission rejected.").optional(),
  // Timestamp check to reject instant bot posts
  formLoadedAt: z.number().optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
