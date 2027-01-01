#!/usr/bin/env ruby
# frozen_string_literal: true
#
# <details> 内 Markdown 默认解析 —— 回归测试
# ---------------------------------------------------------------
# 运行：bundle exec ruby tools/test-details.rb
# 全部断言通过 exit 0，任一失败 exit 1。
#
# 覆盖：普通 details / markdown="1" 兼容 / 嵌套 / 围栏代码与表格 /
#       属性与 summary 保留 / div markdown="1" / script+style+iframe /
#       真实文章回归 / 设置页（Liquid 展开模拟）结构回归。
#
# kramdown 选项直接读 _config.yml，与 Jekyll 构建用同一份配置。

require 'bundler/setup'
require 'kramdown'
require 'yaml'
require 'pathname'

ROOT = Pathname.new(__dir__).parent

CONFIG = begin
  YAML.load_file(ROOT.join('_config.yml')) || {}
rescue StandardError
  {}
end

# 与 Jekyll 的 KramdownConverter 一致：配置键转为 symbol 再传给 kramdown
KRAMDOWN_OPTS = (CONFIG['kramdown'] || {}).each_with_object({}) do |(k, v), h|
  h[k.to_sym] = v
end

$cases = 0
$failures = 0

def render(src)
  Kramdown::Document.new(src, KRAMDOWN_OPTS).to_html
end

def check(name, cond, detail = nil)
  $cases += 1
  if cond
    puts "PASS  #{name}"
  else
    $failures += 1
    puts "FAIL  #{name}"
    puts "      #{detail}" if detail
  end
end

def strip_front_matter(src)
  src.sub(/\A---\s*\n.*?\n---\s*\n/m, '')
end

# 模拟 Liquid：{% include xxx.html %} 展开为文件内容，{% comment %} 块剔除
def expand_liquid(path)
  src = File.read(path)
  src = src.gsub(/\{%-?\s*include\s+([\w\-.]+\.html)\s*-?%\}/) do
    File.read(ROOT.join('_includes', Regexp.last_match(1)))
  end
  src.gsub(/\{%-?\s*comment\s*-?%\}.*?\{%-?\s*endcomment\s*-?%\}/m, '')
end

# ---------------------------------------------------------------
puts '== 配置 =='
check('0. _config.yml 已开启 parse_block_html', KRAMDOWN_OPTS['parse_block_html'] == true)

# ---------------------------------------------------------------
puts '== <details> 解析行为 =='

# 1. 普通 <details>：标题 / 加粗 / 列表
out1 = render(<<~MD)
<details>
<summary>展开</summary>

### 标题

这里是 **加粗** 和列表：

- A
- B
MD
check('1. 普通 <details> 内 Markdown 解析',
      out1.include?('<h3') && out1.include?('标题') &&
      out1.include?('<strong>加粗</strong>') &&
      out1.include?('<ul>') && out1.include?('<li>A</li>') && out1.include?('<li>B</li>'),
      out1)

# 2. 已有 <details markdown="1"> 写法：只解析一次，不残留原文记号
out2 = render(<<~MD)
<details markdown="1">
<summary>s</summary>

内容 **加粗**
MD
check('2. <details markdown="1"> 不双重解析',
      out2.scan('<strong>加粗</strong>').size == 1 &&
      !out2.include?('**加粗**') &&
      out2.include?('<details'),
      out2)

# 3. 嵌套 <details>
out3 = render(<<~MD)
<details>
<summary>外层</summary>

外层文字。

<details>
<summary>内层</summary>

内层 *斜体*
</details>
</details>
MD
check('3. 嵌套 <details>',
      out3.scan('<details').size == 2 &&
      out3.scan('</details>').size == 2 &&
      out3.include?('<em>斜体</em>'),
      out3)

# 4a. 围栏代码块：代码内容不解析
out4a = render(<<~MD)
<details>
<summary>代码</summary>

```bash
echo **not bold**
# hash
```
MD
check('4a. 围栏代码块内 Markdown 不解析',
      out4a =~ /<pre[^>]*><code/ &&
      out4a.include?('**not bold**') &&
      !out4a.include?('<strong>not bold</strong>'),
      out4a)

# 4b. 表格
out4b = render(<<~MD)
<details>
<summary>表格</summary>

| 列A | 列B |
|-----|-----|
| 1   | 2   |
MD
check('4b. <details> 内表格解析',
      out4b.include?('<table>') && out4b.include?('<th>列A</th>'),
      out4b)

# 5. HTML 属性与 summary 文本保留
out5 = render(<<~MD)
<details class="x" id="y" open>
<summary>点击展开</summary>

正文 *内容*
MD
check('5. HTML 属性与 summary 保留',
      out5.include?('class="x"') && out5.include?('id="y"') &&
      out5.include?('open') && out5.include?('点击展开') &&
      out5.include?('<em>内容</em>'),
      out5)

# 6. 旧写法 <div markdown="1">
out6 = render(<<~MD)
<div markdown="1">

### 小标题

