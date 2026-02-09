import React, { useContext, useMemo } from 'react';
import { UsersContext } from '../../context/UsersContext';

const Reports = () => {
  const { users, loading } = useContext(UsersContext);

  const insights = useMemo(() => {
    if (!users || users.length === 0) return null;

    const totalUsers = users.length;

    const genderCount = users.reduce(
      (acc, user) => {
        acc[user.gender] = (acc[user.gender] || 0) + 1;
        return acc;
      },
      {}
    );

    const countryCount = users.reduce((acc, user) => {
      const country = user.address?.country || 'Unknown';
      acc[country] = (acc[country] || 0) + 1;
      return acc;
    }, {});

    const statusCount = users.reduce(
      (acc, user) => {
        const status = user.status || 'Active';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      },
      {}
    );

    const ageStats = users.reduce(
      (acc, user) => {
        if (user.age) {
          acc.total += user.age;
          acc.count += 1;
          if (!acc.min || user.age < acc.min) acc.min = user.age;
          if (!acc.max || user.age > acc.max) acc.max = user.age;
        }
        return acc;
      },
      { total: 0, count: 0, min: null, max: null }
    );

    const avgAge = ageStats.count > 0 ? Math.round(ageStats.total / ageStats.count) : null;

    const topCountries = Object.entries(countryCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    const emailDomains = users.reduce((acc, user) => {
      const domain = user.email.split('@')[1];
      acc[domain] = (acc[domain] || 0) + 1;
      return acc;
    }, {});

    return {
      totalUsers,
      genderCount,
      topCountries,
      emailDomains,
      statusCount,
      ageStats: {
        average: avgAge,
        min: ageStats.min,
        max: ageStats.max,
      },
    };
  }, [users]);

  if (loading) return <div>Loading reports...</div>;
  if (!insights) return <div>No data available</div>;

  return (
    <div>
      <h2 className="mb-4">User Reports & Insights</h2>

      {/* Summary cards */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <div className="card p-3 flex-fill">
          <h6 className="text-muted">Total Users</h6>
          <h2>{insights.totalUsers}</h2>
        </div>

        <div className="card p-3 flex-fill">
          <h6 className="text-muted">Male Users</h6>
          <h2>{insights.genderCount.male || 0}</h2>
        </div>

        <div className="card p-3 flex-fill">
          <h6 className="text-muted">Female Users</h6>
          <h2>{insights.genderCount.female || 0}</h2>
        </div>

        <div className="card p-3 flex-fill">
          <h6 className="text-muted">Active vs Inactive</h6>
          <p className="mb-1">
            <strong>Active:</strong> {insights.statusCount.Active || 0}
          </p>
          <p className="mb-0">
            <strong>Inactive / Suspended:</strong>{' '}
            {(insights.statusCount.Inactive || 0) +
              (insights.statusCount.Suspended || 0)}
          </p>
        </div>
      </div>

      {/* Age statistics */}
      {insights.ageStats.average !== null && (
        <div className="card p-3 mb-4">
          <h5>Age Statistics</h5>
          <ul className="mb-0">
            <li>
              <strong>Average Age:</strong> {insights.ageStats.average} years
            </li>
            {insights.ageStats.min !== null && (
              <li>
                <strong>Minimum Age:</strong> {insights.ageStats.min} years
              </li>
            )}
            {insights.ageStats.max !== null && (
              <li>
                <strong>Maximum Age:</strong> {insights.ageStats.max} years
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Country insights */}
      <div className="card p-3 mb-4">
        <h5>Top Countries</h5>
        <ul className="mb-0">
          {insights.topCountries.map(([country, count]) => (
            <li key={country}>
              {country} — {count} users
            </li>
          ))}
        </ul>
      </div>

      {/* Email insights */}
      <div className="card p-3">
        <h5>Email Domain Distribution</h5>
        <ul className="mb-0">
          {Object.entries(insights.emailDomains).map(([domain, count]) => (
            <li key={domain}>
              {domain} — {count}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Reports;
