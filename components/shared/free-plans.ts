import deletionPolicy from '@/lib/i18n/dictionaries/server-expiry.json';
// FREE deletion, refund and backup rules approved by the owner on 12/12/2026.
export const freePolicy = 'Dành cho tài khoản đã xác minh. Free DEV và Free Gamming + AI đều Free Forever, không thu phí, 0 Credit / chu kỳ quản lý 5 ngày, gia hạn 0đ; cấu hình tài nguyên có thể được điều chỉnh trong tương lai; không có khoản thanh toán để hoàn; không bao gồm backup hoặc cam kết bảo toàn dữ liệu. ' + deletionPolicy.vi.activity + ' ' + deletionPolicy.vi.backup;

export const freePlans = [
  { id: 'free-gaming-ai', name: 'STA Cloud Free Gamming + AI', cpu: 75, ram: 2048, disk: 3072, credit: 0, days: 5, renewalDays: 4, ports: 1, backups: 0, slots: 1, requirement: 'Tài khoản đã xác minh' },
  { id: 'free-dev', name: 'STA Cloud Free DEV', cpu: 50, ram: 1024, disk: 1024, credit: 0, days: 5, renewalDays: 4, ports: 1, backups: 0, slots: 1, requirement: 'Tài khoản đã xác minh' },
  { id: 'booster-discord', name: 'Booster Discord', cpu: 150, ram: 3072, disk: 5120, credit: 50000, days: 15, renewalDays: 10, ports: 2, backups: 1, slots: 2, requirement: 'Boost Discord rồi tạo ticket nhận 50.000 Credit để tạo máy chủ' },
  { id: 'linux-free', name: 'Linux Free', cpu: 100, ram: 512, disk: 3072, credit: 9990, days: 3, renewalDays: 5, ports: 1, backups: 0, slots: 1, requirement: 'Tài khoản đã xác minh' },
] as const;

export const donaterPlan = {
  id: 'donater', name: 'STA Cloud Free cho Donater 200k trở lên',
  cpu: 200, ram: 4096, disk: 5120, credit: 200000, days: 15,
  renewalDays: 10, ports: 2, backups: 1, slots: 2,
  requirement: 'Dành cho user đã donate trên 200.000 VNĐ. Gia hạn 0đ theo điều kiện Donater.',
} as const;

export function resourceSpecs(plan: { cpu: number; ram: number; disk: number }) {
  return [`${plan.cpu}% CPU`, `${plan.ram} MB RAM`, `${plan.disk} MB ổ đĩa`];
}

export function communitySpecs(plan: (typeof freePlans)[number] | typeof donaterPlan) {
  return [...resourceSpecs(plan), ...(plan.credit === 0 ? ['Host Free', 'Free Forever', 'Gia hạn 0đ', 'Cấu hình có thể điều chỉnh trong tương lai', `${plan.backups} bản sao lưu`, '0 cơ sở dữ liệu'] : []), `${plan.ports} cổng`, `${plan.slots} suất server tối đa`, `Gia hạn tối đa ${plan.renewalDays} ngày`];
}
