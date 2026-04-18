"use client";

import { useConvexQuery } from "@/hooks/use-convex-query";
import { api } from "@/convex/_generated/api";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function GroupMembers({ members }) {
  const { data: currentUser } = useConvexQuery(api.users.getCurrentUser);

  if (!members || members.length === 0) {
    return (
      <div className="text-center py-4 text-muted-foreground italic">
        No members in this group
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {members.map((member) => {
        const isCurrentUser = member.id === currentUser?._id;
        const isAdmin = member.role === "admin";

        return (
          <div key={member.id} className="flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 border border-blue-100">
                <AvatarImage src={member.imageUrl} />
                <AvatarFallback className="bg-blue-50 text-blue-600 font-semibold">
                  {member.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-800">
                    {isCurrentUser ? "You" : member.name}
                  </span>
                  {isCurrentUser && (
                    <Badge 
                      variant="secondary" 
                      className="text-[10px] uppercase tracking-wider px-1.5 h-4 bg-blue-100 text-blue-700 hover:bg-blue-100 border-none"
                    >
                      Self
                    </Badge>
                  )}
                </div>
                {isAdmin && (
                  <span className="text-xs font-medium text-sky-600">
                    Group Admin
                  </span>
                )}
              </div>
            </div>

            {/* Optional: Add a subtle indicator for current user row */}
            {isCurrentUser && (
              <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            )}
          </div>
        );
      })}
    </div>
  );
}