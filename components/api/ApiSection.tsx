import { ApiItem } from "@/types/api.types";
import ApiGrid from "@/components/api/ApiGrid";

interface ApiSectionProps {
  letter: string;
  apis: ApiItem[];
  onTryApi?: (api: ApiItem) => void;
}

export default function ApiSection({ letter, apis, onTryApi }: ApiSectionProps) {
  return (
    <section id={`section-${letter}`} className="scroll-mt-52">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-sm font-semibold text-slate-700">
          {letter}
        </div>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <ApiGrid apis={apis} onTryApi={onTryApi} />
    </section>
  );
}