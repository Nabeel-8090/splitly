"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { api } from "@/convex/_generated/api";
import { useConvexMutation, useConvexQuery } from "@/hooks/use-convex-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

const settlementSchema = z.object({
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
      message: "Amount must be a positive number",
    }),
  note: z.string().optional(),
  paymentType: z.enum(["youPaid", "theyPaid"]),
});

export default function SettlementForm({ entityType, entityData, onSuccess }) {
  const { data: currentUser } = useConvexQuery(api.users.getCurrentUser);
  const createSettlement = useConvexMutation(api.settlements.createSettlement);
  const [selectedGroupMemberId, setSelectedGroupMemberId] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(settlementSchema),
    defaultValues: {
      amount: "",
      note: "",
      paymentType: "youPaid",
    },
  });

  const onSubmit = async (data) => {
    const amount = parseFloat(data.amount);
    try {
      let paidByUserId, receivedByUserId, groupId;

      if (entityType === "user") {
        paidByUserId = data.paymentType === "youPaid" ? currentUser._id : entityData.counterpart.userId;
        receivedByUserId = data.paymentType === "youPaid" ? entityData.counterpart.userId : currentUser._id;
      } else {
        if (!selectedGroupMemberId) return toast.error("Please select a member");
        paidByUserId = data.paymentType === "youPaid" ? currentUser._id : selectedGroupMemberId;
        receivedByUserId = data.paymentType === "youPaid" ? selectedGroupMemberId : currentUser._id;
        groupId = entityData.group.id;
      }

      await createSettlement.mutate({ amount, note: data.note, paidByUserId, receivedByUserId, groupId });
      toast.success("Settlement recorded successfully!");
      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error("Failed: " + error.message);
    }
  };

  if (!currentUser) return null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Entity specific balance UI */}
      {entityType === "user" ? (
        <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl">
          <h3 className="text-xs uppercase tracking-widest font-bold text-blue-600 mb-2">Current Balance</h3>
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-slate-700">
              {entityData.netBalance > 0 ? `${entityData.counterpart.name} owes you` : `You owe ${entityData.counterpart.name}`}
            </p>
            <span className={`text-xl font-bold ${entityData.netBalance >= 0 ? "text-blue-600" : "text-slate-900"}`}>
              ${Math.abs(entityData.netBalance).toFixed(2)}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <Label className="text-slate-600">Select group member to settle with</Label>
          <div className="grid gap-2">
            {entityData.balances.map((member) => (
              <div
                key={member.userId}
                className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${selectedGroupMemberId === member.userId
                    ? "border-blue-600 bg-blue-50/50 ring-1 ring-blue-600"
                    : "hover:bg-slate-50 border-slate-200"
                  }`}
                onClick={() => setSelectedGroupMemberId(member.userId)}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={member.imageUrl} />
                    <AvatarFallback className="bg-blue-100 text-blue-600 font-bold">{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-semibold">{member.name}</span>
                </div>
                <span className={`text-xs font-bold ${member.netBalance < 0 ? "text-blue-600" : "text-slate-500"}`}>
                  {member.netBalance < 0 ? `Owes you $${Math.abs(member.netBalance)}` : member.netBalance > 0 ? `You owe $${Math.abs(member.netBalance)}` : "Settled"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Payment direction & Inputs - Only shown for user type or when member selected in group */}
      {(entityType === "user" || selectedGroupMemberId) && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
          <div className="space-y-3">
            <Label>Payment Direction</Label>
            <RadioGroup
              defaultValue="youPaid"
              onValueChange={(v) => register("paymentType").onChange({ target: { name: "paymentType", value: v } })}
              className="grid grid-cols-2 gap-3"
            >
              <div className="relative">
                <RadioGroupItem value="youPaid" id="youPaid" className="peer sr-only" />
                <Label htmlFor="youPaid" className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-100 p-4 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50/50 cursor-pointer transition-all">
                  <span className="text-xs font-bold text-blue-600">I PAID</span>
                </Label>
              </div>
              <div className="relative">
                <RadioGroupItem value="theyPaid" id="theyPaid" className="peer sr-only" />
                <Label htmlFor="theyPaid" className="flex flex-col items-center justify-center rounded-xl border-2 border-slate-100 p-4 hover:bg-slate-50 peer-data-[state=checked]:border-blue-600 peer-data-[state=checked]:bg-blue-50/50 cursor-pointer transition-all">
                  <span className="text-xs font-bold text-slate-600">THEY PAID</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
              <Input
                id="amount"
                placeholder="0.00"
                type="number"
                step="0.01"
                className="pl-7 border-slate-200 focus-visible:ring-blue-600"
                {...register("amount")}
              />
            </div>
            {errors.amount && <p className="text-xs text-red-500 font-medium">{errors.amount.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <Textarea
              id="note"
              placeholder="What was this for?"
              className="resize-none border-slate-200 focus-visible:ring-blue-600"
              {...register("note")}
            />
          </div>
        </div>
      )}

      <Button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 rounded-xl transition-all shadow-md shadow-blue-200"
        disabled={isSubmitting || (entityType === "group" && !selectedGroupMemberId)}
      >
        {isSubmitting ? "Recording..." : "Record Settlement"}
      </Button>
    </form>
  );
}