"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Network } from "lucide-react";

export default function CDNManagementCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Network className="h-6 w-6 text-primary" />
          <span className="font-headline">CDN Settings</span>
        </CardTitle>
        <CardDescription>Configure content delivery network options.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="caching">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="caching">Caching</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="rules">Rules</TabsTrigger>
          </TabsList>
          <TabsContent value="caching" className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cache-ttl">Default Cache TTL</Label>
              <Select defaultValue="1h">
                <SelectTrigger id="cache-ttl">
                  <SelectValue placeholder="Select TTL" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15m">15 minutes</SelectItem>
                  <SelectItem value="1h">1 hour</SelectItem>
                  <SelectItem value="4h">4 hours</SelectItem>
                  <SelectItem value="1d">1 day</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div className="space-y-0.5">
                <Label htmlFor="stale-while-revalidate">Stale While Revalidate</Label>
                <p className="text-xs text-muted-foreground">Serve stale content while fetching a fresh version.</p>
              </div>
              <Switch id="stale-while-revalidate" defaultChecked />
            </div>
          </TabsContent>
          <TabsContent value="security" className="mt-4 space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-3">
                <Label htmlFor="https">Force HTTPS</Label>
                <Switch id="https" defaultChecked />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
                <Label htmlFor="hsts">HSTS Enabled</Label>
                <Switch id="hsts" />
            </div>
          </TabsContent>
          <TabsContent value="rules" className="mt-4 space-y-2">
            <p className="text-sm text-muted-foreground">Set up custom rewrite and redirect rules.</p>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Add New Rule</Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
