// Safe to edit by hand (the drawing is the kit's: src/sanity/kit/guide/GuidePage.tsx)
// =============================================================================
// GuideView: one Site Guide entry, for the "Help for this page" panel and the
// "How to" buttons (starter PORTS.md cards 41 and 242)
// =============================================================================
// This file only binds a guide's slug to the kit's GuidePage and hands in the Studio's
// router. The guides are DATA in ../guides/content.ts. The Site Guide itself is
// ./SiteGuideTool.tsx. Her larger text in the panel: ../worktable/worktable.css.
// =============================================================================

import type { ComponentType } from 'react';
import { Box, Text } from '@sanity/ui';
import { useWorkspace } from 'sanity';
import { findGuide } from '../../lib/studio-look';
import { SITE } from '../guides/content';
import { GuidePage } from '../kit/guide/GuidePage';
import { useStudioLink } from '../kit/shared';
import type { GuideViewProps } from '../kit/types';
import { useGuides } from './useGuides';

export function makeGuideView(slug: string): ComponentType<GuideViewProps> {
  return function GuideView({ variant = 'page', onOpen, section }: GuideViewProps) {
    const linkTo = useStudioLink();
    const { title } = useWorkspace();
    const guides = useGuides();
    const guide = findGuide(guides, slug);
    if (!guide) {
      return (
        <Box padding={4}>
          <Text>Guide not found.</Text>
        </Box>
      );
    }
    return (
      <Box padding={variant === 'panel' ? 3 : [3, 4, 5]}>
        <Box style={{ maxWidth: 820, margin: '0 auto' }}>
          <GuidePage
            guide={guide}
            guides={guides}
            helper={SITE.contactName}
            siteName={title}
            variant={variant}
            section={section}
            linkTo={linkTo}
            onOpen={
              onOpen ??
              (() => linkTo({ tool: 'site-guide' }).onClick({ preventDefault: () => {} } as never))
            }
          />
        </Box>
      </Box>
    );
  };
}
