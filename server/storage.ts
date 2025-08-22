import { supabase } from "./db";

// Types for Supabase tables
export interface User {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  gamingUsername?: string;
  totalWins: number;
  totalEarnings: string;
  globalRank?: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertUser {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  gamingUsername?: string;
}

export interface Tournament {
  id: string;
  name: string;
  description?: string;
  prizePool: string;
  maxParticipants: number;
  currentParticipants: number;
  status: string;
  entryFee: string;
  startTime: string;
  endTime?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InsertTournament {
  name: string;
  description?: string;
  prizePool: string;
  maxParticipants: number;
  status?: string;
  entryFee?: string;
  startTime: string;
  endTime?: string;
  isActive?: boolean;
}

export interface TournamentParticipant {
  id: string;
  tournamentId: string;
  userId: string;
  registeredAt: string;
  finalRank?: number;
  kills?: number;
  earnings: string;
}

export interface InsertTournamentParticipant {
  tournamentId: string;
  userId: string;
}

export interface MatchResult {
  id: string;
  tournamentId: string;
  userId: string;
  rank: number;
  kills: number;
  damage: number;
  earnings: string;
  createdAt: string;
}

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
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return undefined;
    return data;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .upsert({
        ...userData,
        updatedAt: new Date().toISOString(),
        totalWins: 0,
        totalEarnings: "0.00",
        createdAt: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) throw new Error(error.message);
    return data;
  }

  // Tournament operations
  async getAllTournaments(): Promise<Tournament[]> {
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .eq('isActive', true)
      .order('createdAt', { ascending: false });
    
    if (error) throw new Error(error.message);
    return data || [];
  }

  async getTournament(id: string): Promise<Tournament | undefined> {
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return undefined;
    return data;
  }

  async createTournament(tournament: InsertTournament): Promise<Tournament> {
    const { data, error } = await supabase
      .from('tournaments')
      .insert({
        ...tournament,
        currentParticipants: 0,
        status: tournament.status || 'open',
        entryFee: tournament.entryFee || "0.00",
        isActive: tournament.isActive !== false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) throw new Error(error.message);
    return data;
  }

  async updateTournament(id: string, updates: Partial<Tournament>): Promise<Tournament> {
    const { data, error } = await supabase
      .from('tournaments')
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw new Error(error.message);
    return data;
  }

  // Tournament participation
  async joinTournament(data: InsertTournamentParticipant): Promise<TournamentParticipant> {
    const { data: participant, error } = await supabase
      .from('tournament_participants')
      .insert({
        ...data,
        registeredAt: new Date().toISOString(),
        earnings: "0.00",
      })
      .select()
      .single();
    
    if (error) throw new Error(error.message);

    // Update tournament participant count
    await supabase.rpc('increment_tournament_participants', { 
      tournament_id: data.tournamentId 
    });

    return participant;
  }

  async getUserTournaments(userId: string): Promise<(TournamentParticipant & { tournament: Tournament })[]> {
    const { data, error } = await supabase
      .from('tournament_participants')
      .select(`
        *,
        tournament:tournaments(*)
      `)
      .eq('userId', userId)
      .order('registeredAt', { ascending: false });
    
    if (error) throw new Error(error.message);
    return data || [];
  }

  async getTournamentParticipants(tournamentId: string): Promise<(TournamentParticipant & { user: User })[]> {
    const { data, error } = await supabase
      .from('tournament_participants')
      .select(`
        *,
        user:users(*)
      `)
      .eq('tournamentId', tournamentId)
      .order('registeredAt', { ascending: false });
    
    if (error) throw new Error(error.message);
    return data || [];
  }

  // Match results
  async createMatchResult(result: any): Promise<MatchResult> {
    const { data, error } = await supabase
      .from('match_results')
      .insert({
        ...result,
        createdAt: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) throw new Error(error.message);
    return data;
  }

  async getUserMatchResults(userId: string): Promise<(MatchResult & { tournament: Tournament })[]> {
    const { data, error } = await supabase
      .from('match_results')
      .select(`
        *,
        tournament:tournaments(*)
      `)
      .eq('userId', userId)
      .order('createdAt', { ascending: false })
      .limit(10);
    
    if (error) throw new Error(error.message);
    return data || [];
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
