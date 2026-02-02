import { notFound } from "next/navigation";
import { Suspense } from "react";
import { viewsRegistry, type ViewId } from "@/views";

const MOBILE_WIDTH = 390;

type Props = { params: Promise<{ viewId: string }> };

export default async function ViewPage({ params }: Props) {
  const { viewId } = await params;
  const View = viewsRegistry[viewId as ViewId];

  if (!View) {
    notFound();
  }

  return (
    <div
      className="mx-auto min-h-dvh w-full bg-background"
      style={{ maxWidth: MOBILE_WIDTH }}
    >
      <Suspense fallback={<div className="p-6">Memuat...</div>}>
        <View />
      </Suspense>
    </div>
  );
}

export function generateStaticParams() {
  return Object.keys(viewsRegistry).map((viewId) => ({ viewId }));
}
