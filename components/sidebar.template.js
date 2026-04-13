window.appTemplates = window.appTemplates || {};

window.appTemplates.sidebar = `<aside id="sidebar" class="sidebar">
      <button id="homeBrand" class="side-brand" type="button" aria-label="Home" title="Home">
        <span class="side-brand-mark">C</span>
        <div class="side-brand-copy">
          <h3 class="side-title">CFC Admin</h3>
          <p class="side-caption">Operations Console</p>
        </div>
      </button>
      <div class="menu-section">Navigation</div>
      <nav class="menu">
        <button id="menuList" class="active"><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/></svg></span> <span class="menu-label" data-i18n="menuList">一覧ページ</span></button>
        <button id="menuCreate"><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span> <span class="menu-label" data-i18n="menuCreate">新規作成フォーム</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg></span> <span class="menu-label" data-i18n="menuUsers">ユーザー管理</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M12 2 4 5v6c0 5.5 3.8 10.7 8 11 4.2-.3 8-5.5 8-11V5z"/><path d="m9 12 2 2 4-4"/></svg></span> <span class="menu-label" data-i18n="menuRoles">ロール・権限</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M21 8 12 3 3 8l9 5z"/><path d="m3 8 9 5 9-5"/><path d="M3 12l9 5 9-5"/></svg></span> <span class="menu-label" data-i18n="menuProducts">商品管理</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M6 3h12l2 4H4z"/><path d="M4 7v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7"/><path d="M9 11h6"/></svg></span> <span class="menu-label" data-i18n="menuOrders">注文管理</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></svg></span> <span class="menu-label" data-i18n="menuReports">レポート</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7"/><path d="M10 21a2 2 0 0 0 4 0"/></svg></span> <span class="menu-label" data-i18n="menuNotify">通知設定</span></button>
        <button><span class="menu-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.82-.33 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .33-1.82 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.82.33 1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.33 1.82 1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg></span> <span class="menu-label" data-i18n="menuSettings">システム設定</span></button>
      </nav>
    </aside>`;
