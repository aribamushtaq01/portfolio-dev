'use client';

import type { TimelineMilestone } from '@/components/sections/history-timeline-types';
// Bundled via unframer (see unframer.config.json)
import HistoryTimelineFramer from '@/framer/history-timeline';
import '@/framer/styles.css';
import '@/styles/framer-history-timeline.css';

type FramerHistoryTimelineProps = {
  milestones: TimelineMilestone[];
  range?: string;
  endLabel?: string;
};

const FramerHistoryTimeline = ({
  milestones,
  range = '2023 — Today',
  endLabel = 'Still building — open to opportunities',
}: FramerHistoryTimelineProps) => {
  const Responsive = HistoryTimelineFramer.Responsive;

  return (
    <div className="history-framer-root w-full">
      <Responsive
        label=""
        heading=""
        intro=""
        range={range}
        endLabel={endLabel}
        milestones={milestones.map((m) => ({
          year: m.year,
          tag: m.tag,
          title: m.title,
          description: m.description,
        }))}
        style={{ width: '100%', backgroundColor: 'transparent' }}
      />
    </div>
  );
};

export default FramerHistoryTimeline;