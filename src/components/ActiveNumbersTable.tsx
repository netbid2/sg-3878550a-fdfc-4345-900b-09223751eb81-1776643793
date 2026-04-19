"use client";

import { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActiveNumber {
  id: string;
  service: string;
  number: string;
  expiresIn: number;
  otp: string | null;
  status: "waiting" | "received";
}

const mockActiveNumbers: ActiveNumber[] = [
  {
    id: "1",
    service: "Google",
    number: "+1 (555) 123-4567",
    expiresIn: 580,
    otp: "847392",
    status: "received",
  },
  {
    id: "2",
    service: "WhatsApp",
    number: "+1 (555) 987-6543",
    expiresIn: 420,
    otp: null,
    status: "waiting",
  },
  {
    id: "3",
    service: "Tinder",
    number: "+1 (555) 246-8135",
    expiresIn: 290,
    otp: null,
    status: "waiting",
  },
];

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function ActiveNumbersTable() {
  const [numbers, setNumbers] = useState<ActiveNumber[]>(mockActiveNumbers);

  useEffect(() => {
    const timer = setInterval(() => {
      setNumbers((prev) =>
        prev.map((num) => ({
          ...num,
          expiresIn: Math.max(0, num.expiresIn - 1),
        }))
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Numbers</CardTitle>
        <CardDescription>Your currently active virtual numbers waiting for OTP</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Phone Number</TableHead>
              <TableHead>Time Remaining</TableHead>
              <TableHead>OTP Code</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {numbers.map((num) => (
              <TableRow key={num.id}>
                <TableCell className="font-medium">{num.service}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{num.number}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(num.number)}
                      className="h-6 w-6 p-0"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <span
                    className={cn(
                      "font-mono text-sm font-semibold",
                      num.expiresIn < 60 ? "text-red-600" : "text-foreground"
                    )}
                  >
                    {formatTime(num.expiresIn)}
                  </span>
                </TableCell>
                <TableCell>
                  {num.otp ? (
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="font-mono text-base px-3 py-1">
                        {num.otp}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(num.otp!)}
                        className="h-6 w-6 p-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <Badge variant="secondary" className="text-xs">
                      Waiting...
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Refresh
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {numbers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-foreground/60">No active numbers. Get a number from the services above.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}