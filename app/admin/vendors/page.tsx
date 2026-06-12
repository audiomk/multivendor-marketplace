import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'
import ApproveVendorButton from '@/components/admin/ApproveVendorButton'
import CommissionInput from '@/components/admin/CommissionInput'

export default async function AdminVendorsPage() {
  await connectDB()
  const vendors = await User.find({ role: 'vendor' })
    .select('name email vendorProfile createdAt')
    .lean()

  const pending  = (vendors as any[]).filter(v => !v.vendorProfile?.isApproved)
  const approved = (vendors as any[]).filter(v =>  v.vendorProfile?.isApproved)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Vendor Management</h1>

      {/* Pending approvals */}
      {pending.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3 text-yellow-600">
            ⏳ Pending Approval ({pending.length})
          </h2>
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Vendor</th>
                  <th className="px-4 py-3 text-left">Store</th>
                  <th className="px-4 py-3 text-left">Applied</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pending.map((v: any) => (
                  <tr key={v._id.toString()} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium">{v.name}</p>
                      <p className="text-gray-400 text-xs">{v.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p>{v.vendorProfile?.storeName}</p>
                      <p className="text-gray-400 text-xs">/{v.vendorProfile?.storeSlug}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(v.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <ApproveVendorButton id={v._id.toString()} action="approve" />
                      <ApproveVendorButton id={v._id.toString()} action="reject" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Approved vendors */}
      <div>
        <h2 className="text-lg font-semibold mb-3 text-green-600">
          ✓ Approved Vendors ({approved.length})
        </h2>
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">Vendor</th>
                <th className="px-4 py-3 text-left">Store</th>
                <th className="px-4 py-3 text-left">Commission %</th>
                <th className="px-4 py-3 text-left">Stripe</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {approved.map((v: any) => (
                <tr key={v._id.toString()} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-medium">{v.name}</p>
                    <p className="text-gray-400 text-xs">{v.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p>{v.vendorProfile?.storeName}</p>
                    <p className="text-gray-400 text-xs">/{v.vendorProfile?.storeSlug}</p>
                  </td>
                  <td className="px-4 py-3">
                    <CommissionInput
                      vendorId={v._id.toString()}
                      current={v.vendorProfile?.commission ?? 10}
                    />
                  </td>
                  <td className="px-4 py-3">
                    {v.vendorProfile?.stripeAccountId ? (
                      <span className="text-green-600 text-xs font-medium">Connected</span>
                    ) : (
                      <span className="text-red-400 text-xs">Not connected</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <ApproveVendorButton id={v._id.toString()} action="suspend" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}