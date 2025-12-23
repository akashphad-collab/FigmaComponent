"use client";

import { useState, useMemo } from "react";
import TableHeader from "@/components/ui/table-header";
import TableFooter from "@/components/ui/table-footer";

const users = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@mail.com`,
  role: i % 2 === 0 ? "Admin" : "User",
}));

export default function TableDemoPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedUser, setSelectedUser] = useState("all");


  const filteredData = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        Object.values(user)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase());
  
      const userMatch =
        selectedUser === "all" || user.name === selectedUser;
  
      return searchMatch && userMatch;
    });
  }, [search, selectedUser]);
  

  // 📄 Pagination
  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, page, pageSize]);

  // Reset page on search or pageSize change
  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div className="p-8 space-y-6 bg-gray-50 min-h-screen">
      <TableHeader title="All users" onSearch={handleSearch}  
      onFilterApply={(value) => {
        setSelectedUser(value);
        setPage(1);
      }}
      />

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length ? (
              paginatedData.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="px-4 py-3">{user.name}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.role}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-6 text-center text-gray-500">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TableFooter
        page={page}
        pageSize={pageSize}
        total={filteredData.length}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
      />
    </div>
  );
}
