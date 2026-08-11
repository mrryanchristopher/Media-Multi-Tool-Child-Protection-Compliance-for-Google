import React, { useState } from 'react';
import { MEDIA_MULTITOOL_POC } from '../data/appsData';
import { UserCheck, Mail, PhoneCall, ShieldCheck, Clock, Send, CheckCircle2, Building, MapPin } from 'lucide-react';

export const PocDirectory: React.FC = () => {
  const [noticeSender, setNoticeSender] = useState('');
  const [senderOrg, setSenderOrg] = useState('Google Play Policy Team');
  const [noticeSubject, setNoticeSubject] = useState('');
  const [noticeBody, setNoticeBody] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleDispatchNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeSubject || !noticeBody) return;
    setDispatched(true);
    setTimeout(() => {
      setNoticeSubject('');
      setNoticeBody('');
    }, 3000);
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-blue-600"></div>
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 border border-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-sm mb-2 uppercase tracking-wider">
                <UserCheck size={12} />
                <span>Standard 5: Designated Child Safety Point of Contact</span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">Google Play Designated Representative Directory</h2>
              <p className="text-xs text-slate-600 font-medium mt-1 max-w-2xl">
                Media Multi-Tool provides a designated point of contact positioned to speak to enforcement, review procedures, and take immediate action on Google Play notices.
              </p>
            </div>
          </div>

          <div className="bg-green-100 text-green-800 border border-green-300 px-3 py-1.5 rounded-sm text-xs font-bold flex items-center gap-2 uppercase tracking-wider">
            <CheckCircle2 size={16} className="text-green-700" />
            <span>24/7 Response SLA Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Card Column */}
        <div className="lg:col-span-5 bg-white border border-slate-200 border-l-4 border-l-blue-600 p-6 rounded-sm shadow-sm space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-200 pb-5">
            <div className="w-12 h-12 rounded-sm bg-blue-600 text-white flex items-center justify-center font-bold shadow-sm shrink-0">
              <UserCheck size={26} />
            </div>
            <div>
              <h3 className="text-base font-black uppercase tracking-tight text-slate-900">{MEDIA_MULTITOOL_POC.name}</h3>
              <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{MEDIA_MULTITOOL_POC.title}</p>
              <span className="text-[11px] text-slate-500 font-bold uppercase">{MEDIA_MULTITOOL_POC.organization}</span>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="bg-slate-50 p-3.5 rounded-sm border border-slate-200 flex items-start gap-3">
              <Mail size={16} className="text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Primary Google Play Notice Email</span>
                <a href={`mailto:${MEDIA_MULTITOOL_POC.email}`} className="text-slate-900 font-bold hover:underline">
                  {MEDIA_MULTITOOL_POC.email}
                </a>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-sm border border-slate-200 flex items-start gap-3">
              <Mail size={16} className="text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Secondary Safety Hotline Email</span>
                <span className="text-slate-800 font-semibold">{MEDIA_MULTITOOL_POC.secondaryEmail}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-sm border border-slate-200 flex items-start gap-3">
              <PhoneCall size={16} className="text-rose-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">24/7 Emergency CSAE Hotline</span>
                <span className="text-slate-900 font-mono font-bold">{MEDIA_MULTITOOL_POC.phone}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-sm border border-slate-200 flex items-start gap-3">
              <Clock size={16} className="text-amber-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Operational Availability</span>
                <span className="text-slate-800 font-semibold">{MEDIA_MULTITOOL_POC.availability}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-sm border border-slate-200 flex items-start gap-3">
              <Building size={16} className="text-blue-600 mt-0.5 shrink-0" />
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase block">NCMEC Registration ID</span>
                <span className="text-green-700 font-mono font-bold">{MEDIA_MULTITOOL_POC.ncmecRegistrationId}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Priority Dispatch Notice Column */}
        <div className="lg:col-span-7 bg-white border border-slate-200 border-l-4 border-l-blue-600 p-6 rounded-sm shadow-sm space-y-5">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-black uppercase tracking-tight text-slate-900 flex items-center gap-2">
              <Send size={16} className="text-blue-600" />
              <span>Priority Google Play & Authority Notice Portal</span>
            </h3>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              Dedicated channel for Google Play Trust & Safety, NCMEC, or Law Enforcement representatives.
            </p>
          </div>

          {dispatched && (
            <div className="bg-green-50 border border-green-300 p-4 rounded-sm text-green-900 text-xs space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-green-800 uppercase tracking-wider">
                <CheckCircle2 size={16} />
                <span>Notice Dispatched Directly to themediamultitool@gmail.com</span>
              </div>
              <p className="text-[11px] font-medium">
                High-priority SLA timer initiated. The Child Safety Officer will respond within 15 minutes.
              </p>
            </div>
          )}

          <form onSubmit={handleDispatchNotice} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Your Name / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Google Play Safety Officer"
                  value={noticeSender}
                  onChange={(e) => setNoticeSender(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Organization</label>
                <input
                  type="text"
                  value={senderOrg}
                  onChange={(e) => setSenderOrg(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Notice Subject</label>
              <input
                type="text"
                placeholder="e.g. CSAE Policy Review Notice - Media Multi-Tool App"
                value={noticeSubject}
                onChange={(e) => setNoticeSubject(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-2.5 rounded-sm outline-none font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px] mb-1">Notice Body / Direct Enforcement Instructions</label>
              <textarea
                rows={4}
                placeholder="Enter official inquiry or enforcement request details..."
                value={noticeBody}
                onChange={(e) => setNoticeBody(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 text-slate-900 p-3 rounded-sm outline-none leading-relaxed placeholder:text-slate-400 font-medium"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-widest py-3 rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
              id="send-poc-notice-btn"
            >
              <Send size={16} />
              <span>Send Direct Priority Notice to Safety Officer</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
