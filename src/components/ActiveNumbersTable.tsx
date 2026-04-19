"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, RefreshCw, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { authService } from "@/services/authService";
import { numberService } from "@/services/numberService";
import type { NumberRecord } from "@/services/numberService";

export function ActiveNumbersTable() {
  const [numbers, setNumbers] = useState<NumberRecord[]>([]);
  const [timers, setTimers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadNumbers();
    const interval = setInterval(updateTimers, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadNumbers = async () => {
    try {
      const session = await authService.getCurrentSession();
      if (!session?.user) return;

      const activeNumbers = await numberService.getActiveNumbers(session.user.id);
      setNumbers(activeNumbers);

      // Initialize timers
      const newTimers: Record<string, number> = {};
      activeNumbers.forEach((num) => {
        const remaining = Math.floor(
          (new Date(num.expires_at).getTime() - Date.now()) / 1000
        );
        newTimers[num.id] = Math.max(0, remaining);
      });
      setTimers(newTimers);
    } catch (error) {
      console.error("Error loading numbers:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateTimers = () => {
    setTimers((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((id) => {
        if (updated[id] > 0) {
          updated[id] -= 1;
        } else {
          // Auto-expire
          numberService.expireNumber(id).catch(console.error);
        }
      });
      return updated;
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${type} copied to clipboard.`,
    });
  };

  const handleRefresh = async (numberId: string) => {
    try {
      // Simulate OTP arrival (in real app, this would check server)
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      await numberService.updateOTP(numberId, otp);
      await loadNumbers();
      
      toast({
        title: "OTP received!",
        description: "Check your active numbers table.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to refresh. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Active Numbers</CardTitle>
          <CardDescription>Loading your active numbers...</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Numbers</CardTitle>
        <CardDescription>
          Your purchased numbers will appear here with countdown timers
        </CardDescription>
      </CardHeader>
      <CardContent>
        {numbers.length > 0 ? (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Phone Number</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Time Remaining</TableHead>
                  <TableHead>OTP Code</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {numbers.map((number) => {
                  const remaining = timers[number.id] || 0;
                  const isExpiringSoon = remaining < 60;

                  return (
                    <TableRow key={number.id}>
                      <TableCell className="font-mono">
                        <div className="flex items-center gap-2">
                          <span>{number.phone_number}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              copyToClipboard(number.phone_number, "Phone number")
                            }
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{number.service}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock
                            className={`h-4 w-4 ${
                              isExpiringSoon ? "text-destructive" : "text-primary"
                            }`}
                          />
                          <span
                            className={`font-mono ${
                              isExpiringSoon ? "text-destructive font-semibold" : ""
                            }`}
                          >
                            {formatTime(remaining)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {number.otp ? (
                          <div className="flex items-center gap-2">
                            <code className="px-2 py-1 bg-muted rounded font-mono font-semibold text-lg">
                              {number.otp}
                            </code>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(number.otp!, "OTP")}
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <span className="text-foreground/40">Waiting...</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRefresh(number.id)}
                          disabled={!!number.otp}
                        >
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Refresh
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-12 text-foreground/60">
            <p>No active numbers yet.</p>
            <p className="text-sm mt-2">Purchase a number from the services above.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}