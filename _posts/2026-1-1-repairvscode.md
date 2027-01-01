---
title: "解决VSCode在KDE下卡死的问题"
d: “调用KDE服务的时候卡住了"
tag: [BUGs,Geek]
---

在KDE桌面使用的时候，发现vscode存在卡死的问题。

<details>
  <summary>查看详细报错</summary>

  ```bash
           PID: 44592 (code)
           UID: 1000 (maxz)
           GID: 1000 (maxz)
        Signal: 6 (ABRT)
     Timestamp: Fri 2027-01-01 00:37:02 CST (11s ago)
  Command Line: /usr/share/code/code
    Executable: /usr/share/code/code
 Control Group: /user.slice/user-1000.slice/user@1000.service/app.slice/app-com.microsoft.VSCode-44592.scope
          Unit: user@1000.service
     User Unit: app-com.microsoft.VSCode-44592.scope
         Slice: user-1000.slice
     Owner UID: 1000 (maxz)
       Boot ID: 56e78f7a23ec473b9a6c40f66492a2cd
    Machine ID: d41b844c3c034de596e7c46a68d38e4c
      Hostname: maxz-VivoBook-ASUSLaptop-X431FLC-S4500FL
       Storage: /var/lib/systemd/coredump/core.code.1000.56e78f7a23ec473b9a6c40f66492a2cd.44592.1798735022000000.zst (present)
  Size on Disk: 29.9M
       Message: Process 44592 (code) of user 1000 dumped core.
                
                Module linux-vdso.so.1 from deb linux-7.0.0-38.38.amd64
                Module os_proxy_resolver.node without build-id.
                Module libnssckbi.so from deb nss-2:3.120-1ubuntu2.1.amd64
                Module libfreeblpriv3.so from deb nss-2:3.120-1ubuntu2.1.amd64
                Module libsqlite3.so.0 from deb sqlite3-3.46.1-9ubuntu0.3.amd64
                Module libsoftokn3.so from deb nss-2:3.120-1ubuntu2.1.amd64
                Module libxkbfile.so.1 from deb libxkbfile-1:1.1.0-1build5.amd64
                Module keymapping.node without build-id.
                Module vscode-sqlite3.node without build-id.
                Module spdlog.node without build-id.
                Module libwindow-decorations-gtk-module.so from deb kde-gtk-config-4:6.6.4-0ubuntu1.amd64
                Module libcolorreload-gtk-module.so from deb kde-gtk-config-4:6.6.4-0ubuntu1.amd64
                Module libgvfscommon.so from deb gvfs-1.60.0-1ubuntu0.1.amd64
                Module libgvfsdbus.so from deb gvfs-1.60.0-1ubuntu0.1.amd64
                Module libdconfsettings.so from deb dconf-0.49.0-4.amd64
                Module libmd.so.0 from deb libmd-1.1.0-2build4.amd64
                Module libbsd.so.0 from deb libbsd-0.12.2-2build2.amd64
                Module libtinfo.so.6 from deb ncurses-6.6+20251231-1.amd64
                Module libxml2.so.16 from deb libxml2-2.15.2+dfsg-0.1ubuntu0.2.amd64
                Module libedit.so.2 from deb libedit-3.1-20251016-1.amd64
                Module libstdc++.so.6 from deb gcc-16-16-20260322-1ubuntu1.amd64
                Module libzstd.so.1 from deb libzstd-1.5.7+dfsg-3.amd64
                Module libLLVM.so.21.1 from deb llvm-toolchain-21-1:21.1.8-6ubuntu1.amd64
                Module libseccomp.so.2 from deb libseccomp-2.6.0-2ubuntu5.amd64
                Module liblcms2.so.2 from deb lcms2-2.17-1ubuntu0.2.amd64
                Module libbrotlicommon.so.1 from deb brotli-1.2.0-3build1.amd64
                Module libkeyutils.so.1 from deb keyutils-1.6.3-6ubuntu3.amd64
                Module libdatrie.so.1 from deb libdatrie-0.2.14-1.amd64
                Module libglycin-2.so.0 from deb glycin-2.1.5+ds-0ubuntu0.2.amd64
                Module libgraphite2.so.3 from deb graphite2-1.3.14-11ubuntu1.1.amd64
                Module libXinerama.so.1 from deb libxinerama-2:1.1.4-3build2.amd64
                Module libXcursor.so.1 from deb libxcursor-1:1.2.3-1build1.amd64
                Module libwayland-egl.so.1 from deb wayland-1.24.0-2.amd64
                Module libwayland-cursor.so.0 from deb wayland-1.24.0-2.amd64
                Module libwayland-client.so.0 from deb wayland-1.24.0-2.amd64
                Module libbrotlidec.so.1 from deb brotli-1.2.0-3build1.amd64
                Module libbz2.so.1.0 from deb bzip2-1.0.8-6ubuntu0.1.amd64
                Module libgmp.so.10 from deb gmp-2:6.3.0+dfsg-5ubuntu2.amd64
                Module libnettle.so.8 from deb nettle-3.10.2-1.amd64
                Module libhogweed.so.6 from deb nettle-3.10.2-1.amd64
                Module libtasn1.so.6 from deb libtasn1-6-4.21.0-2.amd64
                Module libunistring.so.5 from deb libunistring-1.3-2build1.amd64
                Module libidn2.so.0 from deb libidn2-2.3.8-4build1.amd64
                Module libp11-kit.so.0 from deb p11-kit-0.26.2-2.amd64
                Module libkrb5support.so.0 from deb krb5-1.22.1-2ubuntu4.1.amd64
                Module libcom_err.so.2 from deb e2fsprogs-1.47.2-3ubuntu4.amd64
                Module libk5crypto.so.3 from deb krb5-1.22.1-2ubuntu4.1.amd64
                Module libkrb5.so.3 from deb krb5-1.22.1-2ubuntu4.1.amd64
                Module libblkid.so.1 from deb util-linux-2.41.3-3ubuntu2.2.amd64
                Module libXRes.so.1 from deb libxres-2:1.2.1-1build2.amd64
                Module libXdmcp.so.6 from deb libxdmcp-1:1.1.5-2.amd64
                Module libXau.so.6 from deb libxau-1:1.0.11-1build2.amd64
                Module libdrm.so.2 from deb libdrm-2.4.131-1.amd64
                Module libthai.so.0 from deb libthai-0.1.30-1.amd64
                Module libXi.so.6 from deb libxi-2:1.8.2-2.amd64
                Module libepoxy.so.0 from deb libepoxy-1.5.10-2build1.amd64
                Module libgdk_pixbuf-2.0.so.0 from deb gdk-pixbuf-2.44.5+dfsg-4ubuntu1.amd64
                Module libcairo-gobject.so.2 from deb cairo-1.18.4-3.amd64
                Module libfribidi.so.0 from deb fribidi-1.0.16-5.amd64
                Module libpangoft2-1.0.so.0 from deb pango1.0-1.57.0-1.amd64
                Module libharfbuzz.so.0 from deb harfbuzz-12.3.2-2.amd64
                Module libpangocairo-1.0.so.0 from deb pango1.0-1.57.0-1.amd64
                Module libgdk-3.so.0 from deb gtk+3.0-3.24.52-0ubuntu1.amd64
                Module libpixman-1.so.0 from deb pixman-0.46.4-1.amd64
                Module libxcb-shm.so.0 from deb libxcb-1.17.0-2ubuntu1.amd64
                Module libxcb-render.so.0 from deb libxcb-1.17.0-2ubuntu1.amd64
                Module libXrender.so.1 from deb libxrender-1:0.9.12-1build1.amd64
                Module libfreetype.so.6 from deb freetype-2.14.2+dfsg-1ubuntu0.1.amd64
                Module libfontconfig.so.1 from deb fontconfig-2.17.1-3ubuntu1.amd64
                Module libpng16.so.16 from deb libpng1.6-1.6.57-1.amd64
                Module libsystemd.so.0 from deb systemd-259.9-0ubuntu0.1.amd64
                Module libgnutls.so.30 from deb gnutls28-3.8.12-2ubuntu1.1.amd64
                Module libavahi-client.so.3 from deb avahi-0.8-18ubuntu1.1.amd64
                Module libavahi-common.so.3 from deb avahi-0.8-18ubuntu1.1.amd64
                Module libgssapi_krb5.so.2 from deb krb5-1.22.1-2ubuntu4.1.amd64
                Module libplds4.so from deb nspr-2:4.38.2-1ubuntu1.amd64
                Module libplc4.so from deb nspr-2:4.38.2-1ubuntu1.amd64
                Module libselinux.so.1 from deb libselinux-3.9-4build1.amd64
                Module libmount.so.1 from deb util-linux-2.41.3-3ubuntu2.2.amd64
                Module libz.so.1 from deb zlib-1:1.3.dfsg+really1.3.1-1ubuntu3.1.amd64
                Module libgmodule-2.0.so.0 from deb glib2.0-2.88.0-1ubuntu0.1.amd64
                Module libffi.so.8 from deb libffi-3.5.2-4.amd64
                Module libpcre2-8.so.0 from deb pcre2-10.46-1build1.amd64
                Module libatomic.so.1 from deb gcc-16-16-20260322-1ubuntu1.amd64
                Module libgcc_s.so.1 from deb gcc-16-16-20260322-1ubuntu1.amd64
                Module libatspi.so.0 from deb at-spi2-core-2.60.4-0ubuntu0.1.amd64
                Module libasound.so.2 from deb alsa-lib-1.2.15.3-1ubuntu1.1.amd64
                Module libudev.so.1 from deb systemd-259.9-0ubuntu0.1.amd64
                Module libxkbcommon.so.0 from deb libxkbcommon-1.13.1-1.amd64
                Module libxcb.so.1 from deb libxcb-1.17.0-2ubuntu1.amd64
                Module libexpat.so.1 from deb expat-2.7.4-1ubuntu0.2.amd64
                Module libgbm.so.1 from deb mesa-26.0.8-1ubuntu0.3.amd64
                Module libXrandr.so.2 from deb libxrandr-2:1.5.4-1build1.amd64
                Module libXfixes.so.3 from deb libxfixes-1:6.0.0-2build2.amd64
                Module libXext.so.6 from deb libxext-2:1.3.4-1build3.amd64
                Module libXdamage.so.1 from deb libxdamage-1:1.1.7-1.amd64
                Module libXcomposite.so.1 from deb libxcomposite-1:0.4.6-1build1.amd64
                Module libX11.so.6 from deb libx11-2:1.8.13-1.amd64
                Module libpango-1.0.so.0 from deb pango1.0-1.57.0-1.amd64
                Module libgtk-3.so.0 from deb gtk+3.0-3.24.52-0ubuntu1.amd64
                Module libcairo.so.2 from deb cairo-1.18.4-3.amd64
                Module libdbus-1.so.3 from deb dbus-1.16.2-2ubuntu4.amd64
                Module libcups.so.2 from deb cups-2.4.16-1ubuntu1.3.amd64
                Module libatk-bridge-2.0.so.0 from deb at-spi2-core-2.60.4-0ubuntu0.1.amd64
                Module libatk-1.0.so.0 from deb at-spi2-core-2.60.4-0ubuntu0.1.amd64
                Module libsmime3.so from deb nss-2:3.120-1ubuntu2.1.amd64
                Module libnssutil3.so from deb nss-2:3.120-1ubuntu2.1.amd64
                Module libnss3.so from deb nss-2:3.120-1ubuntu2.1.amd64
                Module libnspr4.so from deb nspr-2:4.38.2-1ubuntu1.amd64
                Module libgio-2.0.so.0 from deb glib2.0-2.88.0-1ubuntu0.1.amd64
                Module libgobject-2.0.so.0 from deb glib2.0-2.88.0-1ubuntu0.1.amd64
                Module libglib-2.0.so.0 from deb glib2.0-2.88.0-1ubuntu0.1.amd64
                Stack trace of thread 44592:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb27c0e __GI___poll (libc.so.6 + 0x127c0e)
                #3  0x000076d43dbc35f5 n/a (libdbus-1.so.3 + 0x325f5)
                #4  0x000076d43dba5f43 n/a (libdbus-1.so.3 + 0x14f43)
                #5  0x000076d43dbbc0c0 dbus_pending_call_block (libdbus-1.so.3 + 0x2b0c0)
                #6  0x000076d43dba7d0e dbus_connection_send_with_reply_and_block (libdbus-1.so.3 + 0x16d0e)
                #7  0x00005f4db0eefa4f n/a (code + 0x9f10a4f)
                #8  0x00005f4dacb80394 n/a (code + 0x5ba1394)
                #9  0x00005f4db3a17418 n/a (code + 0xca38418)
                #10 0x00005f4db3a163f9 n/a (code + 0xca373f9)
                #11 0x00005f4db3a163ac n/a (code + 0xca373ac)
                #12 0x00005f4db3a162ae n/a (code + 0xca372ae)
                #13 0x00005f4db3a1494e n/a (code + 0xca3594e)
                #14 0x00005f4db3a1465f n/a (code + 0xca3565f)
                #15 0x00005f4db3a1442a n/a (code + 0xca3542a)
                #16 0x00005f4db3a14186 n/a (code + 0xca35186)
                #17 0x00005f4dad1d399f n/a (code + 0x61f499f)
                #18 0x00005f4dad15f1ac n/a (code + 0x61801ac)
                #19 0x00005f4dad1b63ac n/a (code + 0x61d73ac)
                #20 0x00005f4dad1d5238 n/a (code + 0x61f6238)
                #21 0x00005f4dad1d516e n/a (code + 0x61f616e)
                #22 0x00005f4dacf95dd4 n/a (code + 0x5fb6dd4)
                #23 0x00005f4dacf94a97 n/a (code + 0x5fb5a97)
                #24 0x00005f4de0113670 n/a (n/a + 0x0)
                #25 0x00005f4de00efb11 n/a (n/a + 0x0)
                #26 0x00005f4de00c8f43 n/a (n/a + 0x0)
                #27 0x00005f4de00ebbb4 n/a (n/a + 0x0)
                #28 0x00005f4de0136157 n/a (n/a + 0x0)
                #29 0x00005f4de01300b8 n/a (n/a + 0x0)
                #30 0x00005f4de00ecfca n/a (n/a + 0x0)
                #31 0x00005f4de007b02a n/a (n/a + 0x0)
                #32 0x00005f4de012ffca n/a (n/a + 0x0)
                #33 0x00005f4de00eb77b n/a (n/a + 0x0)
                #34 0x00005f4de007b02a n/a (n/a + 0x0)
                #35 0x00005f4de012ffca n/a (n/a + 0x0)
                #36 0x00005f4de00ecdce n/a (n/a + 0x0)
                #37 0x00005f4de00edd44 n/a (n/a + 0x0)
                #38 0x00005f4de012f646 n/a (n/a + 0x0)
                #39 0x00005f4de0155fa7 n/a (n/a + 0x0)
                #40 0x00005f4de012f646 n/a (n/a + 0x0)
                #41 0x00005f4dacf9471c n/a (code + 0x5fb571c)
                #42 0x00005f4dacf9446b n/a (code + 0x5fb546b)
                #43 0x00005f4daa35a99b n/a (code + 0x337b99b)
                #44 0x00005f4daadf74eb _ZN2v88Function4CallENS_5LocalINS_7ContextEEENS1_INS_5ValueEEEiPS5_ (code + 0x3e184eb)
                #45 0x00005f4daadf6285 _ZN4node20InternalMakeCallbackEPNS_11EnvironmentEN2v85LocalINS2_6ObjectEEES5_NS3_INS2_8FunctionEEEiPNS3_INS2_5ValueEEENS_13async_contextES9_ (code + 0x3e17285)
                #46 0x00005f4daae34edf _ZN4node20InternalMakeCallbackEPN2v87IsolateENS0_5LocalINS0_6ObjectEEENS3_INS0_8FunctionEEEiPNS3_INS0_5ValueEEENS_13async_contextES9_ (code + 0x3e55edf)
                #47 0x00005f4daadf1469 n/a (code + 0x3e12469)
                #48 0x00005f4dabf3a655 n/a (code + 0x4f5b655)
                #49 0x00005f4dabf3ac54 n/a (code + 0x4f5bc54)
                #50 0x00005f4dabdfe9c8 n/a (code + 0x4e1f9c8)
                #51 0x00005f4dab89701f n/a (code + 0x48b801f)
                #52 0x00005f4dab895fd1 n/a (code + 0x48b6fd1)
                #53 0x00005f4dab895986 n/a (code + 0x48b6986)
                #54 0x00005f4daa4c008f n/a (code + 0x34e108f)
                #55 0x00005f4daa4c3c52 n/a (code + 0x34e4c52)
                #56 0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #57 0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #58 0x00005f4dac62ceb1 n/a (code + 0x564deb1)
                #59 0x00005f4daca6c9b3 n/a (code + 0x5a8d9b3)
                #60 0x00005f4daca6c77c n/a (code + 0x5a8d77c)
                #61 0x00005f4daca6d709 n/a (code + 0x5a8e709)
                #62 0x00005f4daca370c9 n/a (code + 0x5a580c9)
                #63 0x00005f4daca37715 n/a (code + 0x5a58715)
                
                Stack trace of thread 44595:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb27c0e __GI___poll (libc.so.6 + 0x127c0e)
                #3  0x00005f4dab6c925b n/a (code + 0x46ea25b)
                #4  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44633:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb27c0e __GI___poll (libc.so.6 + 0x127c0e)
                #3  0x00005f4dacc865a6 n/a (code + 0x5ca75a6)
                #4  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44605:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac16bd n/a (code + 0x4ae26bd)
                #7  0x00005f4dabac1790 n/a (code + 0x4ae2790)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44601:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb1cacf __GI___wait4 (libc.so.6 + 0x11cacf)
                #3  0x00005f4dac251223 n/a (code + 0x5272223)
                #4  0x00005f4dac250fd6 n/a (code + 0x5271fd6)
                #5  0x00005f4db0203150 n/a (code + 0x9224150)
                #6  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #7  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #8  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44638:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4daa9a7ebd n/a (code + 0x39c8ebd)
                #5  0x00005f4daa9a778a n/a (code + 0x39c878a)
                #6  0x00005f4daa9b2638 n/a (code + 0x39d3638)
                #7  0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #8  0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #9  0x00005f4dabdf4e88 n/a (code + 0x4e15e88)
                #10 0x00005f4dababf53d n/a (code + 0x4ae053d)
                #11 0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #12 0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #13 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44604:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac17fd n/a (code + 0x4ae27fd)
                #7  0x00005f4dabac176f n/a (code + 0x4ae276f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44602:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb378b5 epoll_wait (libc.so.6 + 0x1378b5)
                #3  0x00005f4daa4c8523 n/a (code + 0x34e9523)
                #4  0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #5  0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #6  0x00005f4dabdf4e88 n/a (code + 0x4e15e88)
                #7  0x00005f4dababf53d n/a (code + 0x4ae053d)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44607:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4daa9a7ebd n/a (code + 0x39c8ebd)
                #5  0x00005f4daa9a778a n/a (code + 0x39c878a)
                #6  0x00005f4daa9b2638 n/a (code + 0x39d3638)
                #7  0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #8  0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #9  0x00005f4dabdf4e88 n/a (code + 0x4e15e88)
                #10 0x00005f4dababf53d n/a (code + 0x4ae053d)
                #11 0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #12 0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #13 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44651:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac16bd n/a (code + 0x4ae26bd)
                #7  0x00005f4dabac1790 n/a (code + 0x4ae2790)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44610:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4dabd58b8b n/a (code + 0x4d79b8b)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44652:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac17fd n/a (code + 0x4ae27fd)
                #7  0x00005f4dabac176f n/a (code + 0x4ae276f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44611:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4dabd58b8b n/a (code + 0x4d79b8b)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44608:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb37855 __GI_epoll_pwait (libc.so.6 + 0x137855)
                #3  0x00005f4dabd5e3a7 uv__io_poll (code + 0x4d7f3a7)
                #4  0x00005f4dabd5d802 uv_run (code + 0x4d7e802)
                #5  0x00005f4dac31c3b0 n/a (code + 0x533d3b0)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44871:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44626:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb28136 __GI_ppoll (libc.so.6 + 0x128136)
                #3  0x000076d43e10a371 n/a (libglib-2.0.so.0 + 0x62371)
                #4  0x000076d43e10a443 g_main_context_iteration (libglib-2.0.so.0 + 0x62443)
                #5  0x000076d43e10a491 n/a (libglib-2.0.so.0 + 0x62491)
                #6  0x000076d43e13f479 n/a (libglib-2.0.so.0 + 0x97479)
                #7  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #8  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44619:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4daa2ed225 n/a (code + 0x330e225)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44613:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caac708 __new_sem_wait_slow64 (libc.so.6 + 0xac708)
                #4  0x00005f4daa2ecf7b uv_sem_wait (code + 0x330df7b)
                #5  0x00005f4daa2ed035 n/a (code + 0x330e035)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44603:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb378b5 epoll_wait (libc.so.6 + 0x1378b5)
                #3  0x00005f4daa4c8523 n/a (code + 0x34e9523)
                #4  0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #5  0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #6  0x00005f4dabdf4e28 n/a (code + 0x4e15e28)
                #7  0x00005f4dababf53d n/a (code + 0x4ae053d)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44621:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4daa2ed225 n/a (code + 0x330e225)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44631:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac17fd n/a (code + 0x4ae27fd)
                #7  0x00005f4dabac176f n/a (code + 0x4ae276f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44624:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d43e1360ab g_cond_wait (libglib-2.0.so.0 + 0x8e0ab)
                #2  0x000076d43e0d0f6c n/a (libglib-2.0.so.0 + 0x28f6c)
                #3  0x000076d43e0d0fdc g_async_queue_pop (libglib-2.0.so.0 + 0x28fdc)
                #4  0x000076d43c1a5dcb n/a (libpangoft2-1.0.so.0 + 0xedcb)
                #5  0x000076d43e13f479 n/a (libglib-2.0.so.0 + 0x97479)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44620:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4daa2ed225 n/a (code + 0x330e225)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44609:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4dabd58b8b n/a (code + 0x4d79b8b)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44637:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4dacc008d7 n/a (code + 0x5c218d7)
                #5  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44695:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb27c0e __GI___poll (libc.so.6 + 0x127c0e)
                #3  0x000076d42eccfd18 _ZN15vscode_keyboard15ListenToXEventsEPv (keymapping.node + 0x10d18)
                #4  0x000076d42ecd03f8 _ZN15vscode_keyboardL17ListenToX11ThreadEPv (keymapping.node + 0x113f8)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44629:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb28136 __GI_ppoll (libc.so.6 + 0x128136)
                #3  0x000076d43e10a371 n/a (libglib-2.0.so.0 + 0x62371)
                #4  0x000076d43e10a443 g_main_context_iteration (libglib-2.0.so.0 + 0x62443)
                #5  0x000076d4375fa97d n/a (libdconfsettings.so + 0x897d)
                #6  0x000076d43e13f479 n/a (libglib-2.0.so.0 + 0x97479)
                #7  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #8  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44628:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb28136 __GI_ppoll (libc.so.6 + 0x128136)
                #3  0x000076d43e10a371 n/a (libglib-2.0.so.0 + 0x62371)
                #4  0x000076d43e10a5f7 g_main_loop_run (libglib-2.0.so.0 + 0x625f7)
                #5  0x000076d43dff01d2 n/a (libgio-2.0.so.0 + 0x1251d2)
                #6  0x000076d43e13f479 n/a (libglib-2.0.so.0 + 0x97479)
                #7  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #8  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44694:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb27c0e __GI___poll (libc.so.6 + 0x127c0e)
                #3  0x000076d42ecd4316 _ZN15vscode_keyboard21ListenToWaylandEventsEPNS_24NotificationCallbackDataE (keymapping.node + 0x15316)
                #4  0x000076d42ecd03a9 _ZN15vscode_keyboardL21ListenToWaylandThreadEPv (keymapping.node + 0x113a9)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44864:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44635:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac17fd n/a (code + 0x4ae27fd)
                #7  0x00005f4dabac176f n/a (code + 0x4ae276f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44618:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa30c7 __pthread_cond_wait_common (libc.so.6 + 0xa30c7)
                #4  0x00005f4daa2ed225 n/a (code + 0x330e225)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44865:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44634:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac17fd n/a (code + 0x4ae27fd)
                #7  0x00005f4dabac176f n/a (code + 0x4ae276f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44867:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f17f26 n/a (os_proxy_resolver.node + 0x317f26)
                #2  0x000076d390f19566 n/a (os_proxy_resolver.node + 0x319566)
                #3  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #4  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #5  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #6  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #7  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #8  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44625:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d43e1360ab g_cond_wait (libglib-2.0.so.0 + 0x8e0ab)
                #2  0x000076d43e0d0f6c n/a (libglib-2.0.so.0 + 0x28f6c)
                #3  0x000076d43e13f914 n/a (libglib-2.0.so.0 + 0x97914)
                #4  0x000076d43e13f479 n/a (libglib-2.0.so.0 + 0x97479)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44675:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb378b5 epoll_wait (libc.so.6 + 0x1378b5)
                #3  0x00005f4daa4c8523 n/a (code + 0x34e9523)
                #4  0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #5  0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #6  0x00005f4dabdf4e88 n/a (code + 0x4e15e88)
                #7  0x00005f4dababf53d n/a (code + 0x4ae053d)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44872:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb2816e __GI___libc_read (libc.so.6 + 0x12816e)
                #3  0x000076d390d69099 n/a (os_proxy_resolver.node + 0x169099)
                #4  0x000076d390d772f7 n/a (os_proxy_resolver.node + 0x1772f7)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44632:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac17fd n/a (code + 0x4ae27fd)
                #7  0x00005f4dabac176f n/a (code + 0x4ae276f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44868:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44606:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb378b5 epoll_wait (libc.so.6 + 0x1378b5)
                #3  0x00005f4daa4c8523 n/a (code + 0x34e9523)
                #4  0x00005f4dabdf5dd2 n/a (code + 0x4e16dd2)
                #5  0x00005f4dabdf4fc1 n/a (code + 0x4e15fc1)
                #6  0x00005f4dabdf4e88 n/a (code + 0x4e15e88)
                #7  0x00005f4dac452ed7 n/a (code + 0x5473ed7)
                #8  0x00005f4dababf53d n/a (code + 0x4ae053d)
                #9  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #10 0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #11 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44630:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa039c __internal_syscall_cancel (libc.so.6 + 0xa039c)
                #2  0x000076d43cb2816e __GI___libc_read (libc.so.6 + 0x12816e)
                #3  0x00005f4dad2e4eb2 n/a (code + 0x6305eb2)
                #4  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #5  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #6  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44636:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caa3382 __pthread_cond_wait_common (libc.so.6 + 0xa3382)
                #4  0x00005f4daa9a7ccc n/a (code + 0x39c8ccc)
                #5  0x00005f4daa4c49f2 n/a (code + 0x34e59f2)
                #6  0x00005f4dabac168d n/a (code + 0x4ae268d)
                #7  0x00005f4dabac179f n/a (code + 0x4ae279f)
                #8  0x00005f4dababdd5f n/a (code + 0x4aded5f)
                #9  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #10 0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44639:
                #0  0x000076d43caac802 __syscall_cancel_arch (libc.so.6 + 0xac802)
                #1  0x000076d43caa030c __internal_syscall_cancel (libc.so.6 + 0xa030c)
                #2  0x000076d43caa06e7 __futex_abstimed_wait_common64 (libc.so.6 + 0xa06e7)
                #3  0x000076d43caac708 __new_sem_wait_slow64 (libc.so.6 + 0xac708)
                #4  0x00005f4daa2ecf7b uv_sem_wait (code + 0x330df7b)
                #5  0x00005f4daa9ab988 n/a (code + 0x39cc988)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44866:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44869:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                
                Stack trace of thread 44870:
                #0  0x000076d43cb34acd syscall (libc.so.6 + 0x134acd)
                #1  0x000076d390f19894 n/a (os_proxy_resolver.node + 0x319894)
                #2  0x000076d390f244b3 n/a (os_proxy_resolver.node + 0x3244b3)
                #3  0x000076d390f13e90 n/a (os_proxy_resolver.node + 0x313e90)
                #4  0x000076d390f1c40e n/a (os_proxy_resolver.node + 0x31c40e)
                #5  0x000076d390f1204b n/a (os_proxy_resolver.node + 0x31204b)
                #6  0x000076d43caa3dfa start_thread (libc.so.6 + 0xa3dfa)
                #7  0x000076d43cb375cc __clone3 (libc.so.6 + 0x1375cc)
                ELF object binary architecture: AMD x86-64
```

