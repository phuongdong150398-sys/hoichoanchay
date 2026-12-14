"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import {
  Plus,
  Download,
  Upload,
  Check,
  X,
  Eye,
  ArrowUpDown,
} from "lucide-react";
import {
  bulkUpdateRegistrationsAction,
  createManualRegistrationAction,
  importRegistrationsAction,
} from "@/features/admin/registration-actions";
import { useAdminToast } from "@/components/admin/AdminToast";

export interface RegistrationRow {
  id: string;
  registration_code: string;
  full_name: string;
  phone: string;
  email: string | null;
  registration_type_code: string;
  attendee_count: number;
  status: string;
  created_at: string;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-900 border-amber-300",
  confirmed: "bg-green-100 text-green-900 border-green-300",
  rejected: "bg-red-100 text-red-900 border-red-300",
  cancelled: "bg-gray-100 text-gray-800 border-gray-300",
  waitlisted: "bg-blue-100 text-blue-900 border-blue-300",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  rejected: "Từ chối",
  cancelled: "Đã hủy",
  waitlisted: "Danh sách chờ",
};

export function RegistrationsTableClient({
  rows,
  types,
}: {
  rows: RegistrationRow[];
  types: Array<{ code: string; name: string }>;
}) {
  const { showToast } = useAdminToast();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [csvPreview, setCsvPreview] = useState<
    Array<{
      fullName: string;
      phone: string;
      email: string;
      registrationTypeCode: string;
      valid: boolean;
    }>
  >([]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedList = useMemo(
    () => Object.entries(selectedIds).filter(([, v]) => v).map(([k]) => k),
    [selectedIds]
  );

  const columns = useMemo<ColumnDef<RegistrationRow>[]>(
    () => [
      {
        id: "select",
        header: () => (
          <input
            type="checkbox"
            aria-label="Chọn tất cả"
            checked={rows.length > 0 && selectedList.length === rows.length}
            onChange={(e) => {
              if (e.target.checked) {
                const all: Record<string, boolean> = {};
                rows.forEach((r) => {
                  all[r.id] = true;
                });
                setSelectedIds(all);
              } else {
                setSelectedIds({});
              }
            }}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            aria-label={`Chọn ${row.original.registration_code}`}
            checked={Boolean(selectedIds[row.original.id])}
            onChange={() => toggleSelect(row.original.id)}
          />
        ),
      },
      {
        accessorKey: "registration_code",
        header: "Mã đăng ký",
        cell: ({ row }) => (
          <span className="font-mono text-xs font-semibold text-forest">
            {row.original.registration_code}
          </span>
        ),
      },
      {
        accessorKey: "full_name",
        header: ({ column }) => (
          <button
            type="button"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold uppercase"
          >
            Họ tên
            <ArrowUpDown className="h-3 w-3" />
          </button>
        ),
        cell: ({ row }) => (
          <div>
            <p className="font-medium text-ink">{row.original.full_name}</p>
            <p className="text-xs text-muted">
              {row.original.phone}
              {row.original.email ? ` • ${row.original.email}` : ""}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "registration_type_code",
        header: "Loại đăng ký",
        cell: ({ row }) => (
          <span className="text-xs font-semibold uppercase text-forest">
            {row.original.registration_type_code}
          </span>
        ),
      },
      {
        accessorKey: "attendee_count",
        header: "SL",
      },
      {
        accessorKey: "status",
        header: "Trạng thái",
        cell: ({ row }) => (
          <span
            className={`inline-block border px-2 py-0.5 text-[11px] font-semibold ${
              STATUS_BADGE[row.original.status] ?? ""
            }`}
          >
            {STATUS_LABEL[row.original.status] ?? row.original.status}
          </span>
        ),
      },
      {
        accessorKey: "created_at",
        header: "Ngày đăng ký",
        cell: ({ row }) => (
          <span className="text-xs text-muted">
            {new Date(row.original.created_at).toLocaleDateString("vi-VN", {
              timeZone: "Asia/Ho_Chi_Minh",
            })}
          </span>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <Link
            href={`/admin/registrations/${row.original.id}`}
            className="inline-flex items-center gap-1 border border-forest/20 px-2.5 py-1 text-xs font-semibold text-forest hover:bg-forest hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
            Chi tiết
          </Link>
        ),
      },
    ],
    [rows, selectedIds, selectedList.length]
  );

  const table = useReactTable({
    data: rows,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const handleBulk = async (status: "confirmed" | "rejected" | "cancelled") => {
    if (selectedList.length === 0) return;
    const confirmed = window.confirm(
      `Xác nhận chuyển ${selectedList.length} hồ sơ sang trạng thái "${STATUS_LABEL[status]}"?`
    );
    if (!confirmed) return;

    await bulkUpdateRegistrationsAction(selectedList, status);
    setSelectedIds({});
    showToast(`Đã cập nhật ${selectedList.length} hồ sơ.`, "success");
  };

  const handleCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed = lines.slice(1).map((line) => {
      const [fullName = "", phone = "", email = "", type = "visitor"] = line
        .split(",")
        .map((c) => c.trim());
      const valid = fullName.length >= 2 && phone.length >= 8;
      return {
        fullName,
        phone,
        email,
        registrationTypeCode: type || "visitor",
        valid,
      };
    });
    setCsvPreview(parsed);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            <Plus className="h-3.5 w-3.5" />
            Thêm thủ công
          </button>
          <button
            type="button"
            onClick={() => setShowImportModal(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-forest/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-beige"
          >
            <Upload className="h-3.5 w-3.5" />
            Nhập CSV
          </button>
          <Link
            href="/api/admin/export?type=registrations"
            className="inline-flex items-center gap-1.5 border border-forest/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-beige"
          >
            <Download className="h-3.5 w-3.5" />
            Xuất Excel
          </Link>
        </div>

        {selectedList.length > 0 && (
          <div className="flex items-center gap-2 border border-gold bg-gold/15 px-3 py-1.5 text-xs">
            <span className="font-semibold">
              Đã chọn {selectedList.length} hồ sơ:
            </span>
            <button
              type="button"
              onClick={() => void handleBulk("confirmed")}
              className="inline-flex cursor-pointer items-center gap-1 bg-forest px-2.5 py-1 text-white"
            >
              <Check className="h-3 w-3" />
              Xác nhận
            </button>
            <button
              type="button"
              onClick={() => void handleBulk("rejected")}
              className="inline-flex cursor-pointer items-center gap-1 bg-red-700 px-2.5 py-1 text-white"
            >
              <X className="h-3 w-3" />
              Từ chối
            </button>
          </div>
        )}
      </div>

      {/* TanStack Table */}
      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-forest/10">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-xs text-muted"
                >
                  Chưa có hồ sơ đăng ký nào khớp bộ lọc.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-ivory/50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3.5">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Manual Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg border border-forest/20 bg-white p-6 text-ink">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-xl font-semibold">
                Thêm hồ sơ đăng ký thủ công
              </h2>
              <button type="button" onClick={() => setShowAddModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <form
              action={async (fd) => {
                await createManualRegistrationAction(fd);
                setShowAddModal(false);
                showToast("Đã thêm hồ sơ đăng ký.", "success");
              }}
              className="mt-4 space-y-4 text-sm"
            >
              <div>
                <label className="block text-xs font-semibold uppercase">
                  Họ và tên *
                </label>
                <input
                  name="fullName"
                  required
                  className="mt-1 w-full border border-forest/20 px-3 py-2"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Số điện thoại *
                  </label>
                  <input
                    name="phone"
                    required
                    className="mt-1 w-full border border-forest/20 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    className="mt-1 w-full border border-forest/20 px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Loại đăng ký
                  </label>
                  <select
                    name="registrationTypeCode"
                    className="mt-1 w-full border border-forest/20 px-3 py-2"
                  >
                    {types.map((t) => (
                      <option key={t.code} value={t.code}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase">
                    Số lượng người
                  </label>
                  <input
                    name="attendeeCount"
                    type="number"
                    min={1}
                    defaultValue={1}
                    className="mt-1 w-full border border-forest/20 px-3 py-2"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              >
                Lưu & Phát hành vé (nếu xác nhận)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CSV Import with Preview Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl border border-forest/20 bg-white p-6 text-ink">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-xl font-semibold">
                Nhập danh sách từ CSV (Có xem trước)
              </h2>
              <button type="button" onClick={() => setShowImportModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs text-muted">
              Định dạng cột: <code>fullName, phone, email, typeCode</code>
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => void handleCsvFile(e)}
              className="mt-3 text-xs"
            />
            {csvPreview.length > 0 && (
              <div className="mt-4 max-h-56 overflow-y-auto border border-forest/15">
                <table className="w-full text-left text-xs">
                  <thead className="bg-beige/60">
                    <tr>
                      <th className="p-2">Họ tên</th>
                      <th className="p-2">SĐT</th>
                      <th className="p-2">Loại</th>
                      <th className="p-2">Hợp lệ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {csvPreview.map((r, i) => (
                      <tr key={i} className="border-t border-forest/10">
                        <td className="p-2">{r.fullName}</td>
                        <td className="p-2">{r.phone}</td>
                        <td className="p-2">{r.registrationTypeCode}</td>
                        <td className="p-2">
                          {r.valid ? "Hợp lệ" : "Thiếu thông tin"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                disabled={csvPreview.filter((r) => r.valid).length === 0}
                onClick={async () => {
                  const validRows = csvPreview.filter((r) => r.valid);
                  const res = await importRegistrationsAction(validRows);
                  setShowImportModal(false);
                  setCsvPreview([]);
                  showToast(
                    res.ok
                      ? `Đã nhập ${res.count} hồ sơ.`
                      : "Lỗi nhập dữ liệu.",
                    res.ok ? "success" : "error"
                  );
                }}
                className="bg-forest px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
              >
                Xác nhận nhập ({csvPreview.filter((r) => r.valid).length} dòng hợp lệ)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
