window.appTemplates = window.appTemplates || {};

window.appTemplates.header = `<header class="header">
      <div class="head-left">
        <button class="icon-btn desktop-only" id="sidebarToggle" aria-label="サイドバー切替" title="サイドバー切替">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/><path d="M9 6v12"/></svg>
        </button>
        <button class="icon-btn mobile-only" id="menuToggle" aria-label="メニューを開く" title="メニューを開く">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
      </div>
      <div class="head-right">
        <div class="head-actions">
          <button class="icon-btn" id="notifyBtn" title="通知" aria-label="通知">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>
            <span class="badge">3</span>
          </button>
        </div>
        <select id="languageSwitch" class="select-compact">
          <option value="ja">日本語</option>
          <option value="en">English</option>
        </select>
        <div class="head-user-wrapper">
          <div class="head-user" id="userMenuBtn" title="ユーザーメニュー">
            <span class="head-avatar">A</span>
            <div class="user-info">
              <span class="user-name">Admin User</span>
              <span class="user-role">Administrator</span>
            </div>
            <svg class="user-dropdown" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </div>
          <div class="user-dropdown-menu" id="userDropdownMenu">
            <div class="user-dropdown-header">
              <span class="dropdown-avatar">A</span>
              <div class="dropdown-user-info">
                <span class="dropdown-user-name">Admin User</span>
                <span class="dropdown-user-email">admin@example.com</span>
              </div>
            </div>
            <div class="user-dropdown-divider"></div>
            <div class="user-dropdown-actions">
              <button class="dropdown-item" id="changePasswordBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span data-i18n="changePassword">パスワード変更</span>
              </button>
              <button class="dropdown-item danger" id="logoutBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span data-i18n="logout">ログアウト</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>`;
