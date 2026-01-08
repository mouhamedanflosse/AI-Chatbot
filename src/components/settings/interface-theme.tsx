"use client";

import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@afs/components/ui/card";
import { Button } from "@afs/components/ui/button";

const themes = [
  { id: "light", label: "Light" },
  { id: "auto", label: "Auto" },
  { id: "dark", label: "Dark" },
];

export default function InterfaceTheme() {
  const [selected, setSelected] = useState<string>("auto");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Interface Theme</CardTitle>
        <CardDescription>Select or customize your UI theme</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mt-2 flex items-center gap-4">
          {themes.map((t) => (
            <div key={t.id} className="flex flex-col items-center gap-2">
              <button
                onClick={() => setSelected(t.id)}
                className={`w-36 h-28 rounded-md border flex items-center justify-center flex-col p-2 transition-shadow ${
                  selected === t.id ? "ring-2 ring-amber-400" : "bg-transparent"
                }`}
                aria-pressed={selected === t.id}
              >
                <div className="w-full h-3 bg-muted rounded mb-2" />
                <div className="w-3/4 h-3 bg-muted/60 rounded" />
              </button>
              <span className="text-xs text-muted-foreground">{t.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button variant={selected === "auto" ? "default" : "outline"}>
            Apply
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
