(function () {
  function mountLayoutPartials() {
    const templates = window.appTemplates || {};
    const headerMount = document.getElementById('headerMount');
    const sidebarMount = document.getElementById('sidebarMount');

    if (headerMount && templates.header) {
      headerMount.outerHTML = templates.header.trim();
    }
    if (sidebarMount && templates.sidebar) {
      sidebarMount.outerHTML = templates.sidebar.trim();
    }
  }

  mountLayoutPartials();
const i18n = {
      ja: {
        loginTitle: 'ログイン', loginHint: '管理画面にアクセスするにはサインインしてください。', email: 'メールアドレス', password: 'パスワード', remember: 'ログイン状態を保持', loginBtn: 'ログイン',
        home: 'ホーム', listTitle: '顧客一覧', listDesc: '顧客レコードを管理します。', createDesc: '新規データを入力して登録します。',
        appTitle: 'マスター管理', logout: 'ログアウト', home: 'ホーム', menuList: '一覧ページ', menuCreate: '新規作成フォーム', menuUsers: 'ユーザー管理', menuRoles: 'ロール・権限', menuProducts: '商品管理', menuOrders: '注文管理', menuReports: 'レポート', menuNotify: '通知設定', menuSettings: 'システム設定',
        searchPlaceholder: '検索（名前、メール、カテゴリ）...', searchTitle: '検索', searchHint: '検索条件を入力してください。', reset: 'リセット',
        toggleSidebar: 'サイドバー切替', openMenu: 'メニューを開く', notifications: '通知', themeTitle: 'テーマ', openThemeSettings: 'テーマ設定を開く',
        add: '追加', delete: '削除', import: 'インポート', export: 'エクスポート',
        colName: '名前', colCategory: 'カテゴリ', colEmail: 'メール', colStatus: 'ステータス', colUpdated: '更新日', colActions: '操作',
        createTitle: '新規作成フォーム', fText: 'テキスト', fNumber: '数値', fEmail: 'メール', fTel: '電話番号', fPassword: 'パスワード', fUrl: 'URL', fDate: '日付', fTime: '時間', fDateTime: '日時', fSelect: 'セレクト',
        fFile: 'ファイル', fColor: 'カラー', fRange: 'レンジ', fTextarea: 'テキストエリア', fCheck: '利用規約に同意', fRadioA: 'タイプA', fRadioB: 'タイプB',
        save: '保存', cancel: 'キャンセル',
        importTitle: 'CSV / Excel インポート', importHint: 'ファイルを選択すると、送信前にデータをプレビューします。', importFile: 'ファイル選択 (.csv, .xls, .xlsx)',
        previewEmpty: 'プレビューがここに表示されます。', submit: '送信',
        statusActive: '有効', statusDraft: '下書き', addedOk: '新しい行を追加しました。', importedOk: 'インポートを実行しました（デモ）。', deletedOk: '選択した行を削除しました。',
        changePassword: 'パスワード変更'
      },
      en: {
        loginTitle: 'Login', loginHint: 'Sign in to access the admin console.', email: 'Email', password: 'Password', remember: 'Keep me signed in', loginBtn: 'Sign In',
        home: 'Home', listTitle: 'Customer List', listDesc: 'Manage all customer records.', createDesc: 'Enter new data and submit it to the system.',
        appTitle: 'Master Management', logout: 'Logout', home: 'Home', menuList: 'List Page', menuCreate: 'Create Form', menuUsers: 'User Management', menuRoles: 'Roles & Permissions', menuProducts: 'Product Management', menuOrders: 'Order Management', menuReports: 'Reports', menuNotify: 'Notification Settings', menuSettings: 'System Settings',
        searchPlaceholder: 'Search (name, email, category)...', searchTitle: 'Search', searchHint: 'Enter search criteria.', reset: 'Reset',
        toggleSidebar: 'Toggle sidebar', openMenu: 'Open menu', notifications: 'Notifications', themeTitle: 'Theme', openThemeSettings: 'Open theme settings',
        add: 'Add New', delete: 'Delete', import: 'Import', export: 'Export',
        colName: 'Name', colCategory: 'Category', colEmail: 'Email', colStatus: 'Status', colUpdated: 'Updated At', colActions: 'Actions',
        createTitle: 'Create Form', fText: 'Text Input', fNumber: 'Number', fEmail: 'Email', fTel: 'Phone', fPassword: 'Password', fUrl: 'URL', fDate: 'Date', fTime: 'Time', fDateTime: 'Date & Time', fSelect: 'Select',
        fFile: 'File', fColor: 'Color', fRange: 'Range', fTextarea: 'Textarea', fCheck: 'Agree with terms', fRadioA: 'Type A', fRadioB: 'Type B',
        save: 'Save', cancel: 'Cancel',
        importTitle: 'CSV / Excel Import', importHint: 'Select a file to preview before submitting.', importFile: 'Choose file (.csv, .xls, .xlsx)',
        previewEmpty: 'Preview data will appear here.', submit: 'Submit',
        statusActive: 'Active', statusDraft: 'Draft', addedOk: 'A new row has been added.', importedOk: 'Import submitted (demo).', deletedOk: 'Selected rows deleted.',
        changePassword: 'Change Password'
      }
    };

    const themes = {
      v1: {
        '--bg': '#eef4fb',
        '--surface': '#ffffff',
        '--surface-raised': '#ffffff',
        '--surface-soft': '#f6f9fd',
        '--surface-muted': '#edf4ff',
        '--text': '#0f172a',
        '--text-soft': '#344054',
        '--muted': '#52607a',
        '--primary': '#1d4ed8',
        '--primary-strong': '#1e40af',
        '--primary-soft': '#e7efff',
        '--primary-border': '#b8cdfd',
        '--border': '#cfd8e6',
        '--border-strong': '#becbdd',
        '--header-gray': '#dae5f3',
        '--table-head-bg': '#dbe6f4',
        '--table-head-text': '#5b6b84',
        '--table-cell-border': '#dde5f0',
        '--bg-radial-start': '#dbeafe',
        '--bg-radial-end': '#eef4fb',
        '--logo-start': '#6b88ad',
        '--logo-end': '#90a9c7',
        '--side-start': '#d8e4f1',
        '--side-end': '#c7d7ea',
        '--side-border': '#b4c7dd',
        '--row-hover': '#edf4ff',
        '--sidebar-text': '#243b53',
        '--sidebar-muted': 'rgba(36, 59, 83, 0.62)',
        '--sidebar-item-text': '#35506b',
        '--sidebar-item-hover': 'rgba(74, 111, 154, 0.10)',
        '--sidebar-item-active': 'rgba(74, 111, 154, 0.16)',
        '--sidebar-icon-bg': 'rgba(255, 255, 255, 0.55)',
        '--sidebar-icon-border': 'rgba(109, 136, 172, 0.20)',
        '--sidebar-icon-color': '#35506b',
        '--header-text': '#243b53',
        '--header-start': '#c9d9ec',
        '--header-end': '#b9cee5',
        '--header-border': 'rgba(84, 108, 137, 0.16)',
        '--header-icon-bg': 'rgba(255, 255, 255, 0.52)',
        '--header-icon-border': 'rgba(109, 136, 172, 0.22)',
        '--header-icon-hover': 'rgba(74, 111, 154, 0.12)',
        '--header-icon-active': 'rgba(74, 111, 154, 0.18)',
        '--nav-accent': '#6b88ad',
        '--nav-accent-border': '#5f7da5',
        '--button-secondary-bg': '#ffffff',
        '--button-secondary-hover': '#f1f5f9',
        '--button-secondary-text': '#475467',
        '--button-primary-bg': '#1d4ed8',
        '--button-primary-hover': '#1e40af',
        '--button-danger-bg': '#f79009',
        '--button-danger-hover': '#dc6803',
        '--button-danger-text': '#ffffff',
        '--sidebar-brand-bg': 'rgba(255, 255, 255, 0.64)',
        '--sidebar-brand-border': 'rgba(109, 136, 172, 0.18)',
        '--row-btn-bg': '#ffffff',
        '--row-btn-text': '#334155',
        '--row-btn-hover-bg': '#eff4ff',
        '--row-btn-hover-border': '#bfd4fe'
      },
      v2: {
        '--bg': '#fff6ed',
        '--surface': '#fffdf9',
        '--surface-raised': '#ffffff',
        '--surface-soft': '#fff4ea',
        '--surface-muted': '#ffeddc',
        '--text': '#431407',
        '--text-soft': '#7c2d12',
        '--muted': '#9a5b38',
        '--primary': '#c2410c',
        '--primary-strong': '#9a3412',
        '--primary-soft': '#ffeddc',
        '--primary-border': '#fdba74',
        '--border': '#edd5c1',
        '--border-strong': '#dfc2a7',
        '--header-gray': '#f6dfcf',
        '--table-head-bg': '#f7e1d4',
        '--table-head-text': '#8d4a28',
        '--table-cell-border': '#f0dfd0',
        '--bg-radial-start': '#ffedd5',
        '--bg-radial-end': '#fff6ed',
        '--logo-start': '#c98257',
        '--logo-end': '#e0ab85',
        '--side-start': '#f3e1d1',
        '--side-end': '#ead4c3',
        '--side-border': '#d8bea9',
        '--row-hover': '#fff1e8',
        '--sidebar-text': '#7c2d12',
        '--sidebar-muted': 'rgba(124, 45, 18, 0.62)',
        '--sidebar-item-text': '#8d4a28',
        '--sidebar-item-hover': 'rgba(194, 120, 75, 0.10)',
        '--sidebar-item-active': 'rgba(194, 120, 75, 0.16)',
        '--sidebar-icon-bg': 'rgba(255, 255, 255, 0.52)',
        '--sidebar-icon-border': 'rgba(201, 130, 87, 0.22)',
        '--sidebar-icon-color': '#8d4a28',
        '--header-text': '#7c2d12',
        '--header-start': '#f2dfcf',
        '--header-end': '#e8d1bf',
        '--header-border': 'rgba(146, 88, 56, 0.14)',
        '--header-icon-bg': 'rgba(255, 255, 255, 0.52)',
        '--header-icon-border': 'rgba(201, 130, 87, 0.22)',
        '--header-icon-hover': 'rgba(194, 120, 75, 0.12)',
        '--header-icon-active': 'rgba(194, 120, 75, 0.18)',
        '--nav-accent': '#c98257',
        '--nav-accent-border': '#bb7347',
        '--button-secondary-bg': '#fffdf9',
        '--button-secondary-hover': '#fff5ed',
        '--button-secondary-text': '#7c2d12',
        '--button-primary-bg': '#c2410c',
        '--button-primary-hover': '#9a3412',
        '--button-danger-bg': '#ea580c',
        '--button-danger-hover': '#c2410c',
        '--button-danger-text': '#ffffff',
        '--sidebar-brand-bg': 'rgba(255, 255, 255, 0.56)',
        '--sidebar-brand-border': 'rgba(201, 130, 87, 0.18)',
        '--row-btn-bg': '#fffdf9',
        '--row-btn-text': '#7c2d12',
        '--row-btn-hover-bg': '#ffeddc',
        '--row-btn-hover-border': '#fdba74'
      },
      v3: {
        '--bg': '#edf9f5',
        '--surface': '#ffffff',
        '--surface-raised': '#ffffff',
        '--surface-soft': '#eefaf5',
        '--surface-muted': '#e2f5ee',
        '--text': '#0f172a',
        '--text-soft': '#214d48',
        '--muted': '#44645f',
        '--primary': '#0e7490',
        '--primary-strong': '#155e75',
        '--primary-soft': '#dff6f0',
        '--primary-border': '#99f6e4',
        '--border': '#c8e3dd',
        '--border-strong': '#b8d8d1',
        '--header-gray': '#d3efe9',
        '--table-head-bg': '#d8f0eb',
        '--table-head-text': '#53736e',
        '--table-cell-border': '#d6ebe6',
        '--bg-radial-start': '#dcfce7',
        '--bg-radial-end': '#f4fbf8',
        '--logo-start': '#7ba69b',
        '--logo-end': '#98bbb2',
        '--side-start': '#e5f2ec',
        '--side-end': '#d8ece3',
        '--side-border': '#c1ddd2',
        '--row-hover': '#e7f8f3',
        '--sidebar-text': '#305a54',
        '--sidebar-muted': 'rgba(48, 90, 84, 0.60)',
        '--sidebar-item-text': '#406c66',
        '--sidebar-item-hover': 'rgba(102, 153, 141, 0.10)',
        '--sidebar-item-active': 'rgba(102, 153, 141, 0.16)',
        '--sidebar-icon-bg': 'rgba(255, 255, 255, 0.56)',
        '--sidebar-icon-border': 'rgba(123, 166, 155, 0.20)',
        '--sidebar-icon-color': '#406c66',
        '--header-text': '#305a54',
        '--header-start': '#dfeee7',
        '--header-end': '#d2e8de',
        '--header-border': 'rgba(71, 112, 104, 0.14)',
        '--header-icon-bg': 'rgba(255, 255, 255, 0.54)',
        '--header-icon-border': 'rgba(123, 166, 155, 0.22)',
        '--header-icon-hover': 'rgba(102, 153, 141, 0.12)',
        '--header-icon-active': 'rgba(102, 153, 141, 0.18)',
        '--nav-accent': '#7ba69b',
        '--nav-accent-border': '#69998d',
        '--button-secondary-bg': '#ffffff',
        '--button-secondary-hover': '#effbf7',
        '--button-secondary-text': '#27544f',
        '--button-primary-bg': '#0e7490',
        '--button-primary-hover': '#155e75',
        '--button-danger-bg': '#e11d48',
        '--button-danger-hover': '#be123c',
        '--button-danger-text': '#ffffff',
        '--sidebar-brand-bg': 'rgba(255, 255, 255, 0.62)',
        '--sidebar-brand-border': 'rgba(123, 166, 155, 0.18)',
        '--row-btn-bg': '#ffffff',
        '--row-btn-text': '#27544f',
        '--row-btn-hover-bg': '#ddf7ef',
        '--row-btn-hover-border': '#99f6e4'
      },
      v4: {
        '--bg': '#f8fafc',
        '--surface': '#ffffff',
        '--surface-raised': '#ffffff',
        '--surface-soft': '#f8fafc',
        '--surface-muted': '#eff6ff',
        '--text': '#111827',
        '--text-soft': '#334155',
        '--muted': '#64748b',
        '--primary': 'rgb(25, 35, 76)',
        '--primary-strong': 'rgb(25, 35, 76)',
        '--primary-soft': 'rgba(25, 35, 76, 0.08)',
        '--primary-border': 'rgba(25, 35, 76, 0.22)',
        '--border': '#e2e8f0',
        '--border-strong': '#d4dce6',
        '--header-gray': '#f1f5f9',
        '--table-head-bg': '#f8fafc',
        '--table-head-text': '#64748b',
        '--table-cell-border': '#e5ebf3',
        '--bg-radial-start': '#eff6ff',
        '--bg-radial-end': '#f8fafc',
        '--logo-start': '#5f6c99',
        '--logo-end': '#8894bb',
        '--side-start': '#ffffff',
        '--side-end': '#f8fafc',
        '--side-border': '#e2e8f0',
        '--row-hover': '#f8fbff',
        '--sidebar-text': '#0f172a',
        '--sidebar-muted': 'rgba(15, 23, 42, 0.62)',
        '--sidebar-item-text': '#334155',
        '--sidebar-item-hover': 'rgba(70, 90, 140, 0.08)',
        '--sidebar-item-active': 'rgba(70, 90, 140, 0.12)',
        '--sidebar-icon-bg': '#f8fafc',
        '--sidebar-icon-border': '#dbe4ee',
        '--sidebar-icon-color': '#475569',
        '--header-text': '#24324f',
        '--header-start': '#d6ddf0',
        '--header-end': '#c7d0e8',
        '--header-border': 'rgba(95, 108, 153, 0.16)',
        '--header-icon-bg': 'rgba(255, 255, 255, 0.54)',
        '--header-icon-border': 'rgba(95, 108, 153, 0.18)',
        '--header-icon-hover': 'rgba(95, 108, 153, 0.12)',
        '--header-icon-active': 'rgba(95, 108, 153, 0.18)',
        '--nav-accent': '#5f6c99',
        '--nav-accent-border': '#53618d',
        '--button-secondary-bg': '#ffffff',
        '--button-secondary-hover': '#f8fafc',
        '--button-secondary-text': '#334155',
        '--button-primary-bg': 'rgb(70, 133, 235)',
        '--button-primary-hover': 'rgb(49, 112, 214)',
        '--button-danger-bg': '#dc2626',
        '--button-danger-hover': '#b91c1c',
        '--button-danger-text': '#ffffff',
        '--sidebar-brand-bg': '#ffffff',
        '--sidebar-brand-border': '#dbe4ee',
        '--row-btn-bg': '#ffffff',
        '--row-btn-text': '#475569',
        '--row-btn-hover-bg': '#eff6ff',
        '--row-btn-hover-border': '#bfdbfe'
      },
      v5: {
        '--bg': '#f3f4f6',
        '--surface': '#ffffff',
        '--surface-raised': '#ffffff',
        '--surface-soft': '#f3f4f6',
        '--surface-muted': '#e5e7eb',
        '--text': '#111827',
        '--text-soft': '#374151',
        '--muted': '#6b7280',
        '--primary': '#374151',
        '--primary-strong': '#1f2937',
        '--primary-soft': '#e5e7eb',
        '--primary-border': '#cbd5e1',
        '--border': '#d1d5db',
        '--border-strong': '#c4cad3',
        '--header-gray': '#e5e7eb',
        '--table-head-bg': '#e5e7eb',
        '--table-head-text': '#6b7280',
        '--table-cell-border': '#e5e7eb',
        '--bg-radial-start': '#e5e7eb',
        '--bg-radial-end': '#f3f4f6',
        '--logo-start': '#55606f',
        '--logo-end': '#8992a0',
        '--side-start': '#323b48',
        '--side-end': '#47505d',
        '--side-border': '#5b6573',
        '--row-hover': '#eceff3',
        '--sidebar-text': '#f9fafb',
        '--sidebar-muted': 'rgba(249, 250, 251, 0.66)',
        '--sidebar-item-text': 'rgba(249, 250, 251, 0.82)',
        '--sidebar-item-hover': 'rgba(255, 255, 255, 0.1)',
        '--sidebar-item-active': 'rgba(255, 255, 255, 0.16)',
        '--sidebar-icon-bg': 'rgba(255, 255, 255, 0.08)',
        '--sidebar-icon-border': 'rgba(255, 255, 255, 0.12)',
        '--sidebar-icon-color': '#f9fafb',
        '--header-text': '#ffffff',
        '--header-start': '#4a5462',
        '--header-end': '#586271',
        '--header-border': 'rgba(255, 255, 255, 0.12)',
        '--header-icon-bg': 'rgba(255, 255, 255, 0.11)',
        '--header-icon-border': 'rgba(255, 255, 255, 0.15)',
        '--header-icon-hover': 'rgba(255, 255, 255, 0.18)',
        '--header-icon-active': 'rgba(255, 255, 255, 0.24)',
        '--nav-accent': '#6f7a88',
        '--nav-accent-border': '#7c8794',
        '--button-secondary-bg': '#ffffff',
        '--button-secondary-hover': '#f9fafb',
        '--button-secondary-text': '#374151',
        '--button-primary-bg': '#374151',
        '--button-primary-hover': '#1f2937',
        '--button-danger-bg': '#ef4444',
        '--button-danger-hover': '#dc2626',
        '--button-danger-text': '#ffffff',
        '--sidebar-brand-bg': 'rgba(255, 255, 255, 0.08)',
        '--sidebar-brand-border': 'rgba(255, 255, 255, 0.12)',
        '--row-btn-bg': '#ffffff',
        '--row-btn-text': '#4b5563',
        '--row-btn-hover-bg': '#f3f4f6',
        '--row-btn-hover-border': '#cbd5e1'
      }
    };

    let lang = 'ja';
    let rows = [
      { id: 1001, name: '山田 太郎', category: 'ユーザー', email: 'taro.yamada@example.com', status: 'active', updatedAt: '2026-04-10' },
      { id: 1002, name: '佐藤 花子', category: '管理者', email: 'hanako.sato@example.com', status: 'draft', updatedAt: '2026-04-11' },
      { id: 1003, name: '鈴木 一郎', category: '営業', email: 'ichiro.suzuki@example.com', status: 'active', updatedAt: '2026-04-12' },
      { id: 1004, name: '田中 美咲', category: '人事', email: 'misaki.tanaka@example.com', status: 'draft', updatedAt: '2026-04-12' },
      { id: 1005, name: '中村 健太', category: '開発', email: 'kenta.nakamura@example.com', status: 'active', updatedAt: '2026-04-08' },
      { id: 1006, name: '小林 真由', category: 'デザイン', email: 'mayu.kobayashi@example.com', status: 'active', updatedAt: '2026-04-09' },
      { id: 1007, name: '加藤 翔太', category: '営業', email: 'shota.kato@example.com', status: 'draft', updatedAt: '2026-04-10' },
      { id: 1008, name: '山本 優子', category: '人事', email: 'yuko.yamamoto@example.com', status: 'active', updatedAt: '2026-04-11' },
      { id: 1009, name: '佐々木 大輔', category: '開発', email: 'daisuke.sasaki@example.com', status: 'active', updatedAt: '2026-04-12' },
      { id: 1010, name: '森田 愛', category: 'マーケティング', email: 'ai.morita@example.com', status: 'draft', updatedAt: '2026-04-13' },
      { id: 1011, name: '木村 拓海', category: 'ユーザー', email: 'takumi.kimura@example.com', status: 'active', updatedAt: '2026-04-07' },
      { id: 1012, name: '斎藤 結衣', category: '管理者', email: 'yui.saito@example.com', status: 'active', updatedAt: '2026-04-08' },
      { id: 1013, name: '藤田 龍太郎', category: '開発', email: 'ryutaro.fujita@example.com', status: 'draft', updatedAt: '2026-04-09' },
      { id: 1014, name: '池田 舞', category: 'デザイン', email: 'mai.ikeda@example.com', status: 'active', updatedAt: '2026-04-10' },
      { id: 1015, name: '渡辺 光', category: '営業', email: 'hikari.watanabe@example.com', status: 'active', updatedAt: '2026-04-11' },
      { id: 1016, name: '松本 健一', category: 'ユーザー', email: 'kenichi.matsumoto@example.com', status: 'draft', updatedAt: '2026-04-12' },
      { id: 1017, name: '青木 沙織', category: '人事', email: 'saori.aoki@example.com', status: 'active', updatedAt: '2026-04-13' },
      { id: 1018, name: '斉藤 駿', category: '開発', email: 'shun.saito@example.com', status: 'active', updatedAt: '2026-04-06' },
      { id: 1019, name: '長谷川 優輝', category: 'マーケティング', email: 'yuki.hasegawa@example.com', status: 'draft', updatedAt: '2026-04-07' },
      { id: 1020, name: '菊池 美月', category: 'デザイン', email: 'mizuki.kikuchi@example.com', status: 'active', updatedAt: '2026-04-08' },
      { id: 1021, name: '村上 春菜', category: 'ユーザー', email: 'haruna.murakami@example.com', status: 'active', updatedAt: '2026-04-09' },
      { id: 1022, name: '吉田 翔', category: '営業', email: 'sho.yoshida@example.com', status: 'draft', updatedAt: '2026-04-10' },
      { id: 1023, name: '松井 あかり', category: '管理者', email: 'akari.matsui@example.com', status: 'active', updatedAt: '2026-04-11' },
      { id: 1024, name: '石井 颯太', category: '開発', email: 'sota.ishii@example.com', status: 'active', updatedAt: '2026-04-12' },
      { id: 1025, name: '榎本 七海', category: '人事', email: 'nanami.enomoto@example.com', status: 'draft', updatedAt: '2026-04-13' },
      { id: 1026, name: '井上 康太', category: 'マーケティング', email: 'kota.inoue@example.com', status: 'active', updatedAt: '2026-04-05' },
      { id: 1027, name: '岡田 莉子', category: 'デザイン', email: 'riko.okada@example.com', status: 'active', updatedAt: '2026-04-06' },
      { id: 1028, name: '中野 樹', category: 'ユーザー', email: 'itsuki.nakano@example.com', status: 'draft', updatedAt: '2026-04-07' },
      { id: 1029, name: '土屋 紬', category: '営業', email: 'tsumugi.tsuchiya@example.com', status: 'active', updatedAt: '2026-04-08' },
      { id: 1030, name: '大野 蓮', category: '開発', email: 'ren.ohno@example.com', status: 'active', updatedAt: '2026-04-09' },
      { id: 1031, name: '桜井 陽菜', category: '管理者', email: 'hina.sakurai@example.com', status: 'draft', updatedAt: '2026-04-10' },
      { id: 1032, name: '宮崎 凜', category: '人事', email: 'rin.miyazaki@example.com', status: 'active', updatedAt: '2026-04-11' },
      { id: 1033, name: '大西 青葉', category: 'デザイン', email: 'aoba.ohnishi@example.com', status: 'active', updatedAt: '2026-04-12' },
      { id: 1034, name: '小川 奏汰', category: 'マーケティング', email: 'kanata.ogawa@example.com', status: 'draft', updatedAt: '2026-04-13' },
      { id: 1035, name: '原田 心春', category: 'ユーザー', email: 'kokoharu.harada@example.com', status: 'active', updatedAt: '2026-04-04' },
      { id: 1036, name: '小野寺 結愛', category: '営業', email: 'yua.onodera@example.com', status: 'active', updatedAt: '2026-04-05' },
      { id: 1037, name: '望月 悠真', category: '開発', email: 'yuma.mochizuki@example.com', status: 'draft', updatedAt: '2026-04-06' },
      { id: 1038, name: '片山 愖', category: '人事', email: 'kei.katayama@example.com', status: 'active', updatedAt: '2026-04-07' },
      { id: 1039, name: '上原 楓', category: 'デザイン', email: 'kaede.uehara@example.com', status: 'active', updatedAt: '2026-04-08' },
      { id: 1040, name: '森口 彩葉', category: 'マーケティング', email: 'ayaha.moriguchi@example.com', status: 'draft', updatedAt: '2026-04-09' },
      { id: 1041, name: '岸本 颯', category: 'ユーザー', email: 'hayate.kishimoto@example.com', status: 'active', updatedAt: '2026-04-10' },
      { id: 1042, name: '田村 杏', category: '管理者', email: 'an.tamura@example.com', status: 'active', updatedAt: '2026-04-11' },
      { id: 1043, name: '藤井 暖', category: '開発', email: 'dan.fujii@example.com', status: 'draft', updatedAt: '2026-04-12' },
      { id: 1044, name: '近藤 萌々', category: '人事', email: 'momo.kondo@example.com', status: 'active', updatedAt: '2026-04-13' },
      { id: 1045, name: '坂本 優太', category: '営業', email: 'yuta.sakamoto@example.com', status: 'active', updatedAt: '2026-04-03' },
      { id: 1046, name: '橋本 凜花', category: 'デザイン', email: 'rika.hashimoto@example.com', status: 'draft', updatedAt: '2026-04-04' },
      { id: 1047, name: '今井 栞', category: 'マーケティング', email: 'shiori.ima@example.com', status: 'active', updatedAt: '2026-04-05' },
      { id: 1048, name: '久保 蒼空', category: 'ユーザー', email: 'sora.kubo@example.com', status: 'active', updatedAt: '2026-04-06' },
      { id: 1049, name: '根本 陽向', category: '開発', email: 'hinata.nemoto@example.com', status: 'draft', updatedAt: '2026-04-07' },
      { id: 1050, name: '相澤 結女', category: '管理者', email: 'yui.aizawa@example.com', status: 'active', updatedAt: '2026-04-08' }
    ].slice(0, 20);
    let filtered = [...rows];
    let importPreviewRows = [];

    // Pagination variables
    let currentPage = 1;
    const itemsPerPage = 10;

    const el = (id) => document.getElementById(id);
    const tableBody = el('tableBody');
    const themeFab = el('themeFab');
    const themePopover = el('themePopover');
    const appView = el('appView');
    const breadcrumbCurrent = el('breadcrumbCurrent');
    const pageTitle = el('pageTitle');
    const pageDesc = el('pageDesc');

    function t(key) { return i18n[lang][key] || key; }

    function applyI18n() {
      document.documentElement.lang = lang;
      const languageSwitch = el('languageSwitch');
      if (languageSwitch) languageSwitch.value = lang;
      document.querySelectorAll('[data-i18n]').forEach(node => {
        node.textContent = t(node.getAttribute('data-i18n'));
      });
      document.querySelectorAll('[data-ph]').forEach(node => {
        node.placeholder = t(node.getAttribute('data-ph'));
      });
      const setTextAttr = (id, text) => {
        const node = el(id);
        if (!node) return;
        node.setAttribute('aria-label', text);
        node.setAttribute('title', text);
      };
      setTextAttr('toggleSearchBtn', t('searchTitle'));
      setTextAttr('submitSearchBtn', t('searchTitle'));
      setTextAttr('homeBrand', t('home'));
      setTextAttr('sidebarToggle', t('toggleSidebar'));
      setTextAttr('menuToggle', t('openMenu'));
      setTextAttr('notifyBtn', t('notifications'));
      setTextAttr('themeFab', t('openThemeSettings'));
      renderTable();
    }

    function applyTheme(themeKey) {
      const selected = themes[themeKey] || themes.v1;
      Object.entries(selected).forEach(([key, value]) => {
        document.documentElement.style.setProperty(key, value);
      });
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === themeKey);
      });
    }

    function renderTable() {
      const totalPages = Math.ceil(filtered.length / itemsPerPage);
      if (currentPage > totalPages) currentPage = Math.max(1, totalPages);

      const start = (currentPage - 1) * itemsPerPage;
      const end = Math.min(start + itemsPerPage, filtered.length);
      const paginatedData = filtered.slice(start, end);

      tableBody.innerHTML = paginatedData.map(r => `
        <tr>
          <td><input class="row-check" type="checkbox" data-id="${r.id}" /></td>
          <td>${r.id}</td>
          <td>${r.name}</td>
          <td>${r.category}</td>
          <td>${r.email}</td>
          <td><span class="status ${r.status}">${r.status === 'active' ? t('statusActive') : t('statusDraft')}</span></td>
          <td>${r.updatedAt}</td>
          <td>
            <div class="row-actions">
              <button class="row-btn" title="View" aria-label="view">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
              <button class="row-btn" title="Edit" aria-label="edit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
              </button>
              <button class="row-btn" title="Delete" aria-label="delete">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>
              </button>
            </div>
          </td>
        </tr>`).join('');

      renderPagination(totalPages, start + 1, end);
    }

    function renderPagination(totalPages, start, end) {
      const firstBtn = el('paginationFirst');
      const prevBtn = el('paginationPrev');
      const nextBtn = el('paginationNext');
      const lastBtn = el('paginationLast');

      firstBtn.disabled = currentPage === 1 || totalPages === 0;
      prevBtn.disabled = currentPage === 1 || totalPages === 0;
      nextBtn.disabled = currentPage === totalPages || totalPages === 0;
      lastBtn.disabled = currentPage === totalPages || totalPages === 0;

      let pageNumbers = '';
      const maxVisiblePages = 5;

      let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      if (startPage > 1) {
        pageNumbers += `<button class="pagination-btn" data-page="1">1</button>`;
        if (startPage > 2) {
          pageNumbers += `<span class="pagination-ellipsis">...</span>`;
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers += `<button class="pagination-btn${i === currentPage ? ' active' : ''}" data-page="${i}">${i}</button>`;
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pageNumbers += `<span class="pagination-ellipsis">...</span>`;
        }
        pageNumbers += `<button class="pagination-btn" data-page="${totalPages}">${totalPages}</button>`;
      }

      el('paginationNumbers').innerHTML = pageNumbers;

      // Add click handlers to page buttons
      document.querySelectorAll('#paginationNumbers .pagination-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          currentPage = parseInt(btn.dataset.page);
          renderTable();
        });
      });
    }

    function goToFirstPage() {
      if (currentPage > 1) {
        currentPage = 1;
        renderTable();
      }
    }

    function goToPrevPage() {
      if (currentPage > 1) {
        currentPage--;
        renderTable();
      }
    }

    function goToNextPage() {
      const totalPages = Math.ceil(filtered.length / itemsPerPage);
      if (currentPage < totalPages) {
        currentPage++;
        renderTable();
      }
    }

    function goToLastPage() {
      const totalPages = Math.ceil(filtered.length / itemsPerPage);
      if (currentPage < totalPages) {
        currentPage = totalPages;
        renderTable();
      }
    }

    function activePage(page) {
      el('listPage').classList.toggle('hidden', page !== 'list');
      el('createPage').classList.toggle('hidden', page !== 'create');
      el('menuList').classList.toggle('active', page === 'list');
      el('menuCreate').classList.toggle('active', page === 'create');
      const pageKey = page === 'create' ? 'menuCreate' : 'menuList';
      const titleKey = page === 'create' ? 'createTitle' : 'listTitle';
      const descKey = page === 'create' ? 'createDesc' : 'listDesc';
      breadcrumbCurrent.textContent = t(pageKey);
      pageTitle.textContent = t(titleKey);
      pageDesc.textContent = t(descKey);
    }

    function doSearch(keyword) {
      const k = keyword.trim().toLowerCase();
      filtered = rows.filter(r => [r.name, r.category, r.email, String(r.id)].join(' ').toLowerCase().includes(k));
      currentPage = 1; // Reset to first page when searching
      renderTable();
    }

    function exportCsv() {
      const headers = ['id', 'name', 'category', 'email', 'status', 'updatedAt'];
      const csv = [headers.join(','), ...filtered.map(r => headers.map(h => `"${String(r[h] ?? '').replaceAll('"','""')}"`).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'export.csv';
      a.click();
      URL.revokeObjectURL(a.href);
    }

    function selectedIds() {
      return [...document.querySelectorAll('.row-check:checked')].map(x => Number(x.dataset.id));
    }

    function deleteSelected() {
      const ids = selectedIds();
      if (!ids.length) return;
      rows = rows.filter(r => !ids.includes(r.id));
      filtered = [...rows];
      renderTable();
      alert(t('deletedOk'));
    }

    function addRow() {
      const nextId = Math.max(...rows.map(r => r.id), 1000) + 1;
      rows.unshift({ id: nextId, name: lang === 'ja' ? '新規ユーザー' : 'New User', category: lang === 'ja' ? '一般' : 'General', email: `user${nextId}@example.com`, status: 'draft', updatedAt: '2026-04-13' });
      filtered = [...rows];
      renderTable();
      alert(t('addedOk'));
    }

    function renderPreview(dataRows) {
      if (!dataRows.length) {
        el('previewWrap').textContent = t('previewEmpty');
        return;
      }
      const sliced = dataRows.slice(0, 12);
      const header = sliced[0] || [];
      const body = sliced.slice(1);
      el('previewWrap').innerHTML = `
        <table>
          <thead><tr>${header.map(h => `<th>${h ?? ''}</th>`).join('')}</tr></thead>
          <tbody>${body.map(r => `<tr>${header.map((_, i) => `<td>${r[i] ?? ''}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;
    }

    function parseFile(file) {
      const name = file.name.toLowerCase();
      const reader = new FileReader();

      if (name.endsWith('.csv')) {
        reader.onload = () => {
          const text = String(reader.result || '');
          importPreviewRows = text.split(/\r?\n/).filter(Boolean).map(line => line.split(','));
          renderPreview(importPreviewRows);
        };
        reader.readAsText(file, 'utf-8');
      } else {
        reader.onload = () => {
          const data = new Uint8Array(reader.result);
          const wb = XLSX.read(data, { type: 'array' });
          const first = wb.SheetNames[0];
          const sheet = wb.Sheets[first];
          importPreviewRows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
          renderPreview(importPreviewRows);
        };
        reader.readAsArrayBuffer(file);
      }
    }

    function syncMobileSidebarState() {
      const sidebar = el('sidebar');
      document.body.classList.toggle('sidebar-open', !!(sidebar && sidebar.classList.contains('show') && window.innerWidth <= 1024));
    }

    el('loginBtn').addEventListener('click', () => {
      el('loginView').classList.add('hidden');
      el('appView').classList.remove('hidden');
      syncMobileSidebarState();
    });

    el('logoutBtn').addEventListener('click', () => {
      el('appView').classList.add('hidden');
      el('loginView').classList.remove('hidden');
      el('sidebar').classList.remove('show');
      syncMobileSidebarState();
      appView.classList.remove('sidebar-collapsed');
    });

    el('menuToggle').addEventListener('click', () => {
      el('sidebar').classList.toggle('show');
      syncMobileSidebarState();
    });
    el('sidebarToggle').addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        el('sidebar').classList.toggle('show');
        syncMobileSidebarState();
        return;
      }
      appView.classList.toggle('sidebar-collapsed');
    });
    el('homeBrand').addEventListener('click', () => {
      activePage('list');
      if (window.innerWidth <= 1024) {
        el('sidebar').classList.remove('show');
        syncMobileSidebarState();
      }
    });
    el('menuList').addEventListener('click', () => { activePage('list'); });
    el('menuCreate').addEventListener('click', () => { activePage('create'); });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        const sidebar = el('sidebar');
        const menuToggle = el('menuToggle');
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && sidebar.classList.contains('show')) {
          sidebar.classList.remove('show');
          syncMobileSidebarState();
        }
      }
    });

    el('addBtn').addEventListener('click', () => activePage('create'));
    el('deleteBtn').addEventListener('click', deleteSelected);
    el('exportBtn').addEventListener('click', exportCsv);

    el('checkAll').addEventListener('change', (e) => {
      document.querySelectorAll('.row-check').forEach(c => c.checked = e.target.checked);
    });

    // Pagination event listeners
    el('paginationPrev').addEventListener('click', goToPrevPage);
    el('paginationNext').addEventListener('click', goToNextPage);

    el('languageSwitch').addEventListener('change', (e) => {
      lang = e.target.value;
      applyI18n();
    });
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.theme);
        themePopover.classList.add('hidden');
      });
    });
    themeFab.addEventListener('click', (e) => {
      e.stopPropagation();
      themePopover.classList.toggle('hidden');
    });
    themePopover.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', () => themePopover.classList.add('hidden'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        themePopover.classList.add('hidden');
        el('userDropdownMenu').classList.remove('show');
        el('userMenuBtn').classList.remove('active');
      }
    });

    // User dropdown menu
    const userMenuBtn = el('userMenuBtn');
    const userDropdownMenu = el('userDropdownMenu');

    userMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userDropdownMenu.classList.toggle('show');
      userMenuBtn.classList.toggle('active');
    });

    userDropdownMenu.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('click', () => {
      userDropdownMenu.classList.remove('show');
      userMenuBtn.classList.remove('active');
    });

    el('saveCreateBtn').addEventListener('click', () => {
      addRow();
      activePage('list');
    });
    el('cancelCreateBtn').addEventListener('click', () => activePage('list'));

    // File upload handler for create form
    const fileInput = el('fileInput');
    const fileUploadLabel = document.querySelector('.file-upload-label');
    if (fileInput && fileUploadLabel) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          fileUploadLabel.classList.add('has-file');
          const span = fileUploadLabel.querySelector('span');
          span.textContent = file.name;
        } else {
          fileUploadLabel.classList.remove('has-file');
          const span = fileUploadLabel.querySelector('span');
          span.textContent = 'クリックしてファイルを選択';
        }
      });
    }

    el('openImportBtn').addEventListener('click', () => {
      el('importDialog').classList.remove('hidden');
      renderPreview([]);
      el('importFileInput').value = '';
      importPreviewRows = [];
      const importFileLabel = document.querySelector('.import-file-label');
      const importFileName = el('importFileName');
      importFileLabel.classList.remove('has-file');
      importFileLabel.querySelector('span').textContent = 'ファイルを選択またはドラッグ＆ドロップ';
      importFileName.style.display = 'none';
      importFileName.textContent = '';
    });
    el('closeImportBtn').addEventListener('click', () => el('importDialog').classList.add('hidden'));

    // Import file upload handler with drag & drop
    const importFileInput = el('importFileInput');
    const importFileLabel = document.querySelector('.import-file-label');
    const importFileName = el('importFileName');

    if (importFileLabel && importFileInput) {
      // Handle file selection via click
      importFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          importFileLabel.classList.add('has-file');
          importFileLabel.querySelector('span').textContent = file.name;
          importFileName.textContent = `選択されたファイル: ${file.name}`;
          importFileName.style.display = 'block';
          parseFile(file);
        }
      });

      // Drag and drop handlers
      importFileLabel.addEventListener('dragover', (e) => {
        e.preventDefault();
        importFileLabel.classList.add('drag-over');
      });

      importFileLabel.addEventListener('dragleave', (e) => {
        e.preventDefault();
        importFileLabel.classList.remove('drag-over');
      });

      importFileLabel.addEventListener('drop', (e) => {
        e.preventDefault();
        importFileLabel.classList.remove('drag-over');
        const file = e.dataTransfer.files && e.dataTransfer.files[0];
        if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xls') || file.name.endsWith('.xlsx'))) {
          importFileInput.files = e.dataTransfer.files;
          importFileLabel.classList.add('has-file');
          importFileLabel.querySelector('span').textContent = file.name;
          importFileName.textContent = `選択されたファイル: ${file.name}`;
          importFileName.style.display = 'block';
          parseFile(file);
        }
      });
    }

    el('submitImportBtn').addEventListener('click', () => {
      if (importPreviewRows.length > 1) {
        const body = importPreviewRows.slice(1, 4);
        body.forEach((row, idx) => {
          const nextId = Math.max(...rows.map(r => r.id), 1000) + 1 + idx;
          rows.unshift({
            id: nextId,
            name: row[0] || (lang === 'ja' ? '取込ユーザー' : 'Imported User'),
            category: row[1] || (lang === 'ja' ? '取込' : 'Import'),
            email: row[2] || `import${nextId}@example.com`,
            status: 'draft',
            updatedAt: '2026-04-13'
          });
        });
        filtered = [...rows];
        renderTable();
      }
      el('importDialog').classList.add('hidden');
      alert(t('importedOk'));
    });

    // Search form toggle
    el('toggleSearchBtn').addEventListener('click', () => {
      el('searchForm').classList.toggle('hidden');
    });
    el('resetSearchBtn').addEventListener('click', () => {
      el('searchName').value = '';
      el('searchCategory').value = '';
      el('searchEmail').value = '';
      el('searchStatus').value = '';
    });
    el('submitSearchBtn').addEventListener('click', () => {
      const name = el('searchName').value.trim();
      const category = el('searchCategory').value;
      const email = el('searchEmail').value.trim();
      const status = el('searchStatus').value;

      filtered = rows.filter(r => {
        let match = true;
        if (name && !r.name.toLowerCase().includes(name.toLowerCase())) match = false;
        if (category && r.category !== category) match = false;
        if (email && !r.email.toLowerCase().includes(email.toLowerCase())) match = false;
        if (status && r.status !== status) match = false;
        return match;
      });

      currentPage = 1;
      renderTable();
    });

    // Pagination navigation buttons
    el('paginationFirst').addEventListener('click', goToFirstPage);
    el('paginationPrev').addEventListener('click', goToPrevPage);
    el('paginationNext').addEventListener('click', goToNextPage);
    el('paginationLast').addEventListener('click', goToLastPage);

    window.addEventListener('resize', syncMobileSidebarState);
    applyI18n();
    applyTheme('v4');
    syncMobileSidebarState();
    activePage('list');
}());
