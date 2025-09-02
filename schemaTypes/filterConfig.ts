const filterConfigSchema = {
  name: 'filterConfig',
  title: 'Filter Configuration',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Filter Title',
      type: 'string',
      description: 'Name of the filter (e.g., "Gender", "Size", "Color", "Price Range")',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Filter Slug',
      type: 'slug',
      description: 'URL-friendly identifier for the filter',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'type',
      title: 'Filter Type',
      type: 'string',
      description: 'Type of filter control',
      options: {
        list: [
          { title: 'Checkbox', value: 'checkbox' },
          { title: 'Radio Button', value: 'radio' },
          { title: 'Range Slider', value: 'range' },
          { title: 'Color Picker', value: 'color' },
          { title: 'Size Selector', value: 'size' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'options',
      title: 'Filter Options',
      type: 'array',
      description: 'Available options for this filter',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Option Label',
              type: 'string',
              description: 'Display name for this option',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'value',
              title: 'Option Value',
              type: 'string',
              description: 'Internal value for filtering',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'color',
              title: 'Color Value',
              type: 'color',
              description: 'Color value (only for color filters)',
              hidden: ({ parent }: any) => parent?.type !== 'color',
            },
            {
              name: 'count',
              title: 'Product Count',
              type: 'number',
              description: 'Number of products with this option (auto-calculated)',
              readOnly: true,
            },
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'value',
              count: 'count',
            },
            prepare({ title, subtitle, count }: any) {
              return {
                title: title,
                subtitle: `${subtitle} (${count || 0} products)`,
              }
            },
          },
        },
      ],
    },
    {
      name: 'priceRange',
      title: 'Price Range Settings',
      type: 'object',
      description: 'Settings for price range filter',
      hidden: ({ document }: any) => document?.type !== 'range',
      fields: [
        {
          name: 'min',
          title: 'Minimum Price (Rs.)',
          type: 'number',
          description: 'Minimum price in Nepali Rupees',
          validation: (Rule: any) => Rule.min(0),
        },
        {
          name: 'max',
          title: 'Maximum Price (Rs.)',
          type: 'number',
          description: 'Maximum price in Nepali Rupees',
          validation: (Rule: any) => Rule.min(0),
        },
        {
          name: 'step',
          title: 'Price Step',
          type: 'number',
          description: 'Step size for price slider',
          initialValue: 100,
          validation: (Rule: any) => Rule.min(1),
        },
      ],
    },
    {
      name: 'enabled',
      title: 'Filter Enabled',
      type: 'boolean',
      description: 'Whether this filter is active on the shop page',
      initialValue: true,
    },
    {
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      description: 'Order in which filters appear (lower numbers first)',
      initialValue: 0,
    },
    {
      name: 'showProductCount',
      title: 'Show Product Count',
      type: 'boolean',
      description: 'Display number of products for each option',
      initialValue: true,
    },
    {
      name: 'collapsible',
      title: 'Collapsible',
      type: 'boolean',
      description: 'Allow users to collapse/expand this filter',
      initialValue: false,
    },
    {
      name: 'defaultExpanded',
      title: 'Default Expanded',
      type: 'boolean',
      description: 'Whether filter is expanded by default',
      initialValue: true,
      hidden: ({ document }: any) => !document?.collapsible,
    },
  ],
  preview: {
    select: {
      title: 'title',
      type: 'type',
      enabled: 'enabled',
      sortOrder: 'sortOrder',
    },
    prepare({ title, type, enabled, sortOrder }: any) {
      return {
        title: title,
        subtitle: `${type} filter - Order: ${sortOrder} ${enabled ? '✅' : '❌'}`,
        media: enabled ? '🔧' : '⚙️',
      }
    },
  },
  orderings: [
    {
      title: 'Sort Order',
      name: 'sortOrder',
      by: [{ field: 'sortOrder', direction: 'asc' }],
    },
    {
      title: 'Title',
      name: 'title',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
}

export default filterConfigSchema
