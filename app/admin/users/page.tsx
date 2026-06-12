import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'

export default async function AdminUsersPage() {
  await connectDB()
  const users = await User.find()
    .select('name email role createdAt')
    .sort({ createdAt: -1 })
    .lean()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Users</h1>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Role</th>
              <th className="px-4 py-3 text-left">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {(users as any[]).map(u => (
              <tr key={u._id.toString()} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    u.role === 'admin'  ? 'bg-red-100 text-red-700'    :
                    u.role === 'vendor' ? 'bg-blue-100 text-blue-700'  :
                                         'bg-gray-100 text-gray-700'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {new Date(u.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}