import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Bell, CheckCircle2, Clock, AlertTriangle, Info, X } from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Assignment Due Tomorrow",
      message: "Database Design Assignment is due tomorrow at 11:59 PM",
      type: "urgent",
      timestamp: "2024-01-24T10:30:00",
      read: false
    },
    {
      id: 2,
      title: "Study Group Reminder",
      message: "Algorithm Study Group starts in 30 minutes at Study Hall A",
      type: "reminder",
      timestamp: "2024-01-24T09:30:00",
      read: false
    },
    {
      id: 3,
      title: "Goal Achievement",
      message: "Congratulations! You've completed your React Advanced Course goal",
      type: "success",
      timestamp: "2024-01-23T16:45:00",
      read: true
    },
    {
      id: 4,
      title: "New Study Material",
      message: "New notes have been shared in Computer Science group",
      type: "info",
      timestamp: "2024-01-23T14:20:00",
      read: true
    },
    {
      id: 5,
      title: "Study Session Scheduled",
      message: "React Hooks Deep Dive session scheduled for tomorrow at 9:00 AM",
      type: "info",
      timestamp: "2024-01-23T12:15:00",
      read: false
    }
  ]);

  const [settings, setSettings] = useState({
    assignments: true,
    studySessions: true,
    goals: true,
    studyGroups: true,
    achievements: true,
    emailNotifications: false,
    pushNotifications: true
  });

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "urgent": return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case "reminder": return <Clock className="w-5 h-5 text-orange-500" />;
      case "success": return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "info": return <Info className="w-5 h-5 text-blue-500" />;
      default: return <Bell className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "urgent": return "border-l-red-500 bg-red-50/50";
      case "reminder": return "border-l-orange-500 bg-orange-50/50";
      case "success": return "border-l-green-500 bg-green-50/50";
      case "info": return "border-l-blue-500 bg-blue-50/50";
      default: return "border-l-gray-500 bg-gray-50/50";
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return `${Math.floor(diffInHours * 60)} minutes ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Bell className="w-8 h-8 text-primary" />
              Notifications
              {unreadCount > 0 && (
                <Badge className="bg-red-500 text-white">{unreadCount}</Badge>
              )}
            </h1>
            <p className="text-muted-foreground mt-2">
              Stay updated with your study activities
            </p>
          </div>
          
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline">
              Mark All as Read
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Notifications List */}
          <div className="lg:col-span-2 space-y-4">
            {notifications.length === 0 ? (
              <Card className="p-8 text-center">
                <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No notifications</h3>
                <p className="text-muted-foreground">You're all caught up!</p>
              </Card>
            ) : (
              notifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`p-4 border-l-4 ${getNotificationColor(notification.type)} ${
                    !notification.read ? 'ring-1 ring-primary/20' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          {!notification.read && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs"
                            >
                              Mark Read
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteNotification(notification.id)}
                            className="text-muted-foreground hover:text-red-500"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {formatTimestamp(notification.timestamp)}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Notification Settings */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg text-foreground mb-4">
                Notification Settings
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Assignment Reminders</p>
                    <p className="text-xs text-muted-foreground">Get notified about upcoming assignments</p>
                  </div>
                  <Switch
                    checked={settings.assignments}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, assignments: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Study Sessions</p>
                    <p className="text-xs text-muted-foreground">Reminders for scheduled study sessions</p>
                  </div>
                  <Switch
                    checked={settings.studySessions}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, studySessions: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Goal Updates</p>
                    <p className="text-xs text-muted-foreground">Progress and achievement notifications</p>
                  </div>
                  <Switch
                    checked={settings.goals}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, goals: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Study Groups</p>
                    <p className="text-xs text-muted-foreground">Group activities and updates</p>
                  </div>
                  <Switch
                    checked={settings.studyGroups}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, studyGroups: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Achievements</p>
                    <p className="text-xs text-muted-foreground">Celebrate your success</p>
                  </div>
                  <Switch
                    checked={settings.achievements}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, achievements: checked})
                    }
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg text-foreground mb-4">
                Delivery Methods
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, emailNotifications: checked})
                    }
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Push Notifications</p>
                    <p className="text-xs text-muted-foreground">In-app notifications</p>
                  </div>
                  <Switch
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) => 
                      setSettings({...settings, pushNotifications: checked})
                    }
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Notifications;