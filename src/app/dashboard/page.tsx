
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Início</h1>
      <Card>
        <CardHeader>
          <CardTitle>Bem-vindo ao Painel de Controle</CardTitle>
          <CardDescription>
            Use o menu lateral para navegar entre as funcionalidades.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Aqui você pode gerenciar seus contatos e usuários.</p>
        </CardContent>
      </Card>
    </div>
  );
}
