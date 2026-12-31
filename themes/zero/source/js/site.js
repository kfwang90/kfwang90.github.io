/* 全站公共交互：移动端导航展开 / 收起、首页每日热点分页与 X 客户端跳转 */
(function () {
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('navLinks');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });

    /* 点击导航项后收起菜单 */
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  var HIGHLIGHTS_INITIAL = 5;
  var HIGHLIGHTS_PER_EXPAND = 5;

  /** 首页「每日热点」：每张榜单默认显示 5 条，点「查看更多」每次再展开 5 条 */
  function paginateHighlights() {
    document.querySelectorAll('.hz-highlights-list').forEach(function (list) {
      var items = Array.prototype.slice.call(list.children).filter(function (el) {
        return el.tagName === 'LI';
      });
      if (items.length <= HIGHLIGHTS_INITIAL) return;

      var visible = HIGHLIGHTS_INITIAL;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'hz-more hz-highlights-more';

      function render() {
        items.forEach(function (item, index) {
          item.classList.toggle('hz-hidden', index >= visible);
        });
        var remaining = items.length - visible;
        if (remaining <= 0) {
          button.style.display = 'none';
          return;
        }
        button.style.display = '';
        button.textContent = '查看更多（还有 ' + remaining + ' 条）';
      }

      button.addEventListener('click', function () {
        visible = Math.min(visible + HIGHLIGHTS_PER_EXPAND, items.length);
        render();
      });

      list.parentNode.insertBefore(button, list.nextSibling);
      render();
    });
  }

  /** 识别 X / Twitter 推文链接并提取推文 ID */
  function xStatusTarget(link) {
    var href = (link && link.href) || '';
    var match = href.match(
      /^https?:\/\/(?:www\.|mobile\.|m\.)?(?:x|twitter)\.com\/(?:[^/]+\/status|i\/web\/status)\/(\d+)/i
    );
    if (!match) return null;
    return { tweetId: match[1], webUrl: href };
  }

  function isMobileDevice() {
    var ua = (navigator && navigator.userAgent) || '';
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
    return /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
  }

  /** 移动端优先唤起 X 客户端，约 1.2 秒未成功则回退原网页链接 */
  function openInXApp(target) {
    var appUrl = 'twitter://status?id=' + encodeURIComponent(target.tweetId);
    var fallbackTimer = null;
    var cancelled = false;

    function cleanup() {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
    }

    function cancelFallback() {
      if (cancelled) return;
      cancelled = true;
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      cleanup();
    }

    function handleVisibility() {
      if (document.hidden) cancelFallback();
    }

    function handlePageHide() {
      cancelFallback();
    }

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    fallbackTimer = window.setTimeout(function () {
      if (!cancelled) {
        cleanup();
        window.location.href = target.webUrl;
      }
    }, 1200);

    window.location.href = appUrl;
  }

  function setupHotLinks() {
    var links = document.querySelectorAll('.hz-highlights-list a[href]');
    var mobile = isMobileDevice();
    links.forEach(function (link) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener');
      if (!mobile) return;
      var target = xStatusTarget(link);
      if (!target) return;
      link.addEventListener('click', function (event) {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        openInXApp(target);
      });
    });
  }

  paginateHighlights();
  setupHotLinks();
})();
