// ==================================================
// 1. REQUEST BODY VALIDATION MIDDLEWARE
//    Checks req.body against a Zod schema before the controller runs
// ==================================================
export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    // Replace req.body with the validated & trimmed data
    req.body = result.data;
    next();
  };
}
