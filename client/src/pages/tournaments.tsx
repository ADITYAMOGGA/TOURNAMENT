import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSkeleton } from "@/components/ui/loading";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Flame, Trophy, Users, Clock, Calendar } from "lucide-react";
import { useLocation } from "wouter";

export default function Tournaments() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: tournaments, isLoading } = useQuery({
    queryKey: ["/api/tournaments"],
    retry: false,
  });

  const handleJoinTournament = (tournamentId: string) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to join tournaments",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }

    // TODO: Implement join tournament API call
    toast({
      title: "Feature Coming Soon",
      description: "Tournament registration will be available soon!",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-fire-red';
      case 'open': return 'bg-green-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-yellow-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'live': return 'Live';
      case 'open': return 'Open';
      case 'completed': return 'Completed';
      default: return 'Soon';
    }
  };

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
                <button onClick={() => setLocation('/')} className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">Home</button>
                <a href="#tournaments" className="text-gaming-black hover:text-fire-red transition-colors duration-200 font-medium">Tournaments</a>
                <a href="#leaderboard" className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">Leaderboard</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-2">
                  {user.profileImageUrl && (
                    <img 
                      src={user.profileImageUrl} 
                      alt="Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  )}
                  <span className="text-gaming-black font-medium">
                    {user.gamingUsername || user.firstName || "Player"}
                  </span>
                </div>
              ) : (
                <>
                  <Button 
                    onClick={() => window.location.href = "/api/login"}
                    variant="outline" 
                    className="border-fire-red text-fire-red hover:bg-fire-red hover:text-white"
                    data-testid="button-login"
                  >
                    Login
                  </Button>
                  <Button 
                    onClick={() => window.location.href = "/api/login"}
                    className="bg-fire-red text-white hover:bg-fire-red-dark"
                    data-testid="button-signup"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Tournaments Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gaming-black mb-4">Active Tournaments</h1>
          <p className="text-xl text-gray-600">
            Join ongoing competitions and showcase your Free Flame skills
          </p>
        </div>

        {/* Tournament Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, index) => (
              <Card key={index} className="overflow-hidden">
                <LoadingSkeleton className="w-full h-48" />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <LoadingSkeleton className="w-16 h-6" />
                    <LoadingSkeleton className="w-20 h-6" />
                  </div>
                  <LoadingSkeleton className="w-full h-6 mb-2" />
                  <LoadingSkeleton className="w-3/4 h-4 mb-4" />
                  <div className="flex items-center justify-between mb-4">
                    <LoadingSkeleton className="w-20 h-4" />
                    <LoadingSkeleton className="w-16 h-4" />
                  </div>
                  <LoadingSkeleton className="w-full h-10" />
                </div>
              </Card>
            ))
          ) : tournaments && tournaments.length > 0 ? (
            tournaments.map((tournament: any) => (
              <Card 
                key={tournament.id} 
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Tournament Image */}
                <div className="w-full h-48 bg-gradient-to-br from-fire-red to-fire-red-dark flex items-center justify-center">
                  <Trophy className="h-16 w-16 text-white" />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`${getStatusColor(tournament.status)} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {getStatusText(tournament.status)}
                    </span>
                    <span className="text-fire-red font-bold text-lg" data-testid={`text-prize-${tournament.id}`}>
                      ${tournament.prizePool}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gaming-black mb-2" data-testid={`text-tournament-name-${tournament.id}`}>
                    {tournament.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {tournament.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-gray-500">
                      <Users className="inline mr-1 h-4 w-4" />
                      <span data-testid={`text-participants-${tournament.id}`}>
                        {tournament.currentParticipants}/{tournament.maxParticipants}
                      </span> players
                    </div>
                    <div className="text-sm text-gray-500">
                      <Calendar className="inline mr-1 h-4 w-4" />
                      <span data-testid={`text-start-time-${tournament.id}`}>
                        {new Date(tournament.startTime).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => handleJoinTournament(tournament.id)}
                    className="w-full bg-fire-red text-white hover:bg-fire-red-dark"
                    disabled={tournament.status !== 'open' || tournament.currentParticipants >= tournament.maxParticipants}
                    data-testid={`button-join-${tournament.id}`}
                  >
                    {tournament.status === 'open' && tournament.currentParticipants < tournament.maxParticipants
                      ? 'Join Tournament'
                      : tournament.status === 'live'
                      ? 'In Progress'
                      : tournament.currentParticipants >= tournament.maxParticipants
                      ? 'Full'
                      : 'Closed'
                    }
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <Trophy className="h-24 w-24 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gaming-black mb-4">No Active Tournaments</h3>
              <p className="text-gray-600 mb-8">
                Check back soon for exciting new tournaments!
              </p>
              <Button 
                onClick={() => window.location.reload()}
                className="bg-fire-red text-white hover:bg-fire-red-dark"
                data-testid="button-refresh"
              >
                Refresh Page
              </Button>
            </div>
          )}
        </div>

        {/* Call to Action */}
        {tournaments && tournaments.length > 0 && (
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gaming-black mb-4">
                Ready to Compete?
              </h3>
              <p className="text-gray-600 mb-6">
                Join thousands of players in epic Free Flame tournaments. 
                Compete for prizes, glory, and the ultimate bragging rights!
              </p>
              {!user && (
                <Button 
                  onClick={() => window.location.href = "/api/login"}
                  className="bg-fire-red text-white px-8 py-3 text-lg hover:bg-fire-red-dark animate-glow"
                  data-testid="button-get-started"
                >
                  <Flame className="mr-2 h-5 w-5" />
                  Get Started Now
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
