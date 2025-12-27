'use client';

import { useState, useMemo, type FC } from 'react';
import type { DistributionList } from '@/types';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Pencil, Search } from 'lucide-react';
import { EditMetadataForm } from './edit-metadata-form';

interface DistributionListTableProps {
  initialData: DistributionList[];
}

const DistributionListTable: FC<DistributionListTableProps> = ({ initialData }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedDl, setSelectedDl] = useState<DistributionList | null>(null);

  const filteredData = useMemo(() => {
    if (!searchQuery) return initialData;
    const lowercasedQuery = searchQuery.toLowerCase();
    return initialData.filter(
      (dl) =>
        dl.displayName.toLowerCase().includes(lowercasedQuery) ||
        dl.mail.toLowerCase().includes(lowercasedQuery) ||
        dl.owner.toLowerCase().includes(lowercasedQuery) ||
        dl.purpose.toLowerCase().includes(lowercasedQuery)
    );
  }, [searchQuery, initialData]);

  const handleEditClick = (dl: DistributionList) => {
    setSelectedDl(dl);
    setIsSheetOpen(true);
  };
  
  const handleSheetOpenChange = (open: boolean) => {
    setIsSheetOpen(open);
    if (!open) {
      setSelectedDl(null);
    }
  }

  return (
    <div className="w-full">
      <div className="flex flex-col items-start gap-4 mb-6 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Distribution Lists</h2>
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, owner..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      <div className="border rounded-lg shadow-sm bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[250px]">Display Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Purpose</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length > 0 ? (
              filteredData.map((dl) => (
                <TableRow key={dl.id}>
                  <TableCell className="font-medium">{dl.displayName}</TableCell>
                  <TableCell className="text-muted-foreground">{dl.mail}</TableCell>
                  <TableCell>
                    <Badge variant={dl.groupType === 'Dynamic' ? 'default' : 'secondary'} className={dl.groupType === 'Dynamic' ? 'bg-primary/80' : ''}>
                      {dl.groupType}
                    </Badge>
                  </TableCell>
                  <TableCell>{dl.owner}</TableCell>
                  <TableCell className="max-w-xs truncate">{dl.purpose}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleEditClick(dl)}>
                      <Pencil className="w-4 h-4" />
                      <span className="sr-only">Edit Metadata</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      {selectedDl && (
        <Sheet open={isSheetOpen} onOpenChange={handleSheetOpenChange}>
          <SheetContent className="sm:max-w-lg">
            <SheetHeader>
              <SheetTitle className="font-headline">Edit Metadata for <span className="text-primary">{selectedDl.displayName}</span></SheetTitle>
              <SheetDescription>
                Update the custom metadata for this distribution list. This information helps others understand its purpose.
              </SheetDescription>
            </SheetHeader>
            <div className="py-4">
              <EditMetadataForm dl={selectedDl} onFinished={() => handleSheetOpenChange(false)} />
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
};

export default DistributionListTable;
