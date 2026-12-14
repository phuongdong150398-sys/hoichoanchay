import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { getStaffSession, hasAnyRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { writeAuditLog } from "@/lib/audit/log";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
]);
const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const BUCKET_NAME = "event-media";

export async function POST(request: NextRequest) {
  try {
    const session = await getStaffSession();
    if (!session || !hasAnyRole(session.roles, ["admin", "content_editor"])) {
      return NextResponse.json(
        { error: "Không có quyền tải ảnh lên." },
        { status: 403 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "Chưa cấu hình SUPABASE_SERVICE_ROLE_KEY." },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Vui lòng chọn tệp ảnh hợp lệ." },
        { status: 400 }
      );
    }

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Chỉ chấp nhận định dạng JPG, PNG, WEBP, AVIF hoặc SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Dung lượng ảnh tối đa là 5MB." },
        { status: 400 }
      );
    }

    // Ensure storage bucket exists and is public
    const { data: buckets } = await admin.storage.listBuckets();
    const exists = buckets?.some((b) => b.name === BUCKET_NAME);
    if (!exists) {
      await admin.storage.createBucket(BUCKET_NAME, {
        public: true,
        fileSizeLimit: MAX_BYTES,
      });
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeExt = ext.replace(/[^a-z0-9]/g, "") || "jpg";
    const storagePath = `uploads/${Date.now()}-${randomBytes(4).toString("hex")}.${safeExt}`;

    const arrayBuffer = await file.arrayBuffer();
    const { error: uploadErr } = await admin.storage
      .from(BUCKET_NAME)
      .upload(storagePath, Buffer.from(arrayBuffer), {
        contentType: file.type,
        upsert: false,
      });

    if (uploadErr) {
      return NextResponse.json(
        { error: `Lỗi tải lên Storage: ${uploadErr.message}` },
        { status: 500 }
      );
    }

    const { data: urlData } = admin.storage
      .from(BUCKET_NAME)
      .getPublicUrl(storagePath);

    const title = String(formData.get("title") ?? file.name).trim();
    const altText = String(formData.get("altText") ?? title).trim();
    const category = String(formData.get("category") ?? "Sự kiện").trim();
    const addToGallery = formData.get("addToGallery") === "true";
    const isRealEventPhoto = formData.get("isRealEventPhoto") === "true";

    const { data: asset, error: dbErr } = await admin
      .from("media_assets")
      .insert({
        storage_path: storagePath,
        public_url: urlData.publicUrl,
        alt_text: altText,
        mime_type: file.type,
        size_bytes: file.size,
        uploaded_by: session.userId,
      })
      .select("*")
      .single();

    if (dbErr || !asset) {
      return NextResponse.json(
        { error: "Đã tải file nhưng lỗi lưu metadata media_assets." },
        { status: 500 }
      );
    }

    if (addToGallery) {
      await admin.from("gallery").insert({
        media_id: asset.id,
        title,
        caption: altText,
        category,
        is_real_event_photo: isRealEventPhoto,
        is_published: true,
        sort_order: 0,
      });
    }

    await writeAuditLog({
      actorId: session.userId,
      action: "upload_media_asset",
      entityType: "media_assets",
      entityId: asset.id,
      newData: { storage_path: storagePath, addToGallery, isRealEventPhoto },
    });

    return NextResponse.json({ ok: true, asset }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu tải ảnh." },
      { status: 500 }
    );
  }
}
