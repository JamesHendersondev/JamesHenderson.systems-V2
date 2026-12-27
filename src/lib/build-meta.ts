import { z } from "zod";
import rawBuildMeta from "@/generated/build-meta.json";

export const BuildMetaSchema = z.object({
  gitShortSha: z.string().trim().min(1).max(40),
  builtAt: z.iso.datetime(),
  landingJsBytes: z.number().int().nonnegative().nullable(),
  isStub: z.boolean(),
  stack: z.array(
    z.object({
      name: z.string().min(1),
      version: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
  fonts: z.array(
    z.object({
      name: z.string().min(1),
      license: z.string().min(1),
    }),
  ),
});

export type BuildMeta = z.infer<typeof BuildMetaSchema>;

export const parseBuildMeta = (input: unknown): BuildMeta => BuildMetaSchema.parse(input);

export const getBuildMeta = (): BuildMeta => parseBuildMeta(rawBuildMeta);
