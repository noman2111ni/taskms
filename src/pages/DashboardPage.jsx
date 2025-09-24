// DashboardPage.jsx
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";

const DashboardPage = () => {

  return (
    <div className="min-h-screen space-y-6">
      {/* Page Header */}
      <header className="mb-4">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to your dashboard!</p>
      </header>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              12
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900 mt-2">8</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-gray-900 mt-2">4</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Section */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="text-gray-700 space-y-2">
            <li>- Task "Design Homepage" completed</li>
            <li>- Task "Setup API" assigned</li>
            <li>- Profile updated</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
