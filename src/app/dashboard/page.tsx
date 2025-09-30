
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { placeholderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";

const units = [
  { id: 'sede', name: "SEDE | Shopping Pátio Pinda", address: "Rua Alcides Ramos Nogueira, 650 Mombaça", href: "#" },
  { id: 'lab_centro', name: "LABORATÓRIO | Unidade Centro", address: "Rua Dr. Gregorio Costa, 75 - Centro", href: "#" },
  { id: 'lab_hospital', name: "LABORATÓRIO | Hospital 10 de Julho", address: "Av. Aristides Joaquim de Oliveira, 115 - Socorro", href: "#" },
  { id: 'hospital', name: "HOSPITAL 10 DE JULHO | Unimed", address: "Av. Aristides Joaquim de Oliveira, 115 - Socorro", href: "#" },
  { id: 'cem', name: "CEM | Centro de Especialidades Médicas", address: "R. Bulgária, 767 - Res. Pasin", href: "#" },
  { id: 'sou', name: "SOU | Saúde Ocupacional Unimed", address: "R. Major José dos Santos Moreira, 749 - São Benedito", href: "#" },
  { id: 'farmacia', name: "FARMÁCIA | Unimed", address: "Av. Nossa Sra. do Bom Sucesso, 914 - São Benedito", href: "#" },
  { id: 'outras', name: "OUTRAS UNIDADES", address: "Outros Ramais", href: "#" },
];

export default function DashboardPage() {
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-primary">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
        <h1 className="text-2xl font-bold text-primary">Início</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {units.map((unit) => {
          const imageData = placeholderImages.find(img => img.id === unit.id);
          return (
            <Card key={unit.id} className="bg-primary text-primary-foreground overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <Link href={unit.href} className="flex flex-col h-full">
                {imageData && (
                  <CardContent className="p-4 flex-shrink-0">
                    <div className="aspect-video relative w-full">
                       <Image 
                        src={imageData.imageUrl} 
                        alt={unit.name} 
                        fill
                        className="rounded-lg object-cover"
                        data-ai-hint={imageData.imageHint}
                      />
                    </div>
                    <p className="mt-4 font-semibold">{unit.name}</p>
                  </CardContent>
                )}
                <CardFooter className="bg-primary/80 mt-auto py-3 px-4 text-center text-sm w-full">
                  {unit.address}
                </CardFooter>
              </Link>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
