import z from "zod";

export const withHeadersSchema = z.object({
  headers: z.instanceof(Headers),
});

export type WithHeaders = z.infer<typeof withHeadersSchema>;
