// Safe to edit by hand
// The Site Guide: the kit's own (src/sanity/kit/GuideTool.tsx), given her guides with "Who to
// ask" filled in from My notes (useGuides.ts). Swapped in by masSiteGuide in sanity.config.ts.
import { useMemo } from 'react';
import { makeGuideTool } from '../kit/GuideTool';
import { kitConfig } from '../kit.config';
import { useGuides } from './useGuides';

export function SiteGuideTool() {
  const guides = useGuides();
  const Tool = useMemo(
    () => makeGuideTool({ ...kitConfig, guide: { ...kitConfig.guide, guides } }),
    [guides],
  );
  return <Tool />;
}
