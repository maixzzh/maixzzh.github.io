---
title: "「星火应用商店」导致的dpkg --configure -a报错的原因 & 解决"
d: "Ubuntu 24.04及更高版本通过AppArmor默认限制了非特权用户命名空间，而spark-wine8-bcm依赖的 bubblewrap(bwrap) 需要此权限才能工作"
tag: [BUGs,Geek]
---

想要安装KDE的时候，发现APT有以下报错：

```bash
maxz@maxz-VivoBook-ASUSLaptop-X431FLC-S4500FL:~$ sudo dpkg --configure -a
正在设置 spark-wine8-bcm (8.20~spark-5) ...
bwrap: Creating new namespace failed: Operation not permitted
bwrap: Creating new namespace failed: Operation not permitted
--2026-12-31 19:52:59--  https://zunyun01.store.deepinos.org.cn/store/depends/spark-store-console-in-container_4.2.6.2_all.deb
正在解析主机 zunyun01.store.deepinos.org.cn (zunyun01.store.deepinos.org.cn)... 211.93.26.75, 61.176.202.125, 119.188.173.139, ...
正在连接 zunyun01.store.deepinos.org.cn (zunyun01.store.deepinos.org.cn)|211.93.26.75|:443... 已连接。
已发出 HTTP 请求，正在等待回应... 404 Not Found
2026-12-31 19:52:59 错误 404：Not Found。

bwrap: Creating new namespace failed: Operation not permitted
sudo: user '1000' not found
sudo: user '1000' not found
bwrap: Creating new namespace failed: Operation not permitted
bwrap: Creating new namespace failed: Operation not permitted
bwrap: Creating new namespace failed: Operation not permitted
dpkg: 处理软件包 spark-wine8-bcm (--configure)时出错：
 old spark-wine8-bcm package postinst maintainer script subprocess failed with exit status 1
dpkg: 依赖关系问题使得 net.bloodshed.spark 的配置工作不能继续：
 net.bloodshed.spark 依赖于 spark-wine8；然而：
  未安装软件包 spark-wine8。
  软件包 spark-wine8-bcm 提供了 spark-wine8，但它尚未被配置。

dpkg: 处理软件包 net.bloodshed.spark (--configure)时出错：
 依赖关系问题 - 仍未被配置
在处理时有错误发生：
 spark-wine8-bcm
 net.bloodshed.spark
 ```

 这是`dpkg --configure -a` 报错，根源在于 `spark-wine8-bcm` 的 post-install 脚本试图执行一系列当前环境无法满足的操作。这些操作环环相扣，一个失败就会导致整个配置过程中断。

 这里最根本的问题`bwrap: Creating new namespace failed: Operation not permitted` 。
 
 经过我的查询才知道[Ubuntu 23.10及更高版本通过AppArmor默认限制了非特权用户命名空间](https://discourse.ubuntu.com/t/understanding-apparmor-user-namespace-restriction/58007)，而 `spark-wine8-bcm` 依赖的 `bubblewrap` (bwrap) 需要此权限才能工作。（我用的26.04）

 ![](/assets/KDERepair/APT/image.png)

 所以引发连锁反应安装失败。

 鉴于脚本的依赖源和运行环境（`bwrap`受限）都已失效，最直接、干净的解决方法是彻底清除这两个问题包，让`dpkg`系统恢复正常。

 ```bash
sudo apt purge spark-wine8-bcm net.bloodshed.spark
sudo apt --fix-broken install
 ```

 然后我就能正常的安装KDE啦～


