import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Target, Calendar, CheckCircle2, Clock } from "lucide-react";

const Goals = () => {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Complete React Advanced Course",
      description: "Finish all modules and build the final project",
      category: "Learning",
      priority: "High",
      progress: 75,
      deadline: "2024-02-15",
      status: "In Progress"
    },
    {
      id: 2,
      title: "Improve Algorithm Skills",
      description: "Solve 100 coding problems on LeetCode",
      category: "Skill Development",
      priority: "Medium",
      progress: 45,
      deadline: "2024-03-01",
      status: "In Progress"
    },
    {
      id: 3,
      title: "Database Certification",
      description: "Pass the MySQL certification exam",
      category: "Certification",
      priority: "High",
      progress: 100,
      deadline: "2024-01-30",
      status: "Completed"
    }
  ]);

  const [newGoal, setNewGoal] = useState({
    title: "",
    description: "",
    category: "",
    priority: "",
    deadline: ""
  });

  const handleCreateGoal = () => {
    if (!newGoal.title.trim() || !newGoal.deadline) return;
    
    const goal = {
      id: Date.now(),
      title: newGoal.title,
      description: newGoal.description,
      category: newGoal.category || "General",
      priority: newGoal.priority || "Medium",
      progress: 0,
      deadline: newGoal.deadline,
      status: "Not Started"
    };
    
    setGoals([goal, ...goals]);
    setNewGoal({ title: "", description: "", category: "", priority: "", deadline: "" });
  };

  const updateProgress = (id: number, newProgress: number) => {
    setGoals(goals.map(goal => 
      goal.id === id 
        ? { 
            ...goal, 
            progress: newProgress,
            status: newProgress === 100 ? "Completed" : newProgress > 0 ? "In Progress" : "Not Started"
          }
        : goal
    ));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-500";
      case "Medium": return "bg-yellow-500"; 
      case "Low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed": return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "In Progress": return <Clock className="w-5 h-5 text-blue-500" />;
      default: return <Target className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Target className="w-8 h-8 text-primary" />
              Study Goals
            </h1>
            <p className="text-muted-foreground mt-2">
              Set and track your academic objectives
            </p>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Set New Goal
              </Button>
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
        </div>

        {/* Goals Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{goals.length}</p>
                <p className="text-sm text-muted-foreground">Total Goals</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {goals.filter(g => g.status === "Completed").length}
                </p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Clock className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {goals.filter(g => g.status === "In Progress").length}
                </p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {Math.round(goals.reduce((acc, goal) => acc + goal.progress, 0) / goals.length) || 0}%
                </p>
                <p className="text-sm text-muted-foreground">Average Progress</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Goals List */}
        <div className="space-y-6">
          {goals.map((goal) => (
            <Card key={goal.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  {getStatusIcon(goal.status)}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      {goal.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">
                      {goal.description}
                    </p>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">{goal.category}</Badge>
                      <div className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(goal.priority)}`} />
                        <span className="text-xs text-muted-foreground">{goal.priority} Priority</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        Due {goal.deadline}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="text-sm font-medium text-foreground">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} className="h-2" />
                <div className="flex gap-2 mt-3">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => updateProgress(goal.id, Math.min(goal.progress + 10, 100))}
                    disabled={goal.progress >= 100}
                  >
                    +10%
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => updateProgress(goal.id, Math.min(goal.progress + 25, 100))}
                    disabled={goal.progress >= 100}
                  >
                    +25%
                  </Button>
                  {goal.progress < 100 && (
                    <Button 
                      size="sm" 
                      onClick={() => updateProgress(goal.id, 100)}
                    >
                      Mark Complete
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {goals.length === 0 && (
          <div className="text-center py-12">
            <Target className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No goals yet</h3>
            <p className="text-muted-foreground">Set your first academic goal to get started</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Goals;