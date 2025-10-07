
'use client';

import * as React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import Image from "next/image";
import { MapPin, AlertTriangle } from "lucide-react";
import { useFormStore } from '@/hooks/useFormStore';
import { UpdateProfileForm } from '@/components/UpdateProfileForm';
import { Button } from '@/components/ui/button';

const units = [
  { 
    id: 'sede', 
    name: "SEDE | Shopping Pátio Pinda", 
    address: "Rua Alcides Ramos Nogueira, 650",
    neighborhood: "Mombaça",
    city: "Pindamonhangaba - SP",
    cep: "12420-010",
    description: "Nossa Sede administrativa, localizada no coração do Shopping Pátio Pinda, oferece um ambiente moderno e acessível para todos os nossos cooperados e clientes.",
    href: "#", 
    imgSrc: "/sede.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1837.0287119067573!2d-45.480166199650036!3d-22.948112204162822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ccf07b3dac53c1%3A0xc53ec5999c302114!2sR.%20Alcides%20Ramos%20Nogueira%2C%20650%20-%20Nossa%20Sra.%20do%20Perpetuo%20Socorro%2C%20Pindamonhangaba%20-%20SP%2C%2012421-681!5e0!3m2!1spt-BR!2sbr!4v1759499769933!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'lab_centro', 
    name: "LABORATÓRIO | Unidade Centro", 
    address: "Rua Dr. Gregório Costa, 75",
    neighborhood: "Centro",
    city: "Pindamonhangaba - SP",
    cep: "12400-430",
    description: "Localizado no centro da cidade, nosso laboratório oferece uma vasta gama de exames com a mais alta tecnologia e uma equipe especializada para um atendimento rápido e preciso.",
    href: "#", 
    imgSrc: "/lab_centro.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.921382495642!2d-45.45942208857434!3d-22.91632767915336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc61c8f0293151%3A0xb8d9e2e6f4a56b6b!2sR.%20Dr.%20Greg%C3%B3rio%20Costa%2C%2075%20-%20Centro%2C%20Pindamonhangaba%20-%20SP%2C%2012400-430!5e0!3m2!1spt-BR!2sbr!4v1700684242686!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'lab_hospital', 
    name: "LABORATÓRIO | Hospital 10 de Julho", 
    address: "Av. Aristides Joaquim de Oliveira, 115",
    neighborhood: "Socorro",
    city: "Pindamonhangaba - SP",
    cep: "12421-760",
    description: "Anexo ao Hospital 10 de Julho, este laboratório oferece suporte completo a pacientes internados e ao público externo, com a agilidade que um ambiente hospitalar exige.",
    href: "#", 
    imgSrc: "/lab_hosp.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.093335720634!2d-45.47194882491059!3d-22.946789479226933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ccf07354286ba7%3A0x79747bdbc4802f2e!2sHospital%2010%20de%20Julho%20de%20Pindamonhangaba!5e0!3m2!1spt-BR!2sbr!4v1759499866368!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'hospital', 
    name: "HOSPITAL 10 DE JULHO | Unimed", 
    address: "Av. Aristides Joaquim de Oliveira, 115",
    neighborhood: "Socorro",
    city: "Pindamonhangaba - SP",
    cep: "12421-760",
    description: "Referência em saúde na região, o Hospital 10 de Julho conta com infraestrutura completa, corpo clínico renomado e atendimento humanizado em diversas especialidades.",
    href: "#", 
    imgSrc: "/hosp.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.093335720634!2d-45.47194882491059!3d-22.946789479226933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ccf07354286ba7%3A0x79747bdbc4802f2e!2sHospital%2010%20de%20Julho%20de%20Pindamonhangaba!5e0!3m2!1spt-BR!2sbr!4v1759499866368!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'cem', 
    name: "CEM | Centro de Especialidades Médicas", 
    address: "R. Bulgária, 767",
    neighborhood: "Res. Pasin",
    city: "Pindamonhangaba - SP",
    cep: "12444-240",
    description: "O Centro de Especialidades Médicas reúne consultórios modernos para oferecer um atendimento integrado e especializado em diversas áreas da medicina.",
    href: "#", 
    imgSrc: "/100.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.484251786523!2d-45.39401778857186!3d-23.00647897908552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc40465c024535%3A0x34d5a863d0b95764!2sR.%20Bulg%C3%A1ria%2C%20767%20-%20Res.%20Pasin%2C%20Pindamonhangaba%20-%20SP%2C%2012444-240!5e0!3m2!1spt-BR!2sbr!4v1700684443196!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'sou', 
    name: "SOU | Saúde Ocupacional Unimed", 
    address: "R. Major José dos Santos Moreira, 749",
    neighborhood: "São Benedito",
    city: "Pindamonhangaba - SP",
    cep: "12402-020",
    description: "Focada na saúde do trabalhador, a SOU oferece um portfólio completo de serviços em medicina e segurança do trabalho para empresas da região.",
    href: "#", 
    imgSrc: "/sou.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.872477312384!2d-45.46197178857434!3d-22.9181150791518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc61de9380922f%3A0x5a1f81f1b2067a9d!2sR.%20Maj.%20Jos%C3%A9%20dos%20Santos%20Moreira%2C%20749%20-%20S%C3%A3o%20Benedito%2C%20Pindamonhangaba%20-%20SP%2C%2012402-020!5e0!3m2!1spt-BR!2sbr!4v1700684501258!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'farmacia', 
    name: "FARMÁCIA | Unimed", 
    address: "Av. Nossa Sra. do Bom Sucesso, 914",
    neighborhood: "São Benedito",
    city: "Pindamonhangaba - SP",
    cep: "12420-010",
    description: "Nossa farmácia oferece medicamentos e produtos de perfumaria com preços competitivos e o padrão de qualidade Unimed, com descontos especiais para cooperados.",
    href: "#", 
    imgSrc: "/farma.png",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.62137976936!2d-45.45100068857404!3d-22.927237079145025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc61c565153289%3A0x6b19a9e3381a8047!2sAv.%20Nossa%20Sra.%20do%20Bom%20Sucesso%2C%20914%20-%20S%C3%A3o%20Benedito%2C%20Pindamonhangaba%20-%20SP%2C%2012420-010!5e0!3m2!1spt-BR!2sbr!4v1700684542289!5m2!1spt-BR!2sbr"
  },
  { 
    id: 'outras', 
    name: "OUTRAS UNIDADES", 
    address: "Outros Ramais",
    neighborhood: "",
    city: "",
    cep: "",
    description: "Explore outros ramais e unidades da nossa rede de atendimento, garantindo acesso facilitado a todos os nossos serviços.",
    href: "#", 
    imgSrc: "/3.png",
    mapSrc: ""
  },
];

