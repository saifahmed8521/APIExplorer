"use client";

import { useEffect, useRef, useState } from "react";
import { X, Send, Clock, CheckCircle, XCircle, Copy, Check } from "lucide-react";
import { ApiItem } from "@/types/api.types";

interface TryApiPanelProps {
  api: ApiItem | null;
  onClose: () => void;
}

type Status = "idle" | "loading" | "success" | "error";

export default function TryApiPanel({ api, onClose }: TryApiPanelProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [response, setResponse] = useState<any>(null);
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Reset when API changes
  useEffect(() => {
    setStatus("idle");
    setResponse(null);
    setStatusCode(null);
    setElapsed(null);
  }, [api]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleSend = async () => {
    if (!api) return;
    setStatus("loading");
    setResponse(null);
    setStatusCode(null);
    setElapsed(null);

    try {
      const targetUrl = api.baseUrl || api.link;
      const res = await fetch(
        `/api/proxy?url=${encodeURIComponent(targetUrl)}`
      );
      const data = await res.json();

      if (data.error) {
        setStatus("error");
        setResponse({ error: data.error });
      } else {
        setStatus("success");
        setStatusCode(data.status);
        setElapsed(data.elapsed);
        setResponse(data.body);
      }
    } catch (err: any) {
      setStatus("error");
      setResponse({ error: err.message });
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(response, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isOpen = api !== null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div className="flex-1 pr-4">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600">
                GET
              </span>
              <h2 className="text-base font-semibold text-slate-900">
                {api?.name}
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 line-clamp-1">
              {api?.baseUrl || api?.link}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* API Info */}
        <div className="border-b border-slate-100 bg-slate-50 px-6 py-4">
          <p className="text-sm text-slate-600">{api?.description}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-white px-2.5 py-1 border border-slate-200 text-slate-600">
              Category: {api?.category}
            </span>
            <span className="rounded-full bg-white px-2.5 py-1 border border-slate-200 text-slate-600">
              Auth: {api?.auth}
            </span>
            <span className={`rounded-full px-2.5 py-1 border text-xs font-medium ${
              api?.https
                ? "bg-green-50 border-green-200 text-green-700"
                : "bg-red-50 border-red-200 text-red-700"
            }`}>
              HTTPS: {api?.https ? "Yes" : "No"}
            </span>
          </div>
        </div>

        {/* Endpoint */}
        <div className="border-b border-slate-100 px-6 py-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
            Endpoint
          </p>
          <div className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3">
            <span className="text-xs font-semibold text-blue-400">GET</span>
            <span className="flex-1 truncate text-xs font-mono text-slate-200">
              {api?.baseUrl || api?.link}
            </span>
          </div>
        </div>

        {/* Send Button */}
        <div className="border-b border-slate-100 px-6 py-4">
          <button
            onClick={handleSend}
            disabled={status === "loading"}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Sending…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Request
              </>
            )}
          </button>
        </div>

        {/* Response */}
        <div className="flex flex-1 flex-col overflow-hidden px-6 py-4">
          {status === "idle" && (
            <div className="flex flex-1 items-center justify-center text-center">
              <div>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                  <Send className="h-5 w-5 text-slate-400" />
                </div>
                <p className="text-sm font-medium text-slate-600">
                  Hit Send Request to see a live response
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  No setup, no API key needed
                </p>
              </div>
            </div>
          )}

          {(status === "success" || status === "error") && (
            <div className="flex flex-1 flex-col overflow-hidden">
              {/* Status bar */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {status === "success" ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  {statusCode && (
                    <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                      statusCode < 300
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {statusCode}
                    </span>
                  )}
                  {elapsed && (
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3 w-3" />
                      {elapsed}ms
                    </span>
                  )}
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-slate-500 transition hover:bg-slate-100"
                >
                  {copied ? (
                    <><Check className="h-3.5 w-3.5 text-green-500" /> Copied</>
                  ) : (
                    <><Copy className="h-3.5 w-3.5" /> Copy</>
                  )}
                </button>
              </div>

              {/* Response body */}
              <div className="flex-1 overflow-auto rounded-xl bg-slate-900 p-4">
                <pre className="text-xs leading-relaxed text-slate-200 whitespace-pre-wrap break-words">
                  {JSON.stringify(response, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}