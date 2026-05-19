export type DemoUserStatus = "active" | "pending" | "blocked";

export type DemoUserRole = "Admin" | "Support" | "Student" | "Reviewer";

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: DemoUserRole;
  status: DemoUserStatus;
  department: string;
  ticketsResolved: number;
  lastActive: string;
};

export type DemoUsersResponse = {
  users: DemoUser[];
  generatedAt: string;
};

export type DemoDashboardMetric = {
  label: string;
  value: number;
  hint: string;
};
