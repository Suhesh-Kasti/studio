import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {colorInput} from '@sanity/color-input'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import React from 'react'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'danios-studio',
  title: 'DANIOS Fashion Store',
  
  projectId,
  dataset,
  
  plugins: [
    structureTool({
      structure,
    }),
    visionTool(),
    colorInput(),
  ],
  
  schema: {
    types: schemaTypes,
  },
  
  // Studio customization
  studio: {
    components: {
      logo: () => (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          fontSize: '1.2rem', 
          fontWeight: 'bold',
          color: '#000'
        }}>
          🛍️ DANIOS
        </div>
      ),
    },
  },
  
  // Document actions
  document: {
    actions: (prev, context) => {
      // Customize document actions if needed
      return prev
    },
  },
  
  // Custom branding
  theme: {
    // You can customize the studio theme here
  },
})
