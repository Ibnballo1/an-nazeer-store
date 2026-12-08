import { z } from "zod";

const optionalTrimmedString = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .optional();

const optionalEmail = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .refine((value) => !value || z.email().safeParse(value).success, {
    message: "Valid email required",
  })
  .optional();

export const shippingSchema = z.object({
  name: z.string().trim().min(2, "Full name is required"),
  email: optionalEmail,
  phone: z.string().trim().min(10, "Valid phone number is required"),
  address: optionalTrimmedString,
  city: optionalTrimmedString,
  state: optionalTrimmedString,
  country: z.string().trim().optional(),
});

export const guestCheckoutSchema = shippingSchema;

export type ShippingInput = z.input<typeof shippingSchema>;
export type ShippingOutput = z.output<typeof shippingSchema>;
