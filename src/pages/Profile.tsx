import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  BookOpen, 
  Target, 
  Calendar, 
  Trophy, 
  Clock, 
  Users, 
  TrendingUp,
  Award,
  Star
} from "lucide-react";

const Profile = () => {
  const [profile] = useState({
    name: "Samuel Keidel",
    email: "alex.johnson@student.edu",
    university: "IU Internationale Hochschule",
    major: "Software engineering",
    year: "3rd Year",
    joinDate: "2023-02-01",
    totalStudyHours: 247,
    completedGoals: 12,
    activeStreak: 15,
    level: 8,
    experiencePoints: 3420,
    nextLevelXP: 4000
  });

  const achievements = [
    {
      id: 1,
      title: "Goal Crusher",
      description: "Complete 10 study goals",
      icon: Trophy,
      earned: true,
      earnedDate: "2024-01-20"
    },
    {
      id: 2,
      title: "Study Streak",
      description: "Study for 7 consecutive days",
      icon: Star,
      earned: true,
      earnedDate: "2024-01-15"
    },
    {
      id: 3,
      title: "Note Master",
      description: "Create 50 study notes",
      icon: BookOpen,
      earned: true,
      earnedDate: "2024-01-10"
    },
    {
      id: 4,
      title: "Time Manager",
      description: "Complete 100 hours of study",
      icon: Clock,
      earned: false,
      progress: 85
    },
    {
      id: 5,
      title: "Social Learner",
      description: "Join 5 study groups",
      icon: Users,
      earned: false,
      progress: 60
    },
    {
      id: 6,
      title: "Perfectionist",
      description: "Achieve 100% completion on 5 goals",
      icon: Award,
      earned: false,
      progress: 40
    }
  ];

  const studyStats = [
    { label: "Total Study Hours", value: "247h", icon: Clock, color: "text-blue-500" },
    { label: "Completed Goals", value: "12", icon: Target, color: "text-green-500" },
    { label: "Study Notes", value: "68", icon: BookOpen, color: "text-purple-500" },
    { label: "Study Sessions", value: "124", icon: Calendar, color: "text-orange-500" }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "goal_completed",
      title: "Completed 'React Advanced Patterns'",
      timestamp: "2024-01-23T14:30:00",
      points: 150
    },
    {
      id: 2,
      type: "study_session",
      title: "Studied Database Design for 2 hours",
      timestamp: "2024-01-23T10:00:00",
      points: 50
    },
    {
      id: 3,
      type: "note_created",
      title: "Created note 'Algorithm Complexity'",
      timestamp: "2024-01-22T16:45:00",
      points: 25
    },
    {
      id: 4,
      type: "achievement",
      title: "Earned 'Goal Crusher' achievement",
      timestamp: "2024-01-20T12:00:00",
      points: 200
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "goal_completed": return <Target className="w-4 h-4 text-green-500" />;
      case "study_session": return <Clock className="w-4 h-4 text-blue-500" />;
      case "note_created": return <BookOpen className="w-4 h-4 text-purple-500" />;
      case "achievement": return <Trophy className="w-4 h-4 text-yellow-500" />;
      default: return <User className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const experienceProgress = (profile.experiencePoints / profile.nextLevelXP) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <h1 className="text-3xl font-bold text-foreground">{profile.name}</h1>
                <Badge className="bg-primary/10 text-primary border-primary/20 w-fit">
                  Level {profile.level}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                <p>{profile.university}</p>
                <p>{profile.major}</p>
                <p>{profile.year}</p>
                <p>Member since {formatDate(profile.joinDate)}</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Experience Progress</span>
                  <span className="text-sm font-medium">
                    {profile.experiencePoints} / {profile.nextLevelXP} XP
                  </span>
                </div>
                <Progress value={experienceProgress} className="h-2" />
              </div>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="stats">Statistics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {studyStats.map((stat, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-muted rounded-lg">
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Recent Achievements */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-primary" />
                Recent Achievements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {achievements.filter(a => a.earned).slice(0, 3).map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <achievement.icon className="w-8 h-8 text-yellow-500" />
                    <div>
                      <p className="font-medium text-foreground">{achievement.title}</p>
                      <p className="text-sm text-muted-foreground">
                        Earned {formatDate(achievement.earnedDate!)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Study Streak */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Current Study Streak
              </h3>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary">{profile.activeStreak}</p>
                  <p className="text-sm text-muted-foreground">Days</p>
                </div>
                <div className="flex-1">
                  <p className="text-foreground font-medium mb-2">Keep it up!</p>
                  <p className="text-sm text-muted-foreground">
                    You've been studying consistently for {profile.activeStreak} days. 
                    Study today to maintain your streak!
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className={`p-6 ${achievement.earned ? 'bg-muted/30' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg ${
                      achievement.earned ? 'bg-yellow-500/10' : 'bg-muted'
                    }`}>
                      <achievement.icon className={`w-8 h-8 ${
                        achievement.earned ? 'text-yellow-500' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold ${
                        achievement.earned ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {achievement.description}
                      </p>
                      
                      {achievement.earned ? (
                        <Badge className="bg-green-500/10 text-green-700 border-green-200">
                          Earned {formatDate(achievement.earnedDate!)}
                        </Badge>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Progress</span>
                            <span className="text-xs font-medium">{achievement.progress}%</span>
                          </div>
                          <Progress value={achievement.progress} className="h-1" />
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                    {getActivityIcon(activity.type)}
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatTime(activity.timestamp)}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-primary border-primary/20">
                      +{activity.points} XP
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="stats" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Study Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Study Hours</span>
                    <span className="font-bold text-foreground">{profile.totalStudyHours}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Average per Week</span>
                    <span className="font-bold text-foreground">18h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Longest Session</span>
                    <span className="font-bold text-foreground">4.5h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Most Productive Day</span>
                    <span className="font-bold text-foreground">Tuesday</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Goal Progress</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Completed Goals</span>
                    <span className="font-bold text-foreground">{profile.completedGoals}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-bold text-foreground">87%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Average Days to Complete</span>
                    <span className="font-bold text-foreground">12 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Current Active Goals</span>
                    <span className="font-bold text-foreground">5</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </div>
  );
};

export default Profile;