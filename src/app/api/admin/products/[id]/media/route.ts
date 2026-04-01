import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: productId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await request.formData();
  const file = formData.get("file") as File;
  const mediaType = (formData.get("type") as string) || "image";
  const altText = formData.get("alt_text") as string | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const ext = file.name.split(".").pop();
  const fileName = `${productId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const bucket = mediaType === "video" ? "product-videos" : "product-images";

  const arrayBuffer = await file.arrayBuffer();
  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(fileName, Buffer.from(arrayBuffer), {
      contentType: file.type,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(fileName);

  // Get max sort_order for this product
  const { data: existingMedia } = await supabase
    .from("product_media")
    .select("sort_order")
    .eq("product_id", productId)
    .order("sort_order", { ascending: false })
    .limit(1);

  const nextOrder = existingMedia && existingMedia.length > 0
    ? existingMedia[0].sort_order + 1
    : 0;

  // Check if this is the first media item (make it primary)
  const { count } = await supabase
    .from("product_media")
    .select("id", { count: "exact", head: true })
    .eq("product_id", productId);

  const { data: mediaRow, error: insertError } = await supabase
    .from("product_media")
    .insert({
      product_id: productId,
      url: publicUrl,
      type: mediaType,
      alt_text: altText,
      sort_order: nextOrder,
      is_primary: (count ?? 0) === 0,
    })
    .select()
    .single();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json(mediaRow, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { mediaId } = await request.json();

  // Get the media record to find the storage path
  const { data: media } = await supabase
    .from("product_media")
    .select("*")
    .eq("id", mediaId)
    .single();

  if (!media) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  // Delete from storage
  const bucket = media.type === "video" ? "product-videos" : "product-images";
  const urlParts = media.url.split(`/storage/v1/object/public/${bucket}/`);
  if (urlParts[1]) {
    await supabase.storage.from(bucket).remove([urlParts[1]]);
  }

  // Delete from database
  const { error } = await supabase
    .from("product_media")
    .delete()
    .eq("id", mediaId);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // If deleted was primary, make the first remaining one primary
  if (media.is_primary) {
    const { data: remaining } = await supabase
      .from("product_media")
      .select("id")
      .eq("product_id", media.product_id)
      .order("sort_order")
      .limit(1);

    if (remaining && remaining.length > 0) {
      await supabase
        .from("product_media")
        .update({ is_primary: true })
        .eq("id", remaining[0].id);
    }
  }

  return NextResponse.json({ success: true });
}
