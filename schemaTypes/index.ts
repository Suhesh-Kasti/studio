import category from './category'
import product from './product'
import siteSettings from './siteSettings'
import filterConfig from './filterConfig'
import order from './order'

export const schemaTypes = [
  // Main content types
  product,
  category,
  order,
  
  // Configuration types
  filterConfig,
  siteSettings,
]
