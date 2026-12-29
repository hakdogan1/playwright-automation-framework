import { z } from 'zod';

/** The shape of each answer. A missing, extra or wrong field fails the test. Source: the OpenAPI file of the practice API. */
const userId = z.string().regex(/^u-\d+$/);
const date = z.iso.datetime();

export const sessionSchema = z.strictObject({ token: z.string().min(1), userId, expiresAt: date });

export const userSchema = z.strictObject({
  id: userId,
  email: z.email(),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string().nullable(),
  role: z.enum(['customer', 'qa', 'admin']),
  isActive: z.boolean(),
  lastLogin: date.nullable(),
  createdAt: date,
  updatedAt: date,
});

export const productSchema = z.strictObject({
  sku: z.string(),
  name: z.string(),
  category: z.string(),
  price: z.number().min(0),
  currency: z.string(),
  stock: z.int().min(0),
  isActive: z.boolean(),
  createdAt: date,
  updatedAt: date,
});

export const orderSchema = z.strictObject({
  orderId: z.string().regex(/^ord-\d+$/),
  userId,
  status: z.enum(['created', 'paid', 'shipped', 'delivered', 'cancelled']),
  total: z.number(),
  currency: z.string(),
  createdAt: date,
  updatedAt: date,
  items: z.array(z.strictObject({ sku: z.string(), name: z.string(), quantity: z.int(), unitPrice: z.number(), lineTotal: z.number() })),
  payments: z.array(z.strictObject({ id: z.int(), amount: z.number(), method: z.string(), status: z.string(), createdAt: date })),
});

export const reportJobSchema = z.strictObject({ jobId: z.string(), status: z.literal('queued'), etaSeconds: z.int() });
