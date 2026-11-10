import { AuthScreen } from "@/components/auth/AuthScreen";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { TextLink } from "@/components/ui/TextLink";

export default function ForgotPasswordPage() {
  return (
    <AuthScreen
      footer={
        <>
          Lembrou de tudo?{" "}
          <TextLink href="/auth/signin">Voltar para o login</TextLink>
        </>
      }
    >
      <ForgotPasswordForm />
    </AuthScreen>
  );
}
