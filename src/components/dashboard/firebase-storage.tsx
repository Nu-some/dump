import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Database, File, Folder, MoreHorizontal, UploadCloud } from "lucide-react";

const mockFiles = [
    { name: "images", type: "folder", size: "—", modified: "2024-05-20" },
    { name: "videos", type: "folder", size: "—", modified: "2024-05-19" },
    { name: "styles.css", type: "file", size: "15 KB", modified: "2024-05-21" },
    { name: "index.html", type: "file", size: "2 KB", modified: "2024-05-18" },
]

export default function FirebaseStorageCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Database className="h-6 w-6 text-primary" />
                <span className="font-headline">Firebase Storage</span>
            </div>
            <Button variant="outline" size="sm">
                <UploadCloud className="mr-2 h-4 w-4" />
                Upload
            </Button>
        </CardTitle>
        <CardDescription>Directly access and manage your stored files.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Modified</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {mockFiles.map(file => (
                    <TableRow key={file.name}>
                        <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                                {file.type === 'folder' ? <Folder className="h-4 w-4 text-primary" /> : <File className="h-4 w-4 text-muted-foreground" />}
                                <span>{file.name}</span>
                            </div>
                        </TableCell>
                        <TableCell>{file.size}</TableCell>
                        <TableCell>{file.modified}</TableCell>
                        <TableCell className="text-right">
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>View</DropdownMenuItem>
                                    <DropdownMenuItem>Download</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