</code>
</details>

由报错可以知道VS Code进程因收到SIGABRT（信号6）而被强制中止，根本原因是它在启动或运行过程中，通过D-Bus进行的一次同步通信调用卡住了，最终触发了中止。

相信眼力见好的人已经看出来了，是这几帧导致的

```bash
#2  0x000076d43cb27c0e __GI___poll (libc.so.6 + 0x127c0e)
#3  0x000076d43dbc35f5 n/a (libdbus-1.so.3 + 0x325f5)
#4  0x000076d43dba5f43 n/a (libdbus-1.so.3 + 0x14f43)
#5  0x000076d43dbbc0c0 dbus_pending_call_block (libdbus-1.so.3 + 0x2b0c0)
#6  0x000076d43dba7d0e dbus_connection_send_with_reply_and_block (libdbus-1.so.3 + 0x16d0e)
#7  0x00005f4db0eefa4f n/a (code + 0x9f10a4f)
```

其中`dbus_connection_send_with_reply_and_block`表明「发送后阻塞等待回复」，说明进程正卡在等 D-Bus 服务端回应

而`#7  0x00005f4db0eefa4f n/a (code + 0x9f10a4f)`一句说明是VS Code主动发起的这次 D-Bus 调用。

查询资料，最有可能的情况是最可能的情况是VS Code试图通过D-Bus调用系统的密码存储服务（如KWallet），但该服务未能及时响应。

> 来自AI：一个高度相似的已知问题记录显示，当 KDE 的 KWallet 被禁用或未正常运行时，VS Code 启动时会卡在 `org.kde.KWallet.isEnabled` 这个 D-Bus 调用上，**每次调用都会等待约 25 秒**，日志中会出现 `Bus::SendWithReplyAndBlock took 25024ms` 的警告，最终因超时导致界面冻结或崩溃。



我首先是重新加上参数启动，这串参数的意义是让VS Code不要使用KWallet，而是使用更基础的密码存储方式。

```bash
code --password-store=basic
```

果然，我执行完这一串命令问题立刻消失，最终问题所在确定。

现在就是要将这个参数持久化：

打开 VS Code。按下 Ctrl+Shift+P（或 Cmd+Shift+P）打开命令面板。输入并选择`Preferences: Configure Runtime Arguments`。

这会在编辑器中打开一个名为 argv.json 的文件。

在文件中添加以下内容

```json
{
  "password-store": "basic"
}
```

这样，无论你是从图标、终端还是其他任何方式启动，该参数都会生效。

最后保存重启VSCode。大功告成，又可以开心的写东西了