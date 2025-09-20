import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { 
  BookOpen, 
  Target, 
  Calendar, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  AlertCircle, 
  Plus,
  FileText,
  Users
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [newNote, setNewNote] = useState({
    title: "",
    content: "",
    subject: "",
    tags: ""
  });

  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "",
    priority: "",
    deadline: ""
  });

  const [newSession, setNewSession] = useState({
    title: "",
    subject: "",
    date: "",
    startTime: "",
    endTime: "",
    location: "",
    type: ""
  });

  const handleCreateNote = async () => {
    if (!newNote.title.trim() || !newNote.content.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in both title and content",
        variant: "destructive",
      });
      return;
    }

    try {
      const { data, error } = await (supabase as any)
        .from('notes')
        .insert([
          {
            title: newNote.title,
            content: newNote.content,
            subject: newNote.subject || "General",
            tags: newNote.tags.split(",").map(tag => tag.trim()).filter(Boolean),
            user_id: (await supabase.auth.getUser()).data.user?.id
          }
        ])
        .select()
        .single();

      if (error) {
        console.error('Error creating note:', error);
        toast({
          title: "Authentication Required",
          description: "Please implement login to save notes persistently.",
          variant: "destructive",
        });
      } else {
        setNewNote({ title: "", content: "", subject: "", tags: "" });
        toast({
          title: "Success",
          description: "Note created successfully!",
        });
        // Navigate to notes page to see the created note
        navigate('/notes');
      }
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Authentication Required",
        description: "Please implement login to save notes persistently.",
        variant: "destructive",
      });
    }
  };

  const handleCreateGoal = () => {
    if (!newGoal.title.trim() || !newGoal.deadline) {
      alert("Please fill in title and deadline");
      return;
    }
    alert("Goal created! To save permanently, connect to Supabase.");
    setNewGoal({ title: "", description: "", category: "", priority: "", deadline: "" });
  };

  const handleCreateSession = () => {
    if (!newSession.title.trim() || !newSession.date || !newSession.startTime) {
      alert("Please fill in title, date, and start time");
      return;
    }
    alert("Study session scheduled! To save permanently, connect to Supabase.");
    setNewSession({ title: "", subject: "", date: "", startTime: "", endTime: "", location: "", type: "" });
  };

  const handleJoinStudyGroup = () => {
    alert("Study groups feature coming soon! Connect to Supabase for full functionality.");
  };

  // Mock data for demonstration
  const stats = [
    {
      title: "Study Hours This Week",
      value: "24.5",
      unit: "hours",
      change: "+12%",
      icon: Clock,
      color: "primary"
    },
    {
      title: "Completed Tasks",
      value: "18",
      unit: "tasks",
      change: "+25%",
      icon: CheckCircle,
      color: "accent"
    },
    {
      title: "Study Goals",
      value: "3/5",
      unit: "goals",
      change: "60%",
      icon: Target,
      color: "warning"
    },
    {
      title: "Study Sessions",
      value: "12",
      unit: "sessions",
      change: "+8%",
      icon: TrendingUp,
      color: "primary"
    }
  ];

  const recentNotes = [
    { title: "Software Engineering Principles", subject: "CS 101", time: "2 hours ago", status: "recent" },
    { title: "Database Design Patterns", subject: "CS 201", time: "1 day ago", status: "draft" },
    { title: "Project Management Methods", subject: "PM 301", time: "2 days ago", status: "complete" }
  ];

  const upcomingTasks = [
    { title: "Complete React Assignment", subject: "Web Development", due: "Tomorrow", priority: "high" },
    { title: "Prepare Presentation", subject: "Software Engineering", due: "Friday", priority: "medium" },
    { title: "Study for Midterm", subject: "Database Systems", due: "Next Week", priority: "low" }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, Student! 👋
          </h1>
          <p className="text-muted-foreground">
            You've completed 3 study sessions this week. Keep up the great work!
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden transition-smooth hover:shadow-medium">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2 mb-2">
                  <div className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mb-1">
                    {stat.unit}
                  </div>
                </div>
                <div className={`text-xs text-${stat.color} flex items-center gap-1`}>
                  <TrendingUp className="w-3 h-3" />
                  {stat.change} from last week
                </div>
              </CardContent>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-${stat.color}/20`}>
                <div className={`h-full bg-${stat.color} transition-all duration-1000`} style={{width: '70%'}} />
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Dialog>
            <DialogTrigger asChild>
              <Card className="p-6 hover:shadow-medium transition-smooth cursor-pointer border-2 border-dashed border-primary/20 hover:border-primary/40">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-500/10 rounded-lg">
                    <FileText className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">New Note</h3>
                    <p className="text-sm text-muted-foreground">Create study note</p>
                  </div>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Note</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Note title..."
                  value={newNote.title}
                  onChange={(e) => setNewNote({...newNote, title: e.target.value})}
                />
                <Input
                  placeholder="Subject (optional)"
                  value={newNote.subject}
                  onChange={(e) => setNewNote({...newNote, subject: e.target.value})}
                />
                <Textarea
                  placeholder="Write your note content here..."
                  className="min-h-32"
                  value={newNote.content}
                  onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                />
                <Input
                  placeholder="Tags (comma separated)"
                  value={newNote.tags}
                  onChange={(e) => setNewNote({...newNote, tags: e.target.value})}
                />
                <Button onClick={handleCreateNote} className="w-full">
                  Create Note
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Card className="p-6 hover:shadow-medium transition-smooth cursor-pointer border-2 border-dashed border-primary/20 hover:border-primary/40">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <Target className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Set Goal</h3>
                    <p className="text-sm text-muted-foreground">Define objective</p>
                  </div>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Goal</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Goal title..."
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                />
                <Textarea
                  placeholder="Describe your goal..."
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Select value={newGoal.category} onValueChange={(value) => setNewGoal({...newGoal, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Learning">Learning</SelectItem>
                      <SelectItem value="Skill Development">Skill Development</SelectItem>
                      <SelectItem value="Certification">Certification</SelectItem>
                      <SelectItem value="Project">Project</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={newGoal.priority} onValueChange={(value) => setNewGoal({...newGoal, priority: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})}
                />
                <Button onClick={handleCreateGoal} className="w-full">
                  Create Goal
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Card className="p-6 hover:shadow-medium transition-smooth cursor-pointer border-2 border-dashed border-primary/20 hover:border-primary/40">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-500/10 rounded-lg">
                    <Calendar className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Schedule Study</h3>
                    <p className="text-sm text-muted-foreground">Plan session</p>
                  </div>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Schedule Study Session</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Session title..."
                  value={newSession.title}
                  onChange={(e) => setNewSession({...newSession, title: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Subject"
                    value={newSession.subject}
                    onChange={(e) => setNewSession({...newSession, subject: e.target.value})}
                  />
                  <Select value={newSession.type} onValueChange={(value) => setNewSession({...newSession, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Session Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Study Session">Study Session</SelectItem>
                      <SelectItem value="Assignment">Assignment</SelectItem>
                      <SelectItem value="Group Study">Group Study</SelectItem>
                      <SelectItem value="Exam Prep">Exam Prep</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Input
                  type="date"
                  value={newSession.date}
                  onChange={(e) => setNewSession({...newSession, date: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="time"
                    placeholder="Start time"
                    value={newSession.startTime}
                    onChange={(e) => setNewSession({...newSession, startTime: e.target.value})}
                  />
                  <Input
                    type="time"
                    placeholder="End time"
                    value={newSession.endTime}
                    onChange={(e) => setNewSession({...newSession, endTime: e.target.value})}
                  />
                </div>
                <Input
                  placeholder="Location (optional)"
                  value={newSession.location}
                  onChange={(e) => setNewSession({...newSession, location: e.target.value})}
                />
                <Button onClick={handleCreateSession} className="w-full">
                  Schedule Session
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Card 
            className="p-6 hover:shadow-medium transition-smooth cursor-pointer border-2 border-dashed border-primary/20 hover:border-primary/40"
            onClick={handleJoinStudyGroup}
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-500/10 rounded-lg">
                <Users className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Join Study Group</h3>
                <p className="text-sm text-muted-foreground">Connect with peers</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Notes */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Recent Study Notes
                </CardTitle>
                <Link to="/notes">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    New Note
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentNotes.map((note, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-smooth">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{note.title}</h4>
                      <p className="text-sm text-muted-foreground">{note.subject} • {note.time}</p>
                    </div>
                  </div>
                  <Badge variant={note.status === 'recent' ? 'default' : note.status === 'draft' ? 'secondary' : 'outline'}>
                    {note.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-warning" />
                Upcoming Tasks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="p-4 border border-border rounded-lg hover:shadow-soft transition-smooth">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-foreground text-sm">{task.title}</h4>
                    <Badge 
                      variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{task.subject}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Due: {task.due}</span>
                    <Link to="/planner">
                      <Button size="sm" variant="ghost" className="h-8 px-3 text-xs">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Study Progress */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Weekly Study Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { subject: "Software Engineering", progress: 85, hours: "8.5h" },
                { subject: "Database Systems", progress: 65, hours: "6.2h" },
                { subject: "Web Development", progress: 75, hours: "7.1h" },
                { subject: "Project Management", progress: 45, hours: "4.2h" }
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1 mr-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{item.subject}</span>
                      <span className="text-sm text-muted-foreground">{item.hours}</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                  </div>
                  <div className="text-sm font-medium text-foreground w-12 text-right">
                    {item.progress}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;