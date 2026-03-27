"use client";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { ApiItem } from "@/types/api.types";
import { ArrowUpRight, Braces, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface ApiCardProps {
  api: ApiItem;
  onTryApi?: (api: ApiItem) => void;
}

export default function ApiCard({ api, onTryApi }: ApiCardProps) {
  const isTestable = api.auth === "No" || api.auth === "no";

  return (
    <Card className="flex h-full flex-col p-5 transition-all duration-200 hover:shadow-md">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">
            {api.name || "Unnamed API"}
          </h3>
          <div className="mt-2">
            <Badge variant="primary">{api.category || "General"}</Badge>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-2 text-slate-500">
          <Braces className="h-4 w-4" />
        </div>
      </div>

      {/* Description */}
      <p className="line-clamp-2 min-h-[3rem] text-sm leading-6 text-slate-600">
        {api.description || "No description available"}
      </p>

      {/* Meta Info */}
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant="muted">
          <Lock className="mr-1 h-3.5 w-3.5" />
          Auth: {api.auth || "Unknown"}
        </Badge>

        <Badge variant={api.https ? "success" : "default"}>
          <ShieldCheck className="mr-1 h-3.5 w-3.5" />
          HTTPS: {api.https ? "Yes" : "No"}
        </Badge>
      </div>

      {/* Actions */}
      <div className="mt-auto flex items-center gap-3 pt-5">
        <Button
          onClick={() => isTestable ? onTryApi?.(api) : null}
          disabled={!isTestable}
          className="flex-1 disabled:cursor-not-allowed disabled:opacity-40"
          title={!isTestable ? "Requires API key — cannot test here" : "Try this API live"}
        >
          Try API
        </Button>

        <Link
          href={api.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          View
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  );
}