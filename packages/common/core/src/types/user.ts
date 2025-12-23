import z from "zod";

const withUserIdSchema = z.object({
  userId: z.string(),
});

export type WithUserId = z.infer<typeof withUserIdSchema>;
