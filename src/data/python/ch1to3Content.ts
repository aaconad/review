import type { MathChapterBundle } from '../../types/learning'

export type PythonChapterContent = Omit<MathChapterBundle, 'problems'>

// ============================================================================
// 第 1 章：Python 语法基石与内存模型
// ============================================================================
export const PY_CH1_CONTENT: PythonChapterContent = {
  id: 1,
  code: '第 1 章',
  title: 'Python 语法基石与内存模型',
  subtitle: '变量引用与可变对象、运算符与切片、流程控制陷阱、推导式与异常处理',
  keyFormula:
    'a = (a \\mathbin{//} b) \\cdot b + (a \\bmod b), \\qquad \\text{len}(s[i:j:k]) = \\max\\!\\left(0, \\left\\lceil \\frac{j - i}{k} \\right\\rceil\\right)',
  sections: [
    { code: '全部', title: '全部 4 节' },
    { code: '1.1', title: '变量引用与可变对象' },
    { code: '1.2', title: '运算符与切片' },
    { code: '1.3', title: '流程控制与循环陷阱' },
    { code: '1.4', title: '推导式与异常处理' },
  ],
  knowledge: [
    {
      id: 'py-k-1-1',
      section: '1.1',
      sectionTitle: '变量引用与可变对象',
      title: '对象引用模型、可变与不可变对象及 `==` 与 `is`',
      tag: '核心定义',
      summary:
        'Python 中“一切皆对象”，变量名本质上是指向堆内存中对象的**引用（标签）**，而非装数据的盒子。不可变对象（`int`, `float`, `bool`, `str`, `tuple`, `frozenset`）一旦创建其值不可原地修改；可变对象（`list`, `dict`, `set`）支持原地修改而保持 `id()` 不变。`==` 比较值是否相等，`is` 比较对象身份（即 `id(a) == id(b)`）。',
      formula:
        '\\text{is}: \\text{id}(a) = \\text{id}(b) \\implies O(1) \\text{ 地址比较}, \\qquad ==: a.\\text{\\_\\_eq\\_\\_}(b) \\text{ 值相等比较}',
      intuition:
        '把对象想象成气球，变量名是系在气球上的便利贴：`b = a` 只是把另一张便利贴贴到同一个气球上。对列表执行 `a.append(4)` 是往气球里充气，`b` 也会同步变化；而 `a = a + [4]` 则是买了一个新气球再贴上 `a`。',
      pitfall:
        'CPython 对小整数区间 $[-5, 256]$ 和部分短标识符字符串有缓存（驻留）机制，因此 `256 is 256` 常为 `True`，但大整数或运行期拼接的字符串绝不能用 `is` 判等！判断单例对象（如 `x is None`）才应使用 `is`。',
    },
    {
      id: 'py-k-1-2',
      section: '1.1',
      sectionTitle: '变量引用与可变对象',
      title: '浅拷贝、深拷贝与 `[[0]*n]*m` 共享行陷阱',
      tag: '高频考点',
      summary:
        '直接赋值 `b = a` 不创建新对象；浅拷贝（`a.copy()`、`a[:]`、`list(a)`、`copy.copy(a)`）仅新建最外层容器，内部嵌套的子对象仍共享引用；深拷贝（`copy.deepcopy(a)`）递归复制所有层级，时空复杂度均为 $O(N)$（$N$ 为总对象节点数）。',
      formula:
        '\\text{Shallow Copy}: O(m) \\text{ 复制外层引用}, \\qquad \\text{Deep Copy}: O\\!\\left(\\sum_{k} |\\text{node}_k|\\right)',
      intuition:
        '浅拷贝像“复制了一份桌面快捷方式文件夹”：文件夹是新的，但里面指向的子文件夹还是原来的。用 `grid = [[0] * 3] * 2` 创建二维矩阵时，外层乘 $2$ 只是把同一个 `[0, 0, 0]` 快捷方式贴了两遍，改 `grid[0][0] = 1` 会让所有行一起变！',
      pitfall:
        '创建 $m \\times n$ 独立二维数组必须使用列表推导式 `[[0] * n for _ in range(m)]`；另外对嵌套了 `list` 的元组（如 `t = ([1], 2)`），虽不能重绑 `t[0]`，但 `t[0].append(9)` 仍会合法修改其内部列表！',
    },
    {
      id: 'py-k-1-3',
      section: '1.2',
      sectionTitle: '运算符与切片',
      title: '整除取模恒等式、链式比较与逻辑短路求值',
      tag: '重要公式',
      summary:
        'Python 中 `/` 始终返回 `float`，`//` 为**向下取整（Floor Division）**，余数 `%` 始终与除数 $b$ 同号。逻辑运算符 `and` / `or` 并不只返回布尔值，而是**短路返回决定表达式真假的那个操作数本身**。比较运算符支持链式写法 `a < b < c`，等价于 `(a < b) and (b < c)` 且 `b` 只求值一次。',
      formula:
        'a \\mathbin{//} b = \\left\\lfloor \\frac{a}{b} \\right\\rfloor, \\qquad a \\bmod b = a - b \\left\\lfloor \\frac{a}{b} \\right\\rfloor \\;\\;(\\text{与 } b \\text{ 同号})',
      intuition:
        '记住数轴方向：$-7 \\mathbin{//} 3$ 是把 $-2.333\\dots$ 往数轴左边（负无穷）推到 $-3$，因此 $-7 \\bmod 3 = -7 - 3\\times(-3) = 2$。而 `or` 像“找第一个真值备胎”，`and` 像“找第一个假值拦路虎”。',
      pitfall:
        'C/Java 中 `-7 % 3 == -1`，但在 Python 中 `-7 // 3 == -3` 且 `-7 % 3 == 2`！此外注意运算符优先级：`not` > `and` > `or`，且 `**` 是右结合的（`2 ** 3 ** 2` 等于 $2^{(3^2)} = 512$，而非 $64$）。',
    },
    {
      id: 'py-k-1-4',
      section: '1.2',
      sectionTitle: '运算符与切片',
      title: '序列切片 `s[start:stop:step]` 的坐标规则与复杂度',
      tag: '高频考点',
      summary:
        '序列切片采用左闭右开区间 $[\\text{start}, \\text{stop})$，步长 `step` 决定遍历方向：$k > 0$ 从左向右，默认 `start=0, stop=n`；$k < 0$ 从右向左，默认 `start=n-1, stop=-1`（语义上到头）。单次切片会构造长度为 $L$ 的新对象，时间与空间复杂度均为 $O(L)$。',
      formula:
        'i_{\\text{neg}} \\equiv n + i \\;(-n \\le i < 0), \\qquad T_{\\text{slice}} = O(L), \\quad L = \\text{len}(\\text{result})',
      intuition:
        '正步长想象成顺时针走，必须满足规范化后的起点在终点左侧；负步长想象成倒车走，必须起点在终点右侧，否则返回空序列而绝不报错（即使下标越界也自动截断到边界）。',
      pitfall:
        '经典期末陷阱：`s[1:4:-1]` 返回空序列（因为从索引 $1$ 倒着走永远到不了索引 $4$）；`s[4:1:-1]` 才包含索引 $4, 3, 2$！另外对列表做切片赋值 `a[1:3] = [9]` 可改变原列表长度，且右侧必须是可迭代对象。',
    },
    {
      id: 'py-k-1-5',
      section: '1.3',
      sectionTitle: '流程控制与循环陷阱',
      title: '`for-else` / `while-else` 语义与迭代中修改容器陷阱',
      tag: '核心定理',
      summary:
        'Python 循环独有的 `else` 子句仅在循环**正常耗尽（未被 `break` 中断）**时执行；若通过 `break` 跳出，则跳过 `else`。在 `for x in lst:` 遍历期间原地 `remove()` 或 `pop()` 会导致底层索引前移，进而跳过紧邻的下一个元素。',
      formula:
        '\\text{else 执行} \\iff \\neg(\\text{触发 break}) \\land \\neg(\\text{抛出未捕获异常})',
      intuition:
        '把 `for ... else` 里的 `else` 读作“如果没有被 `break` 打断（no-break）”，特别适合素数判定或查找目标：找到就 `break`，一直没找到就自然落入 `else` 宣布“未找到”！',
      pitfall:
        '绝对不要在 `for x in nums:` 中直接 `nums.remove(x)`！例如删除 `[2, 2, 3]` 中所有 `2` 时，删掉第 $0$ 个 `2` 后第二个 `2` 左移到索引 $0$，循环下一步直接读索引 $1$（即 `3`），漏删了一个 `2`。正确做法是遍历副本 `nums[:]` 或用列表推导式重建。',
    },
    {
      id: 'py-k-1-6',
      section: '1.4',
      sectionTitle: '推导式与异常处理',
      title: '四大推导式、生成器惰性求值与 `try-except-else-finally`',
      tag: '核心定义',
      summary:
        '列表/集合/字典推导式一次性在内存中物化所有元素，空间为 $O(n)$；圆括号 `(expr for x in it)` 创建的是**生成器对象（Generator）**而非元组，按需通过 `next()` 逐个产出，额外空间仅 $O(1)$。异常处理中，`else` 仅在 `try` 无异常时运行，`finally` 无论是否异常甚至遇到 `return` 都必定执行。',
      formula:
        '\\text{List Comp 空间} = O(n), \\qquad \\text{Generator 空间} = O(1) \\;(\\text{惰性按需计算})',
      intuition:
        '列表推导式像把 $100$ 万份外卖一次性全炒好堆满桌子；生成器像现点现炒的厨师，吃一口炒一口，而且一旦遍历完就像一次性电池不能回头重放。',
      pitfall:
        '异常捕获必须“先子类、后父类”（如 `ZeroDivisionError` 写在 `Exception` 前），否则子类分支永远不可达。更隐蔽的陷阱：若 `finally` 块中也写了 `return`，它会**强行覆盖** `try` 或 `except` 中原本要返回的值！',
    },
  ],
  techniques: [
    {
      id: 'py-tech-1-1',
      badge: '必杀技 01',
      title: '内存引用图追踪法（秒杀浅深拷贝与可变对象输出题）',
      scenario: '期末程序读结果题中出现嵌套列表、切片拷贝、`+=` 与 `+` 混用、二维数组 `*` 初始化等场景。',
      steps: [
        '在草稿纸左侧列“变量名表”，右侧画“堆内存对象框”（标出每个 `list`/`dict` 的独立编号 `#1, #2`）。',
        '区分“重新绑定”（`a = a + [x]` 产生新框并改箭头）与“原地修改”（`a += [x]`、`a.append(x)`、`a[0] = v` 直接改原框内容）。',
        '遇到 `copy()` / `[:]` 只新建最外层框，内层元素的箭头照抄指向旧框；遇到 `deepcopy()` 才把所有内层框全部克隆一遍。',
      ],
      keyFormula:
        'a \\mathrel{+}= b \\iff a.\\text{\\_\\_iadd\\_\\_}(b) \\;(\\text{list 原地修改}), \\qquad a = a + b \\;(\\text{新建对象})',
      exampleTitle: '【经典读程序题】分析浅拷贝与 `+=` 对嵌套列表的影响',
      exampleSteps: [
        '给出如下期末高频代码：\n```python\nimport copy\na = [1, [2, 3]]\nb = a[:]               # 浅拷贝：外层新框，内层 [2, 3] 共享\nc = copy.deepcopy(a)   # 深拷贝：内外层完全独立\na[0] = 99\na[1] += [4]            # list 的 += 是原地修改！\nprint(b, c)\n```',
        '逐行画箭头：`a[0] = 99` 只改了 `a` 外层第 $0$ 格指向 `99`，`b[0]` 仍指向 `1`；而 `a[1] += [4]` 原地修改了共享子列表 `[2, 3]` 变为 `[2, 3, 4]`。',
        '因此 `b` 输出 `[1, [2, 3, 4]]`，而完全隔离的 `c` 保持 `[1, [2, 3]]`。',
      ],
      warning: '特别注意元组里的 `t = ([1],); t[0] += [2]`：虽然会抛出 `TypeError`（元组不支持元素赋值），但列表原地修改其实已经先执行成功了！',
    },
    {
      id: 'py-tech-1-2',
      badge: '必杀技 02',
      title: '切片坐标归一化与负步长换算术',
      scenario: '读程序题中出现带负索引、省略端点、负步长（如 `s[-2:1:-2]` 或 `s[::-1]`）的复杂切片求值。',
      steps: [
        '先标出序列长度 $n$，把所有负索引统一按 $i_{\\text{norm}} = i + n$ 转换为 $[0, n-1]$ 内的正下标。',
        '根据步长符号确定方向：`step > 0` 要求 `start < stop` 才能取到元素；`step < 0` 要求 `start > stop` 才能取到元素。',
        '从 `start` 出发每次加 `step`，只要严格未越过 `stop`（不含 `stop`）就收集对应字符或元素。',
      ],
      keyFormula:
        '\\text{indices} = \\{\\, s + t \\cdot k \\mid t = 0, 1, 2, \\dots,\\; (s + t\\cdot k - e)\\cdot \\operatorname{sgn}(k) < 0 \\,\\}',
      exampleTitle: '【高频演练】手算 `s = "ABCDEFG"` 上多种负步长切片结果',
      exampleSteps: [
        '标出下标：`A(0) B(1) C(2) D(3) E(4) F(5) G(6)`，长度 $n = 7$：\n```python\ns = "ABCDEFG"\nprint(s[-2:1:-2])   # -2 -> 5，步长 -2，序列 5, 3 -> "FD"\nprint(s[5:1:-1])    # 5, 4, 3, 2 -> "FEDC"\nprint(s[1:5:-1])    # 起点 1 < 终点 5 但步长负 -> ""\nprint(s[::-2])      # 默认 6 到头，6, 4, 2, 0 -> "GECA"\n```',
        '核对第一行：$-2 + 7 = 5$，终点为 $1$（不含），步长 $-2$，依次取索引 $5$ (`F`)、$3$ (`D`)，下一个 $1$ 撞上终点停止，得 `"FD"`。',
        '牢记 `s[::-1]` 是全反转，而 `s[k::-1]` 会包含下标 $0$，但 `s[k:0:-1]` **不包含**下标 $0$！',
      ],
      warning: '千万别把 `s[3:0:-1]` 当成取到下标 $0$：切片永远不包含 `stop`，要包含下标 $0$ 必须把 `stop` 留空写成 `s[3::-1]`！',
    },
    {
      id: 'py-tech-1-3',
      badge: '必杀技 03',
      title: '容器安全过滤与 `enumerate` / `zip` 优雅遍历模板',
      scenario: '需要按条件删除列表中元素、同时访问下标和值，或并行扫描两个序列统计匹配对。',
      steps: [
        '需要按条件过滤列表时，优先用列表推导式生成新列表；若题目要求原地修改（保持 `id(lst)` 不变），采用切片全覆盖 `lst[:] = [...]`。',
        '需要索引与元素同时使用时，用 `enumerate(seq, start=0)` 替代手写 `range(len(seq))`。',
        '并行遍历多序列用 `zip(a, b)`，注意其以**较短序列长度**为终止点。',
      ],
      keyFormula:
        '\\text{lst}[:] = [x \\text{ for } x \\in \\text{lst} \\text{ if } P(x)] \\implies T = O(n),\\; \\text{id}(\\text{lst}) \\text{ 不变}',
      exampleTitle: '【期末改错】原地删除列表中所有偶数并统计相邻逆序对',
      exampleSteps: [
        '正确写法示范：\n```python\nnums = [2, 4, 3, 6, 5, 1]\n# 1. 原地安全过滤（保持引用地址不变）\nnums[:] = [x for x in nums if x % 2 != 0]  # [3, 5, 1]\n\n# 2. 用 zip 优雅统计相邻元素前大于后的个数\ninv_adj = sum(1 for a, b in zip(nums, nums[1:]) if a > b)\nprint(nums, inv_adj)  # [3, 5, 1] 1\n```',
        '注意 `nums[:] = ...` 是对原列表对象内容整体替换，不会让外部持有 `nums` 引用的变量失效。',
        '利用生成器表达式配合 `sum(1 for ...)` 空间复杂度降至 $O(1)$，简洁且高效。',
      ],
      warning: '如果在 `for i in range(len(nums)):` 循环内部修改列表长度，不仅会漏元素，还极易直接触发 `IndexError: list index out of range`！',
    },
    {
      id: 'py-tech-1-4',
      badge: '必杀技 04',
      title: '`for-else` 与 `try-except-else-finally` 控制流排雷法',
      scenario: '判断含 `break`、`continue`、`raise`、`return` 和 `finally` 的综合控制流代码输出结果。',
      steps: [
        '画执行轨迹表：标注当前变量值、是否触发异常、是否遇到 `break` 或挂起 `return`。',
        '遇到 `try` 内有 `return expr` 时，先计算 `expr` 并暂存返回值，然后**必须先跳转执行 `finally`**。',
        '若 `finally` 内不含 `return` 或异常，即使 `finally` 修改了局部变量（如 `x += 1`），已暂存的不可变返回值也不会改变；若 `finally` 有 `return`，则直接覆盖原返回值！',
      ],
      keyFormula:
        '\\text{try 正常} \\to \\text{else} \\to \\text{finally}; \\qquad \\text{try 异常} \\to \\text{except} \\to \\text{finally}',
      exampleTitle: '【期末压轴陷阱】对比 `finally` 修改变量与 `finally` 直接 `return`',
      exampleSteps: [
        '对比下面两个极易写错的函数：\n```python\ndef f1():\n    x = 1\n    try:\n        return x      # 暂存返回值 1\n    finally:\n        x += 10       # 改的是局部变量 x，不影响已暂存的 1\n\ndef f2():\n    try:\n        return 1\n    finally:\n        return 2      # 直接覆盖原返回值！\n\nprint(f1(), f2())     # 输出: 1 2\n```',
        '`f1()` 返回 `1`，因为 `return x` 在进入 `finally` 之前已经把整数对象 `1` 压入返回槽；`x += 10` 只是把 `x` 重绑到 `11`。',
        '`f2()` 返回 `2`，因为 `finally` 中的 `return` 会彻底抛弃 `try` 中挂起的返回值（甚至吞掉未捕获的异常！）。',
      ],
      warning: '在工程与考试中切记：`finally` 中只应放资源清理代码，若出现 `return` 或 `break`，它会吞掉异常并覆盖之前的返回值！',
    },
  ],
  flashcards: [
    {
      id: 'py-fc-1-1',
      category: '内存模型',
      frontTitle: 'Python 中哪些内置类型不可变，哪些可变？',
      frontBody: '请快速列出常见内置类型的可变性，并说明这与字典 `key` 的关系。',
      backTitle: '不可变才可哈希（Hashable），才能作字典键',
      backBody: '不可变：`int`, `float`, `bool`, `str`, `tuple`（元素全不可变时）, `frozenset`；可变：`list`, `dict`, `set`。只有不可变且实现了 `__hash__` 的对象才能作为 `dict` 的键或 `set` 的元素。',
      mnemonic: '口诀：数串元冻不可变，列字集三剑客可变。',
    },
    {
      id: 'py-fc-1-2',
      category: '易错陷阱',
      frontTitle: '`a == b` 与 `a is b` 的本质区别？',
      frontBody: '为什么 `x = 1000; y = 1000` 在交互式环境下 `x is y` 可能是 `False`？',
      backTitle: '`==` 比值，`is` 比内存地址 `id()`',
      backBody: 'CPython 仅对 $[-5, 256]$ 的小整数进行全局缓存复用；超出该范围动态创建的整数可能是两个不同对象，故 `x == y` 为 `True` 但 `x is y` 为 `False`。',
      mnemonic: '口诀：判等用 `==`，判空用 `is None`，小整数缓存 $[-5, 256]$。',
    },
    {
      id: 'py-fc-1-3',
      category: '拷贝陷阱',
      frontTitle: '`a = [[0]*3]*2; a[0][0] = 1` 的结果是什么？',
      frontBody: '为什么不能用乘法构造二维零矩阵？正确写法是什么？',
      backTitle: '`[[1, 0, 0], [1, 0, 0]]`（两行指向同一列表！）',
      backBody: '列表乘法仅浅复制引用，`a[0] is a[1]` 为 `True`。正确写法是列表推导式 `[[0] * 3 for _ in range(2)]`，确保每一行独立分配内存。',
      mnemonic: '口诀：一维乘法没毛病，二维乘法全是坑，改用推导式建矩阵。',
    },
    {
      id: 'py-fc-1-4',
      category: '运算符',
      frontTitle: 'Python 中 `-7 // 3` 和 `-7 % 3` 的结果是？',
      frontBody: 'Python 的整除与取模遵循向零取整还是向负无穷取整？',
      backTitle: '`-7 // 3 == -3`，`-7 % 3 == 2`',
      backBody: 'Python 遵循向下取整（Floor Division）：$\\lfloor -\\frac{7}{3} \\rfloor = -3$，且始终满足 $a = (a \\mathbin{//} b)b + (a \\bmod b)$，余数与除数同号。',
      mnemonic: '口诀：Python 整除向左靠（负无穷），余数符号看除数。',
    },
    {
      id: 'py-fc-1-5',
      category: '逻辑短路',
      frontTitle: '`0 or [] or "hi" and 5` 的求值结果？',
      frontBody: '逻辑运算符 `and` 与 `or` 的返回值一定是 `bool` 吗？',
      backTitle: '返回 `5`（不是 `True`！）',
      backBody: '`and` 优先级高于 `or`，先算 `"hi" and 5` 得 `5`；再算 `0 or [] or 5`，前两者为假，最终返回第一个真值操作数 `5`。',
      mnemonic: '口诀：先 `not` 再 `and` 后 `or`；`and` 遇假停，`or` 遇真停，返回原值非布尔。',
    },
    {
      id: 'py-fc-1-6',
      category: '切片规则',
      frontTitle: '`s = "python"` 时，`s[1:4:-1]` 与 `s[4:1:-1]` 分别是？',
      frontBody: '负步长切片什么时候会返回空字符串？',
      backTitle: '`""` 与 `"oht"`',
      backBody: '当步长 $k < 0$ 时必须满足起点下标 $>$ 终点下标才有元素；`s[1:4:-1]` 方向矛盾得空串，`s[4:1:-1]` 依次取索引 $4, 3, 2$ 得 `"oht"`。',
      mnemonic: '口诀：正步长左到右，负步长右到左，方向拧巴给空壳，绝不报越界。',
    },
    {
      id: 'py-fc-1-7',
      category: '容器陷阱',
      frontTitle: '如何正确创建单元素元组和空集合？',
      frontBody: '`(1)` 和 `{}` 的实际类型分别是什么？',
      backTitle: '单元素元组 `(1,)`，空集合 `set()`',
      backBody: '`(1)` 只是带括号的 `int`，逗号才是元组的决定标志，必须写 `(1,)`；`{}` 表示空字典 `dict`，空集合必须调用 `set()`。',
      mnemonic: '口诀：单元组必加逗号，空集合只认 `set()`。',
    },
    {
      id: 'py-fc-1-8',
      category: '流程控制',
      frontTitle: '`for ... else:` 中的 `else` 何时执行？',
      frontBody: '如果循环一次都没执行（遍历空列表），`else` 会执行吗？',
      backTitle: '只要循环未因 `break` 中断就会执行（含空循环）',
      backBody: '`else` 与 `break` 配对而非与 `if` 配对：遍历空列表属于正常结束（未触发 `break`），因此 `else` 照常执行！',
      mnemonic: '口诀：`for-else` 就是“无 `break` 才走 `else`”。',
    },
    {
      id: 'py-fc-1-9',
      category: '推导式与生成器',
      frontTitle: '`[x*x for x in range(5)]` 与 `(x*x for x in range(5))` 区别？',
      frontBody: '圆括号推导式得到的是元组吗？可以重复遍历两次吗？',
      backTitle: '得到的是**生成器对象**，只能遍历一次！',
      backBody: 'Python 没有“元组推导式”！圆括号产生生成器，采用惰性求值占用 $O(1)$ 空间；一旦 `list(g)` 或 `for` 消耗完毕，再次遍历将为空。',
      mnemonic: '口诀：圆括号是生成器，省内存但一次性，二次遍历变空心。',
    },
    {
      id: 'py-fc-1-10',
      category: '异常处理',
      frontTitle: '`try / except / else / finally` 四块执行顺序？',
      frontBody: '如果 `try` 块中执行了 `return`，`else` 和 `finally` 谁会执行？',
      backTitle: '`else` 不执行，`finally` 必定执行！',
      backBody: '`try` 中 `return` 直接离开 `try` 块，跳过 `else`，但在函数真正返回前一定会执行 `finally`；仅当 `try` 无异常且未提前 `return` 时才执行 `else`。',
      mnemonic: '口诀：无错才进 `else`，生死必走 `finally`。',
    },
  ],
  quests: [
    {
      id: 'py-q-1-1',
      levelNumber: 1,
      title: '引用与切片基础关',
      subtitle: '不可变对象、运算符优先级与切片规则',
      difficulty: '入门',
      description: '夯实 Python 基础语法、整除取模公式和序列切片计算。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'py-q-1-1-1',
          prompt: '在 Python 3 中，表达式 `-9 // 4` 和 `-9 % 4` 的计算结果分别是：',
          options: ['`-2` 和 `-1`', '`-3` 和 `3`', '`-3` 和 `-1`', '`-2` 和 `3`'],
          correctIndex: 1,
          explanation:
            'Python 整除向负无穷取整：$\\lfloor -\\frac{9}{4} \\rfloor = -3$；由 $a = (a \\mathbin{//} b)b + (a \\bmod b)$ 得 $-9 - (-3)\\times 4 = 3$。',
          keyPoint: 'Python 整除与取模恒等式',
        },
        {
          id: 'py-q-1-1-2',
          prompt: '已知 `s = "Algorithm"`，表达式 `s[-2:2:-2]` 的值是：',
          options: ['`"hio"`', '`"htg"`', '`"hrl"`', '`""`'],
          correctIndex: 0,
          explanation:
            '`len(s) = 9`，索引为 `A(0) l(1) g(2) o(3) r(4) i(5) t(6) h(7) m(8)`。`-2` 对应 $7$，终点为 $2$（不含），步长 $-2$，依次取索引 $7$ (`h`)、$5$ (`i`)、$3$ (`o`)，得 `"hio"`。',
          keyPoint: '负步长切片换算',
        },
        {
          id: 'py-q-1-1-3',
          prompt: '下列哪一个对象**不能**作为 Python 字典（`dict`）的键？',
          options: ['`(1, "a", (2, 3))`', '`frozenset([1, 2])`', '`(1, [2, 3])`', '`True`'],
          correctIndex: 2,
          explanation:
            '字典的键必须可哈希（不可变）。元组 `(1, [2, 3])` 内部包含可变对象 `list`，因此不可哈希，作键会触发 `TypeError: unhashable type: \'list\'`。',
          keyPoint: '可哈希性与不可变对象',
        },
        {
          id: 'py-q-1-1-4',
          prompt: '表达式 `2 ** 3 ** 2` 与 `True + False + 3` 的结果分别是：',
          options: ['`64` 与 `4`', '`512` 与 `4`', '`512` 与报错', '`64` 与报错'],
          correctIndex: 1,
          explanation:
            '幂运算符 `**` 是右结合的，故 $2^{(3^2)} = 2^9 = 512$；`bool` 是 `int` 的子类，`True == 1, False == 0`，相加得 $4$。',
          keyPoint: '运算符结合性与布尔子类特性',
        },
      ],
    },
    {
      id: 'py-q-1-2',
      levelNumber: 2,
      title: '拷贝、短路与循环关',
      subtitle: '浅深拷贝、逻辑短路与 `for-else` 语义',
      difficulty: '进阶',
      description: '识别共享引用陷阱、逻辑短路返回值和循环控制流细节。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'py-q-1-2-1',
          prompt: '执行如下代码后的输出结果是：\n```python\na = [[1, 2]] * 3\na[0].append(3)\nprint(a)\n```',
          options: [
            '`[[1, 2, 3], [1, 2], [1, 2]]`',
            '`[[1, 2, 3], [1, 2, 3], [1, 2, 3]]`',
            '`[[1, 2], [1, 2], [1, 2, 3]]`',
            '抛出 `TypeError`',
          ],
          correctIndex: 1,
          explanation:
            '`[[1, 2]] * 3` 创建的三个元素指向堆中同一个列表对象，`a[0].append(3)` 原地修改后三个位置同步变为 `[1, 2, 3]`。',
          keyPoint: '二维列表乘法共享引用陷阱',
        },
        {
          id: 'py-q-1-2-2',
          prompt: '执行 `x = "" or 0 or [0] and "Python"` 后，`x` 的值为：',
          options: ['`True`', '`[0]`', '`"Python"`', '`0`'],
          correctIndex: 2,
          explanation:
            '`and` 优先级高于 `or`。非空列表 `[0]` 为真，故 `[0] and "Python"` 返回 `"Python"`；接着 `"" or 0 or "Python"` 短路返回 `"Python"`。',
          keyPoint: '逻辑运算符优先级与短路返回值',
        },
        {
          id: 'py-q-1-2-3',
          prompt: '执行如下代码后的输出结果是：\n```python\nres = []\nfor i in range(3):\n    if i == 5:\n        break\n    res.append(i)\nelse:\n    res.append(99)\nprint(res)\n```',
          options: ['`[0, 1, 2]`', '`[0, 1, 2, 99]`', '`[99]`', '语法错误'],
          correctIndex: 1,
          explanation:
            '循环中 `i == 5` 从未成立，因此从未触发 `break`。循环正常结束时执行 `else` 分支追加 `99`，结果为 `[0, 1, 2, 99]`。',
          keyPoint: '`for-else` 正常结束触发机制',
        },
        {
          id: 'py-q-1-2-4',
          prompt: '已知 `a = [1, 2, 3]`，`b = a`，执行 `a = a + [4]` 与 `b += [5]` 后，`a` 和 `b` 分别是：',
          options: [
            '`a=[1, 2, 3, 4, 5], b=[1, 2, 3, 4, 5]`',
            '`a=[1, 2, 3, 4], b=[1, 2, 3, 5]`',
            '`a=[1, 2, 3, 4], b=[1, 2, 3, 4, 5]`',
            '`a=[1, 2, 3, 5], b=[1, 2, 3, 5]`',
          ],
          correctIndex: 1,
          explanation:
            '`a = a + [4]` 创建了新列表 `[1, 2, 3, 4]` 并把 `a` 重新绑定过去；`b` 仍指向原列表 `[1, 2, 3]`，随后 `b += [5]` 原地追加 `5` 得 `[1, 2, 3, 5]`。',
          keyPoint: '`+` 新建对象与 `+=` 原地修改的区别',
        },
      ],
    },
    {
      id: 'py-q-1-3',
      levelNumber: 3,
      title: '内存与异常压轴 Boss 关',
      subtitle: '迭代删元素、生成器消耗与 `finally` 返回值覆盖',
      difficulty: 'Boss',
      description: '直面期末最易丢分的隐蔽陷阱，做到零失误读程序。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'py-q-1-3-1',
          prompt: '执行如下代码后的输出结果是：\n```python\nnums = [2, 2, 3, 2, 4]\nfor x in nums:\n    if x == 2:\n        nums.remove(x)\nprint(nums)\n```',
          options: ['`[3, 4]`', '`[3, 2, 4]`', '`[2, 3, 2, 4]`', '抛出 `IndexError`'],
          correctIndex: 1,
          explanation:
            '迭代器按内部下标依次前进：下标 $0$ 读到 `2` 并 `remove(2)` 删去首元素，列表变为 `[2, 3, 2, 4]`；下标 $1$ 读到 `3`（跳过了移到下标 $0$ 的第二个 `2`）；下标 $2$ 读到 `2` 并 `remove(2)` 删去最左侧的 `2`，列表变为 `[3, 2, 4]`；下一步下标 $3$ 达表尾结束，故输出 `[3, 2, 4]`。',
          keyPoint: '遍历中原地 `remove` 导致的索引错位',
        },
        {
          id: 'py-q-1-3-2',
          prompt: '执行如下代码后的输出结果是：\n```python\ng = (x * 2 for x in range(3))\na = sum(g)\nb = sum(g)\nprint(a, b)\n```',
          options: ['`6 6`', '`6 0`', '`12 0`', '抛出 `StopIteration`'],
          correctIndex: 1,
          explanation:
            '生成器 `g` 产出 `0, 2, 4`，第一次 `sum(g)` 得 `6` 并耗尽生成器；第二次 `sum(g)` 遍历空生成器，返回 `0`（`for` 与 `sum` 内部自动处理 `StopIteration` 而不向外抛出）。',
          keyPoint: '生成器一次性消耗特性',
        },
        {
          id: 'py-q-1-3-3',
          prompt: '执行如下代码后的输出结果是：\n```python\ndef test():\n    try:\n        return 10 // 0\n    except ZeroDivisionError:\n        return 1\n    finally:\n        return 2\nprint(test())\n```',
          options: ['`1`', '`2`', '`1` 然后 `2`', '抛出 `ZeroDivisionError`'],
          correctIndex: 1,
          explanation:
            '`try` 触发 `ZeroDivisionError` 进入 `except` 准备返回 `1`，但在真正返回前必定执行 `finally`；`finally` 中的 `return 2` 直接覆盖原返回值，输出 `2`。',
          keyPoint: '`finally` 中的 `return` 覆盖机制',
        },
        {
          id: 'py-q-1-3-4',
          prompt: '执行如下浅拷贝与深拷贝对比代码，输出结果是：\n```python\nimport copy\na = [1, [2, 3]]\nb = a.copy()\nc = copy.deepcopy(a)\na[1].append(4)\na[0] = 9\nprint(b[0], b[1][-1], c[1][-1])\n```',
          options: ['`9 4 3`', '`1 4 3`', '`1 3 3`', '`9 4 4`'],
          correctIndex: 1,
          explanation:
            '`b` 是浅拷贝，外层独立故 `b[0]` 仍为 `1`，内层列表共享故 `b[1][-1]` 变为 `4`；`c` 是深拷贝完全隔离，故 `c[1][-1]` 仍为 `3`。',
          keyPoint: '浅拷贝与深拷贝层级隔离分析',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 2 章：函数、递归、作用域与面向对象
// ============================================================================
export const PY_CH2_CONTENT: PythonChapterContent = {
  id: 2,
  code: '第 2 章',
  title: '函数、递归、作用域与面向对象',
  subtitle: '参数传递与默认陷阱、LEGB作用域与高阶函数、递归记忆化、类继承与文件读写',
  keyFormula:
    '\\text{LEGB}: L \\to E \\to G \\to B, \\qquad T_{\\text{fib}}(n) = O(\\varphi^n) \\xrightarrow{\\text{memo}} O(n)',
  sections: [
    { code: '全部', title: '全部 4 节' },
    { code: '2.1', title: '参数传递与默认陷阱' },
    { code: '2.2', title: 'LEGB作用域与高阶函数' },
    { code: '2.3', title: '递归与记忆化' },
    { code: '2.4', title: '类继承魔术方法与文件读写' },
  ],
  knowledge: [
    {
      id: 'py-k-2-1',
      section: '2.1',
      sectionTitle: '参数传递与默认陷阱',
      title: '对象引用传参、参数顺序与可变默认参数陷阱',
      tag: '高频考点',
      summary:
        'Python 函数参数既非纯值传递也非纯地址传递，而是**对象引用传递（Call by Object Reference）**：形参收到实参对象的引用。标准参数定义顺序必须为：`位置参数 -> 默认参数 -> *args -> 仅关键字参数 -> **kwargs`。**默认参数的值仅在 `def` 定义函数时求值一次**，绝不能用可变对象（如 `[]`、`{}`）作默认值！',
      formula:
        '\\text{def } f(a, b=1, *\\text{args}, c=2, **\\text{kwargs}): \\quad \\text{args} \\in \\text{tuple},\\; \\text{kwargs} \\in \\text{dict}',
      intuition:
        '默认参数就像贴在函数本身公告栏上的一个便签框：如果默认值写成 `def add(x, box=[]):`，每次不传 `box` 时所有调用都在往同一个公告栏框里塞东西，数据会跨调用“串味”！',
      pitfall:
        '期末必考改错题：`def append_item(x, lst=[]): lst.append(x); return lst` 连续调用两次会返回 `[1]` 和 `[1, 2]`。标准防御写法永远是 `def append_item(x, lst=None): if lst is None: lst = []`。',
    },
    {
      id: 'py-k-2-2',
      section: '2.2',
      sectionTitle: 'LEGB作用域与高阶函数',
      title: 'LEGB 作用域查找规则与 `UnboundLocalError`',
      tag: '核心定理',
      summary:
        'Python 变量名解析严格遵循 **LEGB** 链条：Local（局部）$\\to$ Enclosing（外层闭包）$\\to$ Global（模块全局）$\\to$ Built-in（内置命名空间）。若函数体中任意位置对变量 `x` 有赋值语句（如 `x = x + 1`），编译器在编译期就会将 `x` 整体标记为**局部变量**；若在赋值前读取它，就会抛出 `UnboundLocalError`。',
      formula:
        '\\text{Lookup}(x): \\text{Local} \\prec \\text{Enclosing} \\prec \\text{Global} \\prec \\text{Built-in}',
      intuition:
        '读取全局变量不需要声明，但只要你想在函数里给同名全局变量重新贴标签（重新赋值），就必须先举手报告 `global x`（修改外层嵌套函数变量则用 `nonlocal x`）。',
      pitfall:
        '注意区分“重绑定”与“原地修改”：若全局 `arr = [1]`，函数内写 `arr.append(2)` 合法（只是查找并修改对象）；但写 `arr += [2]` 仍属于赋值语句，不写 `global arr` 会直接触发 `UnboundLocalError`！',
    },
    {
      id: 'py-k-2-3',
      section: '2.2',
      sectionTitle: 'LEGB作用域与高阶函数',
      title: '闭包延迟绑定、高阶函数与装饰器本质',
      tag: '高频考点',
      summary:
        '闭包是捕获了外层自由变量的嵌套函数，但自由变量采用**延迟绑定（Late Binding）**：只在内层函数真正被调用时才去查外层变量当前的值。高阶函数（`map`、`filter`、`sorted(..., key=...)`）接收函数作为参数；装饰器 `@dec` 本质是语法糖 `func = dec(func)`。',
      formula:
        '@\\text{dec} \\;\\; \\text{def } f(): \\cdots \\iff f = \\text{dec}(f), \\qquad \\text{sorted 时间复杂度 } O(n \\log n)',
      intuition:
        '延迟绑定就像写了 $4$ 张欠条 `[lambda x: x + i for i in range(4)]`，每张欠条上只写了“加当前的 `i`”而不是具体数字；等循环结束去兑现时，`i` 已经变成 $3$ 了，于是 $4$ 张欠条全变成加 $3$！',
      pitfall:
        '解决闭包延迟绑定的标准技巧是用默认参数在定义瞬间“冻结”当前值：`[lambda x, i=i: x + i for i in range(4)]`。另外 `map` 和 `filter` 在 Python 3 中返回的是惰性迭代器而非列表！',
    },
    {
      id: 'py-k-2-4',
      section: '2.3',
      sectionTitle: '递归与记忆化',
      title: '递归三要素、调用栈空间与记忆化（Memoization）',
      tag: '核心定理',
      summary:
        '任何正确递归必须满足三要素：明确函数定义、**基准终止条件（Base Case）**、每次递归向基准缩小规模。朴素递归求解斐波那契数列产生大量重复子问题，时间复杂度为指数级 $O(\\varphi^n)$（$\\varphi = \\frac{1+\\sqrt{5}}{2}$）；引入字典缓存或 `@functools.lru_cache(maxsize=None)` 后每个子问题只算一次，降至线性 $O(n)$。',
      formula:
        'T(n) = T(n-1) + T(n-2) + O(1) = O\\!\\left(\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n\\right) \\xrightarrow{\\text{lru\\_cache}} O(n)',
      intuition:
        '每次递归调用都在系统栈上压入一个栈帧保存局部变量和返回地址，栈深就是递归树的最大高度。Python 默认最大递归深度约为 $1000$（`sys.getrecursionlimit()`），超限抛出 `RecursionError`。',
      pitfall:
        '递归空间复杂度不是 $O(1)$，而是**递归调用栈的最大深度**！例如阶乘 `fact(n)` 空间为 $O(n)$，汉诺塔 `hanoi(n)` 移动步数为 $2^n - 1$ 但最大递归栈深仅 $O(n)$。',
    },
    {
      id: 'py-k-2-5',
      section: '2.4',
      sectionTitle: '类继承魔术方法与文件读写',
      title: '类属性 vs 实例属性、多继承 MRO 与 `super()`',
      tag: '核心定义',
      summary:
        '类属性定义在类体中，被所有实例共享；实例属性在 `__init__` 中通过 `self.x` 绑定，归各实例独有。属性查找顺序为：实例 `__dict__` $\\to$ 类 `__dict__` $\\to$ 按 **C3 线性化 MRO**（`Cls.__mro__`）依次向上查找父类。`super()` 按当前类的 MRO 顺序调用下一个类的方法，确保菱形继承中公共基类只初始化一次。',
      formula:
        '\\text{Attr Lookup}: \\text{obj.\\_\\_dict\\_\\_ } \\to \\text{type(obj).\\_\\_mro\\_\\_}[0] \\to \\cdots \\to \\text{object}',
      intuition:
        '把类属性想象成“宿舍公共 Wi-Fi 密码”，实例属性想象成“你写在自己便签上的密码”。读 `obj.x` 时如果自己没有就去查宿舍的；但一旦执行 `obj.x = new_val`，就会在自己便签上新建一份遮蔽掉宿舍的（除非改的是可变类属性内部元素！）。',
      pitfall:
        '严禁把可变对象（如 `items = []`）直接写成类属性并被实例 `self.items.append(...)` 修改——所有实例会意外共享同一个列表！另外 Python 中单下划线 `_x` 仅是约定私有，双下划线 `__x` 会触发名称改写（Name Mangling）为 `_ClassName__x`。',
    },
    {
      id: 'py-k-2-6',
      section: '2.4',
      sectionTitle: '类继承魔术方法与文件读写',
      title: '常用魔术方法与 `with` 上下文管理器文件读写',
      tag: '高频考点',
      summary:
        '双下划线魔术方法赋予自定义类内置行为：`__init__` 初始化实例，`__str__` 面向用户打印，`__repr__` 面向调试与容器展示，`__len__` 支持 `len()`，`__eq__` / `__lt__` 支持相等与排序比较。文件读写务必使用 `with open(path, mode, encoding="utf-8") as f:`，依托 `__enter__` 与 `__exit__` 确保即使报错也能自动关闭句柄。',
      formula:
        '\\text{with } \\text{expr as } f \\iff \\text{\\_\\_enter\\_\\_} \\to \\text{body} \\to \\text{\\_\\_exit\\_\\_} \\;(\\text{保证关闭})',
      intuition:
        '文件对象 `f` 本身就是一个逐行迭代器：`for line in f:` 每次只在内存读一行（空间 $O(1)$），远优于一次性吞掉整个大文件的 `f.read()` 或 `f.readlines()`。',
      pitfall:
        '务必记清打开模式：`"r"` 只读（文件不存在报错）、`"w"` 覆盖写（**会瞬间清空原文件内容**！）、`"a"` 追加写、`"rb"`/`"wb"` 二进制模式（不可传 `encoding` 参数）。此外 `readline()` 读出的字符串末尾保留换行符 `\\n`，常需 `.strip()` 清理。',
    },
  ],
  techniques: [
    {
      id: 'py-tech-2-1',
      badge: '必杀技 01',
      title: '默认参数避坑与 `*args` / `**kwargs` 拆包解构法',
      scenario: '函数签名设计、分析多参数混合调用输出结果、修复可变默认参数 Bug。',
      steps: [
        '看到默认参数是 `list`/`dict`/`set` 时，立刻警觉：它在函数定义时仅创建一次，后续所有省略该参数的调用共享同一对象！',
        '分析实参绑定顺序：先按位置填普通形参，多余位置实参打包进 `args`（元组）；再按名称填关键字参数，多余关键字打包进 `kwargs`（字典）。',
        '调用端遇到 `*seq` 等价于拆成位置实参，`**d` 等价于拆成关键字实参。',
      ],
      keyFormula:
        '\\text{def } f(a, b=\\text{None}, *\\text{args}, **\\text{kwargs}) \\implies \\text{安全无共享状态}',
      exampleTitle: '【期末高频模型】正确重构默认参数并解析混合拆包调用',
      exampleSteps: [
        '对比错误陷阱与标准工程写法：\n```python\n# 错误：每次调用共享同一个 []\ndef bad_push(val, bucket=[]):\n    bucket.append(val)\n    return bucket\n\n# 正确：用 None 哨兵延迟初始化\ndef good_push(val, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(val)\n    return bucket\n\ndef demo(a, b=10, *args, **kwargs):\n    return (a, b, args, kwargs)\n\nprint(demo(1, 2, 3, 4, k=5))  # (1, 2, (3, 4), {\'k\': 5})\n```',
        '注意 `demo(1, 2, 3, 4, k=5)` 中 `2` 覆盖了默认参数 `b`，剩余位置参数 `(3, 4)` 进入 `args`，关键字参数 `{\'k\': 5}` 进入 `kwargs`。',
        '若同时传入 `demo(1, a=2)` 会直接抛出 `TypeError: got multiple values for argument \'a\'`。',
      ],
      warning: '关键字参数后面不能再出现位置参数；在定义中若 `*args` 之后还有普通参数（如 `def f(*args, k):`），则 `k` 成为强制关键字参数（Keyword-Only）。',
    },
    {
      id: 'py-tech-2-2',
      badge: '必杀技 02',
      title: '多键 `sorted(key=...)` 排序与闭包冻结术',
      scenario: '成绩单/结构体多条件排序（如按总分降序、学号升序），以及循环生成函数列表的延迟绑定排雷。',
      steps: [
        '需要多条件排序时，在 `key=lambda x: (...)` 中返回一个**元组**，Python 按元组从左到右逐项字典序比较。',
        '若不同字段升降序相反：数值型字段直接取负号 `-x.score` 实现降序，升序字段保持原样；利用 Python Timsort 的**稳定性**也可分两次排序。',
        '循环创建闭包列表时，给 `lambda` 加一个默认参数 `i=i` 将当前循环值定格在函数对象中。',
      ],
      keyFormula:
        '\\text{key}(x) = (-\\text{score}(x),\\; \\text{id}(x)) \\implies \\text{Timsort } O(n \\log n) \\text{ 稳定排序}',
      exampleTitle: '【编程大题模板】学生成绩多关键字排序与闭包修复',
      exampleSteps: [
        '完整可执行示范：\n```python\nstudents = [("Alice", 92, 102), ("Bob", 95, 105), ("Cara", 92, 101)]\n# 按分数降序，同分按学号升序\nranked = sorted(students, key=lambda s: (-s[1], s[2]))\n# [(\'Bob\', 95, 105), (\'Cara\', 92, 101), (\'Alice\', 92, 102)]\n\n# 修复闭包延迟绑定\nfuncs = [lambda x, k=k: x + k for k in range(3)]\nprint([f(10) for f in funcs])  # [10, 11, 12]（若不写 k=k 则全为 12！）\n```',
        '注意 `list.sort()` 是原地排序且返回 `None`，而内置函数 `sorted()` 返回新列表且支持任意可迭代对象（如元组、字典、集合）。',
        '绝不要写 `a = a.sort()`，那会把 `a` 赋值为 `None`！',
      ],
      warning: '如果降序字段是字符串（不能加负号），可利用排序稳定性先按次关键字排序，再按主关键字设 `reverse=True` 排序。',
    },
    {
      id: 'py-tech-2-3',
      badge: '必杀技 03',
      title: '递归转记忆化加速模板（`@lru_cache` 一秒去重）',
      scenario: '爬楼梯、斐波那契、组合计数、路径总数等存在大量重叠子问题的递归题。',
      steps: [
        '先写出清晰的状态定义与基准条件（Base Case），再写出状态转移递归式。',
        '检查是否存在重复计算（画出前 $4$ 层递归树，若同一状态出现多次则存在重叠子问题）。',
        '使用 `from functools import lru_cache` 加上 `@lru_cache(maxsize=None)`，或手写字典 `memo = {}` 缓存结果，将指数时间压缩至多项式时间。',
      ],
      keyFormula:
        'f(n) = f(n-1) + f(n-2) + f(n-3), \\quad T_{\\text{memo}} = O(|\\text{States}| \\cdot \\text{Transfer})',
      exampleTitle: '【真题演练】记忆化求解“一次可爬 1/2/3 级台阶”方案数',
      exampleSteps: [
        '手写字典记忆化与装饰器写法对比：\n```python\nfrom functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef climb(n: int) -> int:\n    if n <= 1:\n        return 1\n    if n == 2:\n        return 2\n    return climb(n - 1) + climb(n - 2) + climb(n - 3)\n\nprint(climb(30))  # 瞬间得出 53798080，时间 O(n)\n```',
        '若不加缓存，`climb(30)` 需要约 $1.84^{30} \\approx 10^8$ 次调用导致超时；加 `@lru_cache` 后仅需 $30$ 次状态计算！',
        '注意 `@lru_cache` 要求函数的**所有实参都是可哈希（不可变）**的，若参数含列表需转为元组或改用下标传参。',
      ],
      warning: '当 $n$ 超过 $1000$ 时，即使加了记忆化仍可能触发 `RecursionError`，此时应改为自底向上的动态规划循环！',
    },
    {
      id: 'py-tech-2-4',
      badge: '必杀技 04',
      title: '面向对象封装 + `with open` 数据统计标准模板',
      scenario: '期末编程综合题：设计类封装实体并支持打印/比较，配合读取文本/CSV 文件进行统计与输出。',
      steps: [
        '在类中定义 `__init__` 初始化实例属性，按需实现 `__str__`（友好打印）和 `__lt__`（支持 `sorted()` / `heapq` 直接比较）。',
        '使用 `with open(filename, "r", encoding="utf-8") as f:` 逐行读取，每行先 `.strip()` 去除首尾空白再 `.split()` 切分字段。',
        '使用 `dict.get(key, 0) + 1` 或 `collections.Counter` 完成频次统计，再按要求写出结果。',
      ],
      keyFormula:
        '\\text{词频统计}: \\; T = O(N), \\quad \\text{Top-}K \\text{ 排序}: \\; O(U \\log U) \\text{ 或 } O(U \\log K)',
      exampleTitle: '【综合大题模板】封装 `Student` 类并从文本统计平均分排名',
      exampleSteps: [
        '标准面向对象与文件处理范式：\n```python\nclass Student:\n    def __init__(self, name: str, score: float):\n        self.name = name\n        self.score = score\n\n    def __lt__(self, other: "Student") -> bool:\n        return self.score > other.score  # 按分数降序\n\n    def __str__(self) -> str:\n        return f"{self.name}: {self.score:.1f}"\n\ndef load_top_students(path: str):\n    roster = []\n    with open(path, "r", encoding="utf-8") as f:\n        for line in f:\n            line = line.strip()\n            if not line:\n                continue\n            name, val = line.split(",")\n            roster.append(Student(name, float(val)))\n    return sorted(roster)\n```',
        '实现 `__lt__` 后，直接调用 `sorted(roster)` 即可按自定义规则排序，无需每次手写 `key`。',
        '遇到空行用 `if not line: continue` 防御，避免 `split(",")` 解包时抛出 `ValueError`。',
      ],
      warning: '在继承体系中，子类覆写 `__init__` 时千万别漏写 `super().__init__(...)`，否则父类的实例属性将不会被初始化！',
    },
  ],
  flashcards: [
    {
      id: 'py-fc-2-1',
      category: '参数陷阱',
      frontTitle: '为什么 `def f(x, a=[]):` 是 Python 经典大坑？',
      frontBody: '连续调用 `f(1)`、`f(2)` 时列表 `a` 会发生什么？',
      backTitle: '默认参数在函数定义时只求值一次！',
      backBody: '所有未传入 `a` 的调用都会复用同一个默认列表对象，导致数据不断累积。应改写为 `def f(x, a=None): a = [] if a is None else a`。',
      mnemonic: '口诀：默认参数定义算一次，列表字典绝不能当默认值。',
    },
    {
      id: 'py-fc-2-2',
      category: '参数解包',
      frontTitle: '形参中 `*args` 和 `**kwargs` 分别收到什么类型？',
      frontBody: '两者在函数定义中的相对顺序有何硬性要求？',
      backTitle: '`*args` 是 `tuple`，`**kwargs` 是 `dict`',
      backBody: '位置参数在前，关键字参数在后，因此 `*args` 必须位于 `**kwargs` 之前。实参调用时 `*` 解包序列，`**` 解包字典。',
      mnemonic: '口诀：单星收元组，双星收字典，单星总在双星前。',
    },
    {
      id: 'py-fc-2-3',
      category: '作用域',
      frontTitle: 'LEGB 四个字母分别代表什么作用域？',
      frontBody: '函数内读取全局变量后再对其赋值，为什么会报 `UnboundLocalError`？',
      backTitle: 'Local $\\to$ Enclosing $\\to$ Global $\\to$ Built-in',
      backBody: '只要函数体内有对该变量名的赋值语句，Python 在编译阶段就认定它是局部变量；若在赋值前读取，就会报“局部变量未绑定先引用”。',
      mnemonic: '口诀：先找局部再闭包，接着全局后内置；函数改全局，必写 `global`。',
    },
    {
      id: 'py-fc-2-4',
      category: '闭包陷阱',
      frontTitle: '`[lambda x: x+i for i in range(3)][0](10)` 输出多少？',
      frontBody: '为什么不是 `10` 而是另一个数？怎么修复？',
      backTitle: '输出 `12`（闭包延迟绑定）',
      backBody: '列表内三个 `lambda` 共享外层变量 `i`，调用时循环已结束 `i == 2`，故全返回 `10 + 2 = 12`。修复：`lambda x, i=i: x + i`。',
      mnemonic: '口诀：闭包查值在调用时，默认参数 `i=i` 当场定格。',
    },
    {
      id: 'py-fc-2-5',
      category: '排序辨析',
      frontTitle: '`lst.sort()` 与 `sorted(lst)` 的三大区别？',
      frontBody: '写 `res = lst.sort()` 后 `res` 是什么？',
      backTitle: '`lst.sort()` 原地改列表并返回 `None`！',
      backBody: '`lst.sort()` 仅限列表、原地修改、返回 `None`；`sorted(it)` 适用任何可迭代对象、返回新列表、不改原数据。两者底层都是稳定的 Timsort，时间 $O(n \\log n)$。',
      mnemonic: '口诀：`sort` 原地返 `None`，`sorted` 新建返列表。',
    },
    {
      id: 'py-fc-2-6',
      category: '递归分析',
      frontTitle: '汉诺塔 $n$ 个盘子的最少移动步数与递归栈深度？',
      frontBody: '写出递推式 $T(n) = 2T(n-1) + 1$ 的闭式解与空间复杂度。',
      backTitle: '步数 $2^n - 1$，空间复杂度 $O(n)$',
      backBody: '时间复杂度为 $O(2^n)$，但任何时刻递归调用栈深度最多只有 $n$ 层（左子树返回后释放栈帧再进右子树），因此空间复杂度仅 $O(n)$。',
      mnemonic: '口诀：汉诺塔时间 $2^n - 1$，栈深只占 $O(n)$。',
    },
    {
      id: 'py-fc-2-7',
      category: '面向对象',
      frontTitle: '类属性被实例读取与赋值时的行为差异？',
      frontBody: '设 `class A: x = 1`，执行 `a = A(); a.x = 2` 后，`A.x` 是多少？',
      backTitle: '`A.x` 仍为 `1`（`a.x = 2` 新建了实例属性）',
      backBody: '给 `a.x` 赋值会在 `a.__dict__` 中创建独立的实例属性，遮蔽类属性而不会修改 `A.x`。只有 `A.x = 2` 才会改类属性。',
      mnemonic: '口诀：实例赋值建私产，遮蔽类属性不改公产。',
    },
    {
      id: 'py-fc-2-8',
      category: '继承与 MRO',
      frontTitle: 'Python 3 多继承的方法解析顺序（MRO）算法是什么？',
      frontBody: '菱形继承 `class D(B, C)` 且 `B, C` 都继承自 `A`，`D.__mro__` 是什么？',
      backTitle: 'C3 线性化：`D -> B -> C -> A -> object`',
      backBody: 'C3 算法保证子类永远先于父类、且保持基类声明的从左到右顺序，不会像老式深度优先那样过早访问公共基类 `A`。',
      mnemonic: '口诀：菱形继承走 C3，广度汇聚不重访基类。',
    },
    {
      id: 'py-fc-2-9',
      category: '魔术方法',
      frontTitle: '`__str__` 与 `__repr__` 的区别和降级规则？',
      frontBody: '在打印列表 `print([obj])` 时调用的是哪一个？',
      backTitle: '容器内元素一律调用 `__repr__`！',
      backBody: '`print(obj)` 优先调用 `__str__`，若未定义则降级调用 `__repr__`；但 `print([obj])` 或交互式直接输入 `obj` 总是调用 `__repr__`。',
      mnemonic: '口诀：`str` 给用户看，`repr` 给调试和容器看，只写一个优先写 `repr`。',
    },
    {
      id: 'py-fc-2-10',
      category: '文件操作',
      frontTitle: '文件模式 `"r"`, `"w"`, `"a"`, `"r+"` 的核心区别？',
      frontBody: '哪种模式在打开已有文件时会清空全部内容？',
      backTitle: '`"w"` 会截断清空已有文件；`"a"` 保留原内容并在末尾追加',
      backBody: '`"r"` 和 `"r+"` 要求文件必须已存在；`"w"` 和 `"a"` 在文件不存在时自动创建，其中 `"w"` 会把原文件内容清零。',
      mnemonic: '口诀：`w` 写先清空，`a` 追尾不删，`with` 自动关文件。',
    },
  ],
  quests: [
    {
      id: 'py-q-2-1',
      levelNumber: 1,
      title: '参数与作用域基础关',
      subtitle: '默认参数陷阱、拆包调用与 LEGB 规则',
      difficulty: '入门',
      description: '掌握函数参数绑定、作用域查找与 `global`/`nonlocal` 规则。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'py-q-2-1-1',
          prompt: '执行如下代码后的输出结果是：\n```python\ndef add(x, lst=[]):\n    lst.append(x)\n    return lst\nprint(add(1), add(2, []), add(3))\n```',
          options: [
            '`[1] [2] [3]`',
            '`[1] [2] [1, 3]`',
            '`[1, 3] [2] [1, 3]`',
            '`[1, 2, 3] [2] [1, 2, 3]`',
          ],
          correctIndex: 2,
          explanation:
            '极易掉坑！`add(1)` 返回默认列表对象（此时为 `[1]`）；`add(2, [])` 用新列表返回 `[2]`；`add(3)` 往**同一个默认列表**追加 `3` 使其变为 `[1, 3]`。因为 `print` 的三个实参都求值完才打印，第 $1$ 个实参和第 $3$ 个实参引用的是同一个列表，故输出 `[1, 3] [2] [1, 3]`！',
          keyPoint: '可变默认参数共享同一对象引用',
        },
        {
          id: 'py-q-2-1-2',
          prompt: '执行如下代码会发生什么？\n```python\nx = 10\ndef foo():\n    print(x)\n    x = 20\nfoo()\n```',
          options: [
            '输出 `10`',
            '输出 `20`',
            '抛出 `UnboundLocalError`',
            '输出 `None`',
          ],
          correctIndex: 2,
          explanation:
            '由于函数体内出现了 `x = 20`，Python 在编译期将 `x` 视为局部变量；执行 `print(x)` 时该局部变量尚未赋值，因此抛出 `UnboundLocalError`。',
          keyPoint: 'LEGB 作用域与局部绑定编译期判定',
        },
        {
          id: 'py-q-2-1-3',
          prompt: '执行如下代码后的输出结果是：\n```python\ndef f(a, b=2, *args, **kwargs):\n    return len(args) + len(kwargs)\nprint(f(1, 2, 3, 4, x=5, y=6))\n```',
          options: ['`2`', '`3`', '`4`', '`5`'],
          correctIndex: 2,
          explanation:
            '`a=1, b=2`，多余位置实参 `(3, 4)` 进入 `args`（长度 $2$），关键字实参 `{\'x\': 5, \'y\': 6}` 进入 `kwargs`（长度 $2$），总和为 $4$。',
          keyPoint: '`*args` 与 `**kwargs` 参数收集',
        },
        {
          id: 'py-q-2-1-4',
          prompt: '关于 `lst.sort()` 与 `sorted(lst)`，下列哪项说法是**错误**的？',
          options: [
            '`lst.sort()` 会原地修改列表 `lst`',
            '`lst.sort()` 的返回值是 `None`',
            '`sorted()` 可以直接对元组和字典键进行排序并返回新列表',
            '`sorted()` 底层使用的是不稳定的快速排序',
          ],
          correctIndex: 3,
          explanation:
            'Python 内置的 `sort()` 与 `sorted()` 底层均采用 **Timsort**（归并+插入混合排序），最坏时间复杂度 $O(n \\log n)$ 且是**稳定排序**。',
          keyPoint: 'Timsort 稳定性与 `sort`/`sorted` 区别',
        },
      ],
    },
    {
      id: 'py-q-2-2',
      levelNumber: 2,
      title: '闭包、装饰器与递归关',
      subtitle: '延迟绑定、高阶函数与递归复杂度',
      difficulty: '进阶',
      description: '突破函数式编程、装饰器执行时机和递归时空分析。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'py-q-2-2-1',
          prompt: '执行如下代码后的输出结果是：\n```python\nfs = [lambda x: x * i for i in range(4)]\nprint([f(2) for f in fs])\n```',
          options: [
            '`[0, 2, 4, 6]`',
            '`[6, 6, 6, 6]`',
            '`[8, 8, 8, 8]`',
            '抛出 `NameError`',
          ],
          correctIndex: 1,
          explanation:
            '闭包延迟绑定：列表推导式结束后循环变量 `i` 停留在 `3`，随后调用四个 `lambda` 时均取 `i = 3`，故 `2 * 3 = 6`，输出 `[6, 6, 6, 6]`。',
          keyPoint: '闭包延迟绑定陷阱',
        },
        {
          id: 'py-q-2-2-2',
          prompt: '对长度为 $n$ 的数组使用二分递归求最大值，递推式为 $T(n) = 2T\\left(\\frac{n}{2}\\right) + O(1)$，其时间复杂度与递归调用栈空间复杂度分别是：',
          options: [
            '时间 $O(n \\log n)$，空间 $O(n)$',
            '时间 $O(n)$，空间 $O(\\log n)$',
            '时间 $O(\\log n)$，空间 $O(\\log n)$',
            '时间 $O(n)$，空间 $O(1)$',
          ],
          correctIndex: 1,
          explanation:
            '由主定理，$a=2, b=2, f(n)=O(1)$，故 $T(n) = \\Theta(n^{\\log_2 2}) = O(n)$；递归树高度为 $\\lceil \\log_2 n \\rceil$，因此调用栈空间复杂度为 $O(\\log n)$。',
          keyPoint: '递归时间复杂度与栈空间分析',
        },
        {
          id: 'py-q-2-2-3',
          prompt: '执行如下装饰器代码后的输出结果是：\n```python\ndef dec(fn):\n    def wrapper(x):\n        return fn(x) * 2\n    return wrapper\n\n@dec\ndef inc(x):\n    return x + 1\n\nprint(inc(5))\n```',
          options: ['`6`', '`11`', '`12`', '`10`'],
          correctIndex: 2,
          explanation:
            '`@dec` 等价于 `inc = dec(inc)`，调用 `inc(5)` 实际执行 `wrapper(5)`，先算原 `inc(5) = 6`，再乘 $2$ 得 `12`。',
          keyPoint: '装饰器语法糖与包装调用链',
        },
        {
          id: 'py-q-2-2-4',
          prompt: '执行 `list(map(lambda x, y: x + y, [1, 2, 3], [10, 20]))` 的结果是：',
          options: ['`[11, 22, 3]`', '`[11, 22]`', '抛出 `IndexError`', '`[11, 22, None]`'],
          correctIndex: 1,
          explanation:
            '`map` 接收多个可迭代对象时与 `zip` 类似，按**最短序列长度**对齐停止，因此只计算 $1+10=11$ 与 $2+20=22$，结果为 `[11, 22]`。',
          keyPoint: '`map` 多序列截断行为',
        },
      ],
    },
    {
      id: 'py-q-2-3',
      levelNumber: 3,
      title: 'OOP 与文件读写 Boss 关',
      subtitle: '类属性遮蔽、MRO、魔术方法与文件模式',
      difficulty: 'Boss',
      description: '攻克面向对象继承体系与文件上下文管理的压轴考点。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'py-q-2-3-1',
          prompt: '执行如下类属性代码后的输出结果是：\n```python\nclass Box:\n    cnt = 0\n    items = []\n\na, b = Box(), Box()\na.cnt += 1\na.items.append(1)\nprint(b.cnt, b.items)\n```',
          options: [
            '`1 [1]`',
            '`0 [1]`',
            '`0 []`',
            '`1 []`',
          ],
          correctIndex: 1,
          explanation:
            '`a.cnt += 1` 等价于 `a.cnt = a.cnt + 1`，在 `a` 上新建了实例属性 `cnt = 1`，不影响类属性 `Box.cnt`（故 `b.cnt` 为 `0`）；而 `a.items.append(1)` 原地修改了共享的类属性列表，故 `b.items` 为 `[1]`！',
          keyPoint: '类属性不可变重绑定 vs 可变原地修改',
        },
        {
          id: 'py-q-2-3-2',
          prompt: '设 `class A: pass`、`class B(A): pass`、`class C(A): pass`、`class D(B, C): pass`，则 `D.__mro__`（不含 `object`）的查找顺序是：',
          options: [
            '`D -> B -> A -> C`',
            '`D -> B -> C -> A`',
            '`D -> C -> B -> A`',
            '`D -> A -> B -> C`',
          ],
          correctIndex: 1,
          explanation:
            'Python 3 采用 C3 线性化算法解决菱形继承：子类优先且保持基类从左到右声明顺序，公共祖先 `A` 延后到 `B, C` 之后访问，即 `D -> B -> C -> A -> object`。',
          keyPoint: '多继承 C3 线性化 MRO',
        },
        {
          id: 'py-q-2-3-3',
          prompt: '如果一个类只定义了 `__repr__` 而未定义 `__str__`，执行 `print(obj)` 与 `print([obj])` 时：',
          options: [
            '前者调用默认 `object.__str__`，后者调用 `__repr__`',
            '两者均会调用自定义的 `__repr__`',
            '前者报错，后者正常',
            '两者均输出内存地址',
          ],
          correctIndex: 1,
          explanation:
            '当类未自定义 `__str__` 时，`str(obj)` 和 `print(obj)` 会自动回退调用类的 `__repr__`；容器打印元素时本来就调用 `__repr__`。',
          keyPoint: '`__str__` 向 `__repr__` 的回退机制',
        },
        {
          id: 'py-q-2-3-4',
          prompt: '若文件 `data.txt` 已存在且含 3 行文本，执行 `with open("data.txt", "w", encoding="utf-8") as f: pass` 后：',
          options: [
            '文件保持原有 3 行内容不变',
            '文件被清空为空文件（0 字节）',
            '抛出 `FileExistsError`',
            '在文件末尾追加一个空行',
          ],
          correctIndex: 1,
          explanation:
            '以 `"w"` 模式打开已存在的文件会立即截断（Truncate）原文件内容为 $0$ 字节，即使什么都没写入，退出 `with` 后原内容也已清空。',
          keyPoint: '文件打开模式 `"w"` 的截断特性',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 3 章：线性表、栈、队列与串匹配
// ============================================================================
export const PY_CH3_CONTENT: PythonChapterContent = {
  id: 3,
  code: '第 3 章',
  title: '线性表、栈、队列与串匹配',
  subtitle: '顺序表动态扩容、链表双指针、栈与表达式求值、循环队列与 KMP 直觉',
  keyFormula:
    'C_n = \\frac{1}{n+1}\\binom{2n}{n}, \\qquad \\text{Queue Size} = (\\text{rear} - \\text{front} + M) \\bmod M',
  sections: [
    { code: '全部', title: '全部 4 节' },
    { code: '3.1', title: '顺序表与动态扩容' },
    { code: '3.2', title: '链表操作与双指针' },
    { code: '3.3', title: '栈与表达式求值' },
    { code: '3.4', title: '队列循环队列与KMP直觉' },
  ],
  knowledge: [
    {
      id: 'py-k-3-1',
      section: '3.1',
      sectionTitle: '顺序表与动态扩容',
      title: '顺序表（Python `list`）底层数组与摊还扩容复杂度',
      tag: '核心定义',
      summary:
        'Python `list` 底层是连续内存的**动态指针数组**（存的是对象引用地址，故可混合存不同类型）。按索引随机访问 `a[i]` 为 $O(1)$；尾部 `append`/`pop()` 摊还时间 $O(1)$；但在头部或中间执行 `insert(0, x)` / `pop(0)` 需整体搬移后续元素，耗时 $O(n)$。倍增/比例扩容下，$n$ 次追加的总拷贝次数呈几何级数收敛，故单次摊还仍为 $O(1)$。',
      formula:
        '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} 2^k < 2n \\implies \\text{Amortized } T(\\text{append}) = \\frac{O(n)}{n} = O(1)',
      intuition:
        '想象住进一间容量为 $c$ 的教室：人满时按倍增换到大两倍的新教室，把全班搬过去。虽然搬家那一次很累（最坏 $O(n)$），但搬完后后面 $n$ 个新同学都能直接坐下，平摊到每个人身上只需常数次搬动！',
      pitfall:
        '切忌把 Python `list` 当队列并在头部反复 `lst.pop(0)`：循环 $n$ 次 `pop(0)` 总时间高达 $O(n^2)$！需要双端 $O(1)$ 进出必须使用 `collections.deque`。',
    },
    {
      id: 'py-k-3-2',
      section: '3.2',
      sectionTitle: '链表操作与双指针',
      title: '单/双链表结构、哨兵头结点与顺序表复杂度对比',
      tag: '核心定理',
      summary:
        '单链表由离散分配的结点 `Node(val, next)` 串接而成，不支持 $O(1)$ 随机访问（按序号查找需 $O(n)$），但在**已知前驱结点指针**的条件下插入或删除仅需改指针 $O(1)$。引入**哨兵头结点（Dummy Head）**可彻底统一头结点与中间结点的插删逻辑，消灭空链表边界特判。',
      formula:
        '\\text{Insert after } p: \\; \\text{node.next} = p.\\text{next};\\; p.\\text{next} = \\text{node} \\quad (\\text{顺序绝不能反!})',
      intuition:
        '链表像寻宝接力棒，每人只知道下一个人的地址。插新人进队伍时，必须先让新人牵住后面人的手（`node.next = p.next`），再让前面人松手牵住新人（`p.next = node`），否则后面的队伍就彻底走丢了！',
      pitfall:
        '单链表删除结点 `p` 时若不给前驱节点，必须从头找前驱 $O(n)$（或用“覆盖后继值再删后继”的技巧，但不适用于尾结点）。双向链表维护 `prev` 和 `next`，插入删除时务必完整修改 $4$ 条指针。',
    },
    {
      id: 'py-k-3-3',
      section: '3.2',
      sectionTitle: '链表操作与双指针',
      title: '链表双指针三大高频模型（中点、判环与原地反转）',
      tag: '高频考点',
      summary:
        '双指针能在 $O(n)$ 时间、$O(1)$ 额外空间解决绝大多数链表难题：① **快慢指针**（`fast` 每次走 $2$ 步，`slow` 走 $1$ 步）一次遍历即可定位中点，或由 Floyd 判圈法判断是否有环；② **三指针反转**（`prev, cur, nxt`）原地倒转全部箭头；③ **间距 $k$ 双指针**一次扫描定位倒数第 $k$ 个结点。',
      formula:
        '\\text{Floyd 判环}: \\; 2(a + b) = a + b + kL \\implies a = kL - b \\;(\\text{从头与相遇点同速出发必遇环入口})',
      intuition:
        '操场套圈原理：快指针比慢指针每步多跑 $1$ 格，只要有环，快指针一定会在慢指针走完第一圈前从背后精准追上并相遇（绝对不会“跨过去”错过！）。',
      pitfall:
        '快慢指针循环条件必须先判 `fast` 再判 `fast.next`：`while fast and fast.next:`；如果反写成 `while fast.next and fast:`，当 `fast` 为 `None` 时直接触发 `AttributeError`！',
    },
    {
      id: 'py-k-3-4',
      section: '3.3',
      sectionTitle: '栈与表达式求值',
      title: '栈（LIFO）性质、合法出栈序列与卡特兰数',
      tag: '重要公式',
      summary:
        '栈遵循**后进先出（LIFO）**原则，在 Python 中直接用 `list` 的 `append()` 和 `pop()` 即可实现 $O(1)$ 入栈/出栈。$n$ 个元素按 $1,2,\\dots,n$ 依次进栈，所有合法的出栈序列总数为第 $n$ 个**卡特兰数（Catalan Number）** $C_n$。',
      formula:
        'C_n = \\frac{1}{n+1}\\binom{2n}{n} = \\frac{(2n)!}{(n+1)!\\,n!}, \\qquad C_1=1,\\; C_2=2,\\; C_3=5,\\; C_4=14,\\; C_5=42',
      intuition:
        '判断某出栈序列是否合法只需一条铁律：**对于任何已出栈的大数 $k$，排在它后面出栈且比它小的所有数必须严格降序排列**！因为它们在 $k$ 出栈时全压在栈底，只能倒着弹出。',
      pitfall:
        '期末选择高频：进栈序列为 $1,2,3,4$，问“哪个不可能是出栈序列”——立刻找“大数后面出现先小后大”的违例，如 `4, 1, 3, 2` 中 $4$ 后面的 $1, 3, 2$ 非降序（$1$ 在 $3$ 前弹出绝无可能），瞬间秒杀！',
    },
    {
      id: 'py-k-3-5',
      section: '3.3',
      sectionTitle: '栈与表达式求值',
      title: '后缀表达式（逆波兰式）求值与单调栈',
      tag: '高频考点',
      summary:
        '后缀表达式不含括号、计算顺序唯一：从左到右扫描，遇操作数入栈，遇二元运算符弹出栈顶两个数（先弹出的是**右操作数** `b`，后弹出的是**左操作数** `a`），计算 `a op b` 后压回栈中。中缀转后缀时维护运算符栈，当栈顶优先级 $\\ge$ 当前运算符时持续弹出输出。单调栈可在 $O(n)$ 内为每个元素找到左/右侧第一个更大（或更小）元素。',
      formula:
        '\\text{单调栈}: \\; \\text{每个元素最多入栈 } 1 \\text{ 次、出栈 } 1 \\text{ 次} \\implies T(n) = O(n)',
      intuition:
        '单调栈就像站队看风景：新来一个更高的人时，前面比他矮的人永远被挡住不可能再成为后续人的“下一个更高者”，直接请他们出栈并结算答案！',
      pitfall:
        '计算减法和除法时千万别把左右操作数弹反！`a - b` 在后缀式 `a b -` 中先弹出 `b` 再弹出 `a`；如果写成 `b - a` 符号全反！',
    },
    {
      id: 'py-k-3-6',
      section: '3.4',
      sectionTitle: '队列循环队列与KMP直觉',
      title: '循环队列判满公式与 KMP 串匹配 `next`（LPS）直觉',
      tag: '核心定理',
      summary:
        '容量为 $M$ 的循环队列通常**牺牲一个存储单元**区分队空与队满：队空条件 `front == rear`，队满条件 `(rear + 1) % M == front`，最多存 $M - 1$ 个元素。串匹配中朴素暴力匹配最坏需 $O(nm)$；**KMP 算法**预处理模式串 $P$ 的最长相等真前后缀数组 `lps`（又称 `next` 数组），失配时主串指针 $i$ **永不回退**，总时间降至 $O(n + m)$。',
      formula:
        '\\text{队满}: (\\text{rear} + 1) \\bmod M = \\text{front}, \\qquad T_{\\text{KMP}} = O(n + m)',
      intuition:
        'KMP 的精髓是“利用已经匹配成功的前缀信息跳过无用比较”：如果在模式串 `ABABAC` 的 `C` 处失配，你已经知道刚读过 `ABABA`，而它的后缀 `ABA` 恰等于开头前缀 `ABA`，直接把模式串向右滑过去对齐 `ABA` 继续比，主串根本不用往回走！',
      pitfall:
        '考试手算 `next` 数组时务必看清教材约定是 **0-indexed（`lps` 长度定义，`next[0] = 0` 或 `-1`）** 还是 **1-indexed（严蔚敏版 `next[1] = 0`）**！两者本质相差一个偏移量 $1$，看清首项定义即可无错换算。',
    },
  ],
  techniques: [
    {
      id: 'py-tech-3-1',
      badge: '必杀技 01',
      title: '哨兵头结点 + 双指针链表万能代码模板',
      scenario: '手写单链表反转、删除倒数第 $k$ 个结点、合并两个有序链表及判断链表是否有环。',
      steps: [
        '凡是可能改动头结点的操作（如删除、合并），第一时间建立 `dummy = ListNode(0, head)`，最终返回 `dummy.next`。',
        '反转链表牢记“三变量循环”：`prev, cur = None, head`，循环内四步：`nxt = cur.next` $\\to$ `cur.next = prev` $\\to$ `prev = cur` $\\to$ `cur = nxt`。',
        '找倒数第 $k$ 个结点：先让 `fast` 从 `dummy` 先走 $k$ 步，再让 `fast` 与 `slow` 同步走到 `fast.next is None`，此时 `slow.next` 即目标结点！',
      ],
      keyFormula:
        'T_{\\text{reverse}} = O(n), \\qquad S_{\\text{reverse}} = O(1) \\;(\\text{原地指针翻转})',
      exampleTitle: '【期末必考代码】原地反转单链表 + Floyd 快慢指针判环',
      exampleSteps: [
        '完整可直接默写的标准 Python 模板：\n```python\nclass ListNode:\n    def __init__(self, val=0, nxt=None):\n        self.val = val\n        self.next = nxt\n\ndef reverse_list(head: ListNode) -> ListNode:\n    prev, cur = None, head\n    while cur:\n        nxt = cur.next     # 1. 保存后继\n        cur.next = prev    # 2. 反转箭头\n        prev, cur = cur, nxt  # 3. 整体右移\n    return prev\n\ndef has_cycle(head: ListNode) -> bool:\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            return True\n    return False\n```',
        '注意判环比较同一结点用 `slow is fast`（比较对象身份），绝不能写成 `slow.val == fast.val`（不同结点值可能恰好相同）！',
        '整个过程仅使用常数个指针变量，空间复杂度严格 $O(1)$。',
      ],
      warning: '反转链表若忘记先用 `nxt = cur.next` 存下后继，执行 `cur.next = prev` 后剩余链表立即断链丢失！',
    },
    {
      id: 'py-tech-3-2',
      badge: '必杀技 02',
      title: '栈的括号匹配与中缀转后缀（调度场）模板',
      scenario: '括号合法性校验、逆波兰表达式求值、手算或编程实现中缀表达式转后缀表达式。',
      steps: [
        '括号匹配：建字典 `pairs = {")": "(", "]": "[", "}": "{"}`，遇左括号入栈，遇右括号检查栈非空且栈顶匹配，最后必须验证 `not stack`（防多余左括号）。',
        '中缀转后缀：操作数直接输出；`(` 直接入栈；`)` 不断弹栈输出直到弹出 `(`；运算符弹出所有优先级 $\\ge$ 自己的栈顶运算符（不含 `(`）再入栈；扫描结束后清空运算符栈。',
        '后缀求值：遇数入栈，遇符先弹右操作数 `b` 再弹左操作数 `a`，压回 `a op b`。',
      ],
      keyFormula:
        '\\text{prec}(+,-) = 1 < \\text{prec}(*,/) = 2, \\qquad T = O(n),\\; S = O(n)',
      exampleTitle: '【真题演练】手算 + 编程实现后缀表达式求值与括号校验',
      exampleSteps: [
        '标准 Python 实现（涵盖括号匹配与后缀求值）：\n```python\ndef is_valid_brackets(s: str) -> bool:\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stk = []\n    for ch in s:\n        if ch in pairs.values():\n            stk.append(ch)\n        elif ch in pairs:\n            if not stk or stk.pop() != pairs[ch]:\n                return False\n    return not stk\n\ndef eval_rpn(tokens: list[str]) -> int:\n    stk = []\n    for t in tokens:\n        if t in "+-*/":\n            b, a = stk.pop(), stk.pop()  # 注意先弹 b 后弹 a！\n            if t == "+": stk.append(a + b)\n            elif t == "-": stk.append(a - b)\n            elif t == "*": stk.append(a * b)\n            else: stk.append(int(a / b))  # 向零截断\n        else:\n            stk.append(int(t))\n    return stk[0]\n```',
        '例如中缀 `(3 + 4) * 5 - 6` 对应后缀 `3 4 + 5 * 6 -`，求值栈轨迹：`[3]` $\\to$ `[3,4]` $\\to$ `[7]` $\\to$ `[7,5]` $\\to$ `[35]` $\\to$ `[35,6]` $\\to$ `[29]`。',
        '注意逆波兰除法题目常规定向零取整，Python 中写成 `int(a / b)` 而非向负无穷取整的 `a // b`！',
      ],
      warning: '括号匹配结束后最容易漏写 `return not stk`：如果只输入 `"((("`，循环中不会报错，不判空栈就会误判为 `True`！',
    },
    {
      id: 'py-tech-3-3',
      badge: '必杀技 03',
      title: '单调栈秒杀“下一个更大元素”模板',
      scenario: '每日温度（多少天后更暖和）、下一个更大元素、柱状图最大矩形面积等线性扫描题。',
      steps: [
        '栈中存放**数组下标**（而非单纯存值），这样既能查 `nums[idx]` 又能立刻算出距离 `i - idx`。',
        '求“右侧第一个更大元素”时，维护一个从栈底到栈顶**单调递减**的栈。',
        '遍历下标 `i`：只要栈非空且 `nums[i] > nums[stk[-1]]`，不断弹栈 `top = stk.pop()` 并记录 `ans[top] = nums[i]`（或距离 `i - top`），最后把 `i` 入栈。',
      ],
      keyFormula:
        '\\forall i \\in [0, n-1]: \\; \\text{push } 1 \\text{ 次}, \\; \\text{pop } \\le 1 \\text{ 次} \\implies T(n) = O(n)',
      exampleTitle: '【高频编程题】计算每天要等几天才出现更高温度',
      exampleSteps: [
        '单调递减栈 $O(n)$ 模板代码：\n```python\ndef daily_temperatures(temps: list[int]) -> list[int]:\n    ans = [0] * len(temps)\n    stk = []  # 存放尚未找到更高温度的下标，对应温度单调递减\n    for i, t in enumerate(temps):\n        while stk and t > temps[stk[-1]]:\n            prev_i = stk.pop()\n            ans[prev_i] = i - prev_i\n        stk.append(i)\n    return ans\n\nprint(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))\n# 输出: [1, 1, 4, 2, 1, 1, 0, 0]\n```',
        '追踪核心步骤：遇到 `72` 时，`69` 和 `71` 依次出栈结算等待天数 `1` 和 `2`；遇到 `76` 时，`72` 和 `75` 依次出栈结算。',
        '循环结束后仍留在栈里的下标默认保持 `0`，天然符合“后面没有更高温度”的要求。',
      ],
      warning: '比较符号严格区分“更大”（`>`）还是“不小于”（`>=`），并且出栈条件必须用 `while` 而非 `if`！',
    },
    {
      id: 'py-tech-3-4',
      badge: '必杀技 04',
      title: '循环队列数组实现与 KMP `lps`（前缀函数）构造术',
      scenario: '循环队列入队出队下标计算，以及手算模式串 `next`/`lps` 数组与编写 KMP 匹配。',
      steps: [
        '循环队列：入队先存 `q[rear] = x` 再 `rear = (rear + 1) % M`；出队先取 `x = q[front]` 再 `front = (front + 1) % M`；元素个数恒为 `(rear - front + M) % M`。',
        'KMP 构造 `lps`（最长相等真前后缀长度）：双指针 `i` 扫描模式串，`j` 表示当前已匹配前缀长度。',
        '若 `p[i] == p[j]`，则 `j += 1; lps[i] = j`；否则只要 `j > 0` 就令 `j = lps[j - 1]` 回退（不断退到更短的相等真前后缀），匹配时同逻辑推进主串！',
      ],
      keyFormula:
        '\\text{lps}[i] = \\max\\{\\, k \\in [0, i] \\mid P[0..k-1] = P[i-k+1..i] \\,\\}',
      exampleTitle: '【核心算法代码】KMP 构造 `lps` 数组与 $O(n+m)$ 匹配',
      exampleSteps: [
        '干净易背的 15 行 KMP 全模板：\n```python\ndef kmp_search(text: str, pat: str) -> int:\n    if not pat:\n        return 0\n    # 1. 构建 lps (前缀函数) 数组\n    lps = [0] * len(pat)\n    j = 0\n    for i in range(1, len(pat)):\n        while j > 0 and pat[i] != pat[j]:\n            j = lps[j - 1]\n        if pat[i] == pat[j]:\n            j += 1\n            lps[i] = j\n    # 2. 主串扫描（i 永不回退）\n    j = 0\n    for i, ch in enumerate(text):\n        while j > 0 and ch != pat[j]:\n            j = lps[j - 1]\n        if ch == pat[j]:\n            j += 1\n            if j == len(pat):\n                return i - len(pat) + 1\n    return -1\n```',
        '手算验证 `pat = "ABABAC"`：`lps = [0, 0, 1, 2, 3, 0]`（对应位置 `4` 的 `"ABABA"` 最长相等真前后缀是 `"ABA"` 长度为 $3$）。',
        '注意两个 `for` 循环里的 `while` 失配回退语句长得一模一样，只需背一遍就能同时写对预处理和匹配！',
      ],
      warning: '手算 `lps` 时“真前后缀”**不能等于子串自身**（所以 `lps[0]` 恒为 `0`），例如 `"AAAA"` 的 `lps` 是 `[0, 1, 2, 3]` 而非 `[1, 2, 3, 4]`！',
    },
  ],
  flashcards: [
    {
      id: 'py-fc-3-1',
      category: '顺序表复杂度',
      frontTitle: 'Python `list` 头部插入与尾部插入的时间复杂度？',
      frontBody: '`lst.append(x)`、`lst.pop()`、`lst.insert(0, x)`、`lst.pop(0)` 分别是多少？',
      backTitle: '尾部摊还 $O(1)$，头部操作 $O(n)$',
      backBody: '底层是连续数组，在索引 $0$ 插入或删除必须把后面所有 $n$ 个引用依次右移或左移一位，耗费 $O(n)$。',
      mnemonic: '口诀：列表尾操作 $O(1)$，头操作 $O(n)$，双端队列换 `deque`。',
    },
    {
      id: 'py-fc-3-2',
      category: '链表 vs 顺序表',
      frontTitle: '顺序表与单链表在随机访问和已知位置插删上的对比？',
      frontBody: '何时优先用顺序表，何时优先用链表？',
      backTitle: '顺序表查快改慢，链表改快查慢',
      backBody: '顺序表随机访问 $O(1)$、中间插删 $O(n)$ 且缓存局部性极佳；单链表按位查找 $O(n)$，已知前驱结点指针时插删仅 $O(1)$。',
      mnemonic: '口诀：数组下标秒定位，链表改链不搬家。',
    },
    {
      id: 'py-fc-3-3',
      category: '链表操作',
      frontTitle: '单链表在结点 `p` 后插入新结点 `node` 的两行代码顺序？',
      frontBody: '为什么不能先写 `p.next = node`？',
      backTitle: '先 `node.next = p.next`，再 `p.next = node`',
      backBody: '若先改 `p.next = node`，原来 `p` 后面的所有结点地址立即丢失，导致断链且 `node.next = p.next` 会变成自环！',
      mnemonic: '口诀：先连后，再断前；先后颠倒必断链。',
    },
    {
      id: 'py-fc-3-4',
      category: '快慢指针',
      frontTitle: '如何一次遍历找到单链表的中间结点？',
      frontBody: '设 `slow = fast = head`，循环条件怎么写才不空指针报错？',
      backTitle: '`while fast and fast.next:` 每次 `slow` 走 $1$ 步，`fast` 走 $2$ 步',
      backBody: '当 `fast` 到达链表末尾时，`slow` 恰好停在正中（偶数长度时偏右中点；若 `fast = head.next` 则偏左中点）。',
      mnemonic: '口诀：快二慢一防空指，必先判 `fast` 再 `fast.next`。',
    },
    {
      id: 'py-fc-3-5',
      category: '栈与卡特兰数',
      frontTitle: '$n$ 个元素依次进栈，合法出栈序列总数是多少？',
      frontBody: '写出公式并记住 $n = 3, 4, 5$ 的具体数值。',
      backTitle: '$C_n = \\frac{1}{n+1}\\binom{2n}{n}$：$C_3=5,\\; C_4=14,\\; C_5=42$',
      backBody: '卡特兰数同时也是 $n$ 对合法括号排列数、$n$ 个结点能构成的不同形态二叉树总数。',
      mnemonic: '口诀：卡特兰前五项 `1, 2, 5, 14, 42`，括号出栈二叉树全靠它。',
    },
    {
      id: 'py-fc-3-6',
      category: '出栈判定',
      frontTitle: '如何一眼判断一个出栈序列是否合法？',
      frontBody: '进栈顺序 $1,2,3,4,5$，序列 `4, 5, 2, 3, 1` 合法吗？',
      backTitle: '不合法！（$4$ 后面比 $4$ 小的 `2, 3, 1` 未严格降序）',
      backBody: '当 $4$ 出栈时，$1,2,3$ 均已进栈且自底向上按 $1,2,3$ 排列，因此它们之后弹出只能按 $3,2,1$ 降序，绝不可能 `2` 比 `3` 先出。',
      mnemonic: '口诀：大数后头小数群，必须严格往下降。',
    },
    {
      id: 'py-fc-3-7',
      category: '表达式求值',
      frontTitle: '后缀表达式 `8 2 / 3 -` 的计算结果是什么？',
      frontBody: '遇到减号或除号时，先出栈的是左操作数还是右操作数？',
      backTitle: '结果为 `1`（先弹右操作数，后弹左操作数）',
      backBody: '`8 2 /` 先弹 `2`（右）再弹 `8`（左）得 $8 / 2 = 4$；接着 `4 3 -` 先弹 `3` 再弹 `4` 得 $4 - 3 = 1$。',
      mnemonic: '口诀：后缀求值看栈顶，先弹右数后弹左。',
    },
    {
      id: 'py-fc-3-8',
      category: '循环队列',
      frontTitle: '容量为 $M$ 的循环队列（牺牲一格），队空、队满和长度公式？',
      frontBody: '为什么不能直接用 `front == rear` 同时表示队空和队满？',
      backTitle: '空：`front == rear`；满：`(rear+1) % M == front`；长：`(rear - front + M) % M`',
      backBody: '牺牲一个单元消除二义性，最多存放 $M - 1$ 个元素；求长度时加 $M$ 再模 $M$ 是为了防止 `rear < front` 时出现负数（虽然 Python `%` 天然非负，但标准公式必写 `+ M`）。',
      mnemonic: '口诀：追尾留一格，求长加 $M$ 再取模。',
    },
    {
      id: 'py-fc-3-9',
      category: '双端队列',
      frontTitle: '为什么 Python 实现队列和 BFS 要用 `collections.deque`？',
      frontBody: '`deque` 的两端进出和中间随机访问复杂度分别是多少？',
      backTitle: '两端 `append`/`popleft` 严格 $O(1)$，中间索引 $O(n)$',
      backBody: '`deque` 底层是固定大小内存块的双向链表，首尾增删均为 $O(1)$，完全消除 `list.pop(0)` 的 $O(n)$ 搬移开销。',
      mnemonic: '口诀：BFS 和队列首选 `deque`，`popleft()` 永远 $O(1)$。',
    },
    {
      id: 'py-fc-3-10',
      category: 'KMP 串匹配',
      frontTitle: 'KMP 算法相比朴素暴力匹配快在哪里？时间复杂度？',
      frontBody: '模式串 `"ABABAA"` 的最长相等真前后缀 `lps` 数组是什么？',
      backTitle: '主串指针不回退，$O(n + m)$；`lps = [0, 0, 1, 2, 3, 1]`',
      backBody: '位置 $5$ 的 `"ABABAA"` 首尾最长相等真前后缀是 `"A"`（长度 $1$），故 `lps[5] = 1`。预处理 $O(m)$ + 匹配 $O(n)$ = $O(n + m)$。',
      mnemonic: '口诀：暴力失配双回头，KMP 主串只向前，全靠前后缀表 `lps`。',
    },
  ],
  quests: [
    {
      id: 'py-q-3-1',
      levelNumber: 1,
      title: '线性表与链表基础关',
      subtitle: '动态数组复杂度、链表指针操作与双端队列',
      difficulty: '入门',
      description: '掌握顺序表、单链表和 `deque` 的核心操作复杂度与指针安全。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'py-q-3-1-1',
          prompt: '在 Python 中，对长度为 $n$ 的 `list` 执行下列哪项操作的最坏时间复杂度是 $O(n)$？',
          options: [
            '`lst[n // 2]` 随机读取',
            '`lst.pop()` 删除末尾元素',
            '`lst.pop(0)` 删除首元素',
            '`len(lst)` 获取长度',
          ],
          correctIndex: 2,
          explanation:
            '`list` 底层是连续数组，`pop(0)` 删除头部后必须将剩余 $n-1$ 个元素引用全部左移一位，耗时 $O(n)$；其余三项均为 $O(1)$。',
          keyPoint: '顺序表头删 $O(n)$ 复杂度',
        },
        {
          id: 'py-q-3-1-2',
          prompt: '在单链表中，已知指针 `p` 指向某非尾结点，要在 `p` 之后插入新结点 `s`，正确的指针修改顺序是：',
          options: [
            '`p.next = s; s.next = p.next`',
            '`s.next = p.next; p.next = s`',
            '`p.next = s.next; s.next = p`',
            '两行顺序任意，结果相同',
          ],
          correctIndex: 1,
          explanation:
            '必须先保存原后继关系 `s.next = p.next`，再让 `p.next = s`；若先执行 `p.next = s`，原后继链直接丢失且产生自环。',
          keyPoint: '单链表插入指针顺序',
        },
        {
          id: 'py-q-3-1-3',
          prompt: '以下关于链表与顺序表的对比，说法**正确**的是：',
          options: [
            '单链表支持 $O(1)$ 时间按索引随机访问第 $i$ 个元素',
            '在单链表头部插入结点需要移动其余所有结点',
            '引入哨兵头结点（Dummy Node）可以统一头结点与普通结点的删除逻辑',
            '顺序表比链表占用更多的指针额外存储空间',
          ],
          correctIndex: 2,
          explanation:
            '单链表按索引查找需 $O(n)$；单链表头插仅 $O(1)$；链表每个结点需额外存指针域；哨兵头结点能让头结点拥有前驱，极大简化边界判断。',
          keyPoint: '顺序表与链表特性对比',
        },
        {
          id: 'py-q-3-1-4',
          prompt: '使用快慢指针判断单链表是否有环时，最安全的 `while` 循环条件写法是：',
          options: [
            '`while fast.next and fast:`',
            '`while slow and fast:`',
            '`while fast and fast.next:`',
            '`while fast.next.next:`',
          ],
          correctIndex: 2,
          explanation:
            '逻辑 `and` 短路求值：必须先检查 `fast` 非空，再检查 `fast.next` 非空，才能在循环体中安全执行 `fast = fast.next.next`。',
          keyPoint: '快慢指针空指针防御',
        },
      ],
    },
    {
      id: 'py-q-3-2',
      levelNumber: 2,
      title: '栈与队列应用关',
      subtitle: '合法出栈序列、卡特兰数、后缀求值与循环队列',
      difficulty: '进阶',
      description: '精通栈与队列的高频期末选择与手算题型。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'py-q-3-2-1',
          prompt: '元素按 `1, 2, 3, 4, 5` 的顺序依次进栈（进栈过程中可随时出栈），下列哪一个**不可能**是合法的出栈序列？',
          options: [
            '`3, 2, 1, 5, 4`',
            '`2, 4, 3, 5, 1`',
            '`4, 3, 5, 1, 2`',
            '`1, 2, 3, 4, 5`',
          ],
          correctIndex: 2,
          explanation:
            '在 `4, 3, 5, 1, 2` 中，$4$ 出栈时 $1, 2$ 已经在栈中且 $2$ 在 $1$ 上方，故 $2$ 必须早于 $1$ 出栈，绝不可能出现 `1` 在 `2` 前面！',
          keyPoint: '合法出栈序列判定铁律',
        },
        {
          id: 'py-q-3-2-2',
          prompt: '$4$ 个不同元素按固定顺序依次进栈，能够得到的不同合法出栈序列总数为：',
          options: ['`12`', '`14`', '`16`', '`24`'],
          correctIndex: 1,
          explanation:
            '由卡特兰数公式 $C_4 = \\frac{1}{4+1}\\binom{8}{4} = \\frac{70}{5} = 14$。',
          keyPoint: '卡特兰数计数',
        },
        {
          id: 'py-q-3-2-3',
          prompt: '后缀表达式 `5 1 2 + 4 * + 3 -` 的计算结果是：',
          options: ['`14`', '`17`', '`25`', '`11`'],
          correctIndex: 0,
          explanation:
            '对应中缀表达式为 $5 + (1 + 2) \\times 4 - 3 = 5 + 12 - 3 = 14$。栈追踪：`[5]` $\\to$ `[5,1,2]` $\\to$ `[5,3]` $\\to$ `[5,3,4]` $\\to$ `[5,12]` $\\to$ `[17]` $\\to$ `[17,3]` $\\to$ `[14]`。',
          keyPoint: '逆波兰后缀表达式求值',
        },
        {
          id: 'py-q-3-2-4',
          prompt: '一个容量为 $M = 8$ 的循环队列（数组下标 $0\\dots 7$，牺牲一格判满），当前 `front = 6`, `rear = 2`，队列中的元素个数是：',
          options: ['`3`', '`4`', '`5`', '`6`'],
          correctIndex: 1,
          explanation:
            '代入循环队列长度公式 $(\\text{rear} - \\text{front} + M) \\bmod M = (2 - 6 + 8) \\bmod 8 = 4$（占据下标 $6, 7, 0, 1$）。',
          keyPoint: '循环队列元素个数计算',
        },
      ],
    },
    {
      id: 'py-q-3-3',
      levelNumber: 3,
      title: '单调栈与 KMP Boss 关',
      subtitle: '中缀转后缀、单调栈摊还分析与 KMP `lps` 计算',
      difficulty: 'Boss',
      description: '攻克第 3 章最高频算法压轴题与串匹配手算题。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'py-q-3-3-1',
          prompt: '中缀表达式 `a + b * c - (d + e)` 转换为标准后缀表达式是：',
          options: [
            '`a b + c * d e + -`',
            '`a b c * + d e + -`',
            '`a b c * d e + - +`',
            '`a b c + * d e - +`',
          ],
          correctIndex: 1,
          explanation:
            '按优先级加全括号：`((a + (b * c)) - (d + e))`，逐层将运算符移到对应括号右侧得 `a b c * + d e + -`。',
          keyPoint: '中缀表达式转后缀表达式',
        },
        {
          id: 'py-q-3-3-2',
          prompt: '使用单调栈求解长度为 $n$ 的数组中每个元素的“右侧第一个更大元素”，代码含 `for` 嵌套 `while`，其总时间复杂度为：',
          options: ['$O(n^2)$', '$O(n \\log n)$', '$O(n)$', '$O(1)$'],
          correctIndex: 2,
          explanation:
            '尽管写法上是 `for` 套 `while`，但每个下标至多入栈 $1$ 次、出栈 $1$ 次，总栈操作次数不超过 $2n$，摊还总时间严格为 $O(n)$。',
          keyPoint: '单调栈 $O(n)$ 摊还复杂度证明',
        },
        {
          id: 'py-q-3-3-3',
          prompt: '在 KMP 算法中，模式串 `P = "AABAAB"` 对应的 0-indexed 最长相等真前后缀数组 `lps` 为：',
          options: [
            '`[0, 1, 0, 1, 2, 3]`',
            '`[0, 1, 0, 1, 2, 2]`',
            '`[0, 0, 1, 1, 2, 3]`',
            '`[0, 1, 1, 2, 2, 3]`',
          ],
          correctIndex: 0,
          explanation:
            '逐前缀计算：`"A"` $\\to 0$；`"AA"` $\\to 1$ (`A`)；`"AAB"` $\\to 0$；`"AABA"` $\\to 1$ (`A`)；`"AABAA"` $\\to 2$ (`AA`)；`"AABAAB"` $\\to 3$ (`AAB`)，得 `[0, 1, 0, 1, 2, 3]`。',
          keyPoint: 'KMP `lps` 前缀函数手算',
        },
        {
          id: 'py-q-3-3-4',
          prompt: '用两个栈 `s1`（入队栈）和 `s2`（出队栈）模拟一个队列，仅在 `s2` 为空时将 `s1` 全部元素倒入 `s2`，则 $n$ 次混合入队/出队操作的摊还单次时间复杂度为：',
          options: ['$O(n)$', '$O(\\log n)$', '$O(1)$', '$O(n^2)$'],
          correctIndex: 2,
          explanation:
            '每个元素最多经历：进 `s1`（$1$ 次）$\\to$ 从 `s1` 倒入 `s2`（$1$ 次）$\\to$ 从 `s2` 出队（$1$ 次），共常数 $3$ 次栈操作，因此单次操作摊还时间复杂度为 $O(1)$。',
          keyPoint: '双栈模拟队列的摊还分析',
        },
      ],
    },
  ],
}
