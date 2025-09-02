# DANIOS Fashion Store - Sanity Studio

This is the standalone Sanity Studio for managing DANIOS Fashion Store content. It's designed to be deployed separately from the main e-commerce site for better security and performance.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Update `.env.local` with your Sanity project details:
```bash
SANITY_STUDIO_PROJECT_ID=your-project-id
SANITY_STUDIO_DATASET=production
```

### 3. Run Development Server
```bash
npm run dev
```

The studio will be available at `http://localhost:3333`

## 📦 Deployment Options

### Option 1: Deploy to Vercel (Recommended)

1. **Connect to Vercel:**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Set Environment Variables in Vercel:**
   - `SANITY_STUDIO_PROJECT_ID`: Your Sanity project ID
   - `SANITY_STUDIO_DATASET`: Your dataset name (usually 'production')

3. **Custom Domain:**
   - Add your custom domain in Vercel dashboard
   - Example: `studio.daniosfashion.com`

### Option 2: Deploy to Sanity's Hosting

1. **Build and Deploy:**
   ```bash
   npm run build
   npm run deploy
   ```

2. **Configure Studio URL:**
   - Your studio will be available at: `https://your-project-id.sanity.studio`

### Option 3: Deploy to Netlify

1. **Build Command:** `npm run build`
2. **Publish Directory:** `dist`
3. **Environment Variables:**
   - `SANITY_STUDIO_PROJECT_ID`
   - `SANITY_STUDIO_DATASET`

## 🏗️ Studio Features

### Content Management
- **Products**: Full product catalog management
- **Categories**: Product categorization
- **Orders**: Complete order management system
- **Site Settings**: Homepage and site configuration

### Advanced Features
- **Custom Structure**: Organized sidebar with quick filters
- **Order Management**: Filter orders by status, payment method
- **Analytics Views**: Quick access to sales data
- **Bulk Operations**: Manage multiple products efficiently

### Security Features
- **Role-based Access**: Configure user permissions
- **Read-only Fields**: Protect critical order data
- **Validation Rules**: Ensure data integrity

## 🔧 Configuration

### Custom Branding
The studio includes DANIOS branding and can be customized in `sanity.config.ts`:

```typescript
studio: {
  components: {
    logo: () => (
      <div style={{ /* your custom logo styles */ }}>
        🛍️ DANIOS
      </div>
    ),
  },
},
```

### Document Structure
The studio uses a custom structure defined in `structure.ts` that organizes content by:
- Product management (all, featured, out of stock)
- Order management (by status, payment method)
- Configuration settings
- Quick actions for common tasks

## 🔐 Access Control

### Admin Users
- Full access to all content types
- Can manage orders and products
- Access to site settings

### Editor Users
- Can edit products and categories
- Read-only access to orders
- Cannot modify site settings

### Viewer Users
- Read-only access to all content
- Perfect for customer service teams

## 📊 Order Management

The studio provides comprehensive order management:

### Order Statuses
- **Pending**: Awaiting payment confirmation
- **Confirmed**: Payment verified
- **Processing**: Order being prepared
- **Shipped**: Order dispatched
- **Delivered**: Order completed
- **Cancelled**: Order cancelled
- **Refunded**: Payment refunded

### Payment Methods
- **eSewa**: Digital wallet payments
- **Cash on Delivery**: Pay on delivery
- **Bank Transfer**: Direct bank payments

### Order Filters
- Filter by order status
- Filter by payment method
- Search by customer name or order number
- Date range filtering

## 🛠️ Development

### Schema Types
All schema types are located in `schemaTypes/`:
- `product.ts`: Product schema with variants, pricing
- `category.ts`: Product categories
- `order.ts`: Complete order management
- `siteSettings.ts`: Homepage configuration
- `filterConfig.ts`: Shop filter settings

### Adding New Fields
To add new fields to existing schemas:

1. Edit the relevant schema file
2. Deploy changes: `npm run build`
3. The studio will automatically update

### Custom Components
Add custom input components in the `components/` directory and reference them in your schemas.

## 🌐 Production Setup

### Domain Configuration
1. **Purchase Domain**: Get a subdomain like `studio.daniosfashion.com`
2. **SSL Certificate**: Automatically handled by Vercel/Netlify
3. **CORS Settings**: Configure in Sanity project settings

### Security Checklist
- [ ] Environment variables configured
- [ ] User roles and permissions set
- [ ] CORS origins configured
- [ ] API tokens secured
- [ ] Regular backups enabled

### Performance Optimization
- [ ] Image optimization enabled
- [ ] CDN configured for assets
- [ ] Caching headers set
- [ ] Monitoring tools configured

## 📞 Support

For technical support:
- Check Sanity documentation: https://www.sanity.io/docs
- DANIOS specific issues: Contact your development team
- Community support: Sanity Slack community

## 🔄 Updates

To update the studio:
1. Update dependencies: `npm update`
2. Test locally: `npm run dev`
3. Deploy: `npm run build && npm run deploy`

## 📝 License

This studio configuration is part of the DANIOS Fashion Store project.
