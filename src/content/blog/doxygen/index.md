---
title: "doxygen使用教程"
date: 2026-06-04
---

## doxygen介绍

**Doxygen** 是一个广泛使用的开源文档生成工具，由 Dimitri van Heesch 开发。它能够从**带注释的源代码**中自动生成高质量的 API 参考文档，同时支持内嵌markdown说明文档，是 C/C++ 项目中最主流的代码文档化方案。目前doxygen项目仍处于积极维护状态。

![Doxygen输出](./images/1.png)

官网:<https://www.doxygen.nl/>  
仓库:<https://github.com/doxygen/doxygen>  
中文文档:<https://doxygen.cn/manual>

doxygen的核心优势在于：

- **多格式输出**：支持生成 HTML、CHM（Windows 帮助文件）、LaTeX（可转 PDF）、RTF、XML、Man 手册等多种格式。
- **多语言支持**：原生支持 C/C++、Java、Python、C#、PHP、Fortran 等语言，对 C 语言有专门的输出优化（`OPTIMIZE_OUTPUT_FOR_C`）。
- **图表可视化**：结合 Graphviz 的 `dot` 工具，可自动生成函数调用图、被调用图、类继承图、include 依赖图等。
- **模块化组织**：通过 `@defgroup` / `@ingroup` 标记可将散落的函数按功能模块分组，生成结构清晰的模块文档。
- **交叉引用**：自动生成函数、变量、结构体之间的超链接，方便在文档中跳转查阅。

## doxygen安装

参考: <https://doxygen.cn/manual/install.html>

### 使用winget安装

`winget`是windows的官方包管理器,可以自动安装和管理软件。先将winget更换为中科大源。更换过winget源，或者网络没问题的可以跳过这一步。在管理员终端中：

```bash
winget source remove winget
winget source add winget https://mirrors.ustc.edu.cn/winget-source --trust-level trusted
```

然后安装doxygen：

```bash
winget install DimitriVanHeesch.Doxygen
```

### 官网下载安装

进入doxygen官网<https://www.doxygen.nl/download.html>，下载对应版本的Installer安装即可。安装后在终端输入`doxygen`，如有版本号和提示输出则安装成功。

## html help workshop安装

(如果不需要或暂时不需要生成chm格式的文档，跳过)

为了能够使用doxygen生成`.chm`文件，需要使用html help workshop中的编译器`hhc.exe`。
在<https://www.helpandmanual.com/downloads_mscomp.html>下载html help workshop 1.3安装文件`htmlhelp.exe`，并安装。
安装后,将`hhc.exe`所在目录添加到PATH中即可。

## 编写doxygen注释

参考: <https://doxygen.cn/manual/docblocks.html>

<b><font color=red>对于一个已经配置好doxygen的项目，只需要遵循doxygen注释规范编写注释即可。需要时，使用`doxygen Doxyfile`生成文档。</font></b>

### doxygen注释规范

doxygen 通过识别源代码中的**结构化注释**来生成文档。doxygen注释本身在源代码中也具有良好的自描述性，注释必须放在要文档化的实体（函数、类、变量、文件等）**之前**或**紧邻其后**。

doxygen 支持多种注释块风格，常用如下：

- JavaDoc 风格（推荐，最常用）

```c
/**
 * 简短描述
 *
 * 详细描述，可以跨越多行。
 * @param arg1 参数1说明
 * @return 返回值说明
 */
int foo(int arg1);
```

- Qt 风格

```c
/*!
 * 简短描述
 *
 * 详细描述。
 * \param arg1 参数1说明
 * \return 返回值说明
 */
int foo(int arg1);
```

- 单行风格（/// 或 //!）

```c
/// 单行简短描述
int bar;

//! 也可以使用这种方式
int baz;
```

- 行尾注释

```c
int speed; /**< 速度变量，单位 km/h */
int count; ///< 计数变量
```

### 常用注释标记

