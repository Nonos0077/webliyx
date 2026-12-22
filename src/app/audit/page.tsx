import type { Metadata } from "next";
import { AuditForm } from "@/components/AuditForm";
import { readParam, type RawParams } from "@/lib/form";

export const metadata: Metadata = { title: "Nouvel audit – AuditCEO" };

export default async function AuditPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const params = await searchParams;
  return (
    <AuditForm
      initial={{
        ceoName: readParam(params, "ceoName"),
        companyName: readParam(params, "companyName"),
      }}
    />
  );
}
