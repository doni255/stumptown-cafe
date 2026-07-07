import React, { useState } from 'react';

interface Folder {
  id: string;
  name: string;
  meetings: number;
  size: string;
  created: string;
  members: string[];
}

interface MeetingsDashboardProps {
  onNavigate: (path: string) => void;
}

export function MeetingsDashboard({ onNavigate }: MeetingsDashboardProps) {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showBanner, setShowBanner] = useState(true);
  const [selectedFolderIds, setSelectedFolderIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'folders' | 'meetings'>('folders');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Handle adding a new folder
  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    const newFolder: Folder = {
      id: Date.now().toString(),
      name: newFolderName,
      meetings: Math.floor(Math.random() * 6),
      size: `${(Math.random() * 20).toFixed(1)} MB`,
      created: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }),
      members: ['W', 'Q', 'K'].slice(0, Math.floor(Math.random() * 3) + 1)
    };

    setFolders([newFolder, ...folders]);
    setNewFolderName('');
    setIsFolderModalOpen(false);
  };

  const toggleSelectFolder = (id: string) => {
    setSelectedFolderIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedFolderIds.length === folders.length) {
      setSelectedFolderIds([]);
    } else {
      setSelectedFolderIds(folders.map(f => f.id));
    }
  };

  return (
    <div className="uninote-dashboard-wrapper">
      
      {/* Folder Creation Modal */}
      {isFolderModalOpen && (
        <div className="dashboard-modal-overlay" onClick={() => setIsFolderModalOpen(false)}>
          <div className="dashboard-modal-card" onClick={e => e.stopPropagation()}>
            <div className="dashboard-modal-header">
              <h3>Create new folder</h3>
              <button className="close-modal-btn" onClick={() => setIsFolderModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleCreateFolder}>
              <div className="dashboard-modal-body">
                <div className="uninote-input-group" style={{ marginTop: 0 }}>
                  <input 
                    type="text" 
                    className="uninote-input" 
                    value={newFolderName}
                    onChange={e => setNewFolderName(e.target.value)}
                    placeholder="e.g. Q3 Product Design"
                    required
                    autoFocus
                  />
                  <span className="uninote-label-outlined">Folder Name</span>
                </div>
              </div>
              <div className="dashboard-modal-footer">
                <button type="button" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem', borderRadius: '6px' }} onClick={() => setIsFolderModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem', borderRadius: '6px', backgroundColor: '#1E293B' }}>Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main Layout Grid */}
      <div className="dashboard-grid-layout">
        
        {/* Slim Sidebar with Centered Stacked Icons */}
        <aside className="dashboard-sidebar-slim">
          
          {/* Logo at Top */}
          <div className="sidebar-logo-centered" onClick={() => onNavigate('/')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#4F46E5' }}>
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(79, 70, 229, 0.1)"/>
              <path d="M9 11l2 2 4-4" />
            </svg>
            <span className="sidebar-logo-text">Uninote</span>
          </div>

          {/* 11 menu items vertical stack */}
          <nav className="sidebar-menu-slim">
            
            {/* Meetings (Active) */}
            <a href="#" className="sidebar-item-slim active" onClick={e => e.preventDefault()}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M23 7l-7 5 7 5V7z"></path>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              <span className="menu-label">Meetings</span>
            </a>

            {/* Monitor */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Monitor..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <span className="menu-label">Monitor</span>
            </a>

            {/* Activity History */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Activity History..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span className="menu-label">Activity History</span>
            </a>

            {/* Calendar */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Calendar..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span className="menu-label">Calendar</span>
            </a>

            {/* Organization */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Organization..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
              <span className="menu-label">Organization</span>
            </a>

            {/* Editor */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Editor..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
              <span className="menu-label">Editor</span>
            </a>

            {/* My Contacts */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Contacts..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <span className="menu-label">My Contacts</span>
            </a>

            {/* License */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Licenses..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <span className="menu-label">License</span>
            </a>

            {/* Auto Response */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Auto Response..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 9.92v7z"></path>
              </svg>
              <span className="menu-label">Auto Response</span>
            </a>

            {/* Device */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Devices..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
              </svg>
              <span className="menu-label">Device</span>
            </a>

            {/* Settings */}
            <a href="#" className="sidebar-item-slim" onClick={e => { e.preventDefault(); alert("Opening Settings..."); }}>
              <svg className="menu-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
              <span className="menu-label">Settings</span>
            </a>

          </nav>
        </aside>

        {/* Content Workspace */}
        <main className="dashboard-content-main">
          
          {/* Top Blue Banner next to sidebar (Matches exact location & content) */}
          {showBanner && (
            <div className="top-sync-banner">
              <span className="banner-text-exact">
                Sync your calendar and let Uninote automatically record, transcribe, and summarize every meeting.
              </span>
              <div className="banner-actions-exact">
                {/* Connect Google Calendar */}
                <button className="btn-connect-sso" onClick={() => alert("Syncing Google Calendar...")}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span>Connect Google Calendar</span>
                </button>

                {/* Connect Microsoft Calendar */}
                <button className="btn-connect-sso" onClick={() => alert("Syncing Microsoft Calendar...")}>
                  <svg width="14" height="14" viewBox="0 0 23 23">
                    <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
                    <rect x="12" y="0" width="11" height="11" fill="#7FBA00"/>
                    <rect x="0" y="12" width="11" height="11" fill="#00A4EF"/>
                    <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                  </svg>
                  <span>Connect Microsoft Calendar</span>
                </button>

                {/* Close Button */}
                <button className="btn-close-banner-exact" onClick={() => setShowBanner(false)}>
                  ×
                </button>
              </div>
            </div>
          )}

          {/* Inner Workspace Margin Container */}
          <div className="workspace-inner">
            
            {/* Header switcher Row */}
            <div className="workspace-header-row">
              <div className="header-row-left">
                {/* Red Avatar 'Q' */}
                <div className="avatar-letter" style={{ backgroundColor: '#E05A36' }}>Q</div>
                <span className="project-switcher-title">q-dev</span>
                
                {/* Free Badge */}
                <span className="badge-free">Free</span>
                
                {/* Up/Down carets selector */}
                <button className="btn-project-dropdown" onClick={() => alert("Project selection list opened...")}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
              </div>

              <div className="header-row-right">
                {/* Cafe Navigate Link */}
                <button className="btn-return-home-text" onClick={() => onNavigate('/')}>
                  ← Cafe
                </button>
                {/* Language button */}
                <button className="btn-lang-exact" onClick={() => alert("Language selector opened...")}>
                  English
                </button>
                {/* Waffle / apps grid icon */}
                <button className="btn-waffle-grid" onClick={() => alert("Dashboard apps grid opened...")}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="4" height="4" rx="0.5"/>
                    <rect x="10" y="3" width="4" height="4" rx="0.5"/>
                    <rect x="17" y="3" width="4" height="4" rx="0.5"/>
                    <rect x="3" y="10" width="4" height="4" rx="0.5"/>
                    <rect x="10" y="10" width="4" height="4" rx="0.5"/>
                    <rect x="17" y="10" width="4" height="4" rx="0.5"/>
                    <rect x="3" y="17" width="4" height="4" rx="0.5"/>
                    <rect x="10" y="17" width="4" height="4" rx="0.5"/>
                    <rect x="17" y="17" width="4" height="4" rx="0.5"/>
                  </svg>
                </button>
                {/* Red Avatar 'W' */}
                <div className="avatar-letter" style={{ backgroundColor: '#E15A3E' }}>W</div>
              </div>
            </div>

            {/* Folder / Meeting Tabs Row */}
            <div className="tabs-row-exact">
              <button 
                className={`tab-btn-exact ${activeTab === 'folders' ? 'active' : ''}`}
                onClick={() => setActiveTab('folders')}
              >
                Folders
              </button>
              <button 
                className={`tab-btn-exact ${activeTab === 'meetings' ? 'active' : ''}`}
                onClick={() => setActiveTab('meetings')}
              >
                Meetings
              </button>
            </div>

            {/* Workspace Title & Actions Row */}
            <div className="workspace-title-row">
              <h2 className="title-large-exact">Folders</h2>
              <button className="btn-add-folder-pill" onClick={() => setIsFolderModalOpen(true)}>
                + New Folder
              </button>
            </div>

            {/* Layout view modes Row (list/grid) */}
            <div className="layout-modes-row">
              <div className="mode-toggle-group">
                <button 
                  className={`mode-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="List View"
                >
                  {/* List View Icon */}
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <circle cx="3" cy="6" r="1.5"></circle>
                    <circle cx="3" cy="12" r="1.5"></circle>
                    <circle cx="3" cy="18" r="1.5"></circle>
                  </svg>
                </button>
                <button 
                  className={`mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                >
                  {/* Grid View Icon */}
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="7" height="7" rx="1"></rect>
                    <rect x="14" y="3" width="7" height="7" rx="1"></rect>
                    <rect x="14" y="14" width="7" height="7" rx="1"></rect>
                    <rect x="3" y="14" width="7" height="7" rx="1"></rect>
                  </svg>
                </button>
              </div>
            </div>

            {/* Folders List Table View (Matches exact table styles) */}
            <div className="folders-table-card-exact">
              <table className="folders-table-exact">
                <thead>
                  <tr>
                    <th style={{ width: '48px', paddingLeft: '20px' }}>
                      {/* Checkbox Header */}
                      <input 
                        type="checkbox" 
                        className="table-checkbox-input" 
                        checked={folders.length > 0 && selectedFolderIds.length === folders.length}
                        onChange={toggleSelectAll}
                      />
                    </th>
                    <th style={{ textAlign: 'left' }}>Name</th>
                    <th style={{ textAlign: 'center', width: '100px' }}>Meetings</th>
                    <th style={{ textAlign: 'left', width: '120px' }}>Size</th>
                    <th style={{ textAlign: 'left', width: '180px' }}>Created</th>
                    <th style={{ textAlign: 'left', width: '140px' }}>Members</th>
                  </tr>
                </thead>
                <tbody>
                  {folders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="table-empty-row-text">
                        No rows
                      </td>
                    </tr>
                  ) : (
                    folders.map(folder => (
                      <tr key={folder.id} className="folder-tr-item">
                        <td style={{ paddingLeft: '20px' }}>
                          <input 
                            type="checkbox" 
                            className="table-checkbox-input" 
                            checked={selectedFolderIds.includes(folder.id)}
                            onChange={() => toggleSelectFolder(folder.id)}
                          />
                        </td>
                        <td>
                          <div className="table-folder-title">
                            <span style={{ fontSize: '1.2rem', marginRight: '8px' }}>📁</span>
                            <span style={{ fontWeight: 500 }}>{folder.name}</span>
                          </div>
                        </td>
                        <td style={{ textAlign: 'center' }}>{folder.meetings}</td>
                        <td>{folder.size}</td>
                        <td>{folder.created}</td>
                        <td>
                          <div className="table-member-circles">
                            {folder.members.map((initial, i) => (
                              <div 
                                key={i} 
                                className="table-member-avatar"
                                style={{ 
                                  backgroundColor: ['#4F46E5', '#10B981', '#F59E0B'][i],
                                  zIndex: 5 - i
                                }}
                              >
                                {initial}
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              {/* Table Footer / Pagination exactly matched */}
              <div className="table-footer-exact">
                
                <div className="rows-per-page-selector">
                  <span>Rows per page:</span>
                  <select 
                    value={rowsPerPage} 
                    onChange={e => setRowsPerPage(Number(e.target.value))}
                    className="select-rows-dropdown-exact"
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                  <span className="dropdown-caret-exact">▾</span>
                </div>

                <div className="pagination-count-range-exact">
                  {folders.length === 0 ? '0–0 of 0' : `1–${folders.length} of ${folders.length}`}
                </div>

                {/* Left/Right Carets */}
                <div className="pagination-carets-exact">
                  <button className="caret-btn" disabled aria-label="Previous Page">
                    ‹
                  </button>
                  <button className="caret-btn" disabled aria-label="Next Page">
                    ›
                  </button>
                </div>

              </div>

            </div>

          </div>
        </main>

      </div>
    </div>
  );
}