const UpdateFormPopup = () => {
  const { isUpdateFormActive } = useFormStore();
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const hasBeenShown = localStorage.getItem('updateFormShown');
    if (isUpdateFormActive && hasBeenShown !== 'true') {
      setIsOpen(true);
    }
  }, [isUpdateFormActive]);

  const handleClose = () => {
    localStorage.setItem('updateFormShown', 'true');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="text-amber-500" />
            Aviso Importante
          </DialogTitle>
          <DialogDescription>
            Por favor, preencha o formulário para manter suas informações cadastrais atualizadas.
          </DialogDescription>
        </DialogHeader>
        <UpdateProfileForm onFormSubmit={handleClose} />
      </DialogContent>
    </Dialog>
  );
};

export default function DashboardPage() {
  return (
    <div className="flex-1">
      <UpdateFormPopup />
      <div className="flex items-center gap-2 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-primary">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
        <h1 className="text-2xl font-bold text-primary">Início</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {units.map((unit) => {
          const nameParts = unit.name.split(' | ');
          return (
            <Dialog key={unit.id}>
              <Card className="bg-primary text-primary-foreground overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <CardContent className="p-2 flex-shrink-0">
                  <div className="aspect-video relative w-full">
                    <Image
                      src={unit.imgSrc}
                      alt={unit.name}
                      fill
                      className="rounded-lg object-cover"
                    />
                  </div>
                   <div className="mt-2 px-1 pb-1">
                    <p className="font-semibold text-sm leading-tight">{nameParts[0]}</p>
                    {nameParts[1] && <p className="text-xs font-normal text-primary-foreground/80 leading-tight">{nameParts[1]}</p>}
                  </div>
                </CardContent>
                <DialogTrigger asChild>
                  <div className="bg-primary/80 mt-auto py-3 px-4 text-center text-sm w-full cursor-pointer hover:bg-primary/90 transition-colors">
                    {unit.mapSrc ? (
                      <div className="flex items-center justify-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>Ver no Mapa</span>
                      </div>
                    ) : (
                      <span className="opacity-50">{unit.address}</span>
                    )}
                  </div>
                </DialogTrigger>
              </Card>

              {unit.mapSrc && (
                <DialogContent className="max-w-4xl p-0">
                  <DialogHeader className="p-6 pb-0">
                    <DialogTitle>{unit.name}</DialogTitle>
                  </DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                    <div className="flex flex-col gap-4">
                        <div className="relative w-full h-56 rounded-lg overflow-hidden">
                          <Image
                            src={unit.imgSrc}
                            alt={unit.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">Sobre o Local</h3>
                          <p className="text-sm text-muted-foreground">{unit.description}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold">Endereço</h3>
                        <p className="text-muted-foreground">
                          {unit.address}, {unit.neighborhood}<br/>
                          {unit.city} - {unit.cep}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Localização</h3>
                        <div className="aspect-video w-full rounded-lg overflow-hidden border">
                            <iframe
                              src={unit.mapSrc}
                              width="100%"
                              height="100%"
                              style={{ border: 0 }}
                              allowFullScreen={false}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              )}
            </Dialog>
          );
        })}
      </div>
    </div>
  );
}
