import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";
import type { ZodType } from "zod";

export function zodResolver<TFieldValues extends FieldValues>(
  schema: ZodType<TFieldValues>,
): Resolver<TFieldValues> {
  return async (values) => {
    const result = await schema.safeParseAsync(values);

    if (result.success) {
      return {
        values: result.data,
        errors: {},
      };
    }

    const errors: FieldErrors<TFieldValues> = {};

    for (const issue of result.error.issues) {
      const path = String(issue.path[0] ?? "");
      if (!path || path in errors) {
        continue;
      }

      Object.assign(errors, {
        [path]: {
          type: issue.code,
          message: issue.message,
        },
      });
    }

    return {
      values: {},
      errors,
    };
  };
}
