import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('DANIOS Fashion Store')
    .items([
      // Products Section
      S.listItem()
        .title('🛍️ Products')
        .child(
          S.list()
            .title('Product Management')
            .items([
              S.listItem()
                .title('All Products')
                .child(S.documentTypeList('product').title('All Products')),
              S.listItem()
                .title('Featured Products')
                .child(
                  S.documentList()
                    .title('Featured Products')
                    .filter('_type == "product" && featured == true')
                ),
              S.listItem()
                .title('Out of Stock')
                .child(
                  S.documentList()
                    .title('Out of Stock Products')
                    .filter('_type == "product" && inStock == false')
                ),
              S.listItem()
                .title('New Arrivals')
                .child(
                  S.documentList()
                    .title('New Arrivals')
                    .filter('_type == "product" && "new-arrival" in tags')
                ),
              S.listItem()
                .title('Best Sellers')
                .child(
                  S.documentList()
                    .title('Best Sellers')
                    .filter('_type == "product" && "best-seller" in tags')
                ),
            ])
        ),

      // Categories Section
      S.listItem()
        .title('📂 Categories')
        .child(
          S.list()
            .title('Category Management')
            .items([
              S.listItem()
                .title('All Categories')
                .child(S.documentTypeList('category').title('All Categories')),
              S.listItem()
                .title('Featured Categories')
                .child(
                  S.documentList()
                    .title('Featured Categories')
                    .filter('_type == "category" && featured == true')
                ),
            ])
        ),

      // Orders Section
      S.listItem()
        .title('📦 Orders')
        .child(
          S.list()
            .title('Order Management')
            .items([
              S.listItem()
                .title('All Orders')
                .child(S.documentTypeList('order').title('All Orders')),
              S.listItem()
                .title('Pending Orders')
                .child(
                  S.documentList()
                    .title('Pending Orders')
                    .filter('_type == "order" && orderStatus == "pending"')
                ),
              S.listItem()
                .title('Confirmed Orders')
                .child(
                  S.documentList()
                    .title('Confirmed Orders')
                    .filter('_type == "order" && orderStatus == "confirmed"')
                ),
              S.listItem()
                .title('Processing Orders')
                .child(
                  S.documentList()
                    .title('Processing Orders')
                    .filter('_type == "order" && orderStatus == "processing"')
                ),
              S.listItem()
                .title('Shipped Orders')
                .child(
                  S.documentList()
                    .title('Shipped Orders')
                    .filter('_type == "order" && orderStatus == "shipped"')
                ),
              S.listItem()
                .title('Delivered Orders')
                .child(
                  S.documentList()
                    .title('Delivered Orders')
                    .filter('_type == "order" && orderStatus == "delivered"')
                ),
              S.listItem()
                .title('eSewa Orders')
                .child(
                  S.documentList()
                    .title('eSewa Payment Orders')
                    .filter('_type == "order" && payment.method == "esewa"')
                ),
              S.listItem()
                .title('Cash on Delivery')
                .child(
                  S.documentList()
                    .title('Cash on Delivery Orders')
                    .filter('_type == "order" && payment.method == "cod"')
                ),
            ])
        ),

      // Divider
      S.divider(),

      // Configuration Section
      S.listItem()
        .title('⚙️ Configuration')
        .child(
          S.list()
            .title('Site Configuration')
            .items([
              S.listItem()
                .title('Site Settings')
                .child(
                  S.document()
                    .schemaType('siteSettings')
                    .documentId('siteSettings')
                ),
              S.listItem()
                .title('Filter Configuration')
                .child(S.documentTypeList('filterConfig').title('Filter Configuration')),
            ])
        ),

      // Analytics Section (Future)
      S.listItem()
        .title('📊 Analytics')
        .child(
          S.list()
            .title('Store Analytics')
            .items([
              S.listItem()
                .title('Sales Overview')
                .child(
                  S.component()
                    .component(() => 
                      S.documentList()
                        .title('Recent Orders')
                        .filter('_type == "order"')
                        .params({ orderBy: 'orderDate desc' })
                    )
                ),
              S.listItem()
                .title('Popular Products')
                .child(
                  S.documentList()
                    .title('Best Selling Products')
                    .filter('_type == "product" && "best-seller" in tags')
                ),
            ])
        ),

      // Quick Actions
      S.divider(),
      S.listItem()
        .title('➕ Quick Actions')
        .child(
          S.list()
            .title('Quick Actions')
            .items([
              S.listItem()
                .title('Add New Product')
                .child(
                  S.document()
                    .schemaType('product')
                    .documentId('drafts.')
                ),
              S.listItem()
                .title('Add New Category')
                .child(
                  S.document()
                    .schemaType('category')
                    .documentId('drafts.')
                ),
            ])
        ),
    ])
