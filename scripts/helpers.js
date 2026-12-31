/**
 * 自定义 helper：供主题模板调用（Hexo 启动时自动执行 scripts/ 下的文件）
 */

// 标签云数据：按文章数从多到少排序
hexo.extend.helper.register('tag_cloud', function tagCloud() {
  return this.site.tags.toArray().sort((a, b) => b.length - a.length);
});

// 文章目录独立页数据：按时间从新到旧
hexo.extend.helper.register('article_catalog', function articleCatalog() {
  return this.site.posts.sort('-date').toArray();
});
