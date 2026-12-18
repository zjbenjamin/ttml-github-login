<!-- GitHub About 建议：TTML 修改的 GitHub 设备码登录转发代理（Netlify Functions），只转发 device/code 与 oauth/access_token，不存储任何数据。 -->
![ttml-github-login](assets/banner.svg)

# ttml-github-login

> `// TTML 修改的 GitHub 设备码登录转发代理，只转发两个端点，不存储任何数据。`

这是 [TTML 修改](https://zjbenjamin.github.io/ttml-xiu-gai/) 一键贡献歌词时用的 GitHub 登录转发代理。浏览器直连 GitHub 设备码接口会碰到 CORS，所以中间加了这一层转发：前端请求先到这里，再由这里转发给 GitHub。

```console
$ proxy.forward("device/code", "oauth/access_token")
// 只转发这两个端点，其余请求一律不处理
```

## 转发范围

| 端点 | 用途 |
| --- | --- |
| `device/code` | 申请设备码，前端拿去引导用户在 GitHub 授权 |
| `oauth/access_token` | 用户授权后，凭设备码换取访问令牌 |

## 数据说明

- **不存储任何数据**：只做转发，不保存请求与响应内容。

## 部署

部署在 [Netlify](https://www.netlify.com/) 上，使用 Netlify Functions：

```console
$ ls netlify/functions
access-token.mjs  device-code.mjs
$ cat netlify.toml
[build]
  publish = "."
  functions = "netlify/functions"
```

## 相关链接

- TTML 修改（在线工具）：<https://zjbenjamin.github.io/ttml-xiu-gai/>
- TTML 修改（仓库）：<https://github.com/zjbenjamin/ttml-xiu-gai>

```console
$ echo "// 登录只是为了贡献歌词，代理本身不保存任何东西"
```
