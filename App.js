.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1e293b;
  padding: 0 24px;
  height: 62px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  position: sticky;
  top: 0;
  z-index: 100;
  flex-wrap: wrap;
  gap: 8px;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-icon { font-size: 22px; }

.brand-name {
  font-size: 20px;
  font-weight: 700;
  color: #60a5fa;
  letter-spacing: -0.5px;
}

.navbar-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  color: #94a3b8;
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
}

.nav-link:hover { background: #334155; color: white; }
.nav-link.active { background: #2563eb; color: white; }

.navbar-user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-greeting {
  color: #94a3b8;
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .navbar { height: auto; padding: 12px 16px; }
  .navbar-links { flex-wrap: wrap; }
  .nav-link { font-size: 13px; padding: 6px 10px; }
}
