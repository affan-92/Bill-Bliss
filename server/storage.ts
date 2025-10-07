import {
  users,
  bills,
  paymentHistory,
  type User,
  type UpsertUser,
  type Bill,
  type InsertBill,
  type PaymentHistory,
  type InsertPaymentHistory,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User operations - Required for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Bill operations
  getBillsByUserId(userId: string): Promise<Bill[]>;
  getBillById(id: string, userId: string): Promise<Bill | undefined>;
  createBill(bill: Omit<InsertBill, "userId"> & { userId: string }): Promise<Bill>;
  updateBill(id: string, userId: string, data: Partial<InsertBill>): Promise<Bill | undefined>;
  deleteBill(id: string, userId: string): Promise<boolean>;
  
  // Payment history operations
  addPaymentHistory(history: InsertPaymentHistory & { userId: string }): Promise<PaymentHistory>;
  getPaymentHistoryByUserId(userId: string): Promise<PaymentHistory[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Bill operations
  async getBillsByUserId(userId: string): Promise<Bill[]> {
    return await db
      .select()
      .from(bills)
      .where(eq(bills.userId, userId))
      .orderBy(desc(bills.dueDate));
  }

  async getBillById(id: string, userId: string): Promise<Bill | undefined> {
    const [bill] = await db
      .select()
      .from(bills)
      .where(and(eq(bills.id, id), eq(bills.userId, userId)));
    return bill;
  }

  async createBill(billData: Omit<InsertBill, "userId"> & { userId: string }): Promise<Bill> {
    const [bill] = await db
      .insert(bills)
      .values({
        ...billData,
        dueDate: new Date(billData.dueDate),
      })
      .returning();
    return bill;
  }

  async updateBill(id: string, userId: string, data: Partial<InsertBill>): Promise<Bill | undefined> {
    const updateData: any = { ...data, updatedAt: new Date() };
    if (data.dueDate) {
      updateData.dueDate = new Date(data.dueDate);
    }
    
    const [bill] = await db
      .update(bills)
      .set(updateData)
      .where(and(eq(bills.id, id), eq(bills.userId, userId)))
      .returning();
    return bill;
  }

  async deleteBill(id: string, userId: string): Promise<boolean> {
    const result = await db
      .delete(bills)
      .where(and(eq(bills.id, id), eq(bills.userId, userId)))
      .returning();
    return result.length > 0;
  }

  // Payment history operations
  async addPaymentHistory(history: InsertPaymentHistory & { userId: string }): Promise<PaymentHistory> {
    const [payment] = await db
      .insert(paymentHistory)
      .values({
        ...history,
        paidDate: new Date(history.paidDate),
      })
      .returning();
    return payment;
  }

  async getPaymentHistoryByUserId(userId: string): Promise<PaymentHistory[]> {
    return await db
      .select()
      .from(paymentHistory)
      .where(eq(paymentHistory.userId, userId))
      .orderBy(desc(paymentHistory.paidDate));
  }
}

export const storage = new DatabaseStorage();
