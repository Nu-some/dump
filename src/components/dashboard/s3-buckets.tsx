"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Package, Plus } from "lucide-react";

export default function S3BucketsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-6 w-6 text-primary" />
          <span className="font-headline">S3 Buckets</span>
        </CardTitle>
        <CardDescription>Connect S3-compatible object storage.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center h-full">
        <div className="space-y-4">
            <div className="mx-auto w-fit rounded-full bg-secondary p-4">
                <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No buckets configured yet.</p>
            <Dialog>
                <DialogTrigger asChild>
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Plus className="mr-2 h-4 w-4" /> Add Bucket
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle>Add S3 Bucket</DialogTitle>
                    <DialogDescription>
                        Connect an S3-compatible storage bucket, like Synology C2.
                    </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="endpoint" className="text-right">
                        Endpoint
                        </Label>
                        <Input id="endpoint" placeholder="s3.region.synologyc2.com" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="bucket-name" className="text-right">
                        Bucket
                        </Label>
                        <Input id="bucket-name" placeholder="my-awesome-bucket" className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="access-key" className="text-right">
                        Access Key
                        </Label>
                        <Input id="access-key" className="col-span-3" />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="secret-key" className="text-right">
                        Secret Key
                        </Label>
                        <Input id="secret-key" type="password" className="col-span-3" />
                    </div>
                    </div>
                    <DialogFooter>
                    <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Save Bucket</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}
