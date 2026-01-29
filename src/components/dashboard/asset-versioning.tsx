import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { GitBranch } from "lucide-react";

const assets = [
    { name: "main.js", versions: ["v1.0.0", "v1.0.1", "v1.1.0"], active: "v1.1.0" },
    { name: "logo.svg", versions: ["v1.0.0"], active: "v1.0.0" },
    { name: "theme.css", versions: ["v2.0.0", "v2.1.0", "v2.1.1"], active: "v2.1.1" },
]

export default function AssetVersioningCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <GitBranch className="h-6 w-6 text-primary" />
            <span className="font-headline">Asset Versioning</span>
        </CardTitle>
        <CardDescription>Manage and serve different versions of your assets.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Asset</TableHead>
                    <TableHead>Active Version</TableHead>
                    <TableHead className="w-[180px]">Switch Version</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {assets.map(asset => (
                    <TableRow key={asset.name}>
                        <TableCell className="font-medium">{asset.name}</TableCell>
                        <TableCell>
                            <Badge variant="secondary">{asset.active}</Badge>
                        </TableCell>
                        <TableCell>
                             <Select defaultValue={asset.active}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select version" />
                                </SelectTrigger>
                                <SelectContent>
                                    {asset.versions.map(v => (
                                        <SelectItem key={v} value={v}>{v}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
