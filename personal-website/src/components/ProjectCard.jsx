import React from 'react';

export default function ProjectCard({ title, description, tags = [], imageUrl, repoUrl, demoUrl }) {
  return (
    <div className="group bg-white rounded-lg border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="h-48 w-full object-cover" />
      ) : (
        <div className="h-48 w-full bg-gradient-to-br from-primary-100 to-primary-200" />
      )}
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary-700 transition-colors">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span key={tag} className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700">
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-3">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white bg-primary-600 hover:bg-primary-700 px-3 py-2 rounded"
            >
              Live Demo
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-primary-700 hover:text-primary-800"
            >
              Source Code →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}