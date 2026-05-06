import React, { useEffect, useState, useMemo } from "react";
import { getContent } from "../services/content.service";
import { approveContent, rejectContent } from "../services/approval.service";
import { Loader } from "../components/UI/Loader";
import { Button } from "../components/UI/Button";
import { Modal } from "../components/UI/Modal";
import { Input } from "../components/UI/Input";
import { Video, Search, Check, X, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

export default function PendingContent() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const fetchContent = async () => {
    try {
      const res = await getContent();
      setData(res.filter(item => item.status === "pending"));
    } catch (error) {
      toast.error("Failed to fetch pending content");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleApprove = async (id) => {
    setIsProcessing(true);
    try {
      await approveContent(id);
      toast.success("Content approved successfully!");
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error("Failed to approve content");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRejectClick = (id) => {
    setSelectedItemId(id);
    setRejectReason("");
    setRejectModalOpen(true);
  };

  const handleRejectConfirm = async () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    setIsProcessing(true);
    try {
      await rejectContent(selectedItemId, rejectReason);
      toast.success("Content rejected.");
      setData((prev) => prev.filter((item) => item.id !== selectedItemId));
      setRejectModalOpen(false);
    } catch (error) {
      toast.error("Failed to reject content");
    } finally {
      setIsProcessing(false);
    }
  };

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  if (isLoading) return <Loader fullScreen />;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            Pending Approvals
            <span className="ml-3 px-2.5 py-0.5 rounded-full text-sm font-medium bg-amber-100 text-amber-800">
              {data.length} items
            </span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Review content submitted by teachers before it goes live.</p>
        </div>
        
        <Input 
          wrapperClassName="w-full sm:w-64 !mb-0"
          icon={Search}
          type="text" 
          placeholder="Search by title or subject..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredData.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
            <Check className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900">You're all caught up!</h3>
          <p className="text-gray-500 mt-1">There is no pending content to review at this time.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredData.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col transition-all hover:shadow-md">
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-gray-100 text-gray-800">
                    {item.subject}
                  </span>
                  <span className="text-xs text-gray-500">
                    Submitted: {new Date(item.startTime).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-4">{item.description}</p>
                
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-500 font-medium">Broadcast Window:</span>
                  </div>
                  <div>Start: {new Date(item.startTime).toLocaleString([], {dateStyle: 'short', timeStyle: 'short'})}</div>
                  <div>End: {new Date(item.endTime).toLocaleString([], {dateStyle: 'short', timeStyle: 'short'})}</div>
                </div>
              </div>
              
              <div className="bg-gray-50 px-5 py-4 border-t border-gray-100 flex gap-3">
                <Button 
                  variant="success"
                  className="flex-1" 
                  onClick={() => handleApprove(item.id)}
                  disabled={isProcessing}
                >
                  <Check className="w-4 h-4 mr-2" /> Approve
                </Button>
                <Button 
                  variant="outline-danger" 
                  className="flex-1" 
                  onClick={() => handleRejectClick(item.id)}
                  disabled={isProcessing}
                >
                  <X className="w-4 h-4 mr-2" /> Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={rejectModalOpen} onClose={() => !isProcessing && setRejectModalOpen(false)} title="Reject Content">
        <div className="space-y-4 pt-2">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-md">
            <div className="flex">
              <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
              <p className="text-sm text-red-700">
                You are about to reject this content. The teacher will be notified and asked to make changes based on your feedback.
              </p>
            </div>
          </div>
          
          <Input
            label="Reason for Rejection"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="e.g. Audio quality is poor, please re-record."
            autoFocus
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="outline" onClick={() => setRejectModalOpen(false)} disabled={isProcessing}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleRejectConfirm} isLoading={isProcessing}>
              Confirm Rejection
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
