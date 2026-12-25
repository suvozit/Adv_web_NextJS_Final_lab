import type { Product } from "../types/product";

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        description: "Premium smartphone",
        price: 999.99,
        stock: 50,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-20",
        updatedAt: "2026-12-20"
    },
    {
        id: 2,
        name: "Laptop",
        description: "High performance laptop",
        price: 850,
        stock: 25,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-20",
        updatedAt: "2026-12-20"
    },
    {
        id: 3,
        name: "T-Shirt",
        description: "Cotton T-Shirt",
        price: 20,
        stock: 100,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-21",
        updatedAt: "2026-12-21"
    },
    {
        id: 4,
        name: "Jeans",
        description: "Comfortable denim jeans",
        price: 45,
        stock: 30,
        category: "Clothing",
        isActive: false,
        createdAt: "2026-12-21",
        updatedAt: "2026-12-21"
    },
    {
        id: 5,
        name: "Refrigerator",
        description: "Energy efficient refrigerator",
        price: 500,
        stock: 15,
        category: "Home Appliances",
        isActive: true,
        createdAt: "2026-12-22",
        updatedAt: "2026-12-22"
    },
    {
        id: 6,
        name: "Microwave Oven",
        description: null,
        price: 150,
        stock: 8,
        category: "Home Appliances",
        isActive: true,
        createdAt: "2026-12-22",
        updatedAt: "2026-12-22"
    }
];