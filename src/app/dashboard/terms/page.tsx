
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Termos de Uso e Política de Privacidade</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Visão Geral</CardTitle>
          <CardDescription>
            Leia atentamente nossos termos e políticas para entender seus direitos e responsabilidades ao usar este sistema.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-semibold">Termos de Uso</AccordionTrigger>
              <AccordionContent className="space-y-4 text-muted-foreground">
                <p>
                  Bem-vindo à Agenda de Contatos da Unimed. Ao acessar e usar este sistema, você concorda em cumprir os seguintes termos e condições.
                </p>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">1. Uso Aceitável</h3>
                  <p>
                    Você concorda em usar o sistema apenas para fins legítimos e profissionais, relacionados às suas atividades na Unimed. É proibido usar o sistema para qualquer finalidade ilegal ou não autorizada.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">2. Acurácia das Informações</h3>
                  <p>
                    As informações de contato são gerenciadas pela equipe de Tecnologia da Informação. Embora nos esforcemos para manter os dados atualizados, não garantimos a precisão absoluta de todas as informações. Contate o suporte em caso de inconsistências.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">3. Responsabilidade do Usuário</h3>
                  <p>
                    Você é responsável por manter a confidencialidade de suas credenciais de acesso. Qualquer atividade realizada através da sua conta é de sua responsabilidade.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-semibold">Política de Privacidade (LGPD)</AccordionTrigger>
              <AccordionContent className="space-y-4 text-muted-foreground">
                 <p>
                  A sua privacidade é importante para nós. Esta política descreve como coletamos, usamos e protegemos suas informações em conformidade com a Lei Geral de Proteção de Dados (LGPD).
                </p>
                 <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">1. Coleta de Dados</h3>
                  <p>
                    Coletamos apenas as informações estritamente necessárias para o funcionamento do sistema, como nome, setor, ramal e telefone corporativo. Dados pessoais sensíveis não são armazenados.
                  </p>
                </div>
                 <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">2. Uso dos Dados</h3>
                  <p>
                    As informações coletadas são usadas exclusivamente para facilitar a comunicação interna e o acesso aos contatos profissionais dentro da Unimed. Seus dados não serão compartilhados com terceiros sem o seu consentimento explícito.
                  </p>
                </div>
                 <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">3. Segurança dos Dados</h3>
                  <p>
                    Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados contra acesso não autorizado, alteração, divulgação ou destruição.
                  </p>
                </div>
                 <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">4. Seus Direitos</h3>
                  <p>
                    Como titular dos dados, você tem o direito de solicitar o acesso, a correção ou a exclusão de suas informações. Para exercer seus direitos, entre em contato com o departamento de Tecnologia da Informação.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
