/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Lock, Eye, Trash2, Calendar, Users, MapPin, Download, Check, AlertTriangle, LogOut, Search, Smartphone } from "lucide-react";
import { Enquiry } from "../types";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authToken, setAuthToken] = useState("");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Load token from cache on boot
  useEffect(() => {
    const cached = localStorage.getItem("lallas_admin_token");
    if (cached) {
      setAuthToken(cached);
      setIsAuthenticated(true);
      fetchEnquiries(cached);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/admin/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });

      if (response.ok) {
        localStorage.setItem("lallas_admin_token", password);
        setAuthToken(password);
        setIsAuthenticated(true);
        fetchEnquiries(password);
        setPassword("");
      } else {
        setErrorMsg("Incorrect security key. Access denied.");
      }
    } catch (err) {
      setErrorMsg("Failed to communicate with authentication server.");
    } finally {
      setLoading(false);
    }
  };

  const fetchEnquiries = async (tokenValue: string) => {
    setLoading(true);
    try {
      const response = await fetch("/api/enquiries", {
        headers: {
          Authorization: `Bearer ${tokenValue}`
        }
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setEnquiries(data.enquiries);
      } else {
        setErrorMsg("Failed to extract backend database records.");
      }
    } catch (err) {
      setErrorMsg("Database retrieval failure.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        setEnquiries((prev) =>
          prev.map((enq) => (enq.id === id ? { ...enq, status: newStatus as any } : enq))
        );
      } else {
        alert("Action forbidden: Failed to revise database index values.");
      }
    } catch (err) {
      alert("Network failure revising status value.");
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!window.confirm("Are you absolutely sure you want to delete this tourist inquiry from the list?")) return;

    try {
      const response = await fetch(`/api/enquiries/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      if (response.ok) {
        setEnquiries((prev) => prev.filter((enq) => enq.id !== id));
      } else {
        alert("Action failed deleting the quote.");
      }
    } catch (err) {
      alert("Error deleting record.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("lallas_admin_token");
    setAuthToken("");
    setIsAuthenticated(false);
    setEnquiries([]);
  };

  // CSV Exporter
  const downloadCSVReport = () => {
    if (enquiries.length === 0) return;

    const headers = ["ID", "Name", "Phone", "Email", "Destination", "Tour Type", "Travelers", "Travel Date", "Created At", "Status", "Message"];
    const rows = enquiries.map((e) => [
      e.id,
      e.name.replace(/,/g, " "),
      e.phone,
      e.email,
      e.destination.replace(/,/g, " "),
      e.tourType,
      e.travelers,
      e.travelDate,
      e.createdAt,
      e.status,
      (e.message || "").replace(/\n/g, " ").replace(/,/g, " ")
    ]);

    const cvsContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([cvsContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Lallas_Travel_Quotes_${new Date().toISOString().split("T")[0]}.csv`);
    link.click();
  };

  // Filter list
  const getFilteredList = () => {
    return enquiries.filter((e) => {
      const matchesSearch = e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.destination.toLowerCase().includes(searchQuery.toLowerCase()) || e.phone.includes(searchQuery);
      const matchesStatus = statusFilter === "All" ? true : e.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  };

  const filteredList = getFilteredList();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/80 backdrop-blur-md">
      {/* Absolute click trigger close wrapper */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Slideout Panel Body */}
      <div className="relative bg-slate-900 border-l border-slate-800 w-full max-w-4xl h-full flex flex-col justify-between shadow-2xl z-10 animate-slide-in">
        
        {/* Panel Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-amber-500 text-slate-950 rounded-xl">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Lallas Booking Desk</h3>
              <p className="text-xs text-slate-400">Live Enquiry administrative viewport</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white border border-slate-800 bg-slate-950/60 rounded-xl cursor-pointer"
            title="Dismiss Panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Panels Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950/10">
          {!isAuthenticated ? (
            /* SECURE PASSWORD PROMPT */
            <div className="max-w-md mx-auto py-24 text-center space-y-6">
              <div className="p-4 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20 max-w-min mx-auto">
                <Lock className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-100">Verification Required</h4>
                <p className="text-xs text-slate-400 mt-1">Please enter your assigned administrative secure password key to view Lallas clients inquiries.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  required
                  placeholder="Password Key (e.g. lallas123)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-center text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500/20"
                />

                {errorMsg && (
                  <p className="text-xs text-red-400 flex items-center justify-center space-x-1">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <span>{errorMsg}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer w-full py-3 bg-amber-500 hover:bg-emerald-500 text-slate-950 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg"
                >
                  {loading ? "Decrypting..." : "Access Database"}
                </button>
              </form>
            </div>
          ) : (
            /* ENQUIRIES REPORT VIEWER PANEL */
            <div className="space-y-6">
              {/* Toolbar Controls */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-800 pb-5">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search name, destination..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 focus:outline-none"
                  />
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                  {/* Status Drop Filter */}
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none"
                  >
                    <option value="All">All statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>

                  <button
                    onClick={downloadCSVReport}
                    disabled={enquiries.length === 0}
                    className="py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 rounded-xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer disabled:opacity-40"
                    title="Export CSV document"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-500" />
                    <span className="hidden sm:inline">CSV Report</span>
                  </button>
                </div>
              </div>

              {/* Data list rows */}
              {filteredList.length === 0 ? (
                <div className="py-24 text-center border-2 border-dashed border-slate-850 rounded-2xl">
                  <Eye className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-slate-500 text-sm mt-2">No enquiry records match your filters.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredList.map((enq) => (
                    <div
                      key={enq.id}
                      className="p-5 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col md:flex-row justify-between gap-4 items-start md:items-center hover:border-slate-800 transition-all shadow"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-slate-100 font-extrabold text-sm sm:text-base">
                            {enq.name}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono py-0.5 px-2 bg-slate-900 rounded border border-slate-800">
                            {enq.id}
                          </span>
                        </div>

                        {/* Customer attributes */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1.5 text-xs text-slate-400">
                          <div className="flex items-center space-x-1.5">
                            <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                            <a href={`tel:${enq.phone}`} className="hover:text-amber-500 font-medium">
                              {enq.phone}
                            </a>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <MapPin className="w-3.5 h-3.5 text-amber-500/70" />
                            <span className="text-slate-300 font-semibold">{enq.destination}</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Users className="w-3.5 h-3.5 text-slate-500" />
                            <span>{enq.travelers} Guests</span>
                          </div>
                          <div className="flex items-center space-x-1.5 text-slate-300">
                            <Calendar className="w-3.5 h-3.5 text-emerald-500/70" />
                            <span>{enq.travelDate}</span>
                          </div>
                        </div>

                        {/* Comments remarks */}
                        {enq.message && (
                          <div className="p-3 bg-slate-900 border border-slate-850/60 rounded-xl max-w-2xl mt-2">
                            <p className="text-[11px] sm:text-xs text-slate-400 italic">
                              "{enq.message}"
                            </p>
                          </div>
                        )}

                        <span className="text-[10px] text-slate-500 font-mono block">
                          Submitted: {new Date(enq.createdAt).toLocaleString()} | Email: {enq.email} | Type: {enq.tourType}
                        </span>
                      </div>

                      {/* Administrative triggers (Right actions block) */}
                      <div className="flex items-center space-x-3 w-full md:w-auto justify-end md:justify-center border-t border-slate-900 md:border-t-0 pt-3 md:pt-0">
                        {/* Status Select dropdown */}
                        <select
                          value={enq.status}
                          onChange={(e) => updateStatus(enq.id, e.target.value)}
                          className={`text-xs px-2.5 py-1.5 rounded-xl border focus:outline-none font-bold ${
                            enq.status === "Pending"
                              ? "bg-amber-500/10 border-amber-500/30 text-amber-500"
                              : enq.status === "Contacted"
                              ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                              : enq.status === "Confirmed"
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                              : "bg-red-500/10 border-red-500/30 text-red-400"
                          }`}
                        >
                          <option value="Pending" className="bg-slate-950 text-amber-500">Pending</option>
                          <option value="Contacted" className="bg-slate-950 text-blue-400">Contacted</option>
                          <option value="Confirmed" className="bg-slate-950 text-emerald-400">Confirmed</option>
                          <option value="Cancelled" className="bg-slate-950 text-red-400">Cancelled</option>
                        </select>

                        {/* Remove button */}
                        <button
                          onClick={() => deleteEnquiry(enq.id)}
                          className="p-2 text-red-400 border border-slate-850 bg-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer"
                          title="Erase quote"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer controls logged in */}
        {isAuthenticated && (
          <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex items-center justify-between">
            <span className="text-[10px] text-slate-500 font-mono">
              Database Count: {enquiries.length} Active Rows
            </span>
            <button
              onClick={handleLogout}
              className="py-1.5 px-3 bg-red-950/40 border border-red-500/30 hover:border-red-500 text-red-400 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center space-x-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out Desk</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
