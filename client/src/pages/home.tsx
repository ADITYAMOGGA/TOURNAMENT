import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LoadingPage } from "@/components/ui/loading";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Trophy, DollarSign, TrendingUp, Flame, Users, Clock } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, authLoading, toast]);

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/user/stats"],
    enabled: !!user,
    retry: false,
  });

  const { data: userTournaments, isLoading: tournamentsLoading } = useQuery({
    queryKey: ["/api/user/tournaments"],
    enabled: !!user,
    retry: false,
  });

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleTournamentsPage = () => {
    setLocation("/tournaments");
  };

  if (authLoading || !user) {
    return <LoadingPage />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex-shrink-0 flex items-center">
                <Flame className="text-fire-red h-8 w-8 mr-2" />
                <span className="text-xl font-bold text-gaming-black">FF Tournament Pro</span>
              </div>
              <div className="hidden md:flex space-x-8">
                <a href="#dashboard" className="text-gaming-black hover:text-fire-red transition-colors duration-200 font-medium">Dashboard</a>
                <button onClick={handleTournamentsPage} className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">Tournaments</button>
                <a href="#profile" className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">Profile</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {user.profileImageUrl && (
                  <img 
                    src={user.profileImageUrl} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full object-cover"
                    data-testid="img-profile-avatar"
                  />
                )}
                <span className="text-gaming-black font-medium" data-testid="text-username">
                  {user.gamingUsername || user.firstName || "Player"}
                </span>
              </div>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="border-fire-red text-fire-red hover:bg-fire-red hover:text-white"
                data-testid="button-logout"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gaming-black mb-2">
            Welcome back, <span data-testid="text-dashboard-username">{user.gamingUsername || user.firstName || "Player"}</span>!
          </h1>
          <p className="text-gray-600">Your tournament dashboard and statistics</p>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-fire-red rounded-xl flex items-center justify-center">
                <Trophy className="text-white h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-fire-red" data-testid="text-tournament-wins">
                {statsLoading ? "..." : userStats?.totalWins || 0}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gaming-black">Tournament Wins</h3>
            <p className="text-sm text-gray-600">All time</p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <DollarSign className="text-white h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-green-500" data-testid="text-total-earnings">
                {statsLoading ? "..." : `$${userStats?.totalEarnings || "0.00"}`}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gaming-black">Total Earnings</h3>
            <p className="text-sm text-gray-600">All time</p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-white h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-blue-500" data-testid="text-global-rank">
                {statsLoading ? "..." : userStats?.globalRank ? `#${userStats.globalRank}` : "Unranked"}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gaming-black">Global Rank</h3>
            <p className="text-sm text-gray-600">Current season</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Tournaments */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold text-gaming-black mb-4">Active Tournaments</h3>
            <div className="space-y-4">
              {tournamentsLoading ? (
                <p className="text-gray-600">Loading tournaments...</p>
              ) : userTournaments && userTournaments.length > 0 ? (
                userTournaments.map((participation: any) => (
                  <div key={participation.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gaming-black" data-testid={`text-tournament-name-${participation.id}`}>
                        {participation.tournament.name}
                      </h4>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                        Registered
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{participation.tournament.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-fire-red font-semibold" data-testid={`text-prize-pool-${participation.id}`}>
                        ${participation.tournament.prizePool} Prize
                      </span>
                      <span className="text-gray-500">
                        Status: {participation.tournament.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No active tournaments</p>
                  <Button onClick={handleTournamentsPage} className="bg-fire-red text-white hover:bg-fire-red-dark" data-testid="button-browse-tournaments">
                    Browse Tournaments
                  </Button>
                </div>
              )}
            </div>
          </Card>
          
          {/* Recent Matches */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold text-gaming-black mb-4">Recent Matches</h3>
            <div className="space-y-4">
              {statsLoading ? (
                <p className="text-gray-600">Loading matches...</p>
              ) : userStats?.recentMatches && userStats.recentMatches.length > 0 ? (
                userStats.recentMatches.map((match: any) => (
                  <div key={match.id} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gaming-black" data-testid={`text-match-tournament-${match.id}`}>
                        {match.tournament.name}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        match.rank <= 3 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {match.rank <= 3 ? 'Victory' : 'Defeat'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        Kills: <span className="font-semibold" data-testid={`text-match-kills-${match.id}`}>{match.kills}</span>
                      </span>
                      <span className="text-gray-600">
                        Rank: <span className="font-semibold" data-testid={`text-match-rank-${match.id}`}>#{match.rank}</span>
                      </span>
                      <span className="text-fire-red font-semibold" data-testid={`text-match-earnings-${match.id}`}>
                        +${match.earnings}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No recent matches</p>
                  <Button onClick={handleTournamentsPage} className="bg-fire-red text-white hover:bg-fire-red-dark" data-testid="button-join-tournament">
                    Join Your First Tournament
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
