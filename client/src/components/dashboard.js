// Dashboard Components

import { useState } from "react";
import { Button, Card, Modal, Table, Badge, Input, Alert } from "./ui.js";

// Dashboard Layout Component
export const DashboardLayout = ({
  user,
  children,
  onSignOut,
  title,
  subtitle,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
              {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
              <Button variant="outline" size="small" onClick={onSignOut}>
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

// Staff Management Component (Admin Only)
export const StaffManagement = ({
  staff = [],
  onCreateStaff,
  onToggleStaffStatus,
  onDeleteStaff,
  loading = false,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    staffId: "",
  });

  const handleCreateStaff = () => {
    onCreateStaff(newStaff);
    setNewStaff({ name: "", email: "", staffId: "" });
    setShowCreateModal(false);
  };

  const getStatusBadge = (isActive) => (
    <Badge variant={isActive ? "success" : "danger"}>
      {isActive ? "Active" : "Inactive"}
    </Badge>
  );

  const tableHeaders = ["Name", "Email", "Staff ID", "Status", "Actions"];
  const tableData = staff.map((member) => [
    member.name,
    member.email,
    member.staffId,
    getStatusBadge(member.isActive),
    <div className="flex space-x-2" key={member._id}>
      <Button
        size="small"
        variant={member.isActive ? "warning" : "success"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleStaffStatus(member._id, !member.isActive);
        }}
      >
        {member.isActive ? "Deactivate" : "Activate"}
      </Button>
      <Button
        size="small"
        variant="danger"
        onClick={(e) => {
          e.stopPropagation();
          if (confirm("Are you sure you want to delete this staff member?")) {
            onDeleteStaff(member._id);
          }
        }}
      >
        Delete
      </Button>
    </div>,
  ]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Staff Management
            </h2>
            <p className="text-sm text-gray-600">
              Manage your restaurant staff members
            </p>
          </div>
          <Button onClick={() => setShowCreateModal(true)}>
            Add Staff Member
          </Button>
        </div>

        {staff.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              No staff members
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first staff member.
            </p>
            <div className="mt-6">
              <Button onClick={() => setShowCreateModal(true)}>
                Add Staff Member
              </Button>
            </div>
          </div>
        ) : (
          <Table headers={tableHeaders} data={tableData} />
        )}
      </Card>

      {/* Create Staff Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Add Staff Member"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreateStaff}
              disabled={!newStaff.name || !newStaff.email || !newStaff.staffId}
            >
              Create Staff
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Full Name"
            value={newStaff.name}
            onChange={(e) =>
              setNewStaff((prev) => ({ ...prev, name: e.target.value }))
            }
            placeholder="Enter staff member's full name"
            required
          />
          <Input
            label="Email Address"
            type="email"
            value={newStaff.email}
            onChange={(e) =>
              setNewStaff((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="Enter staff member's email"
            required
          />
          <Input
            label="Staff ID"
            value={newStaff.staffId}
            onChange={(e) =>
              setNewStaff((prev) => ({ ...prev, staffId: e.target.value }))
            }
            placeholder="Create a unique staff ID"
            required
          />
        </div>
      </Modal>
    </div>
  );
};

// Subscription Status Component
export const SubscriptionStatus = ({ subscription }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "expired":
        return "danger";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Subscription Status
      </h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Plan:</span>
          <span className="font-medium">{subscription?.plan || "Free"}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Status:</span>
          <Badge variant={getStatusColor(subscription?.status)}>
            {subscription?.status || "Inactive"}
          </Badge>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Staff Limit:</span>
          <span className="font-medium">{subscription?.staffLimit || 0}</span>
        </div>
        {subscription?.expiresAt && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Expires:</span>
            <span className="font-medium">
              {new Date(subscription.expiresAt).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>
      {!subscription || subscription.status !== "active" ? (
        <div className="mt-4">
          <Button className="w-full">Upgrade Subscription</Button>
        </div>
      ) : null}
    </Card>
  );
};

// Staff Dashboard Component
export const StaffDashboard = ({ user, onSignOut }) => {
  return (
    <DashboardLayout
      user={user}
      onSignOut={onSignOut}
      title="Staff Dashboard"
      subtitle="Welcome to your restaurant workspace"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Today's Tasks
          </h3>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">No tasks assigned yet.</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Orders
          </h3>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">No recent orders.</p>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Performance
          </h3>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">
              Performance metrics will appear here.
            </p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};
