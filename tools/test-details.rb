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

# 8. repairvscode 文章：围栏应渲染为代码块，字面围栏记号与游离 </code> 不应残留
post_path = ROOT.join('_posts/2027-1-1-repairvscode.md')
post_src = File.read(post_path)
post_body = strip_front_matter(post_src)
out8 = render(post_body)
check('8a. 源文件中无残留手写 </code>', !post_src.include?('</code>'))
check('8b. 文章 <details> 渲染为代码块',
      out8.include?('<details>') && out8.include?('</details>') &&
      out8 =~ /<pre[^>]*><code/ &&
      out8.include?('查看详细报错') &&
      !out8.include?('```bash'),
      out8[0, 400])
check('8c. 生成 HTML 的 <code> 结构配对',
      out8.scan(/<pre[^>]*><code/).size == out8.scan('</code></pre>').size)

# 9. 设置页：Liquid 展开后过 kramdown，结构不被改写
page_src = expand_liquid(ROOT.join('setting.md'))
page_body = strip_front_matter(page_src)
out9 = render(page_body)
src_buttons = page_body.scan('<button').size
out_buttons = out9.scan('<button').size
check('9a. 设置页 <button> 数量保持（源 %d → 输出 %d）' % [src_buttons, out_buttons],
      src_buttons.positive? && out_buttons == src_buttons)
key_ids = ['id="glass-opacity"', 'id="glass-opacity-note"', 'data-theme="light"',
           'data-style="liquid"', 'option value="5"', 'id="custom-bg-input"',
           'id="custom-bg-reset"', 'id="custom-bg-preview"', 'id="custom-bg-note"',
           'id="custom-music-input"', 'id="custom-music-list"',
           'id="custom-music-progress"', 'id="custom-music-note"']
check('9b. 设置页关键属性/ID 全部保留',
      key_ids.all? { |s| out9.include?(s) },
      "缺失: #{key_ids.reject { |s| out9.include?(s) }.join(', ')}")
check('9c. 无 Markdown 记号残留', !out9.include?('**') && !out9.include?('##'))

# ---------------------------------------------------------------
puts
puts "#{$cases - $failures}/#{$cases} cases passed"
exit($failures.zero? ? 0 : 1)
