type FormAlertProps = {
  message?: string;
  tone?: "error" | "success";
};

export function FormAlert({ message, tone = "error" }: FormAlertProps) {
  if (!message) {
    return null;
  }

  const classes =
    tone === "success"
      ? "bg-emerald-500/10 text-emerald-300"
      : "bg-red-500/10 text-red-300";

  return (
    <p className={`rounded-xl px-4 py-3 text-sm ${classes}`} role="alert">
      {message}
    </p>
  );
}
