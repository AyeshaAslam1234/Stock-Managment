/**
 * @swagger
 * /api/products/addstock:
 *   post:
 *     summary: Add new product or update existing stock
 *     description: Adds a new product to stock or updates quantity if it already exists.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - quantity
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Apple"
 *               quantity:
 *                 type: integer
 *                 example: 50
 *     responses:
 *       200:
 *         description: Stock updated successfully
 *       201:
 *         description: New product added successfully
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/products/fetchstock:
 *   get:
 *     summary: Get all products in stock
 *     responses:
 *       200:
 *         description: List of products
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/products/delstock/{name}:
 *   delete:
 *     summary: Delete a product from stock
 *     parameters:
 *       - in: path
 *         name: name
 *         schema:
 *           type: string
 *         required: true
 *         description: Name of the product to delete
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 */

/**
 * @swagger
 * /api/products/searchstock/{name}:
 *   get:
 *     summary: Search for products in stock
 *     description: >
 *       Search for all products whose names contain the given word or even a part of it.
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: Enter any part of the product name to search 
 *         example: apple
 *     responses:
 *       200:
 *         description: Matching product(s) found in stock
 *       404:
 *         description: No matching products found in stock
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/products/buystock:
 *   post:
 *     summary: Buy product stock and create an order
 *     description: Decreases stock and creates an order entry.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - quantity
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Apple"
 *               quantity:
 *                 type: integer
 *                 example: 10
 *     responses:
 *       200:
 *         description: Order placed successfully
 *       400:
 *         description: Not enough stock or product not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/products/order/{id}:
 *   post:
 *     summary: Update the status of an existing order
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the order to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, delivered, cancelled]
 *                 example: delivered
 *     responses:
 *       200:
 *         description: Order status updated successfully
 *       400:
 *         description: Invalid status value or invalid order ID format
 *       404:
 *         description: Order not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/products/orders:
 *   get:
 *     summary: Get all Orders
 *     responses:
 *       200:
 *         description: List of products
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/products/statistics:
 *   get:
 *     summary: Get sales and order statistics
 *     responses:
 *       200:
 *         description: Statistics fetched successfully
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/products/favstock/{name}:
 *   post:
 *     summary: favourite a product from stock
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: Name of the product to favourite
 *     responses:
 *       200:
 *         description: Item already marked as favourite
 *       404:
 *         description: Item not found in stock 
 *       500:
 *         description: Server error
 *       201:
 *         description: Item marked as favourite
 */


/**
 * @swagger
 * /api/products/fetchfav:
 *   get:
 *     summary: Get all favourite products
 *     responses:
 *       200:
 *         description: List of favourite products
 *       500:
 *         description: Server error
 */



/**
 * @swagger
 * /api/products/unfavstock/{name}:
 *   post:
 *     summary: Unfavourite a product from favourites
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: Name of the product to unfavourite
 *     responses:
 *       200:
 *         description: Item removed from favourites successfully
 *       404:
 *         description: Item not found in stock or not marked as favourite
 *       500:
 *         description: Server error
 */
