import {
  users,
  tournaments,
  tournamentParticipants,
  matchResults,
  type User,
  type UpsertUser,
  type Tournament,
  type InsertTournament,
  type TournamentParticipant,
  type InsertTournamentParticipant,
  type MatchResult,
  type InsertMatchResult,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Tournament operations
  getAllTournaments(): Promise<Tournament[]>;
  getTournament(id: string): Promise<Tournament | undefined>;
  createTournament(tournament: InsertTournament): Promise<Tournament>;
  updateTournament(id: string, updates: Partial<Tournament>): Promise<Tournament>;
  
  // Tournament participation
  joinTournament(data: InsertTournamentParticipant): Promise<TournamentParticipant>;
  getUserTournaments(userId: string): Promise<(TournamentParticipant & { tournament: Tournament })[]>;
  getTournamentParticipants(tournamentId: string): Promise<(TournamentParticipant & { user: User })[]>;
  
  // Match results
  createMatchResult(result: InsertMatchResult): Promise<MatchResult>;
  getUserMatchResults(userId: string): Promise<(MatchResult & { tournament: Tournament })[]>;
  
  // User statistics
  getUserStats(userId: string): Promise<{
    totalWins: number;
    totalEarnings: string;
    globalRank: number | null;
    recentMatches: (MatchResult & { tournament: Tournament })[];
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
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

  // Tournament operations
  async getAllTournaments(): Promise<Tournament[]> {
    return await db
      .select()
      .from(tournaments)
      .where(eq(tournaments.isActive, true))
      .orderBy(desc(tournaments.createdAt));
  }

  async getTournament(id: string): Promise<Tournament | undefined> {
    const [tournament] = await db
      .select()
      .from(tournaments)
      .where(eq(tournaments.id, id));
    return tournament;
  }

  async createTournament(tournament: InsertTournament): Promise<Tournament> {
    const [created] = await db
      .insert(tournaments)
      .values(tournament)
      .returning();
    return created;
  }

  async updateTournament(id: string, updates: Partial<Tournament>): Promise<Tournament> {
    const [updated] = await db
      .update(tournaments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(tournaments.id, id))
      .returning();
    return updated;
  }

  // Tournament participation
  async joinTournament(data: InsertTournamentParticipant): Promise<TournamentParticipant> {
    const [participant] = await db
      .insert(tournamentParticipants)
      .values(data)
      .returning();

    // Update tournament participant count
    await db
      .update(tournaments)
      .set({
        currentParticipants: sql`${tournaments.currentParticipants} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(tournaments.id, data.tournamentId));

    return participant;
  }

  async getUserTournaments(userId: string): Promise<(TournamentParticipant & { tournament: Tournament })[]> {
    return await db
      .select()
      .from(tournamentParticipants)
      .innerJoin(tournaments, eq(tournamentParticipants.tournamentId, tournaments.id))
      .where(eq(tournamentParticipants.userId, userId))
      .orderBy(desc(tournamentParticipants.registeredAt));
  }

  async getTournamentParticipants(tournamentId: string): Promise<(TournamentParticipant & { user: User })[]> {
    return await db
      .select()
      .from(tournamentParticipants)
      .innerJoin(users, eq(tournamentParticipants.userId, users.id))
      .where(eq(tournamentParticipants.tournamentId, tournamentId))
      .orderBy(desc(tournamentParticipants.registeredAt));
  }

  // Match results
  async createMatchResult(result: InsertMatchResult): Promise<MatchResult> {
    const [created] = await db
      .insert(matchResults)
      .values(result)
      .returning();
    return created;
  }

  async getUserMatchResults(userId: string): Promise<(MatchResult & { tournament: Tournament })[]> {
    return await db
      .select()
      .from(matchResults)
      .innerJoin(tournaments, eq(matchResults.tournamentId, tournaments.id))
      .where(eq(matchResults.userId, userId))
      .orderBy(desc(matchResults.createdAt))
      .limit(10);
  }

  // User statistics
  async getUserStats(userId: string): Promise<{
    totalWins: number;
    totalEarnings: string;
    globalRank: number | null;
    recentMatches: (MatchResult & { tournament: Tournament })[];
  }> {
    const user = await this.getUser(userId);
    const recentMatches = await this.getUserMatchResults(userId);
    
    return {
      totalWins: user?.totalWins || 0,
      totalEarnings: user?.totalEarnings || "0.00",
      globalRank: user?.globalRank || null,
      recentMatches: recentMatches.slice(0, 5),
    };
  }
}

export const storage = new DatabaseStorage();