| 标记 | 说明 | 示例 |
| --- | --- | --- |
| `@brief` / `\brief` | 简短描述 | `@brief 初始化GPIO` |
| `@param` / `\param` | 函数参数说明 | `@param[in] ch 通道号` |
| `@return` / `\return` | 返回值说明 | `@return 成功返回0，失败返回-1` |
| `@retval` / `\retval` | 返回值说明 | `@retval int` |
| `@note` / `\note` | 注意事项 | `@note 该函数不可重入` |
| `@warning` / `\warning` | 警告信息 | `@warning 调用前需先初始化` |
| `@see` / `\see` | 参见 | `@see init_gpio()` |
| `@todo` / `\todo` | 待办事项 | `@todo 添加错误处理` |
| `@file` / `\file` | 文件级注释 | `@file main.c` |
| `@author` / `\author` | 作者 | `@author yourname` |
| `@date` / `\date` | 日期 | `@date 2026-06-04` |
| `@version` / `\version` | 版本号 | `@version 1.0.0` |
| `@defgroup` / `\defgroup` | 定义模块组 | `@defgroup GPIO GPIO驱动模块` |
| `@ingroup` / `\ingroup` | 归属模块组 | `@ingroup GPIO` |
| `@code` / `\endcode` | 代码块 | `` @code ... @endcode `` |

Table: 常用注释标记

### doxygen注释生成器

手动编写 doxygen 注释比较繁琐，推荐使用 IDE 扩展自动生成注释模板。

#### VSCode: doxdocgen

在 VSCode 扩展商店搜索 **Doxygen Documentation Generator**，并安装。安装后，在函数或类上方输入 `/**` 然后按 **Enter**，即可自动生成包含 `@brief`、`@param`、`@return` 的注释模板。

通过自定义扩展，可以生成不同的模板。推荐配置 (`settings.json`)：

```json
{
    "doxdocgen.generic.commandSuggestion": "@",
    "doxdocgen.generic.useGitUserName": true,
    "doxdocgen.generic.useGitUserEmail": true,
    "doxdocgen.file.fileOrder": ["brief", "author", "date", "version"],
    "doxdocgen.file.copyrightTag": [],
    "doxdocgen.generic.paramTemplate": "@param[in] {param} ",
    "doxdocgen.generic.returnTemplate": "@return ",
}
```

#### Visual Studio: GhostDoc

在 Visual Studio 扩展中搜索 **GhostDoc** ，并安装。安装后在方法或类上方输入`///`或按快捷键 **Ctrl+Shift+D**，即可自动生成注释。GhostDoc会为C/C++代码生成doxygen注释(`/** */`)，为C#代码生成C#官方风格的 XML 注释(`/// <summary>`)。

## 生成doxygen文档

### 添加markdown文档

参考: <https://doxygen.cn/manual/markdown.html>

doxygen支持markdown。可以把markdown文件`*.md`添加到Doxyfile的`INPUT`中，使得该markdown文档作为一个附加文档被嵌入所生成的doxygen文档中。

可以利用这一功能，使用markdown编写项目的补充/额外内容。一个显著的好处是，额外的markdown文件独立于代码和注释，自己也能作为单独的文档独立发布，或者被pandoc等转换器编译成html/latex/pdf再发布。

### 生成

参考: <https://doxygen.cn/manual/output.html>

使用`doxygen Doxyfile`即可根据当前项目的Doxyfile，在Doxyfile中规定的`OUTPUT_DIRECTORY`生成对应的文档。

doxygen默认生成html/css/js组成的网页文档，打开`OUTPUT_DIRECTORY`下的`doxygen/html/index.html`即可浏览。为了方便以单个文件共享文档，我们也可以生成chm文档和latex/pdf文档。

注: 开启生成chm文件的选项GENERATE_HTMLHELP和为html文档启用树形侧栏的选项GENERATE_TREEVIEW互相不兼容,这会导致开启生成chm文件时文档没有侧栏。

## 进阶：doxygen配置

参考: <https://doxygen.cn/manual/config.html>

对于一个已经配置好doxygen的项目，只需要遵循doxygen注释规范编写注释即可。需要时，使用`doxygen Doxyfile`生成文档。<b><font color=red>在此情况之外，如果你需要修改改变这些配置，你才需要参考下面的资料。</font></b>

Doxyfile 是 doxygen 的配置文件，存放了生成文档所需的所有设置参数。要修改Doxyfile，可以使用doxygen自带的Doxywizard工具，或者手动编辑修改Doxyfile。

### 创建Doxyfile

在项目根目录下打开终端，执行`doxygen -g Doxyfile`可新建一个完整的默认Doxygen文件；执行`doxygen -s -g Doxyfile`可新建一个只包含必要配置项的默认Doxygen文件。大部分时候使用只包含必要配置项的默认Doxygen文件就足够了：

