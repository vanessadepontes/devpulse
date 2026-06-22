import React, { useState, useCallback, useEffect } from 'react';
import { GitHubUser, GitHubRepo } from './types';
import { useGitHubFetch } from './hooks/useGitHubFetch';
import StatCard from './components/StatCard';
import RepoCard from './components/RepoCard';
import { formatNumber, formatDate } from './utils/format';
import './App.css';

type SortKey = 'updated' | 'stars' | 'forks' | 'name';

const App: React.FC = () => {
  const [username, setUsername] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('stars');

  const userFetch = useGitHubFetch<GitHubUser>();
  const reposFetch = useGitHubFetch<GitHubRepo[]>();

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (!trimmed) return;
      setUsername(trimmed);
    },
    [inputValue],
  );

  // Fetch user + repos when username changes
  useEffect(() => {
    if (!username) return;
    userFetch.fetch(`/users/${username}`);
    reposFetch.fetch(`/users/${username}/repos?per_page=100&sort=updated`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const sortedRepos = reposFetch.data
    ? [...reposFetch.data]
        .filter(r => !r.fork)
        .sort((a, b) => {
          if (sortKey === 'stars') return b.stargazers_count - a.stargazers_count;
          if (sortKey === 'forks') return b.forks_count - a.forks_count;
          if (sortKey === 'name') return a.name.localeCompare(b.name);
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        })
    : [];

  const user = userFetch.data;
  const isLoading = userFetch.status === 'loading' || reposFetch.status === 'loading';
  const error = userFetch.error ?? reposFetch.error;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">DevPulse</span>
          </div>
          <p className="tagline">GitHub profile explorer</p>
        </div>
      </header>

      {/* Search */}
      <div className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <input
            className="search-input"
            type="text"
            placeholder="Enter a GitHub username..."
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            disabled={isLoading}
          />
          <button className="search-btn" type="submit" disabled={isLoading || !inputValue.trim()}>
            {isLoading ? '...' : 'Search'}
          </button>
        </form>
      </div>

      <main className="main-content">
        {/* Error */}
        {error && (
          <div className="error-card">
            <span>⚠️ {error}</span>
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && (
          <div className="loading-wrap">
            <div className="spinner" />
            <p style={{ color: '#888', marginTop: 12 }}>Fetching profile...</p>
          </div>
        )}

        {/* Results */}
        {user && !isLoading && (
          <>
            {/* Profile */}
            <section className="profile-section">
              <img src={user.avatar_url} alt={user.login} className="avatar" />
              <div className="profile-info">
                <h1 className="profile-name">{user.name ?? user.login}</h1>
                <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="profile-login">
                  @{user.login}
                </a>
                {user.bio && <p className="profile-bio">{user.bio}</p>}
                <div className="profile-meta">
                  {user.location && <span>📍 {user.location}</span>}
                  {user.company && <span>🏢 {user.company}</span>}
                  <span>🗓 Joined {formatDate(user.created_at)}</span>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="stats-section">
              <StatCard label="Public Repos" value={formatNumber(user.public_repos)} icon="📦" color="#6C63FF" />
              <StatCard label="Followers" value={formatNumber(user.followers)} icon="👥" color="#FF6B6B" />
              <StatCard label="Following" value={formatNumber(user.following)} icon="➡️" color="#4CAF50" />
              <StatCard
                label="Own Repos shown"
                value={sortedRepos.length}
                icon="🔍"
                color="#FF9800"
              />
            </section>

            {/* Repos */}
            {sortedRepos.length > 0 && (
              <section className="repos-section">
                <div className="repos-header">
                  <h2 className="repos-title">Repositories</h2>
                  <div className="sort-controls">
                    <span style={{ fontSize: 13, color: '#888' }}>Sort by:</span>
                    {(['stars', 'updated', 'forks', 'name'] as SortKey[]).map(key => (
                      <button
                        key={key}
                        className={`sort-btn ${sortKey === key ? 'sort-btn-active' : ''}`}
                        onClick={() => setSortKey(key)}>
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="repos-grid">
                  {sortedRepos.map(repo => (
                    <RepoCard key={repo.id} repo={repo} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {/* Empty state */}
        {userFetch.status === 'idle' && (
          <div className="empty-state">
            <div className="empty-icon">👾</div>
            <h2>Search a GitHub user</h2>
            <p>Enter any username to explore their public profile and repos.</p>
            <div className="empty-suggestions">
              {['torvalds', 'gaearon', 'vanessadepontes'].map(u => (
                <button
                  key={u}
                  className="suggestion-btn"
                  onClick={() => {
                    setInputValue(u);
                    setUsername(u);
                  }}>
                  {u}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
