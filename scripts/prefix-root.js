// Préfixe les chemins absolus écrits à la main dans les posts/pages
// (ex. <img src="/images/...">) avec `root` de _config.yml (/pignouquette/).
// Permet de continuer à écrire "/images/posts/..." dans les .md.
hexo.extend.filter.register('after_post_render', function (data) {
  const root = hexo.config.root || '/';
  if (root === '/') return data;
  const rootName = root.replace(/^\/|\/$/g, '');
  const re = new RegExp('(\\s(?:src|href)=["\'])/(?!/)(?!' + rootName + '/)', 'g');
  data.content = data.content.replace(re, '$1' + root);
  return data;
});
