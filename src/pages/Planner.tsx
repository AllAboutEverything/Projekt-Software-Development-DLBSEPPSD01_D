import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Calendar, Clock, BookOpen, MapPin } from "lucide-react";

const Planner = () => {
  const [studySessions, setStudySessions] = useState([
    {
      id: 1,
      title: "React Hooks Deep Dive",
      subject: "Web Development",
      date: "2024-01-25",
      startTime: "09:00",
      endTime: "11:00",
      location: "Library Room 203",
      type: "Study Session"
    },
    {
      id: 2,
      title: "Database Design Assignment",
      subject: "Database Systems",
      date: "2024-01-25",
      startTime: "14:00",
      endTime: "16:30",
      location: "Online",
      type: "Assignment"
    },
    {
      id: 3,
      title: "Algorithm Study Group",
      subject: "Computer Science",
      date: "2024-01-26",
      startTime: "10:00",
      endTime: "12:00",
      location: "Study Hall A",
      type: "Group Study"
    },
    {
      id: 4,
      title: "Math Exam Preparation",
      subject: "Mathematics",
      date: "2024-01-27",
      startTime: "13:00",
      endTime: "15:00",
      location: "Home",
      type: "Exam Prep"
    }
  ]);

  const [newSession, setNewSession] = useState({
    title: "",
    subject: "",
    date: "",
    startTime: "",
    endTime: "",
    location: "",
    type: ""
  });

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleCreateSession = () => {
    if (!newSession.title.trim() || !newSession.date || !newSession.startTime) return;
    
    const session = {
      id: Date.now(),
      title: newSession.title,
      subject: newSession.subject || "General",
      date: newSession.date,
      startTime: newSession.startTime,
      endTime: newSession.endTime || newSession.startTime,
      location: newSession.location || "Not specified",
      type: newSession.type || "Study Session"
    };
    
    setStudySessions([...studySessions, session].sort((a, b) => 
      new Date(a.date + ' ' + a.startTime).getTime() - new Date(b.date + ' ' + b.startTime).getTime()
    ));
    setNewSession({ title: "", subject: "", date: "", startTime: "", endTime: "", location: "", type: "" });
  };

  const getSessionsForDate = (date: string) => {
    return studySessions.filter(session => session.date === date);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Study Session": return "bg-blue-500/10 text-blue-700 border-blue-200";
      case "Assignment": return "bg-orange-500/10 text-orange-700 border-orange-200";
      case "Group Study": return "bg-green-500/10 text-green-700 border-green-200";
      case "Exam Prep": return "bg-red-500/10 text-red-700 border-red-200";
      default: return "bg-gray-500/10 text-gray-700 border-gray-200";
    }
  };

  const formatTime = (time: string) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getNextWeek = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const weekDates = getNextWeek();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Calendar className="w-8 h-8 text-primary" />
              Study Planner
            </h1>
            <p className="text-muted-foreground mt-2">
              Schedule and organize your study sessions
            </p>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Schedule Study
              </Button>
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
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{studySessions.length}</p>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {getSessionsForDate(new Date().toISOString().split('T')[0]).length}
                </p>
                <p className="text-sm text-muted-foreground">Today</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <Clock className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {studySessions.filter(s => s.type === "Study Session").length}
                </p>
                <p className="text-sm text-muted-foreground">Study Sessions</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-500/10 rounded-lg">
                <MapPin className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {studySessions.filter(s => s.type === "Assignment").length}
                </p>
                <p className="text-sm text-muted-foreground">Assignments</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Weekly View */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground">This Week</h2>
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
            {weekDates.map((date) => {
              const sessionsForDay = getSessionsForDate(date);
              const dayName = new Date(date).toLocaleDateString([], { weekday: 'short' });
              const dayNumber = new Date(date).getDate();
              const isToday = date === new Date().toISOString().split('T')[0];
              
              return (
                <Card key={date} className={`p-4 ${isToday ? 'ring-2 ring-primary' : ''}`}>
                  <div className="text-center mb-3">
                    <p className={`font-semibold ${isToday ? 'text-primary' : 'text-foreground'}`}>
                      {dayName}
                    </p>
                    <p className={`text-2xl font-bold ${isToday ? 'text-primary' : 'text-muted-foreground'}`}>
                      {dayNumber}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    {sessionsForDay.map((session) => (
                      <div 
                        key={session.id} 
                        className={`p-2 rounded-lg border text-xs ${getTypeColor(session.type)}`}
                      >
                        <p className="font-medium truncate">{session.title}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3" />
                          <span>{formatTime(session.startTime)}</span>
                        </div>
                      </div>
                    ))}
                    {sessionsForDay.length === 0 && (
                      <p className="text-xs text-muted-foreground text-center py-2">
                        No sessions
                      </p>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Detailed Schedule */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-foreground mb-6">All Sessions</h2>
          <div className="space-y-4">
            {studySessions.map((session) => (
              <Card key={session.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">{session.title}</h3>
                      <p className="text-muted-foreground">{session.subject}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(session.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {formatTime(session.startTime)} - {formatTime(session.endTime)}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {session.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  <Badge className={getTypeColor(session.type)}>
                    {session.type}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {studySessions.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No sessions scheduled</h3>
            <p className="text-muted-foreground">Schedule your first study session to get started</p>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Planner;