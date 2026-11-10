import { AuthBrand } from "@/components/auth/AuthBrand";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { TextLink } from "@/components/ui/TextLink";

export default function SignUpPage() {
  return (
    <AuthScreen
      showBrand
      brand={<AuthBrand />}
      footer={
        <>
          Já tem uma conta? <TextLink href="/auth/signin">Logar</TextLink>
        </>
      }
    >
      <SignUpForm />
    </AuthScreen>
  );
}
