import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas';
import { deskStructure } from './structure/desk-structure';

export default defineConfig({
  name: 'bestone-studio',
  title: 'Bestone Hotel Studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'replace-with-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'development',
  plugins: [structureTool({ structure: deskStructure }), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
