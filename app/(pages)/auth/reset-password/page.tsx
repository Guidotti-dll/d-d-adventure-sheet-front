import { Suspense } from "react";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { TextLink } from "@/components/ui/TextLink";

export default function ResetPasswordPage() {
  return (
    <AuthScreen
      footer={
        <>
          Lembrou de tudo?{" "}
          <TextLink href="/auth/signin">Voltar para o login</TextLink>
        </>
      }
    >
      <Suspense fallback={<p className="text-sm text-slate-300">Carregando...</p>}>
        <ResetPasswordForm />
      </Suspense>
    </AuthScreen>
  );
}
