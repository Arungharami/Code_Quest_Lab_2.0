import { Byte } from "@/components/brand/Byte";

export default function Loading() {
  return (
    <div className="flex flex-col items-center py-24" role="status">
      <Byte size={90} expression="thinking" title="" className="animate-float" />
      <p className="mt-4 text-muted">Loading the lab…</p>
    </div>
  );
}
