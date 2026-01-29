"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FolderTree, Trash2 } from "lucide-react";
import { useState } from "react";

type Assignment = {
    id: number;
    domain: string;
    directory: string;
}

const initialAssignments: Assignment[] = [
    { id: 1, domain: "assets.example.com", directory: "/images/profiles" },
    { id: 2, domain: "cdn.my-app.dev", directory: "/videos/tutorials" },
];
const domains = ["assets.example.com", "cdn.my-app.dev", "static.project.io"];


export default function DirectoryAssignmentCard() {
    const [assignments, setAssignments] = useState(initialAssignments);

    return (
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FolderTree className="h-6 w-6 text-primary" />
                    <span className="font-headline">Directory Assignments</span>
                </CardTitle>
                <CardDescription>Assign directories to specific domains.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
                <div className="flex-grow">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Domain</TableHead>
                                <TableHead>Directory Path</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {assignments.map(item => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.domain}</TableCell>
                                    <TableCell>{item.directory}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <div className="mt-4 border-t pt-4 space-y-2">
                    <h4 className="text-sm font-medium">New Assignment</h4>
                     <div className="flex gap-2 items-center">
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select domain" />
                            </SelectTrigger>
                            <SelectContent>
                                {domains.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Input placeholder="/path/to/directory" />
                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Assign</Button>
                     </div>
                </div>
            </CardContent>
        </Card>
    );
}
