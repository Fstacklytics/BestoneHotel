import Link from 'next/link';
import type { AdminInquiryListItem } from '@/lib/types/admin-inquiry';
import { InquiryStatusBadge } from './inquiry-status-badge';

export function InquiryTable({ inquiries }: { inquiries: AdminInquiryListItem[] }) {
  return (
    <div className="overflow-x-auto border border-border-subtle bg-surface-elevated">
      <table className="min-w-full divide-y divide-border-subtle text-left">
        <thead className="bg-surface-subtle">
          <tr>
            {['Reference', 'Guest', 'Property', 'Stay', 'Status', 'Assigned'].map((heading) => (
              <th
                key={heading}
                className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-text-secondary"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {inquiries.map((inquiry) => (
            <tr key={inquiry.id} className="hover:bg-surface-subtle/60">
              <td className="px-5 py-5">
                <Link
                  href={`/inquiries/${inquiry.id}`}
                  className="font-semibold text-accent-readable"
                >
                  {inquiry.referenceNumber}
                </Link>
                <p className="mt-1 text-xs text-text-secondary">
                  {new Date(inquiry.submittedAt).toLocaleDateString()}
                </p>
              </td>
              <td className="px-5 py-5 text-sm text-text-primary">{inquiry.guestDisplayName}</td>
              <td className="px-5 py-5 text-sm text-text-secondary">
                {inquiry.propertyDisplayName}
              </td>
              <td className="px-5 py-5 text-sm text-text-secondary">
                {inquiry.checkInDate} → {inquiry.checkOutDate}
                <p className="mt-1 text-xs uppercase tracking-[0.12em]">
                  {inquiry.nights} nights · {inquiry.adults} adults
                </p>
              </td>
              <td className="px-5 py-5">
                <InquiryStatusBadge status={inquiry.status} />
              </td>
              <td className="px-5 py-5 text-sm text-text-secondary">
                {inquiry.assignedToDisplayName ?? 'Unassigned'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
