import type { CollectionConfig } from 'payload'

export const Writings: CollectionConfig = {
  slug: 'writings',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'tag', 'publishedDate', '_status'],
  },
  access: {
    // Drafts must not leak publicly: authenticated users see everything, the
    // public sees only published docs (a boolean here would expose drafts).
    read: ({ req: { user } }) => (user ? true : { _status: { equals: 'published' } }),
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
    },
    {
      name: 'tag',
      type: 'text',
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: true,
    },
    {
      name: 'body',
      type: 'richText',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
