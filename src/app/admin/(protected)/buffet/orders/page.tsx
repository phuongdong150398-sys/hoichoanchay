import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  cancelBuffetOrderAction,
  verifyBuffetPaymentAction,
} from "@/features/admin/actions";

export default async function AdminBuffetOrdersPage() {
  await requireStaffRole(["admin", "payment_manager"]);
  const supabase = await createSupabaseServerClient();

  let orders: Array<{
    id: string;
    order_code: string;
    customer_name: string;
    customer_phone: string;
    total_amount_vnd: number;
    status: string;
    payment_method: string;
    created_at: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("buffet_orders")
      .select("*")
      .order("created_at", { ascending: false });
    orders = data ?? [];
  }

  const confirmedRevenue = orders
    .filter((o) => o.status === "paid")
    .reduce((sum, o) => sum + o.total_amount_vnd, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink">
            Đơn đặt vé Buffet & Đối soát Thanh toán
          </h1>
          <p className="mt-1 text-sm text-muted">
            Mọi xác nhận chuyển khoản thủ công đều được ghi nhật ký kiểm toán và
            tự động phát hành vé QR riêng cho từng vé.
          </p>
        </div>
        <div className="border border-forest/20 bg-white px-5 py-3">
          <span className="block text-[11px] uppercase tracking-wider text-muted">
            Doanh thu đã xác nhận
          </span>
          <span className="font-serif text-2xl font-semibold text-forest">
            {confirmedRevenue.toLocaleString("vi-VN")} VNĐ
          </span>
        </div>
      </div>

      <div className="overflow-x-auto border border-forest/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Mã đơn</th>
              <th className="px-4 py-3">Khách hàng</th>
              <th className="px-4 py-3">Tổng tiền</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Xác nhận / Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Chưa có đơn đặt vé Buffet nào.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="align-top">
                  <td className="px-4 py-4 font-mono text-xs font-semibold text-forest">
                    {order.order_code}
                  </td>
                  <td className="px-4 py-4 text-xs">
                    <p className="font-semibold text-ink">
                      {order.customer_name}
                    </p>
                    <p className="text-muted">{order.customer_phone}</p>
                  </td>
                  <td className="px-4 py-4 font-semibold">
                    {order.total_amount_vnd.toLocaleString("vi-VN")} VNĐ
                  </td>
                  <td className="px-4 py-4 text-xs font-semibold uppercase">
                    {order.status}
                  </td>
                  <td className="px-4 py-4">
                    {order.status === "pending_payment" ? (
                      <div className="flex flex-col gap-2">
                        <form
                          action={verifyBuffetPaymentAction}
                          className="flex flex-wrap gap-2"
                        >
                          <input type="hidden" name="orderId" value={order.id} />
                          <input
                            type="hidden"
                            name="amountVnd"
                            value={order.total_amount_vnd}
                          />
                          <input
                            type="text"
                            name="providerTxId"
                            required
                            placeholder="Mã GD ngân hàng..."
                            className="border border-forest/20 px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="submit"
                            className="bg-forest px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-dark"
                          >
                            Xác nhận & Cấp vé
                          </button>
                        </form>
                        <form action={cancelBuffetOrderAction}>
                          <input type="hidden" name="orderId" value={order.id} />
                          <input
                            type="hidden"
                            name="nextStatus"
                            value="cancelled"
                          />
                          <button
                            type="submit"
                            className="text-xs font-semibold text-red-700 hover:underline"
                          >
                            Hủy đơn
                          </button>
                        </form>
                      </div>
                    ) : (
                      <span className="text-xs text-muted">Đã xử lý</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
