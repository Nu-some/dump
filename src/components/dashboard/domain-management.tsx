"use client"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Globe, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const initialDomains = ["assets.example.com", "cdn.my-app.dev", "static.project.io"];

export default function DomainManagementCard() {
  const [domains, setDomains] = useState(initialDomains);
  const [newDomain, setNewDomain] = useState("");

  const handleAddDomain = () => {
    if (newDomain && !domains.includes(newDomain)) {
      setDomains([newDomain, ...domains]);
      setNewDomain("");
    }
  };

  const handleDeleteDomain = (domainToDelete: string) => {
    setDomains(domains.filter(d => d !== domainToDelete));
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-6 w-6 text-primary" />
          <span className="font-headline">Domains</span>
        </CardTitle>
        <CardDescription>Manage your custom domain names.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <div className="flex gap-2 mb-4">
            <Input 
              placeholder="e.g., cdn.new-project.com" 
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddDomain()}
            />
            <Button onClick={handleAddDomain} size="icon" className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus />
              <span className="sr-only">Add Domain</span>
            </Button>
          </div>
          <ScrollArea className="flex-grow">
            <ul className="space-y-2">
                {domains.map(domain => (
                <li key={domain} className="flex items-center justify-between rounded-md border p-2 text-sm pr-1">
                    <span className="truncate" title={domain}>{domain}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive" onClick={() => handleDeleteDomain(domain)}>
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete {domain}</span>
                    </Button>
                </li>
                ))}
            </ul>
          </ScrollArea>
      </CardContent>
    </Card>
  );
}
