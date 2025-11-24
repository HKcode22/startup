"use client";

import { memo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { Job } from "@/types/app";

const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

type Props = {
  jobs: Job[];
};

function JobsMap({ jobs }: Props) {
  return (
    <div className="h-[420px] rounded-3xl border border-[var(--border-soft)] bg-[var(--surface-elevated)] p-4">
      <ComposableMap projection="geoAlbersUsa" width={600} height={360}>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.1)"
              />
            ))
          }
        </Geographies>
        {jobs.map((job) => (
          <Marker
            key={job.id}
            coordinates={[job.coordinates.longitude, job.coordinates.latitude]}
          >
            <circle r={6} fill="#a8efe6" stroke="#05070d" strokeWidth={1.5} />
            <text
              textAnchor="middle"
              y={-10}
              style={{ fontSize: 10, fill: "var(--text-primary)" }}
            >
              {job.company}
            </text>
          </Marker>
        ))}
      </ComposableMap>
    </div>
  );
}

export default memo(JobsMap);
