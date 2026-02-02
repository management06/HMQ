"use client"

import { QrCode, Users, ChevronDown } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface SquadMember {
  id: string
  name: string
  avatar: string
  color: string
  isHost: boolean
}

interface CustomerHeaderProps {
  tableId: string
  squad?: {
    name: string
    code: string
    members: SquadMember[]
  } | null
  restaurantName?: string
}

const memberColors = [
  "bg-primary",
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-pink-500",
]

// Mock data for demonstration
const mockSquad = {
  name: "Birthday Dinner",
  code: "ABC123",
  members: [
    { id: "1", name: "You", avatar: "Y", color: memberColors[0], isHost: true },
    { id: "2", name: "Rahul", avatar: "R", color: memberColors[1], isHost: false },
    { id: "3", name: "Priya", avatar: "P", color: memberColors[2], isHost: false },
  ],
}

export function CustomerHeader({ 
  tableId, 
  squad = mockSquad,
  restaurantName = "Spice Garden" 
}: CustomerHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Restaurant Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
              <QrCode className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-foreground">{restaurantName}</p>
              <p className="text-xs text-muted-foreground">Table {tableId}</p>
            </div>
          </div>

          {/* Squad Info */}
          {squad ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary/10 border border-primary/20 hover:bg-primary/15 transition-colors"
                >
                  <div className="flex -space-x-2">
                    {squad.members.slice(0, 3).map((member) => (
                      <Avatar key={member.id} className={`w-6 h-6 border-2 border-background ${member.color}`}>
                        <AvatarFallback className={`${member.color} text-white text-[10px] font-medium`}>
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {squad.members.length > 3 && (
                      <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[10px] font-medium text-muted-foreground">
                        +{squad.members.length - 3}
                      </div>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-primary">{squad.members.length}</span>
                  <ChevronDown className="w-3 h-3 text-primary" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="px-3 py-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-foreground">{squad.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Code: <span className="font-mono font-semibold">{squad.code}</span>
                  </p>
                </div>
                <DropdownMenuSeparator />
                <div className="px-2 py-1">
                  <p className="text-xs text-muted-foreground px-2 mb-1">Members ({squad.members.length})</p>
                  {squad.members.map((member) => (
                    <DropdownMenuItem key={member.id} className="px-2 py-2">
                      <div className="flex items-center gap-2">
                        <Avatar className={`w-7 h-7 ${member.color}`}>
                          <AvatarFallback className={`${member.color} text-white text-xs`}>
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{member.name}</span>
                        {member.isHost && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-yellow-500/10 text-yellow-600 font-medium">
                            Host
                          </span>
                        )}
                      </div>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              <Users className="w-4 h-4" />
              Solo
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
