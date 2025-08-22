import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Flame, Trophy, Shield, Users, Clock, Calendar } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();
  
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleSignup = () => {
    window.location.href = "/api/login";
  };

  const handleTournamentsPage = () => {
    setLocation("/tournaments");
  };

  const features = [
    {
      icon: Shield,
      title: "Secure Platform",
      description: "Advanced security measures and fair play detection ensure a safe gaming environment for all participants."
    },
    {
      icon: Trophy,
      title: "Amazing Prizes",
      description: "Compete for substantial cash prizes, exclusive in-game items, and recognition in the gaming community."
    },
    {
      icon: Users,
      title: "Community",
      description: "Join a vibrant community of passionate gamers and connect with players from around the world."
    }
  ];

  const mockTournaments = [
    {
      id: "1",
      name: "Pro League Championship",
      description: "Elite tournament for professional players and aspiring pros.",
      prizePool: "$5,000",
      participants: "248/256",
      timeRemaining: "2h 45m",
      status: "Live",
      statusColor: "bg-fire-red",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250"
    },
    {
      id: "2",
      name: "Rising Stars Cup",
      description: "Perfect for newcomers to competitive gaming scene.",
      prizePool: "$2,500",
      participants: "156/200",
      timeRemaining: "Starts tomorrow",
      status: "Open",
      statusColor: "bg-green-500",
      image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250"
    },
    {
      id: "3",
      name: "Grand Masters Elite",
      description: "The ultimate challenge for the world's best players.",
      prizePool: "$10,000",
      participants: "64/64",
      timeRemaining: "Next week",
      status: "Full",
      statusColor: "bg-yellow-500",
      image: "https://images.unsplash.com/photo-1586882829491-b81178aa622e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250"
    }
  ];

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
                <a href="#home" className="text-gaming-black hover:text-fire-red transition-colors duration-200 font-medium">Home</a>
                <button onClick={handleTournamentsPage} className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">Tournaments</button>
                <a href="#about" className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">About</a>
                <a href="#contact" className="text-gray-600 hover:text-fire-red transition-colors duration-200 font-medium">Contact</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                onClick={handleLogin}
                variant="outline" 
                className="border-fire-red text-fire-red hover:bg-fire-red hover:text-white"
                data-testid="button-login"
              >
                Login
              </Button>
              <Button 
                onClick={handleSignup}
                className="bg-fire-red text-white hover:bg-fire-red-dark animate-glow"
                data-testid="button-signup"
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-gray-50 to-red-50 py-20 animate-fadeIn">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slideInUp">
              <h1 className="text-5xl lg:text-6xl font-bold text-gaming-black mb-6 leading-tight">
                Elite <span className="text-fire-red">Free Flame</span><br />
                Tournaments
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Join the most prestigious Free Flame tournaments. Compete with the best players, 
                win amazing prizes, and become a legend in the gaming community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleSignup}
                  className="bg-fire-red text-white px-8 py-4 text-lg hover:bg-fire-red-dark animate-glow"
                  data-testid="button-join-tournament"
                >
                  <Trophy className="mr-2 h-5 w-5" />
                  Join Tournament
                </Button>
                <Button 
                  variant="outline"
                  className="border-fire-red text-fire-red px-8 py-4 text-lg hover:bg-fire-red hover:text-white"
                  data-testid="button-watch-demo"
                >
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center space-x-8 mt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gaming-black" data-testid="text-active-players">50K+</div>
                  <div className="text-sm text-gray-600">Active Players</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gaming-black" data-testid="text-tournaments">1.2K+</div>
                  <div className="text-sm text-gray-600">Tournaments</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-fire-red" data-testid="text-prize-money">$2M+</div>
                  <div className="text-sm text-gray-600">Prize Money</div>
                </div>
              </div>
            </div>
            {/* Website Features Preview */}
            <div className="space-y-6">
              {/* Tournament Creation Preview */}
              <div className="bg-white rounded-xl shadow-lg p-6 animate-slideInUp border-l-4 border-fire-red">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-fire-red rounded-xl flex items-center justify-center">
                    <Trophy className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gaming-black">Create Tournament</h3>
                    <p className="text-sm text-gray-600">Set up your own competitions</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Prize Pool:</span>
                    <span className="font-semibold text-fire-red">$5,000</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Max Players:</span>
                    <span className="font-semibold text-gaming-black">64</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-fire-red h-2 rounded-full w-3/4"></div>
                  </div>
                  <div className="text-xs text-gray-500">48/64 registered</div>
                </div>
              </div>

              {/* Live Tournament Preview */}
              <div className="bg-white rounded-xl shadow-lg p-6 animate-slideInUp border-l-4 border-green-500" style={{animationDelay: "0.2s"}}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                    <Users className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gaming-black">Live Match</h3>
                    <p className="text-sm text-gray-600">Watch teams compete</p>
                  </div>
                  <div className="ml-auto">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-semibold text-red-500">LIVE</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">T1</span>
                      </div>
                      <span className="font-semibold text-gaming-black">Fire Squad</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Kills:</span>
                      <span className="font-bold text-fire-red ml-1">23</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">T2</span>
                      </div>
                      <span className="font-semibold text-gaming-black">Elite Warriors</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Kills:</span>
                      <span className="font-bold text-fire-red ml-1">19</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Winning Preview */}
              <div className="bg-white rounded-xl shadow-lg p-6 animate-slideInUp border-l-4 border-yellow-500" style={{animationDelay: "0.4s"}}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
                    <Trophy className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gaming-black">Victory Royale!</h3>
                    <p className="text-sm text-gray-600">Congratulations Champion</p>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <div className="text-3xl font-bold text-yellow-500">🏆</div>
                  <div className="text-lg font-bold text-gaming-black">You Won $2,500!</div>
                  <div className="flex justify-center space-x-4 text-sm text-gray-600">
                    <span>Rank: #1</span>
                    <span>•</span>
                    <span>Kills: 15</span>
                    <span>•</span>
                    <span>Damage: 2,847</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gaming-black mb-4">Why Choose FF Tournament Pro?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the most professional and engaging Free Flame tournament platform 
              with cutting-edge features and seamless gameplay.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-fire-red rounded-2xl flex items-center justify-center mb-6 group-hover:animate-glow">
                  <feature.icon className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gaming-black mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Active Tournaments Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gaming-black mb-4">Active Tournaments</h2>
            <p className="text-xl text-gray-600">Join ongoing competitions and showcase your skills</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTournaments.map((tournament) => (
              <Card key={tournament.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <img 
                  src={tournament.image}
                  alt={`${tournament.name} tournament scene`}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`${tournament.statusColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {tournament.status}
                    </span>
                    <span className="text-fire-red font-bold text-lg" data-testid={`text-prize-${tournament.id}`}>
                      {tournament.prizePool}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gaming-black mb-2" data-testid={`text-tournament-name-${tournament.id}`}>
                    {tournament.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{tournament.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-gray-500">
                      <Users className="inline mr-1 h-4 w-4" />
                      <span data-testid={`text-participants-${tournament.id}`}>{tournament.participants}</span> players
                    </div>
                    <div className="text-sm text-gray-500">
                      <Clock className="inline mr-1 h-4 w-4" />
                      <span data-testid={`text-time-${tournament.id}`}>{tournament.timeRemaining}</span>
                    </div>
                  </div>
                  <Button 
                    onClick={handleSignup}
                    className="w-full bg-fire-red text-white hover:bg-fire-red-dark"
                    disabled={tournament.status === "Full"}
                    data-testid={`button-join-${tournament.id}`}
                  >
                    {tournament.status === "Full" ? "Full" : "Join Tournament"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button 
              onClick={handleTournamentsPage}
              variant="outline"
              className="border-fire-red text-fire-red px-8 py-4 text-lg hover:bg-fire-red hover:text-white"
              data-testid="button-view-all-tournaments"
            >
              View All Tournaments
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gaming-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-6">
                <Flame className="text-fire-red h-8 w-8 mr-2" />
                <span className="text-xl font-bold">FF Tournament Pro</span>
              </div>
              <p className="text-gray-400 mb-6">
                The premier destination for Free Flame tournaments. Join the elite gaming community today.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Tournaments</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Active Tournaments</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Upcoming Events</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Past Results</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Community</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Player Rankings</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Team Formation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Coaching</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-6">Support</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Tournament Rules</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2024 FF Tournament Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
