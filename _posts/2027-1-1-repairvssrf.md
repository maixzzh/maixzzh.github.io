---
title: "Wayland问题：vscode无法使用Fctix输入框架的解决方案"
d: "刚来KDE，发现输入法没法在vscode里使用，遂寻找解决办法"
tag: [BUGs,Geek]
---

事情是这样地，昨天（2026年12月31日），跨年的时候想着新一年新气象，[去KDE桌面玩一玩](
https://www.zhihu.com/pin/2122055903486670186)。发现我无法在vscoode里面用Fctix打字。

主要问题

1. Ctrl+空格快捷键被别的功能键抢占了。
2. 即使修改快捷键也无法正常输入

前者修改一下快捷键的事情，不再赘述，这里主要说一下后者

Electron 应用（VS Code 正是基于 Electron）与 Fcitx5 的通信方式比较特殊，需要额外的配置。

![](/assets/KDERepair/vscode/屏幕截图_20270101_122227.png)

主要修改方法倒也简单

# 首先，检查一下环境变量

Wayland 下，全局的 `GTK_IM_MODULE` 和 `QT_IM_MODULE` 环境变量可能会和 Wayland 的输入协议冲突。你需要检查 `~/.bashrc`、`~/.zshrc`、`~/.xprofile`、`/etc/environment` 和 `~/.config/environment.d/` 下的文件，删除下面这两行：

```bash
GTK_IM_MODULE=fcitx
QT_IM_MODULE=fcitx
```

同时，确保保留 `XMODIFIERS=@im=fcitx` 这个变量，可以把它放在 `~/.config/environment.d/fcitx5.conf` 文件中。

# 接着，为VS Code添加Wayland启动参数

让 VS Code 明确使用 Wayland 和对应的输入协议。创建或编辑 ~/.config/code-flags.conf 文件，加入以下内容：

```text
--ozone-platform-hint=auto
--enable-wayland-ime
--wayland-text-input-version=3
```


# 最后这是一个一键修复脚本

AI写的，适用bash

```bash
#!/usr/bin/env bash
set -uo pipefail

BACKUP_SUFFIX=".bak.$(date +%Y%m%d-%H%M%S)"

backup_file() {
    local file="$1"
    if [[ -f "$file" ]]; then
        cp -a "$file" "${file}${BACKUP_SUFFIX}"
        echo "已备份: $file -> ${file}${BACKUP_SUFFIX}"
    fi
}

clean_file() {
    local file="$1"
    [[ -f "$file" ]] || return 0

    if grep -Eq '^[[:space:]]*(export[[:space:]]+)?(GTK_IM_MODULE|QT_IM_MODULE)=.*fcitx' "$file"; then
        backup_file "$file"
        sed -i -E '/^[[:space:]]*(export[[:space:]]+)?(GTK_IM_MODULE|QT_IM_MODULE)=.*fcitx/d' "$file"
        echo "已清理冲突变量: $file"
    else
        echo "无需修改: $file"
    fi
}

echo "== 1. 清理用户环境变量文件 =="
clean_file "$HOME/.bashrc"
clean_file "$HOME/.zshrc"
clean_file "$HOME/.xprofile"
clean_file "$HOME/.profile"

echo "== 2. 清理 ~/.config/environment.d/*.conf =="
ENV_D_DIR="$HOME/.config/environment.d"
mkdir -p "$ENV_D_DIR"
shopt -s nullglob
for f in "$ENV_D_DIR"/*.conf; do
    clean_file "$f"
done
shopt -u nullglob

echo "== 3. 处理 /etc/environment =="
if [[ -f /etc/environment ]]; then
    if grep -Eq '^[[:space:]]*(export[[:space:]]+)?(GTK_IM_MODULE|QT_IM_MODULE)=.*fcitx' /etc/environment; then
        echo "检测到 /etc/environment 中存在冲突变量，需要 sudo 权限..."
        if sudo -v; then
            sudo cp -a /etc/environment "/etc/environment${BACKUP_SUFFIX}"
            sudo sed -i -E '/^[[:space:]]*(export[[:space:]]+)?(GTK_IM_MODULE|QT_IM_MODULE)=.*fcitx/d' /etc/environment
            echo "已清理: /etc/environment"
            echo "备份: /etc/environment${BACKUP_SUFFIX}"
        else
            echo "未获得 sudo 权限，跳过 /etc/environment。你可以稍后手动执行："
            echo "sudo sed -i -E '/^[[:space:]]*(export[[:space:]]+)?(GTK_IM_MODULE|QT_IM_MODULE)=.*fcitx/d' /etc/environment"
        fi
    else
        echo "无需修改: /etc/environment"
    fi
fi

echo "== 4. 设置 XMODIFIERS =="
FCITX_ENV_FILE="$ENV_D_DIR/fcitx5.conf"
if [[ ! -f "$FCITX_ENV_FILE" ]]; then
    cat > "$FCITX_ENV_FILE" <<'EOF'
XMODIFIERS=@im=fcitx
EOF
    echo "已创建: $FCITX_ENV_FILE"
else
    if grep -Eq '^[[:space:]]*XMODIFIERS=@im=fcitx[[:space:]]*$' "$FCITX_ENV_FILE"; then
        echo "已存在正确配置: $FCITX_ENV_FILE"
    else
        backup_file "$FCITX_ENV_FILE"
        if grep -Eq '^[[:space:]]*XMODIFIERS=' "$FCITX_ENV_FILE"; then
            sed -i -E 's|^[[:space:]]*XMODIFIERS=.*|XMODIFIERS=@im=fcitx|' "$FCITX_ENV_FILE"
        else
            echo "XMODIFIERS=@im=fcitx" >> "$FCITX_ENV_FILE"
        fi
        echo "已更新: $FCITX_ENV_FILE"
    fi
fi

echo "== 5. 写入 VS Code Wayland 启动参数 =="
CODE_FLAGS="$HOME/.config/code-flags.conf"
touch "$CODE_FLAGS"

changed=0
add_flag() {
    local flag="$1"
    if ! grep -Fxq "$flag" "$CODE_FLAGS"; then
        if [[ "$changed" -eq 0 ]]; then
            backup_file "$CODE_FLAGS"
            changed=1
        fi
        echo "$flag" >> "$CODE_FLAGS"
        echo "已添加: $flag"
    fi
}

add_flag "--ozone-platform-hint=auto"
add_flag "--enable-wayland-ime"
add_flag "--wayland-text-input-version=3"

if [[ "$changed" -eq 0 ]]; then
    echo "code-flags.conf 已包含所需参数，无需修改"
fi

echo
echo "全部完成。"
echo "请注销并重新登录 Wayland 会话（或重启）后再打开 VS Code。"
```
