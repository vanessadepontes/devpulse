import React from 'react';
import { GitHubRepo } from '../types';
import { formatNumber, timeAgo, LANGUAGE_COLORS } from '../utils/format';

interface RepoCardProps {
  repo: GitHubRepo;
}

const RepoCard: React.FC<RepoCardProps> = ({ repo }) => {
  const langColor = repo.language ? LANGUAGE_COLORS[repo.language] ?? '#888' : '#ccc';

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: 'none' }}>
      <div
        style={{
          background: '#fff',
          borderRadius: 12,
          padding: '18px 20px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          border: '1.5px solid transparent',
          cursor: 'pointer',
          transition: 'border-color 0.15s, transform 0.15s',
          height: '100%',
          boxSizing: 'border-box',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = '#6C63FF';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 8,
          }}>
          <span style={{ fontWeight: 700, color: '#6C63FF', fontSize: 15 }}>
            {repo.name}
          </span>
          {repo.fork && (
            <span
              style={{
                fontSize: 11,
                background: '#f0f0f8',
                color: '#888',
                borderRadius: 20,
                padding: '2px 8px',
              }}>
              fork
            </span>
          )}
        </div>

        <p
          style={{
            fontSize: 13,
            color: '#666',
            margin: '0 0 12px',
            lineHeight: 1.5,
            minHeight: 38,
          }}>
          {repo.description ?? 'No description.'}
        </p>

        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          {repo.language && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#555' }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: langColor,
                  display: 'inline-block',
                }}
              />
              {repo.language}
            </span>
          )}
          <span style={{ fontSize: 12, color: '#888' }}>⭐ {formatNumber(repo.stargazers_count)}</span>
          <span style={{ fontSize: 12, color: '#888' }}>🍴 {formatNumber(repo.forks_count)}</span>
          <span style={{ fontSize: 12, color: '#aaa', marginLeft: 'auto' }}>
            {timeAgo(repo.updated_at)}
          </span>
        </div>
      </div>
    </a>
  );
};

export default RepoCard;
