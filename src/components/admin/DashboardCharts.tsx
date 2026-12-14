"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export interface DailySeriesPoint {
  date: string;
  count: number;
}

export interface CategoryDistributionPoint {
  name: string;
  value: number;
}

const CHART_COLORS = ["#244D38", "#6F9569", "#D9B86C", "#9C523B", "#5F665C"];

export function DashboardCharts({
  dailySeries,
  typeDistribution,
  statusDistribution,
}: {
  dailySeries: DailySeriesPoint[];
  typeDistribution: CategoryDistributionPoint[];
  statusDistribution: CategoryDistributionPoint[];
}) {
  const hasDaily = dailySeries.some((d) => d.count > 0);
  const hasTypes = typeDistribution.some((d) => d.value > 0);
  const hasStatuses = statusDistribution.some((d) => d.value > 0);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Daily Registration Trend */}
      <div className="border border-forest/15 bg-white p-6 text-ink lg:col-span-7">
        <h2 className="font-serif text-xl font-semibold">
          Lượt đăng ký theo ngày
        </h2>
        <p className="mt-0.5 text-xs text-muted">
          Thống kê trực tiếp từ bảng đăng ký Supabase
        </p>
        <div className="mt-5 h-64">
          {!hasDaily ? (
            <div className="flex h-full items-center justify-center border border-dashed border-forest/20 bg-ivory/40 text-xs text-muted">
              Chưa có dữ liệu đăng ký trong khoảng thời gian đã chọn
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9E1D2" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="count"
                  name="Đăng ký"
                  stroke="#244D38"
                  fill="#6F9569"
                  fillOpacity={0.25}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Registration Type Distribution */}
      <div className="border border-forest/15 bg-white p-6 text-ink lg:col-span-5">
        <h2 className="font-serif text-xl font-semibold">
          Phân bố loại đăng ký
        </h2>
        <p className="mt-0.5 text-xs text-muted">
          Tỷ trọng theo từng chương trình
        </p>
        <div className="mt-5 h-64">
          {!hasTypes ? (
            <div className="flex h-full items-center justify-center border border-dashed border-forest/20 bg-ivory/40 text-xs text-muted">
              Chưa có dữ liệu phân bố loại đăng ký
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={typeDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {typeDistribution.map((_, index) => (
                    <Cell
                      key={index}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="border border-forest/15 bg-white p-6 text-ink lg:col-span-12">
        <h2 className="font-serif text-xl font-semibold">
          Trạng thái xử lý hồ sơ
        </h2>
        <div className="mt-5 h-56">
          {!hasStatuses ? (
            <div className="flex h-full items-center justify-center border border-dashed border-forest/20 bg-ivory/40 text-xs text-muted">
              Chưa có hồ sơ nào được ghi nhận
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9E1D2" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" name="Số hồ sơ" fill="#244D38" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