```bash
doxygen -s -g Doxyfile
```

这会生成一个包含必要配置项（含注释说明）的默认 `Doxyfile`。该文件大约有 300+ 个设置项，但只需修改少数设置项。例如修改输出目录并设置中文支持：

```doxyfile
OUTPUT_DIRECTORY = docs/build/doxygen
ALLOW_UNICODE_NAMES = UTF-8
OUTPUT_LANGUAGE = Chinese
```

修改后，执行：

```bash
cd 项目根目录
doxygen Doxyfile
```

运行后，doxygen 会在指定目录生成文档，同时在终端输出处理进度和警告信息。若有解析错误或参数不匹配，会给出警告提示，可根据提示完善注释。

### 手动编辑Doxyfile

Doxyfile文件的格式和配置选项可参考<https://doxygen.cn/manual/config.html>。

### 使用Doxywizard编辑Doxyfile

Doxywizard是用于配置和运行 Doxygen 的图形用户界面前端。启动 Doxywizard 时，可以指定一个现有的配置文件作为参数，否则将使用默认设置作为起点。选择工作目录时，会自动寻找工作目录下的Doxyfile。

![Doxywizard界面](./images/2.png)

Doxywizard工具的使用说明可参考<https://doxygen.cn/manual/doxywizard_usage.html>。

## 进阶：doxygen自定义

### 1. Doxygen-Awesome 主题

Doxygen 默认生成的 HTML 风格较为陈旧。**Doxygen Awesome** 是一个现代、响应式的 doxygen HTML 主题，提供：

- 现代化的 UI 设计，扁平化风格
- 响应式布局，适配移动端
- 暗黑模式支持
- 更好的代码块渲染
- 可定制的配色方案

![Doxygen Awesome样式示例](./images/3.png)

GitHub 仓库：<https://github.com/jothepro/doxygen-awesome-css>

#### 安装 Doxygen Awesome

- **方法一：Git 克隆（推荐）**

```bash
cd 项目根目录
git submodule add https://github.com/jothepro/doxygen-awesome-css.git Docs/doxygen-awesome-css
```

- **方法二：手动下载**

从 GitHub Release 页面下载 `doxygen-awesome-css` 的压缩包，解压到项目目录，例如 `Docs/doxygen-awesome-css/`。

#### 配置 Doxyfile 使用自定义主题

在 `Doxyfile` 中添加或修改以下配置：

```ini
# 使用自定义 HTML 页眉/页脚/样式表（必须）
HTML_EXTRA_STYLESHEET  = Docs/doxygen-awesome-css/doxygen-awesome.css \
                         Docs/doxygen-awesome-css/doxygen-awesome-sidebar-only.css

# 可选：暗黑模式样式（用户可在页面切换）
HTML_EXTRA_STYLESHEET += Docs/doxygen-awesome-css/doxygen-awesome-sidebar-only-darkmode-toggle.css

# 覆盖默认的 header / footer / stylesheet（必须设为 YES）
HTML_EXTRA_FILES       = Docs/doxygen-awesome-css/doxygen-awesome-darkmode-toggle.js

# 禁用默认的树形视图（推荐，Awesome 有自己的侧边栏）
DISABLE_INDEX          = NO
GENERATE_TREEVIEW      = YES
FULL_SIDEBAR           = NO
```

#### 暗黑模式切换

在 `Doxyfile` 中添加 JS 文件以启用暗黑模式：

```ini
HTML_EXTRA_FILES       = Docs/doxygen-awesome-css/doxygen-awesome-darkmode-toggle.js
HTML_EXTRA_STYLESHEET += Docs/doxygen-awesome-css/doxygen-awesome-sidebar-only-darkmode-toggle.css
```

## 总结

Doxygen 是 C/C++ 项目文档化的标准工具，核心流程可归纳为三步：

1. **写注释**：在源代码中按 JavaDoc 风格（`/** ... */`）编写结构化注释，配合 IDE 插件（VSCode 的 doxdocgen / VS 的 GhostDoc）自动生成模板，高效且规范。
2. **写说明**：根据项目特性，添加额外markdown文档进行额外补充；
3. **生成文档**：创建并配置 `Doxyfile`，将源码和 Markdown 文件加入 `INPUT`，运行 `doxygen Doxyfile` 即可输出 HTML、CHM 或 LaTeX/PDF 文档。
