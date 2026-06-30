"use client";
import { useState, useRef, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { Upload, Plus, Package, Heart, Edit2, Trash2, LogOut, Lock, FileText, ArrowLeft, Save, Printer, RefreshCw, Eye, ChevronLeft, ChevronRight, X } from "lucide-react";

// ==========================================
// HELPER COMPONENT: RUG LIST FOR MANAGE TAB
// ==========================================
function AdminRugList({ onEdit }: { onEdit: (rug: any) => void }) {
  const [rugs, setRugs] = useState<any[]>([]);
  useEffect(() => {
    async function fetchRugs() {
      const { data } = await supabase.from('rugs').select('*').order('created_at', { ascending: false });
      if (data) setRugs(data);
    }
    fetchRugs();
  }, []);

  const handleDelete = async (id: string) => {
    if(confirm("Are you sure you want to delete this listing?")) {
      await supabase.from('rugs').delete().eq('id', id);
      setRugs(rugs.filter(r => r.id !== id));
    }
  };

  if (rugs.length === 0) return <tbody><tr><td colSpan={4} className="p-8 text-center text-sm text-stone-500">No rugs listed yet.</td></tr></tbody>;

  return (
    <tbody>
      {rugs.map((rug) => (
        <tr key={rug.id} className="border-b border-stone-100 hover:bg-stone-50 transition">
          <td className="p-4"><img src={rug.image_url} alt={rug.name} className="w-16 h-16 object-cover border border-stone-200" /></td>
          <td className="p-4"><p className="font-bold text-sm text-stone-900 uppercase">{rug.name}</p><p className="text-xs text-stone-500 mt-1">{rug.sku || 'No SKU'}</p></td>
          <td className="p-4"><span className="inline-block bg-stone-100 text-stone-600 text-[9px] uppercase tracking-widest px-2 py-1 mr-2 mb-2">{rug.techniques?.[0]}</span></td>
          <td className="p-4 text-right space-x-4">
            <button onClick={() => onEdit(rug)} className="text-blue-500 hover:text-blue-700 transition text-[10px] font-bold uppercase tracking-wider"><Edit2 className="inline w-3 h-3 mr-1"/> Edit</button>
            <button onClick={() => handleDelete(rug.id)} className="text-red-500 hover:text-red-700 transition text-[10px] font-bold uppercase tracking-wider"><Trash2 className="inline w-3 h-3 mr-1"/> Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
  );
}

// ==========================================
// MAIN COMPONENT: ADMIN DASHBOARD
// ==========================================
export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const [activeTab, setActiveTab] = useState("add");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState(""); const [sku, setSku] = useState("");
  const [description, setDescription] = useState(""); const [material, setMaterial] = useState("");
  const [files, setFiles] = useState<File[]>([]); const [thumbnailIndex, setThumbnailIndex] = useState(0); 
  const [selectedTechnique, setSelectedTechnique] = useState("Hand Tufted");
  const [selectedStyle, setSelectedStyle] = useState("Modern");
  const [selectedSpace, setSelectedSpace] = useState("Living Room");
  const techniques = ["Hand Tufted", "Hand Knotted", "Hand Loom", "Dhurrie"];
  const styles = ["Abstract", "Geometric", "Modern", "Traditional", "Solid", "Floral", "Unshaped"];
  const spaces = ["Living Room", "Bedroom", "Dining Room"];

  // INVOICE STATES
  const [invoicesList, setInvoicesList] = useState<any[]>([]);
  const [showInvoiceBuilder, setShowInvoiceBuilder] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState<any>(null);
  const [invoiceListTab, setInvoiceListTab] = useState('PROFORMA'); 
  const [editingInvoiceId, setEditingInvoiceId] = useState<string | null>(null);

  const [invoiceMeta, setInvoiceMeta] = useState({ invoiceNo: "", invoiceDate: new Date().toISOString().split('T')[0], dueDate: "" });
  const [clientInfo, setClientInfo] = useState({ name: "", address: "", gst: "", state: "Maharashtra" });
  const [taxType, setTaxType] = useState("CGST_SGST");
  const [invoiceItems, setInvoiceItems] = useState([{ id: Date.now(), description: "", sku: "", size: "", hsn: "5703", qty: 1, rate: 0, gstRate: 12 }]);
  const [invoiceSaving, setInvoiceSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => { setSession(session); setIsCheckingSession(false); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => { setSession(session); });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setAuthLoading(true); setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email: authEmail, password: authPassword });
    if (error) setAuthError(error.message); setAuthLoading(false);
  };
  const handleLogout = async () => { await supabase.auth.signOut(); };

  const fetchInvoices = async () => {
    const { data } = await supabase.from('invoices').select('*').order('created_at', { ascending: false });
    if (data) setInvoicesList(data);
  };

  useEffect(() => {
    if (activeTab === 'invoices' && !showInvoiceBuilder && !previewInvoice) { fetchInvoices(); }
  }, [activeTab, showInvoiceBuilder, previewInvoice]);

  const subtotal = invoiceItems.reduce((acc, item) => acc + (item.qty * item.rate), 0);
  const totalTaxAmount = invoiceItems.reduce((acc, item) => {
    const itemAmount = item.qty * item.rate;
    return acc + (itemAmount * (item.gstRate / 100));
  }, 0);
  const cgst = taxType === "CGST_SGST" ? totalTaxAmount / 2 : 0;
  const sgst = taxType === "CGST_SGST" ? totalTaxAmount / 2 : 0;
  const igst = taxType === "IGST" ? totalTaxAmount : 0;
  const grandTotal = subtotal + totalTaxAmount;

  useEffect(() => {
    const stateLower = clientInfo.state.toLowerCase();
    if (stateLower.includes('maharashtra') || stateLower === 'mh') { setTaxType("CGST_SGST"); } 
    else if (clientInfo.state !== "") { setTaxType("IGST"); }
  }, [clientInfo.state]);

  const handleAddItem = () => { setInvoiceItems([...invoiceItems, { id: Date.now(), description: "", sku: "", size: "", hsn: "5703", qty: 1, rate: 0, gstRate: 12 }]); };
  const handleRemoveItem = (id: number) => { if(invoiceItems.length > 1) setInvoiceItems(invoiceItems.filter(item => item.id !== id)); };
  const updateItem = (id: number, field: string, value: any) => { setInvoiceItems(invoiceItems.map(item => item.id === id ? { ...item, [field]: value } : item)); };

  const handleSaveInvoice = async () => {
    if(!invoiceMeta.invoiceNo) { alert("Please enter Invoice Number"); return; }
    if(!clientInfo.name) { alert("Please enter Client Name"); return; }
    setInvoiceSaving(true);
    try {
      const invPayload = {
        invoice_number: invoiceMeta.invoiceNo, type: 'PROFORMA', 
        invoice_date: invoiceMeta.invoiceDate || null, due_date: invoiceMeta.dueDate || null,
        client_name: clientInfo.name, client_address: clientInfo.address,
        client_gst: clientInfo.gst, client_state: clientInfo.state, subtotal, cgst, sgst, igst, total: grandTotal
      };

      let invId;
      if (editingInvoiceId) {
        const { error: invError } = await supabase.from('invoices').update(invPayload).eq('id', editingInvoiceId);
        if (invError) throw invError;
        invId = editingInvoiceId;
        await supabase.from('invoice_items').delete().eq('invoice_id', editingInvoiceId);
      } else {
        const { data: invData, error: invError } = await supabase.from('invoices').insert([invPayload]).select().single();
        if (invError) throw invError;
        invId = invData.id;
      }

      const itemsToInsert = invoiceItems.map(item => ({
        invoice_id: invId, item_name: item.description, sku: item.sku, size: item.size, hsn: item.hsn, qty: item.qty, rate: item.rate, amount: (item.qty * item.rate)
      }));
      const { error: itemsError } = await supabase.from('invoice_items').insert(itemsToInsert);
      if (itemsError) throw itemsError;

      alert(editingInvoiceId ? `✅ Invoice Updated Successfully!` : `✅ Invoice Saved Successfully!`);
      setShowInvoiceBuilder(false); setEditingInvoiceId(null);
      setInvoiceMeta({ invoiceNo: "", invoiceDate: new Date().toISOString().split('T')[0], dueDate: "" });
      setClientInfo({ name: "", address: "", gst: "", state: "Maharashtra" });
      setInvoiceItems([{ id: Date.now(), description: "", sku: "", size: "", hsn: "5703", qty: 1, rate: 0, gstRate: 12 }]);
    } catch (error: any) { alert("Error: " + error.message); } 
    finally { setInvoiceSaving(false); }
  };

  const handleViewInvoice = async (inv: any) => {
    const { data: items } = await supabase.from('invoice_items').select('*').eq('invoice_id', inv.id);
    setPreviewInvoice({ ...inv, items: items || [] });
  };

  const handleEditInvoice = async (inv: any) => {
    const { data: items } = await supabase.from('invoice_items').select('*').eq('invoice_id', inv.id);
    setEditingInvoiceId(inv.id);
    setInvoiceMeta({ invoiceNo: inv.invoice_number, invoiceDate: inv.invoice_date || new Date().toISOString().split('T')[0], dueDate: inv.due_date || "" });
    setClientInfo({ name: inv.client_name, address: inv.client_address, gst: inv.client_gst || "", state: inv.client_state || "Maharashtra" });
    if (items && items.length > 0) {
      setInvoiceItems(items.map((item: any) => ({
        id: item.id || Date.now(), description: item.item_name, sku: item.sku || "", size: item.size || "", hsn: item.hsn || "5703", qty: item.qty, rate: item.rate, gstRate: 12 
      })));
    }
    setShowInvoiceBuilder(true); setPreviewInvoice(null);
  };

  const handleDeleteInvoice = async (id: string) => {
    if(confirm("Are you sure you want to delete this invoice? This action cannot be undone.")) {
      try {
        await supabase.from('invoices').delete().eq('id', id);
        setInvoicesList(invoicesList.filter(inv => inv.id !== id));
        if (previewInvoice?.id === id) setPreviewInvoice(null);
        alert("✅ Invoice Deleted!");
      } catch (err: any) { alert("Error deleting invoice: " + err.message); }
    }
  };

  const handleConvertToInvoice = async (invId: string) => {
    const newInvoiceNo = prompt("Enter the new Official Invoice Number:", "");
    if(!newInvoiceNo) return;
    try {
      const oldInv = invoicesList.find(i => i.id === invId);
      const { data: oldItems } = await supabase.from('invoice_items').select('*').eq('invoice_id', invId);
      const { data: newInv, error } = await supabase.from('invoices').insert([{
         invoice_number: newInvoiceNo, type: 'INVOICE', invoice_date: new Date().toISOString().split('T')[0],
         client_name: oldInv.client_name, client_address: oldInv.client_address, client_gst: oldInv.client_gst, client_state: oldInv.client_state,
         subtotal: oldInv.subtotal, cgst: oldInv.cgst, sgst: oldInv.sgst, igst: oldInv.igst, total: oldInv.total
      }]).select().single();

      if(error) throw error;
      if(newInv && oldItems) {
         const newItems = oldItems.map((item: any) => ({
             invoice_id: newInv.id, item_name: item.item_name, sku: item.sku, size: item.size, hsn: item.hsn, qty: item.qty, rate: item.rate, amount: item.amount
         }));
         await supabase.from('invoice_items').insert(newItems);
      }
      alert("✅ Official Invoice Created Successfully!");
      setPreviewInvoice(null); setInvoiceListTab('INVOICE'); fetchInvoices();
    } catch (err: any) { alert("Error converting: " + err.message); }
  };

  const handleEditClick = (rug: any) => { setEditingId(rug.id); setName(rug.name || ""); setSku(rug.sku || ""); setDescription(rug.description || ""); setMaterial(rug.material || ""); setFiles([]); setActiveTab("add"); window.scrollTo(0, 0); };
  
  // ==========================================
  // NEW FEAT: IMAGE APPEND, REORDER & REMOVE
  // ==========================================
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => { 
    if (e.target.files) { 
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]); 
    } 
  };

  const moveImage = (index: number, direction: 'left' | 'right') => {
    const newFiles = [...files];
    if (direction === 'left' && index > 0) {
      [newFiles[index - 1], newFiles[index]] = [newFiles[index], newFiles[index - 1]];
      if (thumbnailIndex === index) setThumbnailIndex(index - 1); 
      else if (thumbnailIndex === index - 1) setThumbnailIndex(index);
    } else if (direction === 'right' && index < newFiles.length - 1) {
      [newFiles[index + 1], newFiles[index]] = [newFiles[index], newFiles[index + 1]];
      if (thumbnailIndex === index) setThumbnailIndex(index + 1); 
      else if (thumbnailIndex === index + 1) setThumbnailIndex(index);
    }
    setFiles(newFiles);
  };

  const removeImage = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    if (thumbnailIndex === index) setThumbnailIndex(0); 
    else if (thumbnailIndex > index) setThumbnailIndex(thumbnailIndex - 1);
  };

  const resetForm = () => { setEditingId(null); setName(""); setSku(""); setDescription(""); setMaterial(""); setFiles([]); };
  const handleListing = async (e: React.FormEvent) => {
    e.preventDefault(); if (!editingId && files.length === 0) { setMessage("Please upload at least one image."); return; }
    setIsSubmitting(true); setMessage(editingId ? "Updating catalog details..." : `Uploading ${files.length} images to cloud...`);
    try {
      let finalImageUrl = ""; let finalImagesArray: string[] = [];
      if (files.length > 0) {
        const uploadedUrls: string[] = [];
        for (const file of files) {
          const fileExt = file.name.split('.').pop(); const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;
          await supabase.storage.from('rug-images').upload(fileName, file);
          const { data } = supabase.storage.from('rug-images').getPublicUrl(fileName); uploadedUrls.push(data.publicUrl);
        }
        finalImageUrl = uploadedUrls[thumbnailIndex]; finalImagesArray = uploadedUrls;
      }
      const rugData: any = { name, sku, description, material, techniques: [selectedTechnique], styles: [selectedStyle], spaces: [selectedSpace] };
      if (files.length > 0) { rugData.image_url = finalImageUrl; rugData.images = finalImagesArray; }

      let dbError;
      if (editingId) { const { error } = await supabase.from('rugs').update(rugData).eq('id', editingId); dbError = error; } 
      else { const { error } = await supabase.from('rugs').insert([{ ...rugData, price: 0 }]); dbError = error; }
      if (dbError) throw dbError;
      setMessage(editingId ? "✅ Listing updated successfully!" : "✅ Rug listed successfully!");
      resetForm(); setTimeout(() => setMessage(""), 5000);
    } catch (error: any) { setMessage(`❌ Error: ${error.message}`); } finally { setIsSubmitting(false); }
  };

  if (isCheckingSession) return <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center font-serif text-sm tracking-[0.2em] uppercase text-stone-400">Verifying Access...</div>;
  if (!session) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6">
        <div className="bg-white p-10 border border-stone-200 shadow-sm w-full max-w-md">
          <div className="text-center mb-10"><Lock className="w-8 h-8 text-stone-300 mx-auto mb-4" /><h1 className="font-serif text-2xl font-bold tracking-[0.2em] uppercase text-stone-900">CRAFTX ADMIN</h1></div>
          {authError && <div className="p-3 mb-6 bg-red-50 text-red-600 text-[10px] tracking-widest uppercase border border-red-100 text-center">{authError}</div>}
          <form onSubmit={handleLogin} className="space-y-6">
            <div><label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Email Address</label><input type="email" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} required className="w-full border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" /></div>
            <div><label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Password</label><input type="password" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} required className="w-full border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" /></div>
            <button type="submit" disabled={authLoading} className="w-full bg-stone-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase py-4 transition hover:bg-stone-800 mt-4">{authLoading ? "Authenticating..." : "Secure Login"}</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        @media print {
          @page { margin: 0; }
          body { -webkit-print-color-adjust: exact; padding: 0.5cm; }
        }
      `}</style>

      <div className="min-h-screen bg-[#FDFBF7] text-stone-900 font-sans flex flex-col md:flex-row print:bg-white">
        <div className="w-full md:w-64 bg-white border-r border-stone-200 p-6 flex flex-col h-auto md:h-screen sticky top-0 justify-between print:hidden">
          <div>
            <div className="text-xl font-serif font-bold tracking-[0.2em] uppercase text-stone-900 mb-12">CRAFTX <span className="text-stone-400">ADMIN</span></div>
            <nav className="flex flex-col space-y-4">
              <button onClick={() => {setActiveTab("add"); setPreviewInvoice(null); setShowInvoiceBuilder(false); resetForm();}} className={`flex items-center space-x-3 text-xs tracking-widest uppercase p-3 transition ${activeTab === 'add' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-900'}`}><Plus size={16} /> <span>{editingId ? "Edit Listing" : "Add Listing"}</span></button>
              <button onClick={() => {setActiveTab("manage"); setPreviewInvoice(null); setShowInvoiceBuilder(false); resetForm();}} className={`flex items-center space-x-3 text-xs tracking-widest uppercase p-3 transition ${activeTab === 'manage' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-900'}`}><Package size={16} /> <span>Manage Collection</span></button>
              <button onClick={() => {setActiveTab("invoices"); setPreviewInvoice(null); setShowInvoiceBuilder(false); resetForm();}} className={`flex items-center space-x-3 text-xs tracking-widest uppercase p-3 transition ${activeTab === 'invoices' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-900'}`}><FileText size={16} /> <span>Invoices & Billing</span></button>
            </nav>
          </div>
          <div className="pt-8 border-t border-stone-100"><button onClick={handleLogout} className="flex items-center space-x-3 text-[10px] tracking-widest uppercase p-3 text-red-400 hover:text-red-600 transition w-full"><LogOut size={14} /> <span>Secure Logout</span></button></div>
        </div>

        <div className="flex-1 p-6 md:p-12 overflow-y-auto print:p-0">
          
          {activeTab === "add" && (
            <div className="max-w-4xl mx-auto print:hidden">
              <div className="flex justify-between items-center mb-8"><h1 className="font-serif text-3xl text-stone-900">{editingId ? "Edit B2B Listing" : "Create New B2B Listing"}</h1>{editingId && <button onClick={resetForm} className="text-xs text-stone-500 border-b border-stone-500 hover:text-stone-900 uppercase tracking-widest">Cancel Edit</button>}</div>
              {message && (<div className={`p-4 mb-8 text-[10px] tracking-widest uppercase border ${message.includes("✅") ? "border-green-200 bg-green-50 text-green-800" : "border-stone-200 bg-white"}`}>{message}</div>)}
              <form onSubmit={handleListing} className="space-y-10 bg-white p-8 md:p-12 border border-stone-100 shadow-sm relative">
                <div>
                  <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-stone-300 p-12 flex flex-col items-center justify-center text-center hover:border-stone-900 transition cursor-pointer mb-6"><input type="file" accept="image/*" multiple ref={fileInputRef} onChange={handleFileChange} className="hidden" /><Upload className="w-10 h-10 text-stone-300 mb-4" /><span className="text-xs text-stone-600 tracking-widest uppercase font-bold">Upload Rug Photos</span></div>
                  
                  {/* ADVANCED IMAGE GRID WITH ACCURATE SEQUENCE CONTROLS */}
                  {files.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-6 border-t border-stone-100">
                      {files.map((file, index) => {
                        const url = URL.createObjectURL(file); const isThumbnail = index === thumbnailIndex;
                        return (
                          <div key={index} className={`relative group border ${isThumbnail ? 'border-stone-900 p-1 shadow-md' : 'border-stone-200 p-1'}`}>
                            <img src={url} className="w-full aspect-square object-cover" />
                            <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all ${isThumbnail ? 'bg-black/40' : 'bg-black/70 opacity-0 group-hover:opacity-100'}`}>
                              
                              {/* Top Bar Action Triggers */}
                              <div className="absolute top-1 left-1 right-1 flex justify-between z-10">
                                <div className="flex space-x-1">
                                  <button type="button" onClick={(e) => { e.stopPropagation(); moveImage(index, 'left'); }} className="bg-black/60 text-white p-1 hover:bg-stone-900 transition"><ChevronLeft size={12}/></button>
                                  <button type="button" onClick={(e) => { e.stopPropagation(); moveImage(index, 'right'); }} className="bg-black/60 text-white p-1 hover:bg-stone-900 transition"><ChevronRight size={12}/></button>
                                </div>
                                <button type="button" onClick={(e) => { e.stopPropagation(); removeImage(index); }} className="bg-red-600/90 text-white p-1 hover:bg-red-700 transition"><X size={12}/></button>
                              </div>

                              {isThumbnail ? (
                                <><Heart className="w-6 h-6 text-white mb-1"/><span className="text-[9px] text-white tracking-widest uppercase font-bold">Thumbnail</span></>
                              ) : (
                                <button type="button" onClick={() => setThumbnailIndex(index)} className="text-[9px] text-white tracking-widest uppercase font-bold border border-white py-1.5 px-3 hover:bg-white hover:text-black">Set Thumbnail</button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 pt-10 border-t border-stone-100">
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" placeholder="Rug Title *" />
                  <input type="text" value={sku} onChange={(e) => setSku(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" placeholder="SKU" />
                  <input type="text" value={material} onChange={(e) => setMaterial(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm" placeholder="Material" />
                  <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent outline-none focus:border-stone-900 transition text-sm resize-none" placeholder="Description..."></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-stone-100">
                  <select value={selectedTechnique} onChange={(e) => setSelectedTechnique(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent text-xs tracking-widest uppercase outline-none focus:border-stone-900">{techniques.map(tech => <option key={tech} value={tech}>{tech}</option>)}</select>
                  <select value={selectedStyle} onChange={(e) => setSelectedStyle(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent text-xs tracking-widest uppercase outline-none focus:border-stone-900">{styles.map(style => <option key={style} value={style}>{style}</option>)}</select>
                  <select value={selectedSpace} onChange={(e) => setSelectedSpace(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent text-xs tracking-widest uppercase outline-none focus:border-stone-900">{spaces.map(space => <option key={space} value={space}>{space}</option>)}</select>
                </div>
                <button type="submit" disabled={isSubmitting} className="bg-stone-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase py-5 px-12 transition mt-10 hover:bg-stone-800">{isSubmitting ? "Processing..." : (editingId ? "Update Listing" : "List Rug")}</button>
              </form>
            </div>
          )}

          {activeTab === "manage" && (
            <div className="max-w-5xl mx-auto print:hidden">
              <h1 className="font-serif text-3xl text-stone-900 mb-8">Manage Collection</h1>
              <div className="bg-white border border-stone-100 shadow-sm overflow-hidden"><table className="w-full text-left border-collapse"><thead><tr className="bg-stone-50 border-b border-stone-200 text-[10px] tracking-[0.2em] uppercase text-stone-500"><th className="p-4">Thumbnail</th><th className="p-4">Title & SKU</th><th className="p-4">Tags</th><th className="p-4 text-right">Actions</th></tr></thead><AdminRugList onEdit={handleEditClick} /></table></div>
            </div>
          )}

          {/* INVOICES TAB */}
          {activeTab === "invoices" && (
            <div className="max-w-6xl mx-auto">
              
              {!showInvoiceBuilder && !previewInvoice && (
                <div className="print:hidden">
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="font-serif text-3xl text-stone-900">Billing & Invoices</h1>
                    <button onClick={() => {
                      setEditingInvoiceId(null);
                      setInvoiceMeta({ invoiceNo: "", invoiceDate: new Date().toISOString().split('T')[0], dueDate: "" });
                      setClientInfo({ name: "", address: "", gst: "", state: "Maharashtra" });
                      setInvoiceItems([{ id: Date.now(), description: "", sku: "", size: "", hsn: "5703", qty: 1, rate: 0, gstRate: 12 }]);
                      setShowInvoiceBuilder(true);
                    }} className="bg-stone-900 text-white text-[10px] font-bold tracking-[0.2em] uppercase py-3 px-6 hover:bg-stone-800 transition">+ Create Proforma</button>
                  </div>

                  <div className="flex space-x-6 border-b border-stone-200 mb-6">
                    <button onClick={() => setInvoiceListTab('PROFORMA')} className={`pb-2 text-[10px] tracking-[0.2em] font-bold uppercase transition ${invoiceListTab === 'PROFORMA' ? 'border-b-2 border-stone-900 text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}>Proforma Invoices</button>
                    <button onClick={() => setInvoiceListTab('INVOICE')} className={`pb-2 text-[10px] tracking-[0.2em] font-bold uppercase transition ${invoiceListTab === 'INVOICE' ? 'border-b-2 border-stone-900 text-stone-900' : 'text-stone-400 hover:text-stone-600'}`}>Official Invoices</button>
                  </div>

                  <div className="bg-white border border-stone-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-stone-50 border-b border-stone-200 text-[10px] tracking-[0.2em] uppercase text-stone-500">
                          <th className="p-4">Inv No.</th><th className="p-4">Client</th><th className="p-4">Type</th><th className="p-4">Date</th><th className="p-4">Amount</th><th className="p-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoicesList.filter(i => i.type === invoiceListTab).length === 0 ? (
                          <tr><td colSpan={6} className="p-8 text-center text-sm text-stone-500">No {invoiceListTab.toLowerCase()}s found.</td></tr>
                        ) : (
                          invoicesList.filter(i => i.type === invoiceListTab).map(inv => (
                            <tr key={inv.id} className="border-b border-stone-100 hover:bg-stone-50 transition">
                              <td className="p-4 font-bold text-sm">{inv.invoice_number}</td>
                              <td className="p-4 text-sm">{inv.client_name}</td>
                              <td className="p-4"><span className={`text-[9px] px-2 py-1 tracking-widest font-bold ${inv.type === 'INVOICE' ? 'bg-green-100 text-green-800' : 'bg-stone-200 text-stone-800'}`}>{inv.type}</span></td>
                              <td className="p-4 text-sm">{inv.invoice_date ? new Date(inv.invoice_date).toLocaleDateString() : new Date(inv.created_at).toLocaleDateString()}</td>
                              <td className="p-4 font-bold text-sm">₹{inv.total.toLocaleString()}</td>
                              <td className="p-4 text-right flex justify-end space-x-3">
                                <button onClick={() => handleViewInvoice(inv)} className="text-stone-600 hover:text-stone-900 transition text-[10px] font-bold uppercase tracking-wider"><Eye className="inline w-3 h-3 mr-1"/> View</button>
                                <button onClick={() => handleEditInvoice(inv)} className="text-blue-500 hover:text-blue-700 transition text-[10px] font-bold uppercase tracking-wider"><Edit2 className="inline w-3 h-3 mr-1"/> Edit</button>
                                <button onClick={() => handleDeleteInvoice(inv.id)} className="text-red-400 hover:text-red-600 transition text-[10px] font-bold uppercase tracking-wider"><Trash2 className="inline w-3 h-3 mr-1"/> Delete</button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {showInvoiceBuilder && !previewInvoice && (
                <div className="bg-white p-8 border border-stone-200 shadow-sm print:hidden">
                  <div className="flex justify-between items-center mb-8 border-b border-stone-100 pb-4">
                    <button onClick={() => setShowInvoiceBuilder(false)} className="text-[10px] tracking-widest uppercase text-stone-500 flex items-center hover:text-stone-900"><ArrowLeft className="w-3 h-3 mr-2"/> Back</button>
                    <h2 className="font-serif text-2xl text-stone-900">{editingInvoiceId ? "Edit Invoice" : "Create Proforma Invoice"}</h2>
                    <button onClick={handleSaveInvoice} disabled={invoiceSaving} className="bg-stone-900 text-white text-[10px] tracking-widest uppercase px-6 py-3 flex items-center hover:bg-stone-800"><Save className="w-3 h-3 mr-2"/> {invoiceSaving ? "Saving..." : (editingInvoiceId ? "Update Invoice" : "Save Proforma")}</button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10 pb-6 border-b border-stone-100">
                    <div>
                      <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Invoice No *</label>
                      <input type="text" placeholder="e.g. CX-PI-001" value={invoiceMeta.invoiceNo} onChange={e => setInvoiceMeta({...invoiceMeta, invoiceNo: e.target.value})} className="w-full border-b border-stone-300 py-2 text-sm outline-none focus:border-stone-900"/>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Invoice Date *</label>
                      <input type="date" value={invoiceMeta.invoiceDate} onChange={e => setInvoiceMeta({...invoiceMeta, invoiceDate: e.target.value})} className="w-full border-b border-stone-300 py-2 text-sm outline-none focus:border-stone-900"/>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Due Date (Optional)</label>
                      <input type="date" value={invoiceMeta.dueDate} onChange={e => setInvoiceMeta({...invoiceMeta, dueDate: e.target.value})} className="w-full border-b border-stone-300 py-2 text-sm outline-none focus:border-stone-900"/>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-2">Tax Structure</label>
                      <select value={taxType} onChange={e => setTaxType(e.target.value)} className="w-full border-b border-stone-300 py-2 bg-transparent text-sm outline-none focus:border-stone-900 uppercase tracking-widest"><option value="CGST_SGST">CGST + SGST (Intrastate)</option><option value="IGST">IGST (Interstate)</option></select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
                    <div className="bg-stone-50 p-6 border border-stone-100">
                      <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-4">Billed By (CraftX)</h3>
                      <p className="font-bold text-sm uppercase">CRAFTX RUGS</p>
                      <p className="text-xs text-stone-600 mt-2">H. NO. 1635 Navi Basi Kalyan Road<br/>Near Macca Masjid Shastri Nagar<br/>Bhiwandi, Thane, Maharashtra - 421302</p>
                      <p className="text-xs text-stone-600 mt-2">Phone: +91 8766073486</p>
                      <p className="text-xs text-stone-600 mt-2 font-bold">GSTIN: 27FPYPA2095K1Z7</p>
                    </div>
                    <div className="border border-stone-200 p-6">
                      <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-900 mb-4">Billed To (Client)</h3>
                      <div className="space-y-4">
                        <input type="text" placeholder="Client / Company Name *" value={clientInfo.name} onChange={e => setClientInfo({...clientInfo, name: e.target.value})} className="w-full border-b border-stone-300 py-1 text-sm outline-none focus:border-stone-900"/>
                        <textarea placeholder="Full Billing Address" value={clientInfo.address} onChange={e => setClientInfo({...clientInfo, address: e.target.value})} className="w-full border-b border-stone-300 py-1 text-sm outline-none focus:border-stone-900 resize-none" rows={2}></textarea>
                        <div className="flex gap-4">
                          <input type="text" placeholder="GSTIN (Optional)" value={clientInfo.gst} onChange={e => setClientInfo({...clientInfo, gst: e.target.value})} className="w-1/2 border-b border-stone-300 py-1 text-sm outline-none focus:border-stone-900"/>
                          <input type="text" placeholder="State (e.g. Maharashtra)" value={clientInfo.state} onChange={e => setClientInfo({...clientInfo, state: e.target.value})} className="w-1/2 border-b border-stone-300 py-1 text-sm outline-none focus:border-stone-900"/>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-10 overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                      <thead>
                        <tr className="bg-stone-900 text-white text-[10px] tracking-widest uppercase">
                          <th className="p-3 w-1/4">Item Description</th><th className="p-3">SKU</th><th className="p-3">Size</th><th className="p-3 w-20">HSN</th><th className="p-3 w-16">Qty</th><th className="p-3 w-24">Rate (₹)</th><th className="p-3 w-20">GST %</th><th className="p-3">Amount (₹)</th><th className="p-3 text-center">X</th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoiceItems.map((item) => (
                          <tr key={item.id} className="border-b border-stone-200">
                            <td className="p-2"><input type="text" placeholder="Custom Description" value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} className="w-full text-sm outline-none bg-transparent"/></td>
                            <td className="p-2"><input type="text" placeholder="SKU" value={item.sku} onChange={e => updateItem(item.id, 'sku', e.target.value)} className="w-full text-sm outline-none bg-transparent"/></td>
                            <td className="p-2"><input type="text" placeholder="Size" value={item.size} onChange={e => updateItem(item.id, 'size', e.target.value)} className="w-full text-sm outline-none bg-transparent"/></td>
                            <td className="p-2"><input type="text" value={item.hsn} onChange={e => updateItem(item.id, 'hsn', e.target.value)} className="w-full text-sm outline-none bg-transparent border-b text-center"/></td>
                            <td className="p-2"><input type="number" min="1" value={item.qty} onChange={e => updateItem(item.id, 'qty', parseInt(e.target.value)||1)} className="w-full text-sm outline-none bg-transparent border-b text-center"/></td>
                            <td className="p-2"><input type="number" min="0" value={item.rate} onChange={e => updateItem(item.id, 'rate', parseFloat(e.target.value)||0)} className="w-full text-sm outline-none bg-transparent border-b"/></td>
                            <td className="p-2">
                              <select value={item.gstRate} onChange={e => updateItem(item.id, 'gstRate', parseInt(e.target.value)||0)} className="w-full text-sm bg-transparent outline-none border-b"><option value="0">0%</option><option value="5">5%</option><option value="12">12%</option><option value="18">18%</option><option value="28">28%</option></select>
                            </td>
                            <td className="p-2 font-bold text-sm">{(item.qty * item.rate).toLocaleString()}</td>
                            <td className="p-2 text-center"><button onClick={() => handleRemoveItem(item.id)} className="text-red-400 hover:text-red-600 font-bold">X</button></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <button onClick={handleAddItem} className="mt-4 text-[10px] tracking-widest uppercase text-blue-600 font-bold hover:underline">+ Add Another Line Item</button>
                  </div>

                  <div className="flex flex-col md:flex-row justify-between border-t border-stone-200 pt-8">
                    <div className="w-full md:w-1/2 mb-8 md:mb-0">
                      <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-500 mb-3">Bank Details</h3>
                      <p className="text-xs text-stone-600"><span className="font-bold">A/C Name:</span> CRAFTX RUGS</p>
                      <p className="text-xs text-stone-600"><span className="font-bold">Bank:</span> INDUSIND BANK</p>
                      <p className="text-xs text-stone-600"><span className="font-bold">A/C No:</span> 258766073486</p>
                      <p className="text-xs text-stone-600"><span className="font-bold">IFSC:</span> INDB0000270</p>
                    </div>
                    <div className="w-full md:w-1/3 bg-stone-50 p-6 border border-stone-100">
                      <div className="flex justify-between mb-2 text-sm"><span className="text-stone-500">Subtotal</span><span className="font-bold">₹{subtotal.toLocaleString()}</span></div>
                      {taxType === "CGST_SGST" ? (<><div className="flex justify-between mb-2 text-sm"><span className="text-stone-500">CGST</span><span>₹{cgst.toLocaleString()}</span></div><div className="flex justify-between mb-4 text-sm"><span className="text-stone-500">SGST</span><span>₹{sgst.toLocaleString()}</span></div></>) : (<div className="flex justify-between mb-4 text-sm"><span className="text-stone-500">IGST</span><span>₹{igst.toLocaleString()}</span></div>)}
                      <div className="flex justify-between border-t border-stone-300 pt-4 text-lg"><span className="font-serif">Grand Total</span><span className="font-bold">₹{grandTotal.toLocaleString()}</span></div>
                    </div>
                  </div>
                </div>
              )}

              {/* A4 INVOICE PREVIEW & PRINT LAYOUT */}
              {previewInvoice && (
                <div>
                  <div className="flex justify-between items-center mb-6 print:hidden">
                    <button onClick={() => setPreviewInvoice(null)} className="text-[10px] tracking-widest uppercase text-stone-500 flex items-center hover:text-stone-900"><ArrowLeft className="w-3 h-3 mr-2"/> Back to Lists</button>
                    <div className="flex space-x-4">
                      {previewInvoice.type === 'PROFORMA' && (<button onClick={() => handleConvertToInvoice(previewInvoice.id)} className="bg-stone-100 text-stone-900 border border-stone-300 text-[10px] tracking-widest uppercase px-6 py-2 flex items-center hover:bg-stone-200"><RefreshCw className="w-3 h-3 mr-2"/> Convert to Official Invoice</button>)}
                      <button onClick={() => window.print()} className="bg-stone-900 text-white text-[10px] tracking-widest uppercase px-6 py-2 flex items-center hover:bg-stone-800"><Printer className="w-3 h-3 mr-2"/> Download / Print PDF</button>
                    </div>
                  </div>
                  <div className="bg-white mx-auto shadow-lg print:shadow-none p-12 print:p-0 max-w-[210mm] min-h-[297mm] font-sans text-stone-900 border border-stone-200 print:border-none relative">
                    <div className="flex justify-between items-start border-b-2 border-stone-900 pb-8 mb-8">
                      <div><h1 className="font-serif text-3xl font-bold tracking-[0.1em] uppercase mb-1">CRAFTX RUGS</h1><p className="text-[10px] text-stone-500 tracking-widest uppercase">Handcrafted Masterpieces</p></div>
                      <div className="text-right"><h2 className="text-2xl font-bold tracking-widest uppercase text-stone-300 mb-2">{previewInvoice.type === 'PROFORMA' ? 'PROFORMA INVOICE' : 'INVOICE'}</h2><p className="text-xs font-bold uppercase">Invoice No: {previewInvoice.invoice_number}</p><p className="text-xs text-stone-500">Date: {previewInvoice.invoice_date ? new Date(previewInvoice.invoice_date).toLocaleDateString() : new Date(previewInvoice.created_at).toLocaleDateString()}</p>{previewInvoice.due_date && <p className="text-xs text-stone-500">Due Date: {new Date(previewInvoice.due_date).toLocaleDateString()}</p>}</div>
                    </div>
                    <div className="flex justify-between mb-12">
                      <div className="w-1/2 pr-4"><h3 className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-2 border-b border-stone-100 pb-1">Billed By</h3><p className="font-bold text-sm uppercase mb-1">CRAFTX RUGS</p><p className="text-xs text-stone-600 leading-relaxed">H. NO. 1635 Navi Basi Kalyan Road<br/>Near Macca Masjid Shastri Nagar<br/>Bhiwandi, Thane, Maharashtra - 421302</p><p className="text-xs text-stone-600 mt-1">Phone: +91 8766073486</p><p className="text-xs font-bold mt-1">GSTIN: 27FPYPA2095K1Z7</p></div>
                      <div className="w-1/2 pl-4"><h3 className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-2 border-b border-stone-100 pb-1">Billed To</h3><p className="font-bold text-sm uppercase mb-1">{previewInvoice.client_name}</p><p className="text-xs text-stone-600 leading-relaxed whitespace-pre-line">{previewInvoice.client_address}</p><p className="text-xs text-stone-600 mt-1">State: {previewInvoice.client_state}</p>{previewInvoice.client_gst && <p className="text-xs font-bold mt-1">GSTIN: {previewInvoice.client_gst}</p>}</div>
                    </div>
                    <table className="w-full text-left mb-8">
                      <thead><tr className="bg-stone-100 text-[9px] tracking-widest uppercase text-stone-600 border-y border-stone-300"><th className="py-2 px-1">Description</th><th className="py-2 px-1">SKU</th><th className="py-2 px-1 text-center">Size</th><th className="py-2 px-1 text-center">HSN</th><th className="py-2 px-1 text-center">Qty</th><th className="py-2 px-1 text-right">Rate</th><th className="py-2 px-1 text-right">Amount</th></tr></thead>
                      <tbody>{previewInvoice.items?.map((item: any, idx: number) => (<tr key={idx} className="border-b border-stone-100 text-xs"><td className="py-3 px-1 font-bold">{item.item_name}</td><td className="py-3 px-1 text-stone-600">{item.sku}</td><td className="py-3 px-1 text-center text-stone-600">{item.size}</td><td className="py-3 px-1 text-center text-stone-600">{item.hsn}</td><td className="py-3 px-1 text-center">{item.qty}</td><td className="py-3 px-1 text-right">₹{item.rate.toLocaleString()}</td><td className="py-3 px-1 text-right font-bold">₹{item.amount.toLocaleString()}</td></tr>))}</tbody>
                    </table>
                    <div className="flex justify-between border-t border-stone-300 pt-6 mt-8">
                      <div className="w-1/2 pr-8"><h3 className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-2">Bank Details</h3><p className="text-xs text-stone-800"><span className="font-bold">A/C Name:</span> CRAFTX RUGS</p><p className="text-xs text-stone-800"><span className="font-bold">Bank Name:</span> INDUSIND BANK</p><p className="text-xs text-stone-800"><span className="font-bold">A/C No:</span> 258766073486</p><p className="text-xs text-stone-800"><span className="font-bold">IFSC Code:</span> INDB0000270</p></div>
                      <div className="w-1/2 bg-stone-50 p-4 border border-stone-200 text-sm">
                        <div className="flex justify-between mb-1"><span className="text-stone-600">Subtotal</span><span className="font-bold">₹{previewInvoice.subtotal.toLocaleString()}</span></div>
                        {previewInvoice.cgst > 0 ? (<><div className="flex justify-between mb-1"><span className="text-stone-600">CGST</span><span>₹{previewInvoice.cgst.toLocaleString()}</span></div><div className="flex justify-between mb-3"><span className="text-stone-600">SGST</span><span>₹{previewInvoice.sgst.toLocaleString()}</span></div></>) : (<div className="flex justify-between mb-3"><span className="text-stone-600">IGST</span><span>₹{previewInvoice.igst.toLocaleString()}</span></div>)}
                        <div className="flex justify-between border-t border-stone-300 pt-3 text-lg font-bold"><span className="font-serif">Grand Total</span><span>₹{previewInvoice.total.toLocaleString()}</span></div>
                      </div>
                    </div>
                    <div className="mt-16 border-t border-stone-200 pt-6 flex justify-between items-end">
                      <div className="w-2/3"><h3 className="text-[9px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-2">Terms & Conditions</h3><ol className="list-decimal pl-3 text-[10px] text-stone-600 space-y-1"><li>50% advance to confirm order, balance prior to dispatch.</li><li>Size tolerance of +/- 3% to 5% and slight color variations are standard.</li><li>All bespoke/B2B orders are final sale. Goods once sold cannot be returned.</li><li>GST applicable as per norms. Freight charges extra unless specified.</li></ol></div>
                      <div className="w-1/3 text-right flex flex-col items-end justify-end"><img src="/signature.png" alt="" className="h-12 object-contain mb-1" onError={(e) => e.currentTarget.style.display = 'none'} /><div className="border-b border-stone-400 w-32 mb-2"></div><p className="text-[9px] font-bold uppercase tracking-widest text-stone-600">Authorised Signatory</p><p className="text-[9px] uppercase text-stone-400">For CraftX Rugs</p></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
} 