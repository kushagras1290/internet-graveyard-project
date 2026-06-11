"use client";
import React from "react";
import Link from "next/link";

export type TombstoneCardProps = {
  name: string;
  launchYear?: number;
  deathYear?: number;
  causeOfDeath: string;
  isLarge?: boolean;
  tags?: string[];
};

export const TombstoneCard: React.FC<TombstoneCardProps> = ({
  name,
  launchYear,
  deathYear,
  causeOfDeath,
  isLarge = false,
  tags = [],
}) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  return (
    <Link href={`/archive/${slug}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className={`tombstone-card ${isLarge ? "large" : ""}`} style={{ cursor: "pointer", transition: "transform 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
        <div className="tombstone-header" style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "2rem", opacity: 0.8 }}>✞</span>
          <span className="tombstone-dates">
            {launchYear || "?"}-{deathYear || "?"}
          </span>
        </div>
        <h3 className="tombstone-name">{name}</h3>
        <p className="tombstone-quote">"{causeOfDeath}"</p>
        
        {tags.length > 0 && (
          <div className="tags">
            {tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};
