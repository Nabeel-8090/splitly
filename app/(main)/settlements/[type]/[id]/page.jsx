"use client";

import { useParams, useRouter } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { useConvexQuery } from "@/hooks/use-convex-query";
import { BarLoader } from "react-spinners";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Users } from "lucide-react";
import SettlementForm from "./components/settlement-form";

export default function SettlementPage() {
  const params = useParams();
  const router = useRouter();
  const { type, id } = params;

  const { data, isLoading } = useConvexQuery(
    api.settlements.getSettlementData,
    {
      entityType: type,
      entityId: id,
    }
  );

  if (isLoading) {
    return (
      <div className="container mx-auto py-12">
        {/* Updated loader to match blue theme */}
        <BarLoader width={"100%"} color="#2563eb" />
      </div>
    );
  }

  const handleSuccess = () => {
    if (type === "user") {
      router.push(`/person/${id}`);
    } else if (type === "group") {
      router.push(`/groups/${id}`);
    }
  };

  return (
    <div className="container mx-auto py-6 max-w-lg">
      <Button
        variant="outline"
        size="sm"
        className="mb-6 hover:text-blue-600 hover:border-blue-200 transition-colors"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="mb-8">
        {/* Changed gradient-title style to a solid blue/slate font for clarity */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Record a settlement
        </h1>
        <p className="text-blue-600/80 font-medium mt-1">
          {type === "user"
            ? `Settling up with ${data?.counterpart?.name}`
            : `Settling up in ${data?.group?.name}`}
        </p>
      </div>

      <Card className="border-blue-100 shadow-sm">
        <CardHeader className="border-b border-slate-50 pb-4">
          <div className="flex items-center gap-3">
            {type === "user" ? (
              <Avatar className="h-12 w-12 border-2 border-blue-50">
                <AvatarImage src={data?.counterpart?.imageUrl} />
                <AvatarFallback className="bg-blue-50 text-blue-600 font-bold">
                  {data?.counterpart?.name?.charAt(0) || "?"}
                </AvatarFallback>
              </Avatar>
            ) : (
              <div className="bg-blue-50 p-3 rounded-xl">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            )}
            <div>
              <CardTitle className="text-xl text-slate-800">
                {type === "user" ? data?.counterpart?.name : data?.group?.name}
              </CardTitle>
              {type === "group" && (
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Group Account
                </span>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <SettlementForm
            entityType={type}
            entityData={data}
            onSuccess={handleSuccess}
          />
        </CardContent>
      </Card>
    </div>
  );
}