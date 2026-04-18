"use client";

import { useRouter } from "next/navigation";
import { ExpenseForm } from "./components/expense-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

export default function NewExpensePage() {
  const router = useRouter();

  return (
    <div className="container max-w-3xl mx-auto py-10 px-4">
      <div className="mb-8">
        {/* Changed to a clean, bold slate text to match the new professional theme */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Add a new expense
        </h1>
        <p className="text-blue-600/80 font-medium mt-2">
          Record a new expense to split with others effortlessly
        </p>
      </div>

      <Card className="border-slate-200 shadow-xl shadow-blue-500/5">
        <CardContent className="pt-6">
          <Tabs defaultValue="individual" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 bg-slate-100/80 p-1">
              <TabsTrigger 
                value="individual"
                className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm font-semibold transition-all"
              >
                Individual Expense
              </TabsTrigger>
              <TabsTrigger 
                value="group"
                className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm font-semibold transition-all"
              >
                Group Expense
              </TabsTrigger>
            </TabsList>

            <TabsContent value="individual" className="mt-0 focus-visible:outline-none">
              <div className="rounded-xl bg-blue-50/30 p-1">
                <ExpenseForm
                  type="individual"
                  onSuccess={(id) => router.push(`/person/${id}`)}
                />
              </div>
            </TabsContent>

            <TabsContent value="group" className="mt-0 focus-visible:outline-none">
              <div className="rounded-xl bg-blue-50/30 p-1">
                <ExpenseForm
                  type="group"
                  onSuccess={(id) => router.push(`/groups/${id}`)}
                />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      <p className="text-center text-xs text-slate-400 mt-6 italic">
        Select "Group Expense" if you want to split this across multiple people at once.
      </p>
    </div>
  );
}