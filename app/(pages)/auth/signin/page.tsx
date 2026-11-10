import { AuthBrand } from "@/components/auth/AuthBrand";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { SignInForm } from "@/components/auth/SignInForm";
import { TextLink } from "@/components/ui/TextLink";

export default function SignInPage() {
  return (
    <AuthScreen
      showBrand
      brand={<AuthBrand />}
      footer={
        <>
          Não tem uma conta? <TextLink href="/auth/signup">Criar uma conta</TextLink>
        </>
      }
    >
      <SignInForm />
    </AuthScreen>
  );
}
