import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function PUT(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { orderedIds } = await request.json();

  if (!Array.isArray(orderedIds)) {
    return NextResponse.json({ error: "orderedIds must be an array" }, { status: 400 });
  }

  // Update sort_order for each media item
  const updates = orderedIds.map((id: string, index: number) =>
    supabase
      .from("product_media")
      .update({ sort_order: index })
      .eq("id", id)
  );

  await Promise.all(updates);

  return NextResponse.json({ success: true });
}
