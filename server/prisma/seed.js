"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seed...');
    await prisma.review.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.cartItem.deleteMany();
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();
    const adminPassword = await bcryptjs_1.default.hash('Admin123!', 12);
    const userPassword = await bcryptjs_1.default.hash('User123!', 12);
    const admin = await prisma.user.create({
        data: {
            name: 'Admin User',
            email: 'admin@shop.test',
            passwordHash: adminPassword,
            role: 'ADMIN',
        },
    });
    const user = await prisma.user.create({
        data: {
            name: 'Demo User',
            email: 'user@shop.test',
            passwordHash: userPassword,
            role: 'USER',
        },
    });
    console.log('✅ Created users');
    const products = [
        {
            name: 'Wireless Bluetooth Headphones',
            description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
            price: 199.99,
            imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
            category: 'Electronics',
        },
        {
            name: 'Smartphone Pro Max',
            description: 'Latest flagship smartphone with advanced camera system and 5G connectivity.',
            price: 999.99,
            imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
            category: 'Electronics',
        },
        {
            name: 'Laptop Gaming Beast',
            description: 'High-performance gaming laptop with RTX graphics and 16GB RAM.',
            price: 1499.99,
            imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
            category: 'Electronics',
        },
        {
            name: 'Organic Cotton T-Shirt',
            description: 'Comfortable and sustainable organic cotton t-shirt in various colors.',
            price: 29.99,
            imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
            category: 'Clothing',
        },
        {
            name: 'Designer Jeans',
            description: 'Premium denim jeans with perfect fit and modern styling.',
            price: 89.99,
            imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
            category: 'Clothing',
        },
        {
            name: 'Running Shoes Pro',
            description: 'Professional running shoes with advanced cushioning and breathable design.',
            price: 149.99,
            imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
            category: 'Shoes',
        },
        {
            name: 'Coffee Maker Deluxe',
            description: 'Premium coffee maker with built-in grinder and programmable settings.',
            price: 299.99,
            imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
            category: 'Home',
        },
        {
            name: 'Yoga Mat Premium',
            description: 'Non-slip yoga mat made from eco-friendly materials with alignment guides.',
            price: 49.99,
            imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
            category: 'Sports',
        },
        {
            name: 'Wireless Charging Pad',
            description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
            price: 39.99,
            imageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500',
            category: 'Electronics',
        },
        {
            name: 'Stainless Steel Water Bottle',
            description: 'Insulated water bottle that keeps drinks cold for 24h or hot for 12h.',
            price: 24.99,
            imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
            category: 'Home',
        },
        {
            name: 'Bluetooth Speaker Portable',
            description: 'Compact waterproof speaker with 360-degree sound and 12-hour battery.',
            price: 79.99,
            imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
            category: 'Electronics',
        },
        {
            name: 'Leather Wallet Classic',
            description: 'Handcrafted genuine leather wallet with RFID blocking technology.',
            price: 59.99,
            imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500',
            category: 'Accessories',
        },
        {
            name: 'Fitness Tracker Smart',
            description: 'Advanced fitness tracker with heart rate monitoring and GPS.',
            price: 199.99,
            imageUrl: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500',
            category: 'Electronics',
        },
        {
            name: 'Backpack Travel Pro',
            description: 'Durable travel backpack with laptop compartment and USB charging port.',
            price: 89.99,
            imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
            category: 'Accessories',
        },
        {
            name: 'Sunglasses Aviator',
            description: 'Classic aviator sunglasses with UV protection and polarized lenses.',
            price: 129.99,
            imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500',
            category: 'Accessories',
        },
    ];
    const createdProducts = await Promise.all(products.map((product) => prisma.product.create({
        data: product,
    })));
    console.log('✅ Created products');
    const reviews = [
        {
            productId: createdProducts[0].id,
            userId: user.id,
            rating: 5,
            comment: 'Amazing sound quality and battery life!',
        },
        {
            productId: createdProducts[1].id,
            userId: user.id,
            rating: 4,
            comment: 'Great phone, camera is excellent.',
        },
        {
            productId: createdProducts[2].id,
            userId: user.id,
            rating: 5,
            comment: 'Perfect for gaming, runs everything smoothly.',
        },
    ];
    await Promise.all(reviews.map((review) => prisma.review.create({
        data: review,
    })));
    console.log('✅ Created reviews');
    await prisma.cartItem.create({
        data: {
            userId: user.id,
            productId: createdProducts[0].id,
            quantity: 1,
        },
    });
    await prisma.cartItem.create({
        data: {
            userId: user.id,
            productId: createdProducts[3].id,
            quantity: 2,
        },
    });
    console.log('✅ Created sample cart');
    console.log('🎉 Database seeded successfully!');
    console.log('\n📧 Demo credentials:');
    console.log('Admin: admin@shop.test / Admin123!');
    console.log('User: user@shop.test / User123!');
}
main()
    .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map