"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { quoteSchema, type QuoteInput } from "@/lib/validations";
import { createQuote } from "@/app/actions/quotes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUploadZone } from "@/components/upload/file-upload-zone";
import { toast } from "@/hooks/use-toast";

const MATERIALS = ["PLA","ABS","PETG","TPU","ASA","NYLON","RESIN_STANDARD","RESIN_ABS_LIKE","CARBON_FIBER","METAL_PLA"];
const FINISHES = ["raw","sanded","primed","painted","polished"];

export function QuoteForm() {
  const router = useRouter();
  const [fileId, setFileId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { material: "PLA", finish: "raw", quantity: 1 },
  });

  const onSubmit = async (data: QuoteInput) => {
    setLoading(true);
    try {
      const result = await createQuote({ ...data, fileId: fileId ?? undefined });
      if (result.error) {
        toast({ title: "Error", description: result.error, variant: "destructive" });
      } else {
        toast({ title: "Quote Submitted!", description: "We'll review and respond within 24 hours." });
        router.push("/dashboard");
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* File Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upload Your 3D File</CardTitle>
        </CardHeader>
        <CardContent>
          <FileUploadZone onUploadComplete={(id) => setFileId(id)} />
        </CardContent>
      </Card>

      {/* Print Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Print Settings</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Material *</label>
            <select {...register("material")}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              {MATERIALS.map(m => <option key={m} value={m}>{m.replace("_", " ")}</option>)}
            </select>
            {errors.material && <p className="text-destructive text-xs mt-1">{errors.material.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Finish</label>
            <select {...register("finish")}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm capitalize">
              {FINISHES.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Quantity *</label>
            <input {...register("quantity")} type="number" min={1} max={1000}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
            {errors.quantity && <p className="text-destructive text-xs mt-1">{errors.quantity.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Color (optional)</label>
            <input {...register("color")} type="text" placeholder="e.g. Black, #FF5733"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-1 block">Notes (optional)</label>
            <textarea {...register("notes")} rows={3} placeholder="Special requirements, tolerances, assembly notes..."
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none" />
          </div>
        </CardContent>
      </Card>

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? "Submitting..." : "Submit Quote Request"}
      </Button>
    </form>
  );
}
