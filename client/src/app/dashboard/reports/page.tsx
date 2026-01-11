"use client";

import { useState } from "react";
import { HeadcountChart } from "@/components/dashboard/headcount-chart";
import { Button } from "@/components/ui/button";
import { useEmployeeStatistics } from "@/features/employees/hooks/use-employees";
import { useJobs } from "@/features/recruitment/hooks/use-jobs";

export default function ReportsPage() {
  const { data: employeeStats, isLoading: isLoadingEmployees } = useEmployeeStatistics();
  const { data: jobs = [], isLoading: isLoadingJobs } = useJobs();
  const [dateRange, setDateRange] = useState("30days");
  const [reportType, setReportType] = useState("overview");

  // Calculate recruitment stats
  const recruitmentStats = {
    totalJobs: jobs.length,
    activeJobs: jobs.filter((job) => job.status === "Active").length,
    closedJobs: jobs.filter((job) => job.status === "Closed").length,
    draftJobs: jobs.filter((job) => job.status === "Draft").length,
  };

  // Calculate department distribution
  const departmentData = employeeStats?.department_distribution || [];

  return (
    <div className="flex flex-col gap-8">
      {/* Page Heading */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-text-primary-light dark:text-text-primary-dark">
            Reports & Analytics
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-base font-normal">
            Comprehensive insights into your HR operations
          </p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-background-light dark:bg-card-dark text-text-primary-light dark:text-text-primary-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-white/5">
            <span className="material-symbols-outlined text-lg mr-2">download</span>
            <span className="truncate">Export PDF</span>
          </Button>
          <Button className="bg-primary text-white hover:bg-primary/90">
            <span className="material-symbols-outlined text-lg mr-2">file_download</span>
            <span className="truncate">Export Excel</span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl border border-border-light dark:border-border-dark">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
              Date Range:
            </label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="h-10 px-3 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
              <option value="all">All Time</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
              Report Type:
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="h-10 px-3 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-primary-light dark:text-text-primary-dark text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="overview">Overview</option>
              <option value="employees">Employees</option>
              <option value="recruitment">Recruitment</option>
              <option value="performance">Performance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">
              Total Employees
            </p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              groups
            </span>
          </div>
          <div className="flex items-end gap-2">
            {isLoadingEmployees ? (
              <div className="h-9 w-20 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
            ) : (
              <p className="text-text-primary-light dark:text-text-primary-dark tracking-tight text-3xl font-bold">
                {employeeStats?.total_employees?.toLocaleString() || 0}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">
              Active Job Postings
            </p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              work
            </span>
          </div>
          <div className="flex items-end gap-2">
            {isLoadingJobs ? (
              <div className="h-9 w-20 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
            ) : (
              <p className="text-text-primary-light dark:text-text-primary-dark tracking-tight text-3xl font-bold">
                {recruitmentStats.activeJobs}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">
              Total Applications
            </p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              description
            </span>
          </div>
          <p className="text-text-primary-light dark:text-text-primary-dark tracking-tight text-3xl font-bold">
            -
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-xl p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">
              Average Time to Hire
            </p>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              schedule
            </span>
          </div>
          <p className="text-text-primary-light dark:text-text-primary-dark tracking-tight text-3xl font-bold">
            24 days
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employee Headcount by Department */}
        <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
              Employee Headcount by Department
            </h3>
            <button className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <HeadcountChart />
        </div>

        {/* Recruitment Funnel */}
        <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark">
              Recruitment Pipeline
            </h3>
            <button className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
          <div className="flex items-center justify-between text-center text-sm text-text-secondary-light dark:text-text-secondary-dark">
            <div className="flex flex-col items-center w-1/4">
              <p className="font-bold text-2xl text-text-primary-light dark:text-text-primary-dark">
                480
              </p>
              <p>Applied</p>
            </div>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              chevron_right
            </span>
            <div className="flex flex-col items-center w-1/4">
              <p className="font-bold text-2xl text-text-primary-light dark:text-text-primary-dark">
                120
              </p>
              <p>Screened</p>
            </div>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              chevron_right
            </span>
            <div className="flex flex-col items-center w-1/4">
              <p className="font-bold text-2xl text-text-primary-light dark:text-text-primary-dark">
                45
              </p>
              <p>Interviewed</p>
            </div>
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">
              chevron_right
            </span>
            <div className="flex flex-col items-center w-1/4">
              <p className="font-bold text-2xl text-primary">12</p>
              <p>Hired</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Breakdown */}
        <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
            Department Breakdown
          </h3>
          <div className="space-y-4">
            {isLoadingEmployees ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
                ))}
              </div>
            ) : departmentData.length > 0 ? (
              departmentData.map((dept: { department: string; count: number }) => (
                <div key={dept.department} className="flex items-center justify-between p-3 rounded-lg bg-background-light dark:bg-background-dark">
                  <div className="flex items-center gap-3">
                    <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-lg">business</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                        {dept.department || "Unassigned"}
                      </p>
                      <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        {dept.count} employees
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">
                      {dept.count}
                    </p>
                    <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                      {employeeStats?.total_employees
                        ? `${Math.round((dept.count / employeeStats.total_employees) * 100)}%`
                        : "0%"}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm text-center py-8">
                No department data available
              </p>
            )}
          </div>
        </div>

        {/* Job Postings Status */}
        <div className="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-text-primary-light dark:text-text-primary-dark mb-4">
            Job Postings Status
          </h3>
          <div className="space-y-4">
            {isLoadingJobs ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 animate-pulse rounded"></div>
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between p-3 rounded-lg bg-background-light dark:bg-background-dark">
                  <div className="flex items-center gap-3">
                    <div className="size-10 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-lg">
                        check_circle
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                        Active Jobs
                      </p>
                      <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        Currently recruiting
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">
                    {recruitmentStats.activeJobs}
                  </p>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-background-light dark:bg-background-dark">
                  <div className="flex items-center gap-3">
                    <div className="size-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark text-lg">
                        block
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                        Closed Jobs
                      </p>
                      <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        No longer accepting
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">
                    {recruitmentStats.closedJobs}
                  </p>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-background-light dark:bg-background-dark">
                  <div className="flex items-center gap-3">
                    <div className="size-10 bg-yellow-100 dark:bg-yellow-900/40 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400 text-lg">
                        draft
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                        Draft Jobs
                      </p>
                      <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        Not yet published
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">
                    {recruitmentStats.draftJobs}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

