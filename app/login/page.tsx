import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const LoginPage = async () => {
  const { userId } = await auth();
  if (userId) {
    // Se o usuário já estiver autenticado, redirecionar para a página inicial
    redirect("/");
  }

  return (
    <div className="grid h-full grid-cols-2">
      {/* ESQUERDA */}
      <div className="flex flex-col h-full justify-center p-8 max-w[550px] mx-auto">
        <Image
          src="/logo.svg"
          width={173}
          height={39}
          alt="Finance IA"
          className="mb-8"
        />
        <h1 className="text-2xl font-bold mb-3">Bem-vindo(a)</h1>
        <p className="text-muted-foreground mt-4 mb-8">
          A Finance AI é uma plataforma de gestão financeira que utiliza
          inteligência artificial para ajudar você a controlar suas finanças
          pessoais. Facilita suas movivementações financeiras, oferece insights
          personalizados e ajuda você a alcançar seus objetivos financeiros.
        </p>
        <SignInButton>
          <Button variant="outline">
            <LogInIcon className="mr-2" /> Fazer login ou criar conta
          </Button>
        </SignInButton>
      </div>

      {/* DIREITA */}
      <div className="relative h-full w-full">
        <Image
          src="/login.png"
          alt="Login Image"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default LoginPage;