</div>
MD
check('6. <div markdown="1"> 旧写法仍正常',
      out6.include?('<h3') && out6.include?('小标题'),
      out6)

# 7. script/style 内容永不解析；空元素 iframe 原样
out7 = render(<<~MD)
<details>
<summary>脚本</summary>

<script>
var x = "**not parsed**";
</script>
<style>
.a { content: "**nope**"; }
</style>
</details>
MD
check('7a. script/style 内容不解析',
      out7.include?('**not parsed**') &&
      !out7.include?('<strong>not parsed</strong>') &&
      out7.include?('**nope**') &&
      !out7.include?('<strong>nope</strong>'),
      out7)

out7b = render(%(<iframe src="//player.example.com/x?a=1&b=2" scrolling="no"></iframe>\n))
check('7b. 空元素 <iframe> 原样输出',
      out7b.include?('<iframe src="//player.example.com/x?a=1&amp;b=2" scrolling="no"></iframe>'),
      out7b)

# ---------------------------------------------------------------
puts '== 真实内容回归 =='

# 8. repairvscode 文章：details 内为纯原始 HTML（<pre> 直出、无 Markdown 围栏），
#    不依赖 kramdown 对 details 的解析行为 —— 两个 kramdown 版本、开关开或关
#    都逐字节一致（原始 HTML 块内无空行，不会被断块）
post_path = ROOT.join('_posts/2027-1-1-repairvscode.md')
post_src = File.read(post_path)
post_body = strip_front_matter(post_src)
details_region = post_src[/<details>.*?<\/details>/m] || ''
check('8a. details 区域为纯原始 HTML：<pre> 直出、无围栏、无空行',
      details_region.include?('<pre class="highlight"><code>') &&
      details_region.include?('</code></pre>') &&
      !details_region.include?('```') &&
      !details_region.match?(/^\s*$\n/),
      details_region[0, 300])
out8 = render(post_body)
check('8b. 文章 <details> 渲染为代码块且 summary 原样保留',
      out8.include?('<details>') && out8.include?('</details>') &&
      out8.include?('<summary>查看详细报错</summary>') &&
      out8 =~ /<pre[^>]*><code/ &&
      out8.include?('查看详细报错') &&
      !out8.include?('```bash'),
      out8[0, 400])
check('8c. 生成 HTML 的 <code> 结构配对',
      out8.scan(/<pre[^>]*><code/).size == out8.scan('</code></pre>').size)

# 9. 设置页：HTML 已移入布局（布局不经 Markdown 转换），结构上有保证
setting_src = File.read(ROOT.join('setting.md'))
check('9a. setting.md 正文为空（HTML 结构上绕过 kramdown）',
      strip_front_matter(setting_src).strip.empty?)
layout_src = expand_liquid(ROOT.join('_layouts/settings.html'))
check('9b. settings 布局含说明与全部控件（include 已展开）',
      ['settings-desc', 'settings-page', 'id="settings-theme-title"',
       'id="custom-bg-input"', 'id="custom-music-input"'].all? { |s| layout_src.include?(s) },
      layout_src[0, 400])
key_ids = ['id="glass-opacity"', 'id="glass-opacity-note"', 'data-theme="light"',
           'data-style="liquid"', 'option value="5"', 'id="custom-bg-input"',
           'id="custom-bg-reset"', 'id="custom-bg-preview"', 'id="custom-bg-note"',
           'id="custom-music-input"', 'id="custom-music-list"',
           'id="custom-music-progress"', 'id="custom-music-note"']
check('9c. 布局展开后关键属性/ID 全部保留',
      key_ids.all? { |s| layout_src.include?(s) },
      "缺失: #{key_ids.reject { |s| layout_src.include?(s) }.join(', ')}")

# 10. 标签页：同样移入布局（<ul> 是块级元素，原 tags.md 正文有同类解析风险）
tags_src = File.read(ROOT.join('tags.md'))
check('10a. tags.md 正文为空（HTML 结构上绕过 kramdown）',
      strip_front_matter(tags_src).strip.empty?)
tags_layout = expand_liquid(ROOT.join('_layouts/tags.html'))
check('10b. tags 布局含循环与 h2/ul 结构',
      tags_layout.include?('site.tags') &&
      tags_layout.include?('<h2>{{ tag[0] }}</h2>') &&
      tags_layout.include?('<ul>') && tags_layout.include?('<li>'),
      tags_layout[0, 300])

# 11. 首页 intro：仍走 kramdown 的正文（<p> 为 span 级元素），渲染原样保留
index_src = File.read(ROOT.join('index.md'))
out11 = render(strip_front_matter(index_src))
check('11. 首页 intro 的 <p>/<br> 原样保留',
      out11.include?('<p class="intro">') && out11.include?('<br>') &&
      !out11.include?('&lt;br&gt;'),
      out11)

# ---------------------------------------------------------------
puts
puts "#{$cases - $failures}/#{$cases} cases passed"
exit($failures.zero? ? 0 : 1)
