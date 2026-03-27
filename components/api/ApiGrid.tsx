import { ApiItem } from "@/types/api.types";
import ApiCard from "@/components/api/ApiCard";

interface ApiGridProps {
apis: ApiItem[];
onTryApi?: (api: ApiItem) => void;
}

export default function ApiGrid({ apis, onTryApi }: ApiGridProps) {
if (!apis || apis.length === 0) {
return ( <div className="text-center text-sm text-slate-500">
No APIs available </div>
);
}

return ( <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
{apis.map((api) => (
<ApiCard
key={api.id || (api as any)._id} // ✅ handles MongoDB
api={api}
onTryApi={onTryApi}
/>
))} </div>
);
}
