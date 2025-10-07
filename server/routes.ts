import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { detectBillCategory } from "./openai";
import { insertBillSchema } from "@shared/schema";
import { getNextDueDate } from "../client/src/lib/dateUtils";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Get all bills for current user
  app.get("/api/bills", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bills = await storage.getBillsByUserId(userId);
      res.json(bills);
    } catch (error) {
      console.error("Error fetching bills:", error);
      res.status(500).json({ message: "Failed to fetch bills" });
    }
  });

  // Create a new bill
  app.post("/api/bills", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Validate request body
      const validatedData = insertBillSchema.parse(req.body);
      
      const bill = await storage.createBill({
        ...validatedData,
        userId,
      });
      
      res.json(bill);
    } catch (error: any) {
      console.error("Error creating bill:", error);
      res.status(400).json({ message: error.message || "Failed to create bill" });
    }
  });

  // Update a bill
  app.patch("/api/bills/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      
      const bill = await storage.updateBill(id, userId, req.body);
      
      if (!bill) {
        return res.status(404).json({ message: "Bill not found" });
      }
      
      res.json(bill);
    } catch (error: any) {
      console.error("Error updating bill:", error);
      res.status(400).json({ message: error.message || "Failed to update bill" });
    }
  });

  // Delete a bill
  app.delete("/api/bills/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      
      const success = await storage.deleteBill(id, userId);
      
      if (!success) {
        return res.status(404).json({ message: "Bill not found" });
      }
      
      res.json({ message: "Bill deleted successfully" });
    } catch (error) {
      console.error("Error deleting bill:", error);
      res.status(500).json({ message: "Failed to delete bill" });
    }
  });

  // Toggle bill paid status
  app.post("/api/bills/:id/toggle-paid", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      
      const bill = await storage.getBillById(id, userId);
      
      if (!bill) {
        return res.status(404).json({ message: "Bill not found" });
      }
      
      const newPaidStatus = !bill.isPaid;
      
      // If marking as paid and bill is recurring, create next occurrence
      if (newPaidStatus && bill.isRecurring && bill.recurringFrequency) {
        // Record payment
        await storage.addPaymentHistory({
          billId: bill.id,
          userId,
          paidDate: new Date(),
          amount: bill.amount,
        });
        
        // Calculate next due date
        const nextDueDate = getNextDueDate(bill.dueDate, bill.recurringFrequency);
        
        // Update current bill with next due date and mark as unpaid
        await storage.updateBill(id, userId, {
          dueDate: nextDueDate.toISOString(),
          isPaid: false,
        });
      } else {
        // Just toggle the paid status
        await storage.updateBill(id, userId, {
          isPaid: newPaidStatus,
        });
        
        if (newPaidStatus) {
          // Record payment
          await storage.addPaymentHistory({
            billId: bill.id,
            userId,
            paidDate: new Date(),
            amount: bill.amount,
          });
        }
      }
      
      const updatedBill = await storage.getBillById(id, userId);
      res.json(updatedBill);
    } catch (error) {
      console.error("Error toggling bill status:", error);
      res.status(500).json({ message: "Failed to toggle bill status" });
    }
  });

  // AI category detection
  app.post("/api/bills/detect-category", isAuthenticated, async (req: any, res) => {
    try {
      const { title } = req.body;
      
      if (!title) {
        return res.status(400).json({ message: "Title is required" });
      }
      
      const category = await detectBillCategory(title);
      res.json({ category });
    } catch (error) {
      console.error("Error detecting category:", error);
      res.status(500).json({ message: "Failed to detect category" });
    }
  });

  // Get payment history
  app.get("/api/payment-history", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const history = await storage.getPaymentHistoryByUserId(userId);
      res.json(history);
    } catch (error) {
      console.error("Error fetching payment history:", error);
      res.status(500).json({ message: "Failed to fetch payment history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
