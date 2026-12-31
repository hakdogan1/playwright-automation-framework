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

export const changedRoleSchema = z.strictObject({ id: userId, role: z.string(), updatedAt: date, updatedBy: z.email() });

export const addressSchema = z.strictObject({
  id: z.int(),
  type: z.enum(['shipping', 'billing']),
  street: z.string(),
  city: z.string(),
  postalCode: z.string(),
  country: z.string(),
});
export const addressListSchema = z.strictObject({ data: z.array(addressSchema) });

export const categoryListSchema = z.strictObject({
  data: z.array(z.strictObject({ id: z.int(), name: z.string(), parent: z.string().nullable(), productCount: z.int() })),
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

/** A list with page numbers. */
const pageOf = <T extends z.ZodType>(item: T) =>
  z.strictObject({ data: z.array(item), page: z.int(), limit: z.int(), total: z.int(), totalPages: z.int() });

export const productPageSchema = pageOf(productSchema);

export const reviewSchema = z.strictObject({
  id: z.int(),
  userId,
  sku: z.string(),
  rating: z.int(),
  comment: z.string().nullable(),
  createdAt: date,
});
export const reviewListSchema = z.strictObject({
  data: z.array(reviewSchema.omit({ userId: true, sku: true }).extend({ firstName: z.string() })),
  total: z.int(),
  averageRating: z.number().nullable(),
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
/** An order in a list has no products and no payments. */
export const orderPageSchema = pageOf(orderSchema.omit({ items: true, payments: true }));

export const reportJobSchema = z.strictObject({ jobId: z.string(), status: z.literal('queued'), etaSeconds: z.int() });

export const auditPageSchema = pageOf(
  z.strictObject({
    id: z.int(),
    action: z.string(),
    entity: z.string(),
    entityId: z.int().nullable(),
    changedBy: z.string().nullable(),
    details: z.record(z.string(), z.unknown()),
    createdAt: date,
  }),
);
