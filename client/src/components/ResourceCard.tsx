import React from 'react';
import type { CareerResource } from '../types';

export interface ResourceCardProps {
  resource: CareerResource;
  onOpen: (url: string) => void;
}

const BookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11a3 3 0 0 1 3 3v15H6.5A2.5 2.5 0 0 1 4 18.5Z" />
    <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H15v18h2.5A2.5 2.5 0 0 0 20 18.5Z" />
  </svg>
);

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource, onOpen }) => {
  return (
    <a
      className="res-card"
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onOpen(resource.url)}
    >
      <div className="res-card-icon" style={{ background: 'var(--color-secondary-100)', color: 'var(--color-secondary-600)' }}>
        {resource.icon ? <span aria-hidden="true">{resource.icon}</span> : <BookIcon />}
      </div>
      <div className="res-card-body">
        <div className="res-card-name">{resource.name}</div>
        <div className="res-card-category">{resource.category}</div>
      </div>
    </a>
  );
};
