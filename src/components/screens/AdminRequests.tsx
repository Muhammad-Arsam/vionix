import { Search, Filter, Download, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useNavigate } from "react-router-dom";

export function AdminRequests() {
  const navigate = useNavigate();

  const requests = [
    {
      id: 'REQ-001234',
      user: 'john.doe@example.com',
      prompt: 'Energetic unboxing video with product reveal...',
      status: 'completed',
      credits: 15,
      duration: '28s',
      timestamp: '2 min ago'
    },
    {
      id: 'REQ-001233',
      user: 'sarah@agency.com',
      prompt: 'Lifestyle product demonstration outdoors...',
      status: 'processing',
      credits: 20,
      duration: '—',
      timestamp: '5 min ago'
    },
    {
      id: 'REQ-001232',
      user: 'mike@brand.co',
      prompt: 'Before and after transformation sequence...',
      status: 'completed',
      credits: 18,
      duration: '32s',
      timestamp: '12 min ago'
    },
    {
      id: 'REQ-001231',
      user: 'lisa@ecom.shop',
      prompt: 'Product close-up with text overlay CTA...',
      status: 'failed',
      credits: 15,
      duration: '—',
      timestamp: '18 min ago'
    },
    {
      id: 'REQ-001230',
      user: 'john.doe@example.com',
      prompt: 'Fast-paced product showcase with music...',
      status: 'completed',
      credits: 15,
      duration: '25s',
      timestamp: '1 hour ago'
    },
    {
      id: 'REQ-001229',
      user: 'alex@creator.tv',
      prompt: 'Unboxing experience reaction video style...',
      status: 'queued',
      credits: 15,
      duration: '—',
      timestamp: '1 hour ago'
    },
  ];

  const statusConfig = {
    completed: { label: 'Completed', color: 'bg-[#00D1B2] text-white' },
    processing: { label: 'Processing', color: 'bg-[#0057FF] text-white' },
    queued: { label: 'Queued', color: 'bg-[#FF9F43] text-white' },
    failed: { label: 'Failed', color: 'bg-red-500 text-white' }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Monitor and manage all generation requests</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => navigate('/export')}>
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-border p-6">
          <p className="text-sm text-muted-foreground mb-1">Total Requests</p>
          <div className="text-2xl">1,234</div>
        </div>
        <div className="bg-white rounded-xl border border-border p-6">
          <p className="text-sm text-muted-foreground mb-1">Processing</p>
          <div className="text-2xl text-[#0057FF]">8</div>
        </div>
        <div className="bg-white rounded-xl border border-border p-6">
          <p className="text-sm text-muted-foreground mb-1">Queued</p>
          <div className="text-2xl text-[#FF9F43]">3</div>
        </div>
        <div className="bg-white rounded-xl border border-border p-6">
          <p className="text-sm text-muted-foreground mb-1">Success Rate</p>
          <div className="text-2xl text-[#00D1B2]">98.2%</div>
        </div>
        <div className="bg-white rounded-xl border border-border p-6">
          <p className="text-sm text-muted-foreground mb-1">Avg Duration</p>
          <div className="text-2xl">27s</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-border p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by request ID, user, or prompt..." className="pl-10" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="queued">Queued</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="today">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Request ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Prompt</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Credits</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((request) => (
              <TableRow key={request.id} className="cursor-pointer hover:bg-muted/30">
                <TableCell className="font-mono text-sm">{request.id}</TableCell>
                <TableCell className="text-sm">{request.user}</TableCell>
                <TableCell className="max-w-xs">
                  <p className="text-sm truncate">{request.prompt}</p>
                </TableCell>
                <TableCell>
                  <Badge className={statusConfig[request.status as keyof typeof statusConfig].color}>
                    {statusConfig[request.status as keyof typeof statusConfig].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm">{request.credits}</TableCell>
                <TableCell className="text-sm">{request.duration}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{request.timestamp}</TableCell>
                <TableCell>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => navigate(`/admin/requests/${request.id}`)}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Generation Queue */}
      <div className="bg-gradient-to-br from-[#0057FF]/10 to-[#00D1B2]/10 rounded-xl border border-[#00D1B2]/20 p-6">
        <h3 className="mb-4">Generation Queue Status</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-1">Current Queue</p>
            <div className="text-2xl">3 jobs</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-1">Active Workers</p>
            <div className="text-2xl">8 / 10</div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-1">Avg Wait Time</p>
            <div className="text-2xl">12s</div>
          </div>
        </div>
      </div>
    </div>
  );
}
