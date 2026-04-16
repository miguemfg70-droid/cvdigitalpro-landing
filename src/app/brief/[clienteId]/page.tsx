import { use } from 'react';
import BriefClientContainer from '@/components/brief/BriefClientContainer';

type Props = {
  params: Promise<{ clienteId: string }>;
};

export default function BriefPage({ params }: Props) {
  const { clienteId } = use(params);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-indigo-500/30 flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Cuéntanos sobre ti</h1>
          <p className="text-neutral-400">
            Esta información nos ayudará a crear un CV de alto impacto. 
            El proceso toma unos 10 minutos y se guarda automáticamente.
          </p>
        </div>
        
        <BriefClientContainer clienteId={clienteId} />
      </div>
    </div>
  );
}
