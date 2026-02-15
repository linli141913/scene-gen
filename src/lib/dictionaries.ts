export type Dictionary = typeof zh;

export const zh = {
    // Navbar
    'nav.console': '控制台',
    'nav.history': '历史',
    'nav.beta': 'BETA',

    // Status
    'status.online': '系统在线',
    'status.ai_ready': 'AI 引擎就绪',

    // Hero
    'hero.title.Product': '给产品换个',
    'hero.title.Scene': '完美场景',
    'hero.subtitle': '上传白底产品图，选择风格偏好',
    'hero.subtitle2': 'AI 将在几秒内生成',
    'hero.subtitle_highlight': '专业级场景图',

    // Upload
    'upload.title': '上传产品图',
    'upload.drag': '点击或拖拽上传',
    'upload.formats': '支持 JPG, PNG, WEBP',
    'upload.modify': '点击更换图片',

    // Prompt
    'prompt.title': '自定义描述',
    'prompt.placeholder': '描述你想要的场景细节，例如："放在大理石桌面上，或者是充满阳光的窗台..."',
    'prompt.clear': '清空',

    // Scene Selector
    'scene.search': '搜索场景...',
    'scene.tab.all': '全部',
    'scene.tab.fav': '⭐ 收藏',
    'scene.no_results': '未找到匹配的场景',
    'scene_selector.title': '选择场景风格',
    'scene_selector.preset_info': '预设 · 100+ 场景',
    'scene.showing_results': '显示 {count} / {total} 个场景',

    // Generate
    'btn.generate': '开始生成',
    'btn.generating': '生成中...',

    // Errors & Status
    'error.no_key': '请先配置 API Key',
    'error.no_prompt': '请提供场景描述',
    'error.gen_failed': '生成失败',
    'error.network': '网络请求失败',

    // API Key Modal
    'apikey.title': 'API 设置',
    'apikey.desc': '配置 Google Imagen API Key',
    'apikey.info': '💡 你的 Key 仅保存在本地浏览器中，不会上传到任何服务器。',
    'apikey.label': 'GOOGLE API KEY',
    'apikey.placeholder': 'AIzaSy...',
    'apikey.save': '保存 Key',
    'apikey.saved': '已保存',
    'apikey.clear': '清除 Key',
    'apikey.close': '关闭',

    // History
    'history.title': '生成历史',
    'history.clear': '清空',
    'history.empty': '还没有生成记录',
    'history.empty_desc': '生成的图片会自动保存在这里',

    // Footer
    'footer.secure': '安全加密',
    'footer.system_normal': '系统正常',
};

export const en: Dictionary = {
    // Navbar
    'nav.console': 'Console',
    'nav.history': 'History',
    'nav.beta': 'BETA',

    // Status
    'status.online': 'SYSTEM ONLINE',
    'status.ai_ready': 'AI ENGINE READY',

    // Hero
    'hero.title.Product': 'Give Products a',
    'hero.title.Scene': 'Perfect Scene',
    'hero.subtitle': 'Upload product image, choose a style',
    'hero.subtitle2': 'AI generates in seconds',
    'hero.subtitle_highlight': 'Pro-level Scenes',

    // Upload
    'upload.title': 'Upload Product',
    'upload.drag': 'Click or drag to upload',
    'upload.formats': 'Support JPG, PNG, WEBP',
    'upload.modify': 'Click to change',

    // Prompt
    'prompt.title': 'Custom Prompt',
    'prompt.placeholder': 'Describe scene details, e.g., "On a marble table, or a sunny windowsill..."',
    'prompt.clear': 'Clear',

    // Scene Selector
    'scene.search': 'Search scenes...',
    'scene.tab.all': 'All',
    'scene.tab.fav': '⭐ Favs',
    'scene.no_results': 'No scenes found',
    'scene_selector.title': 'Select Scene Style',
    'scene_selector.preset_info': 'PRESET · 100+ SCENES',
    'scene.showing_results': 'Showing {count} / {total} scenes',

    // Generate
    'btn.generate': 'Generate',
    'btn.generating': 'Generating...',

    // Errors & Status
    'error.no_key': 'Please set API Key first',
    'error.no_prompt': 'Please provide a prompt',
    'error.gen_failed': 'Generation failed',
    'error.network': 'Network request failed',

    // API Key Modal
    'apikey.title': 'API Settings',
    'apikey.desc': 'Configure Google Imagen API Key',
    'apikey.info': '💡 Key is stored locally in browser, never uploaded to servers.',
    'apikey.label': 'GOOGLE API KEY',
    'apikey.placeholder': 'AIzaSy...',
    'apikey.save': 'Save Key',
    'apikey.saved': 'Saved',
    'apikey.clear': 'Clear Key',
    'apikey.close': 'Close',

    // History
    'history.title': 'History',
    'history.clear': 'Clear',
    'history.empty': 'No history yet',
    'history.empty_desc': 'Generated images will appear here',

    // Footer
    'footer.secure': 'Secure',
    'footer.system_normal': 'System Normal',
};
