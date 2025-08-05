import { getWaitlist } from '@/lib/waitlist-store';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const dynamic = 'force-dynamic';

export default function WaitlistPage() {
  const waitlist = getWaitlist();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-12 md:py-24 lg:py-32">
        <div className="container max-w-4xl px-4 md:px-6">
          <Card>
            <CardHeader>
              <CardTitle>Waitlist Submissions</CardTitle>
              <CardDescription>This is a list of emails submitted to the waitlist. In a real application, this page would be protected.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Email</TableHead>
                      <TableHead className="text-right">Submission Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {waitlist.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center h-24">
                          No submissions yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      waitlist.map((entry) => (
                        <TableRow key={entry.email}>
                          <TableCell className="font-medium">{entry.email}</TableCell>
                          <TableCell className="text-right">{entry.submittedAt.toLocaleString()}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
