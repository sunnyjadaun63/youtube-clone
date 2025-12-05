import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../api/endpoints';
import './CreatorDashboard.css';

const CreatorDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await analyticsAPI.getCreatorAnalytics();
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <h1>Creator Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📹</div>
          <div className="stat-info">
            <h3>{analytics.totalUploads}</h3>
            <p>Total Uploads</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👁️</div>
          <div className="stat-info">
            <h3>{analytics.totalViews}</h3>
            <p>Total Views</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👍</div>
          <div className="stat-info">
            <h3>{analytics.totalLikes}</h3>
            <p>Total Likes</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{analytics.subscriberCount}</h3>
            <p>Subscribers</p>
          </div>
        </div>
      </div>

      {analytics.recentVideos && analytics.recentVideos.length > 0 && (
        <div className="recent-videos-section">
          <h2>Recent Videos</h2>
          <div className="recent-videos-list">
            {analytics.recentVideos.map((video) => (
              <div key={video._id} className="recent-video-item">
                <h4>{video.title}</h4>
                <div className="video-stats-row">
                  <span>{video.views} views</span>
                  <span>{video.likes} likes</span>
                  <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorDashboard;
