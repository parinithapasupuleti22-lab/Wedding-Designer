import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  CheckCircle2,
  XCircle,
  Clock,
  Mail,
  Calendar,
  Users,
  Search,
  AlertTriangle,
  Send,
  ExternalLink,
  Package,
  Sparkles
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

const SECTION_LABELS = {
  stage: 'Stage & Mandapam',
  venue: 'Venue Setup',
  floral: 'Floral Design',
  bridal: 'Bridal Attire',
  groom: 'Groom Attire',
  photography: 'Photography & Video',
  catering: 'Catering & Cake'
};

export const AdminDashboardPage = () => {
  const {
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    orders,
    sentEmails,
    processOrderDecision
  } = useWedding();

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'confirmed' | 'rejected'
  const [searchQuery, setSearchQuery] = useState('');
  const [adminNotes, setAdminNotes] = useState({});

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    if (!passwordInput.trim()) {
      setLoginError('Please enter the fixed admin password.');
      return;
    }
    const ok = adminLogin(passwordInput);
    if (!ok) {
      setLoginError('Incorrect admin password. Access denied.');
    } else {
      setPasswordInput('');
    }
  };

  // Summary counts
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const confirmedCount = orders.filter(o => o.status === 'confirmed').length;
  const rejectedCount = orders.filter(o => o.status === 'rejected').length;

  // Filtered orders
  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.clientName.toLowerCase().includes(q) ||
      order.clientEmail.toLowerCase().includes(q) ||
      order.eventDate.toLowerCase().includes(q) ||
      order.preferredVibe.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  // Check if a date already has another confirmed wedding order
  const getDateConflict = (order) => {
    return orders.find(
      other =>
        other.id !== order.id &&
        other.status === 'confirmed' &&
        other.eventDate === order.eventDate
    );
  };

  return (
    <div className="admin-dashboard-page">
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Management Console</span>
          <h2>Admin Dashboard &amp; Order Approvals</h2>
          <p>
            Secure fixed-password admin portal to verify wedding date availability, confirm or reject customer orders, and dispatch status emails.
          </p>
        </div>

        {/* 1. ADMIN LOGIN SECTION (WHEN NOT LOGGED IN) */}
        {!isAdminAuthenticated ? (
          <div
            className="chalkboard-box"
            style={{
              maxWidth: '500px',
              margin: '0 auto 2rem',
              padding: '2.25rem 2rem',
              border: '3px solid var(--color-bright-orange)'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div className="wax-seal" style={{ margin: '0 auto 1rem', width: '52px', height: '52px' }}>
                <Lock size={22} />
              </div>
              <span className="chalk-script" style={{ color: 'var(--color-bright-orange)', fontSize: '1.35rem' }}>
                ✦ Restricted Admin Access ✦
              </span>
              <h3 style={{ color: '#FFFDF1', fontSize: '1.65rem', marginTop: '0.25rem' }}>
                Admin Login
              </h3>
              <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.875rem', marginTop: '0.35rem' }}>
                Enter the fixed administrator password to view all customer wedding orders and confirm availability.
              </p>
            </div>

            <form onSubmit={handleAdminSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label
                  htmlFor="admin-fixed-password"
                  style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}
                >
                  Admin Fixed Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="admin-fixed-password"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter fixed admin password"
                    style={{
                      width: '100%',
                      padding: '0.75rem 2.5rem 0.75rem 2.3rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: loginError ? '1px solid #FC8181' : '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFFDF1',
                      fontSize: '0.95rem'
                    }}
                  />
                  <Lock
                    size={16}
                    color="var(--color-bright-orange)"
                    style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--color-chalk-peach)'
                    }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {loginError && (
                  <div style={{ color: '#FEB2B2', fontSize: '0.8rem', marginTop: '0.35rem' }}>
                    {loginError}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '0.8rem', fontSize: '0.95rem' }}
              >
                <ShieldCheck size={17} />
                <span>Unlock Admin Dashboard</span>
              </button>
            </form>
          </div>
        ) : (
          /* 2. AUTHENTICATED ADMIN DASHBOARD */
          <div>
            {/* Top Admin Bar + Metrics */}
            <div
              className="chalkboard-box"
              style={{
                padding: '1.75rem',
                marginBottom: '2rem',
                border: '2px solid var(--color-bright-orange)'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div>
                  <div className="rustic-badge" style={{ marginBottom: '0.4rem' }}>
                    <ShieldCheck size={14} /> Authenticated Admin Session
                  </div>
                  <h3 style={{ color: '#FFFDF1', fontSize: '1.6rem', margin: 0 }}>
                    Customer Wedding Orders &amp; Availability Control
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={adminLogout}
                  className="btn-chalk"
                  style={{ padding: '0.55rem 1.2rem', fontSize: '0.95rem' }}
                >
                  <LogOut size={16} />
                  <span>Logout Admin</span>
                </button>
              </div>

              {/* KPI Summary Strip */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem'
              }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.9rem 1rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-chalk)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase' }}>Total Orders</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#FFFDF1' }}>{orders.length}</div>
                </div>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.9rem 1rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-chalk)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-chalk-yellow)', textTransform: 'uppercase' }}>Pending Review</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>{pendingCount}</div>
                </div>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.9rem 1rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-chalk)' }}>
                  <div style={{ fontSize: '0.75rem', color: '#9AE6B4', textTransform: 'uppercase' }}>Confirmed</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#68D391' }}>{confirmedCount}</div>
                </div>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.9rem 1rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-chalk)' }}>
                  <div style={{ fontSize: '0.75rem', color: '#FEB2B2', textTransform: 'uppercase' }}>Rejected</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#FC8181' }}>{rejectedCount}</div>
                </div>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.9rem 1rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-chalk)' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase' }}>Emails Dispatched</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#FFFDF1' }}>{sentEmails.length}</div>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.75rem',
              padding: '0.85rem 1.25rem',
              backgroundColor: 'var(--bg-card-subtle)',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--border-strong)'
            }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {[
                  { id: 'all', label: `All (${orders.length})` },
                  { id: 'pending', label: `Pending (${pendingCount})` },
                  { id: 'confirmed', label: `Confirmed (${confirmedCount})` },
                  { id: 'rejected', label: `Rejected (${rejectedCount})` }
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    style={{
                      padding: '0.45rem 1rem',
                      borderRadius: 'var(--border-radius-pill)',
                      backgroundColor: statusFilter === tab.id ? 'var(--color-bright-orange)' : 'var(--bg-card)',
                      color: statusFilter === tab.id ? '#FFFFFF' : 'var(--text-main)',
                      border: '1px solid var(--border-strong)',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div style={{ position: 'relative', minWidth: '250px', flex: '1 1 250px', maxWidth: '340px' }}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, order ID, date..."
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.85rem 0.55rem 2.2rem',
                    borderRadius: 'var(--border-radius-pill)',
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem'
                  }}
                />
                <Search
                  size={15}
                  color="var(--color-bright-orange)"
                  style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }}
                />
              </div>
            </div>

            {/* Customer Orders List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              {filteredOrders.length === 0 ? (
                <div className="rustic-frame" style={{ textAlign: 'center', padding: '2.5rem' }}>
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>
                    No customer wedding orders match your current filter.
                  </p>
                </div>
              ) : (
                filteredOrders.map(order => {
                  const conflictOrder = getDateConflict(order);
                  const isConfirmed = order.status === 'confirmed';
                  const isRejected = order.status === 'rejected';
                  const orderMails = sentEmails.filter(m => m.orderId === order.id);
                  const latestDecisionMail = orderMails.find(m => m.type === 'confirmed' || m.type === 'rejected');

                  const selectedEntries = Object.entries(order.selectedSections || {}).filter(
                    ([, list]) => Array.isArray(list) && list.length > 0
                  );

                  const mailtoHref = latestDecisionMail
                    ? `mailto:${encodeURIComponent(order.clientEmail)}?subject=${encodeURIComponent(latestDecisionMail.subject)}&body=${encodeURIComponent(latestDecisionMail.message)}`
                    : '';

                  return (
                    <div
                      key={order.id}
                      className="rustic-frame"
                      style={{
                        padding: '1.5rem',
                        borderColor: isConfirmed
                          ? 'var(--color-sage-accent)'
                          : isRejected
                          ? '#E53E3E'
                          : 'var(--color-bright-orange)'
                      }}
                    >
                      {/* Order Header */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        borderBottom: '1px solid var(--border-rustic)',
                        paddingBottom: '1rem',
                        marginBottom: '1rem'
                      }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                            <span className="rustic-badge">{order.id}</span>
                            <span style={{
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              padding: '0.25rem 0.7rem',
                              borderRadius: 'var(--border-radius-pill)',
                              backgroundColor: isConfirmed ? '#DEF7EC' : isRejected ? '#FDE8E8' : '#FEF3C7',
                              color: isConfirmed ? '#03543F' : isRejected ? '#9B1C1C' : '#92400E',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}>
                              {isConfirmed && <CheckCircle2 size={13} />}
                              {isRejected && <XCircle size={13} />}
                              {!isConfirmed && !isRejected && <Clock size={13} />}
                              <span>{isConfirmed ? 'Confirmed (Available)' : isRejected ? 'Rejected (Unavailable)' : 'Pending Availability Check'}</span>
                            </span>

                            {/* Live Date Conflict / Availability Indicator */}
                            <span style={{
                              fontSize: '0.75rem',
                              fontWeight: 600,
                              padding: '0.25rem 0.65rem',
                              borderRadius: 'var(--border-radius-pill)',
                              backgroundColor: conflictOrder ? '#FFF5F5' : 'var(--bg-card-subtle)',
                              color: conflictOrder ? '#C53030' : 'var(--color-sage-accent)',
                              border: `1px solid ${conflictOrder ? '#FEB2B2' : 'var(--border-rustic)'}`,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}>
                              {conflictOrder ? (
                                <>
                                  <AlertTriangle size={13} />
                                  <span>Date Conflict with {conflictOrder.id} ({order.eventDate})</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles size={13} />
                                  <span>Date Slot Available ({order.eventDate})</span>
                                </>
                              )}
                            </span>
                          </div>

                          <h4 style={{ fontSize: '1.35rem', color: 'var(--text-heading)', margin: '0.2rem 0' }}>
                            {order.clientName}
                          </h4>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                              <Mail size={14} color="var(--color-bright-orange)" />
                              <strong>{order.clientEmail}</strong>
                            </span>
                            {order.clientPhone && <span>📞 {order.clientPhone}</span>}
                            <span>Submitted: {new Date(order.createdAt).toLocaleString('en-IN')}</span>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Selected Package</div>
                          <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-burnt-sienna)' }}>
                            {order.packageName} ({order.packagePrice})
                          </div>
                        </div>
                      </div>

                      {/* Event Details & Selected Sections */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '0.75rem',
                        marginBottom: '1rem',
                        fontSize: '0.875rem',
                        padding: '0.85rem',
                        backgroundColor: 'var(--bg-card-subtle)',
                        borderRadius: 'var(--border-radius-sm)'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Calendar size={15} color="var(--color-bright-orange)" />
                          <span><strong>Wedding Date:</strong> {order.eventDate}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Users size={15} color="var(--color-bright-orange)" />
                          <span><strong>Guests:</strong> {order.guestEstimate}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Package size={15} color="var(--color-bright-orange)" />
                          <span><strong>Event:</strong> {order.eventType}</span>
                        </div>
                        <div>
                          <strong>Theme:</strong> {order.preferredVibe}
                        </div>
                      </div>

                      {/* Customer's Selected Sections */}
                      <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                          Customer Selected Sections:
                        </div>
                        {selectedEntries.length === 0 ? (
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            Standard package configuration (no individual add-on sections picked).
                          </div>
                        ) : (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {selectedEntries.map(([key, list]) =>
                              list.map((itemName, idx) => (
                                <span
                                  key={`${key}-${idx}`}
                                  style={{
                                    fontSize: '0.78rem',
                                    padding: '0.25rem 0.65rem',
                                    borderRadius: 'var(--border-radius-pill)',
                                    backgroundColor: 'var(--bg-app)',
                                    border: '1px solid var(--border-strong)',
                                    color: 'var(--text-main)'
                                  }}
                                >
                                  <strong>{SECTION_LABELS[key] || key}:</strong> {itemName}
                                </span>
                              ))
                            )}
                          </div>
                        )}
                        {order.specialNotes && (
                          <div style={{ marginTop: '0.6rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                            <strong>Customer Notes:</strong> {order.specialNotes}
                          </div>
                        )}
                      </div>

                      {/* Admin Availability Note + Confirm / Reject Actions */}
                      <div style={{
                        borderTop: '1px dashed var(--border-strong)',
                        paddingTop: '1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem'
                      }}>
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                          <input
                            type="text"
                            placeholder="Optional admin availability note included in customer email..."
                            value={adminNotes[order.id] !== undefined ? adminNotes[order.id] : (order.adminNote || '')}
                            onChange={(e) => setAdminNotes(prev => ({ ...prev, [order.id]: e.target.value }))}
                            style={{
                              flex: '1 1 260px',
                              padding: '0.6rem 0.85rem',
                              borderRadius: 'var(--border-radius-sm)',
                              border: '1px solid var(--border-strong)',
                              backgroundColor: 'var(--bg-app)',
                              color: 'var(--text-main)',
                              fontSize: '0.85rem'
                            }}
                          />

                          <button
                            type="button"
                            onClick={() => processOrderDecision(order.id, 'confirmed', adminNotes[order.id] ?? order.adminNote ?? '')}
                            className="btn-primary"
                            style={{
                              padding: '0.6rem 1.2rem',
                              fontSize: '0.85rem',
                              background: 'linear-gradient(135deg, #2F855A, #38A169)'
                            }}
                          >
                            <CheckCircle2 size={15} />
                            <span>Available — Confirm &amp; Send Mail</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => processOrderDecision(order.id, 'rejected', adminNotes[order.id] ?? order.adminNote ?? '')}
                            className="btn-secondary"
                            style={{
                              padding: '0.6rem 1.2rem',
                              fontSize: '0.85rem',
                              borderColor: '#E53E3E',
                              color: '#C53030'
                            }}
                          >
                            <XCircle size={15} />
                            <span>Not Available — Reject &amp; Send Mail</span>
                          </button>
                        </div>

                        {latestDecisionMail && (
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            padding: '0.65rem 0.9rem',
                            borderRadius: 'var(--border-radius-sm)',
                            backgroundColor: isConfirmed ? 'rgba(56, 161, 105, 0.12)' : 'rgba(229, 62, 62, 0.1)',
                            fontSize: '0.82rem'
                          }}>
                            <div>
                              <Send size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />
                              <strong>Mail Sent to {latestDecisionMail.to}:</strong> "{latestDecisionMail.message}"
                            </div>
                            <a
                              href={mailtoHref}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                                fontWeight: 700,
                                color: 'var(--color-burnt-sienna)',
                                textDecoration: 'underline'
                              }}
                            >
                              <span>Open in Mail App</span>
                              <ExternalLink size={12} />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Sent Emails Dispatch Log */}
            <div className="rustic-frame" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Mail size={20} color="var(--color-bright-orange)" />
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-heading)', margin: 0 }}>
                  Dispatched Customer Mail Log ({sentEmails.length})
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxHeight: '360px', overflowY: 'auto' }}>
                {sentEmails.map(mail => (
                  <div
                    key={mail.id}
                    style={{
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--border-radius-sm)',
                      backgroundColor: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-rustic)',
                      fontSize: '0.85rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.25rem' }}>
                      <span>
                        <strong>To:</strong> {mail.to} • <strong>{mail.subject}</strong>
                      </span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                        {new Date(mail.sentAt).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div style={{ color: 'var(--text-main)' }}>"{mail.message}"</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
