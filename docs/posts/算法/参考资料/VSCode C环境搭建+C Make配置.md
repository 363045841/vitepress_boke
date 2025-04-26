> 本文由 [简悦 SimpRead](http://ksria.com/simpread/) 转码， 原文地址 [blog.csdn.net](https://blog.csdn.net/weixin_48468423/article/details/118950592)

### 文章目录

*   [1. vsCode 配置 C/C++ 环境](#1_vsCodeCC_1)
*   *   [1. vsCode 下载和安装](#1_vsCode_3)
    *   *   [1. 下载 Microsoft vsCode](#1_Microsoft_vsCode_5)
        *   [2. 安装 vsCode](#2_vsCode_9)
        *   [3. 下载中文插件](#3__30)
    *   [2. MinGW 编译器下载和配置](#2_MinGW_44)
    *   *   [1. 下载 MinGW](#1_MinGW_46)
        *   [2. 下载后放到自己方便的目录，并复制文件里 bin 目录的路径（后面用得到）](#2_bin_60)
        *   [3. 在系统环境变量配置 path 变量](#3_path_69)
        *   [4. 检查是否配置成功](#4__114)
    *   [3. vsCode 配置 c/c++](#3_vsCodecc_131)
    *   *   [1. 下载 c/c++ 插件](#1_cc_133)
        *   [2. 配置](#2__142)
        *   [3. 测试是否成功](#3__262)
    *   [4. 常见问题](#4__283)
    *   [5. 最后](#5_289)
    * [6. 附加：CMake环境搭建 By363045841](#CMake环境搭建)

1. vsCode 配置 C/C++ 环境
=====================

1. vsCode 下载和安装
---------------

### 1. 下载 Microsoft vsCode

[vsCode 官网下载](https://code.visualstudio.com/)

### 2. 安装 vsCode

![](https://img-blog.csdnimg.cn/img_convert/47115f0b141d8ca8e6b8a8e819fd1feb.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/2d4d916c09416b9cdfcf4efb9b244154.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/b96712b38b9981ab1604a6af15158d98.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/6a9477329213c63c4903901a4974085b.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/578bbac7db7ffe617a774c04bd708dcb.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/9c96c7e239b15163188094a0cd7d7ea0.png#pic_center)

### 3. 下载中文插件

我这边已经下载过，刚卸载但是没有重启编译器，所以界面显示了中文

![](https://img-blog.csdnimg.cn/img_convert/22de05808169ab0c27c3c0595e8c4050.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/bdbbef87d4d29a0e3f3248c87c8375f0.png#pic_center)

2. [MinGW](https://so.csdn.net/so/search?q=MinGW&spm=1001.2101.3001.7020) 编译器下载和配置
----------------------------------------------------------------------------------

### 1. 下载 MinGW

[MingW 官网下载](https://sourceforge.net/projects/mingw-w64/files/mingw-w64/mingw-w64-release/)

*   在线安装——下载 MinGW-W64-install.exe（速度慢）
*   下载压缩包——×86_64-posix-sjlj（速度快）

![](https://img-blog.csdnimg.cn/img_convert/098ba46f59256da8b7cf7ac63e24aa8e.png#pic_center)

### 2. 下载后放到自己方便的目录，并复制文件里 bin 目录的路径（后面用得到）

![](https://img-blog.csdnimg.cn/img_convert/629c63a6ba192435991a39cd5a52abf6.png#pic_center)

### 3. 在系统环境变量配置 path 变量

*   可以 win+Q 直接搜索

![](https://img-blog.csdnimg.cn/img_convert/8a3615ce4a6cc68b4f638523e727c6bc.png#pic_center)

*   或者右键我的电脑——属性
    
    ![](https://img-blog.csdnimg.cn/img_convert/5c293c37b3f7430a3c85091dd1adc8bb.png#pic_center)
    
*   点击高级系统设置（这边是 [win11](https://so.csdn.net/so/search?q=win11&spm=1001.2101.3001.7020) 的界面）
    
    ![](https://img-blog.csdnimg.cn/img_convert/3041b24d4cb7bb9d0bb31b036e7ada45.png#pic_center)
    
*   点击环境变量
    
    ![](https://img-blog.csdnimg.cn/img_convert/8301d6203a6f0fa8e852428f4795a7b6.png#pic_center)
*   找到 Path——编辑
    
    ![](https://img-blog.csdnimg.cn/img_convert/d8cfffe7ead1d4a867f915500b7ded49.png#pic_center)
*   新建
    
    ![](https://img-blog.csdnimg.cn/img_convert/b89152157caf76372c90bc56e573435c.png#pic_center)
*   把下载的 MinGW 里的 bin 目录路径粘贴在这里，我的电脑是 F:\codeConfiguration\MinGW\bin
    
    完成后是这样
    
    ![](https://img-blog.csdnimg.cn/img_convert/d6cd5f942234c9986a2dd4f17c2c7018.png#pic_center)

### 4. 检查是否配置成功

1.  [打开 cmd](https://so.csdn.net/so/search?q=%E6%89%93%E5%BC%80cmd&spm=1001.2101.3001.7020)，
    
2.  进入 bin 目录
    
3.  输入 gcc -v 或 gcc -v 或 g++ -v
    

![](https://img-blog.csdnimg.cn/img_convert/4ac7598b816f1b0b473a72391dbbe9d2.png#pic_center)

4. 出现上述图片说明配置成功

3. vsCode 配置 c/c++
------------------

### 1. 下载 c/c++ 插件

![](https://img-blog.csdnimg.cn/img_convert/78cf43c490622aee95ddd4b5e5317eab.png#pic_center)

下载完成后重启 vsCode

### 2. 配置

1.  新建文件夹（用来放 vsCode 的项目）

![](https://img-blog.csdnimg.cn/img_convert/9ed5b3d831c63f948d9d0863944bfc63.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/083abcf3bfc67281c435859ece9ae84c.png#pic_center)

2.  在 vsCode 文件夹下创建一个`.vscode`文件夹并创建 3 个文件
    
    分别是 c_cpp_properties.json，launch.json，tasks.json
    
    可以直接复制三个 json 文件，**但是路径需要修改，备注的区域都需要，但其他位置都不要动**
    

![](https://img-blog.csdnimg.cn/img_convert/1f0328ae815a5cdc19fb719fd80a4c8c.png#pic_center)

![](https://img-blog.csdnimg.cn/img_convert/dc5a1f7c1a66f1725b19c14f5240c03d.png#pic_center)

1.  `c_cpp_properties.json`
    
    ```json
    {
        "configurations": [
            {
              "name": "Win32",
              "includePath": ["${workspaceFolder}/**"],
              "defines": ["_DEBUG", "UNICODE", "_UNICODE"],
              "windowsSdkVersion": "10.0.17763.0",
              "compilerPath": "F:\\codeConfiguration\\minGW\\bin\\g++.exe",   /*修改成自己bin目录下的g++.exe，这里的路径和电脑里复制的文件目录有一点不一样，这里是两个反斜杠\\*/
              "cStandard": "c11",
              "cppStandard": "c++17",
              "intelliSenseMode": "${default}"
            }
          ],
          "version": 4
    }
    
    
    ```
    
2.  `launch.json`
    

```json
{
    // 使用 IntelliSense 了解相关属性。 
    // 悬停以查看现有属性的描述。
    // 欲了解更多信息，请访问: https://go.microsoft.com/fwlink/?linkid=830387
    "version": "0.2.0",
    "configurations": [
        {
            "name": "g++.exe build and debug active file",
            "type": "cppdbg",
            "request": "launch",
            "program": "${fileDirname}\\${fileBasenameNoExtension}.exe",
            "args": [],
            "stopAtEntry": false,
            "cwd": "${workspaceFolder}",
            "environment": [],
            "externalConsole": true,
            "MIMode": "gdb",
            "miDebuggerPath": "F:\\codeConfiguration\\MinGW\\bin\\gdb.exe",		/*修改成自己bin目录下的gdb.exe，这里的路径和电脑里复制的文件目录有一点不一样，这里是两个反斜杠\\*/
            "setupCommands": [
                {
                    "description": "为 gdb 启用整齐打印",
                    "text": "-enable-pretty-printing",
                    "ignoreFailures": true
                }
            ],
            "preLaunchTask": "task g++"
        }
    ]
}

```

3.  `tasks.json`

```json
{
    // See https://go.microsoft.com/fwlink/?LinkId=733558 
    // for the documentation about the tasks.json format
    "version": "2.0.0",
    "tasks": [
        {
        "type": "shell",
        "label": "task g++",
        "command": "F:\\codeConfiguration\\MinGW\\bin\\g++.exe",	/*修改成自己bin目录下的g++.exe，这里的路径和电脑里复制的文件目录有一点不一样，这里是两个反斜杠\\*/
        "args": [
            "-g",
            "${file}",
            "-o",
            "${fileDirname}\\${fileBasenameNoExtension}.exe",
            "-I",
            "F:\\codeProject\\vsCode",      /*修改成自己放c/c++项目的文件夹，这里的路径和电脑里复制的文件目录有一点不一样，这里是两个反斜杠\\*/
            "-std=c++17"
        ],
        "options": {
            "cwd": "F:\\codeConfiguration\\MinGW\\bin"	/*修改成自己bin目录，这里的路径和电脑里复制的文件目录有一点不一样，这里是两个反斜杠\\*/
        },
        "problemMatcher":[
            "$gcc"
        ],
        "group": "build",
        
        }
    ]
}


```

### 3. 测试是否成功

1.  创建一个文件夹放项目，项目名可以为 helloWorld.cpp，然后按 F5 运行

```
#include <stdio.h>
#include <windows.h>
int main()
{
    printf("Hello World\n");
    system("pause");
    return 0;
}


```

2.  成功！！！
    
    ![](https://img-blog.csdnimg.cn/img_convert/d734a66a5b92e5c51db79b5e4525775e.png#pic_center)
    

4. 常见问题
-------

```
1. c语言程序窗口执行到scanf函数出现闪退
可在头文件加上#include<stdlib>，main函数里return上面加上system("pause");  可防止程序窗口闪退
2. c++直接加system("pause");

```

3.  一定要先创建一个. vscode 文件夹，记住前面有一个点，这个文件夹用来存放 3 个 json 配置文件，记住 3 个 json 文件要放进. vscode 里面！！！

5. 最后
-----
### CMake环境搭建
#### 安装MinGW（看上面）
#### CMake配置
1. 环境变量配置：把CMake/bin路径丢到Path中，powershell执行`cmake --version`检查环境变量配置状态
2. VSCode安装CMake，CMake
- CMake：CMake通过读取CMakeLists.txt文件中的指令来生成相应的项目文件。这些指令可以包括如何编译源代码、如何制作程序库、如何产生适配器（wrapper），以及如何以任意顺序构建执行文件等。
#### Code Runner插件安装
不安装的话：
- 编译命令 gcc main.c
- 执行 ./a.exe
#### .vscode四个.json配置（不废话）
#### 单文件调试（不废话）
#### 多文件项目编译
- gcc命令
1. 终端执行gcc .\\src\\test1.c .\\test2.c(两个待编译) -o result(输出名称) -I .\\include(搜索目录)<font color="#c00000">?</font>

- CMake编译（依赖CMakeLists.txt）

##### CMake参数配置
1. CMakeLists.txt参数
	1. project() 项目名称
	2. aux_source_directory() 搜索目录
	3. add_executable 生成编译文件
	4. include_directories() 声明头文件搜索目录
	```json
	project(SanZiQi)
	aux_source_directory(. SRC_MAIN)
	aux_source_directory(src SRC_NEXT)
	add_executable(name ${SRC_MAIN} ${SRC_NEXT})
	include_directories(include)
	```
1. Ctrl+Shift+P打开命令面板，执行CMake Configure完成CMake配置（指定gcc编译器），生成项目Build文件夹
2. 终端进入build文件夹，执行`cmake ..`(用于指定CMake配置文件所在的目录。在这个命令中，'./'表示当前目录，'..'表示上一级目录。因此，'cmake ..'命令告诉CMake到上一级目录中查找CMakeLists.txt文件，并根据该文件中的描述来构建项目。这样做的目的是为了方便在不同的工作目录中执行CMake命令，而不需要每次都切换到包含CMakeLists.txt文件的目录。)

##### CMake构建项目
1. cd到build目录下，执行mingw32-make.exe命令，生成exe文件，输出路径默认在build文件夹下，也可以通过`set(CMAKE_RUNTIME_OUTPUT_DIRECTORY${CMAKE_CURRENT_SOURCE_DIR}/out)`参数修改输出目录到out下
2. 执行./name.exe
##### CMake调试项目

