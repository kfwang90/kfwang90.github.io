/**
 * 自定义 helper：供主题模板调用（Hexo 启动时自动执行 scripts/ 下的文件）
 */
const fs = require('fs');
const path = require('path');

// 标签云数据：按文章数从多到少排序
hexo.extend.helper.register('tag_cloud', function tagCloud() {
  return this.site.tags.toArray().sort((a, b) => b.length - a.length);
});

// 文章目录独立页数据：按时间从新到旧
hexo.extend.helper.register('article_catalog', function articleCatalog() {
  return this.site.posts.sort('-date').toArray();
});

/**
 * 从 Horizon 生成的首页中提取中文「热门榜单」区块，供博客首页的「每日热点」复用。
 * 匹配最外层 <div class="hz-highlights">，按 div 嵌套层级找到闭合标签。
 */
function extractHorizonHighlights(html) {
  const zhStart = html.indexOf('id="lang-zh"');
  const enStart = html.indexOf('id="lang-en"');
  const scope = zhStart === -1
    ? html
    : html.slice(zhStart, enStart > zhStart ? enStart : undefined);
  const start = scope.indexOf('<div class="hz-highlights"');
  if (start === -1) return '';

  let depth = 0;
  let cursor = start;
  while (cursor < scope.length) {
    const open = scope.indexOf('<div', cursor);
    const close = scope.indexOf('</div>', cursor);
    if (open === -1 && close === -1) return '';
    if (open !== -1 && (close === -1 || open < close)) {
      depth += 1;
      cursor = open + 4;
    } else {
      depth -= 1;
      cursor = close + 6;
      if (depth === 0) return scope.slice(start, cursor);
    }
  }
  return '';
}

hexo.extend.helper.register('horizon_highlights', function horizonHighlights() {
  const sourceDir = this.config.source_dir || 'source';
  const file = path.join(hexo.base_dir, sourceDir, 'horizon', 'index.html');
  try {
    return extractHorizonHighlights(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    return '';
  }
});
