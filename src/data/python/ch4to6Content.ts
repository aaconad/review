import type { PythonChapterContent } from './ch1to3Content'

export interface SortingAlgorithmRow {
  name: string
  category: string
  avgTime: string
  worstTime: string
  bestTime: string
  space: string
  stable: boolean
  feature: string
}

/**
 * 第 6 章黄金速查表：八大经典排序算法全景对比
 */
export const SORTING_ALGORITHMS_TABLE: SortingAlgorithmRow[] = [
  {
    name: '直接插入排序',
    category: '插入类',
    avgTime: '$O(n^2)$',
    worstTime: '$O(n^2)$',
    bestTime: '$O(n)$',
    space: '$O(1)$',
    stable: true,
    feature: '基本有序或小规模数据时极快，Timsort 底层子算法之一；每趟将当前元素插到左侧有序区。',
  },
  {
    name: '希尔排序',
    category: '插入类',
    avgTime: '$O(n^{1.3})$',
    worstTime: '$O(n^2)$',
    bestTime: '$O(n \\log n)$',
    space: '$O(1)$',
    stable: false,
    feature: '按递减增量分组做插入排序，突破 $O(n^2)$ 屏障；跨组跳跃移动导致不稳定。',
  },
  {
    name: '冒泡排序',
    category: '交换类',
    avgTime: '$O(n^2)$',
    worstTime: '$O(n^2)$',
    bestTime: '$O(n)$',
    space: '$O(1)$',
    stable: true,
    feature: '相邻两两比较交换，加 `swapped` 标志位可在已有序时 $O(n)$ 提前退出；每趟沉底 $1$ 个最值。',
  },
  {
    name: '快速排序',
    category: '交换类',
    avgTime: '$O(n \\log n)$',
    worstTime: '$O(n^2)$',
    bestTime: '$O(n \\log n)$',
    space: '$O(\\log n)$',
    stable: false,
    feature: '平均常数最小的内排序王者；枢纽选极值（已有序）退化至 $O(n^2)$，随机化或三数取中可化解。',
  },
  {
    name: '简单选择排序',
    category: '选择类',
    avgTime: '$O(n^2)$',
    worstTime: '$O(n^2)$',
    bestTime: '$O(n^2)$',
    space: '$O(1)$',
    stable: false,
    feature: '比较次数恒为 $\\frac{n(n-1)}{2}$ 与初始序列无关，交换次数最多 $n-1$ 次；远距离交换破坏稳定性。',
  },
  {
    name: '堆排序',
    category: '选择类',
    avgTime: '$O(n \\log n)$',
    worstTime: '$O(n \\log n)$',
    bestTime: '$O(n \\log n)$',
    space: '$O(1)$',
    stable: false,
    feature: '建堆 $O(n)$ + 反复取顶下滤 $O(n \\log n)$；原地 $O(1)$ 空间且最坏不退化，极适合 Top-$K$ 问题。',
  },
  {
    name: '归并排序',
    category: '归并类',
    avgTime: '$O(n \\log n)$',
    worstTime: '$O(n \\log n)$',
    bestTime: '$O(n \\log n)$',
    space: '$O(n)$',
    stable: true,
    feature: '唯一兼具最坏 $O(n \\log n)$ 与稳定性的比较排序；适合链表排序、外部排序与求逆序对总数。',
  },
  {
    name: '基数排序',
    category: '非比较类',
    avgTime: '$O(d(n + r))$',
    worstTime: '$O(d(n + r))$',
    bestTime: '$O(d(n + r))$',
    space: '$O(n + r)$',
    stable: true,
    feature: '按低位优先（LSD）借助 $r$ 个队列分配收集 $d$ 趟，突破比较排序 $\\Omega(n \\log n)$ 下界。',
  },
]

// ============================================================================
// 第 4 章：树、二叉树、BST 与堆
// ============================================================================
export const PY_CH4_CONTENT: PythonChapterContent = {
  id: 4,
  code: '第 4 章',
  title: '树、二叉树、BST 与堆',
  subtitle: '树与二叉树性质、四种遍历与还原、二叉搜索树 BST、堆 heapq 与哈夫曼树',
  keyFormula:
    'n_0 = n_2 + 1, \\qquad h_{\\text{complete}} = \\lfloor \\log_2 n \\rfloor + 1, \\qquad \\text{WPL} = \\sum_{i=1}^{m} w_i l_i',
  sections: [
    { code: '全部', title: '全部 4 节' },
    { code: '4.1', title: '树与二叉树性质' },
    { code: '4.2', title: '四种遍历与还原' },
    { code: '4.3', title: '二叉搜索树BST' },
    { code: '4.4', title: '堆heapq与哈夫曼树' },
  ],
  knowledge: [
    {
      id: 'py-k-4-1',
      section: '4.1',
      sectionTitle: '树与二叉树性质',
      title: '二叉树五大黄金性质与完全二叉树下标映射',
      tag: '重要公式',
      summary:
        '任意非空二叉树中，叶子结点数 $n_0$ 与度为 $2$ 的结点数 $n_2$ 恒满足 $n_0 = n_2 + 1$。第 $k$ 层（根为第 $1$ 层）至多有 $2^{k-1}$ 个结点；高为 $h$ 的二叉树至多有 $2^h - 1$ 个结点。含 $n$ 个结点的完全二叉树高度为 $\\lfloor \\log_2 n \\rfloor + 1$，且度为 $1$ 的结点个数 $n_1$ 只能是 $0$（$n$ 为奇数）或 $1$（$n$ 为偶数）。',
      formula:
        'n = n_0 + n_1 + n_2 = n_1 + 2n_2 + 1 \\implies n_0 = n_2 + 1, \\qquad \\text{0-idx: } \\text{left}=2i+1,\\; \\text{right}=2i+2,\\; \\text{parent}=\\left\\lfloor \\frac{i-1}{2} \\right\\rfloor',
      intuition:
        '为什么 $n_0 = n_2 + 1$？从“边数 = 总结点数 $- 1$”看：每个度为 $2$ 的结点向下发出 $2$ 条边，度为 $1$ 的发 $1$ 条边，叶子发 $0$ 条边，列方程 $n_0 + n_1 + n_2 - 1 = 0\\cdot n_0 + 1\\cdot n_1 + 2\\cdot n_2$ 一步消去 $n_1$ 即得！',
      pitfall:
        '数组存储完全二叉树务必分清起点下标：Python `heapq` 使用 **0-indexed**（左孩子 $2i+1$、右孩子 $2i+2$、父结点 $\\lfloor \\frac{i-1}{2} \\rfloor$）；教材纸笔题常使用 **1-indexed**（左孩子 $2i$、右孩子 $2i+1$、父结点 $\\lfloor \\frac{i}{2} \\rfloor$），千万别混套公式！',
    },
    {
      id: 'py-k-4-2',
      section: '4.2',
      sectionTitle: '四种遍历与还原',
      title: '前/中/后/层序遍历及二叉树唯一还原定理',
      tag: '核心定理',
      summary:
        '深度优先遍历按根访问时机分为**前序（根左右）**、**中序（左根右）**、**后序（左右根）**，时间均为 $O(n)$，递归栈空间为树高 $O(h)$；广度优先**层序遍历**借助 `collections.deque` 按层展开，空间为最大层宽 $O(w)$。**中序遍历 + 前序（或后序/层序）遍历**可唯一确定一棵二叉树（假设结点值互异），但仅靠**前序 + 后序**无法唯一还原！',
      formula:
        '\\text{Preorder} + \\text{Inorder} \\implies \\text{Unique Tree}, \\qquad \\text{Postorder} + \\text{Inorder} \\implies \\text{Unique Tree}',
      intuition:
        '前序的第一个元素（或后序的最后一个元素）负责**指认根节点**，而中序遍历负责**以根节点为刀，将剩余元素一分为二划出左子树和右子树**。缺了中序，当某结点只有一个孩子时根本分不清它是左孩子还是右孩子！',
      pitfall:
        '期末概念陷阱：若某二叉树的前序序列与后序序列**恰好完全相反**，说明该树高度等于 $n$（每层只有一个结点，即退化成单链，不存在度为 $2$ 的结点）。',
    },
    {
      id: 'py-k-4-3',
      section: '4.3',
      sectionTitle: '二叉搜索树BST',
      title: '二叉搜索树（BST）核心性质、查找插删与退化风险',
      tag: '高频考点',
      summary:
        'BST 满足任意结点的左子树所有键 $<$ 根键 $<$ 右子树所有键，其**中序遍历结果严格递增**（判定合法 BST 的充要条件）。查找、插入、删除操作的时间复杂度均为 $O(h)$：平衡时 $O(\\log n)$，但若按有序序列依次插入会退化成单链，复杂度恶化至 $O(n)$。',
      formula:
        '\\text{BST 中序序列严格递增}, \\qquad T_{\\text{BST}} = O(h) \\in \\big[O(\\log n),\\; O(n)\\big]',
      intuition:
        '删除 BST 中**同时有左右子树**的结点时，不能直接删空留洞，只需找它的**中序后继**（右子树最左下角结点，或中序前驱即左子树最右下角结点）顶替其值，再删去那个最多只有一个孩子的替身结点即可！',
      pitfall:
        '判断一棵树是否是合法 BST 的经典错误是“只比较 `left.val < root.val < right.val`”！反例：根为 `10`，右孩子为 `15`，`15` 的左孩子为 `6`（`6 < 15` 却违背了右子树必须全部 $> 10$！）。正确做法是维护上下界 `(low, high)` 区间递归校验或直接检验中序遍历严格递增。',
    },
    {
      id: 'py-k-4-4',
      section: '4.3',
      sectionTitle: '二叉搜索树BST',
      title: '平衡二叉树（AVL 树）平衡因子与四种旋转',
      tag: '核心定义',
      summary:
        'AVL 树是任意结点左右子树高度差（平衡因子 $\\text{BF} = h_L - h_R$）的绝对值不超过 $1$ 的 BST，严格保证树高 $h = O(\\log n)$。插入破坏平衡时只需调整离插入点最近的最小不平衡子树：LL 型右单旋、RR 型左单旋、LR 型先左旋再右旋、RL 型先右旋再左旋。',
      formula:
        '\\forall v \\in T: \\; |h(v_L) - h(v_R)| \\le 1, \\qquad N_h = N_{h-1} + N_{h-2} + 1 \\;(\\text{高 } h \\text{ 最少结点数})',
      intuition:
        '记旋转口诀看失衡路径前两步方向：同向一刀顺势拎起（LL 右旋、RR 左旋），折线先掰直再顺势拎起（LR 先左后右、RL 先右后左）；旋转后始终保持中序遍历序列不变！',
      pitfall:
        '期末高频计算题：高度为 $h$ 的 AVL 树最少有多少结点？递推式类似斐波那契：$N_1 = 1, N_2 = 2, N_3 = 4, N_4 = 7, N_5 = 12, N_6 = 20$（满足 $N_h = F_{h+2} - 1$），切勿误算成 $2^{h-1}$！',
    },
    {
      id: 'py-k-4-5',
      section: '4.4',
      sectionTitle: '堆heapq与哈夫曼树',
      title: '二叉堆性质、Floyd 线性建堆与 Python `heapq` 模块',
      tag: '高频考点',
      summary:
        '二叉堆是满足堆序性（小根堆父 $\\le$ 子，大根堆父 $\\ge$ 子）的**完全二叉树**。插入 `heappush` 上浮耗时 $O(\\log n)$，弹出堆顶 `heappop` 末位补顶下滤耗时 $O(\\log n)$，而自底向上对所有非叶结点执行下滤建堆 `heapify` 总时间仅为**线性 $O(n)$**！Python 标准库 `heapq` 原生只提供**小根堆**，模拟大根堆需存入相反数 `-x`。',
      formula:
        'T_{\\text{heapify}} = \\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil \\cdot O(h) = O(n), \\qquad \\text{Top-}K: O(n \\log K)',
      intuition:
        '为什么建堆不是 $O(n \\log n)$ 而是 $O(n)$？因为越底层的结点数量越多（底层占一半结点，下滤步数为 $0$），真正需要长距离下滤的靠近树根的结点少得可怜，加权级数 $\\sum \\frac{h}{2^h} = 2$ 收敛为常数！',
      pitfall:
        '求海量数据中**最大的前 $K$ 个数（Top-$K$ 最大）**，应该维护一个大小为 $K$ 的**小根堆**（而非大根堆！）：堆顶是当前前 $K$ 大的“守门员（门槛）”，新元素只有大于堆顶才踢掉堆顶入堆，时间仅 $O(n \\log K)$、空间仅 $O(K)$！',
    },
    {
      id: 'py-k-4-6',
      section: '4.4',
      sectionTitle: '堆heapq与哈夫曼树',
      title: '哈夫曼树（最优二叉树）、WPL 与前缀编码',
      tag: '重要公式',
      summary:
        '给定 $m$ 个带权叶子 $w_1, \\dots, w_m$，**哈夫曼树**是使带权路径长度 $\\text{WPL} = \\sum_{i=1}^m w_i l_i$ 最小的二叉树。贪心构造：每次从森林（小根堆）中取出权值**最小的两棵树**合并为新树放回，共合并 $m - 1$ 次，总结点数必为 $2m - 1$（且不含度为 $1$ 的结点）。左分支标 `0`、右分支标 `1` 得到最优**前缀编码**（任意字符编码都不是另一编码的前缀，译码无二义性）。',
      formula:
        '\\text{WPL} = \\sum_{i=1}^{m} w_i l_i = \\sum_{k=1}^{m-1} \\text{MergedNode}_k, \\qquad |V_{\\text{Huffman}}| = 2m - 1',
      intuition:
        '算 WPL 有一个超神速算定理：**哈夫曼树的 WPL 严格等于所有非叶合并结点的权值之和！** 因为每合并一次，子树中每个叶子的深度就 $+1$，正好给 WPL 贡献了该合并结点的权值。',
      pitfall:
        '哈夫曼树的**形态不一定唯一**（遇到相同权值时合并顺序或左右子树互换均可），但**最小 WPL 的数值永远唯一**！',
    },
  ],
  techniques: [
    {
      id: 'py-tech-4-1',
      badge: '必杀技 01',
      title: '二叉树递归四步心法 + 迭代层序模板',
      scenario: '求二叉树最大深度、翻转二叉树、判断对称/平衡二叉树、按层输出每层最大值。',
      steps: [
        '明确递归函数的“返回值契约”（例如 `height(root)` 返回以 `root` 为根的子树高度）。',
        '写好空结点基准条件 `if not root: return 0`（或 `return True`）。',
        '递归获取左、右子树结果后合并返回；涉及按层统计（如层平均值、右视图）则套用 `deque` + `for _ in range(len(q)):` 快照当前层宽。',
      ],
      keyFormula:
        'T_{\\text{DFS/BFS}} = O(n), \\qquad S_{\\text{DFS}} = O(h), \\qquad S_{\\text{BFS}} = O(w)',
      exampleTitle: '【期末核心代码】层序遍历分层输出 + 合法 BST 区间校验',
      exampleSteps: [
        '两段最常考的二叉树标准模板：\n```python\nfrom collections import deque\n\ndef level_order(root):\n    if not root:\n        return []\n    res, q = [], deque([root])\n    while q:\n        level = []\n        for _ in range(len(q)):  # 锁定当前层的结点个数\n            node = q.popleft()\n            level.append(node.val)\n            if node.left: q.append(node.left)\n            if node.right: q.append(node.right)\n        res.append(level)\n    return res\n\ndef is_valid_bst(root, low=float("-inf"), high=float("inf")) -> bool:\n    if not root:\n        return True\n    if not (low < root.val < high):\n        return False\n    return (is_valid_bst(root.left, low, root.val)\n            and is_valid_bst(root.right, root.val, high))\n```',
        '层序遍历中的 `for _ in range(len(q)):` 极为关键：它在循环开始时定格本层结点数，循环内入队的孩子属于下一层，不会混层。',
        '`is_valid_bst` 把合法开区间 `(low, high)` 一路透传下去，彻底根治只比直接左右孩子的经典错误。',
      ],
      warning: '写层序遍历时绝不要用 `list.pop(0)`，一定要 `from collections import deque` 并调用 `q.popleft()`！',
    },
    {
      id: 'py-tech-4-2',
      badge: '必杀技 02',
      title: '前序 + 中序手绘还原二叉树与建树代码',
      scenario: '期末纸笔必考：给出前序与中序（或后序与中序），求另一遍历序列或还原整棵二叉树。',
      steps: [
        '从前序首元素（或后序末元素）锁定当前子树的根节点 `root_val`。',
        '在中序序列中找到 `root_val` 的位置 `idx`，其左侧长度为 `left_size = idx - in_l` 的片段即左子树，右侧即右子树。',
        '按相同的结点个数 `left_size` 同步切分前序（或后序）序列，递归还原左、右子树。代码实现时用哈希表 `pos = {v: i for i, v in enumerate(inorder)}` 把查找降到 $O(1)$，整体 $O(n)$！',
      ],
      keyFormula:
        '\\text{哈希定位中序根}: T(n) = O(n) \\quad (\\text{不用哈希切片则是 } O(n^2))',
      exampleTitle: '【经典代码模板】由前序与中序 $O(n)$ 还原二叉树',
      exampleSteps: [
        '哈希索引 + 下标区间零切片复制模板：\n```python\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val, self.left, self.right = val, left, right\n\ndef build_tree(preorder: list[int], inorder: list[int]):\n    pos = {v: i for i, v in enumerate(inorder)}\n    def helper(pre_l, pre_r, in_l, in_r):\n        if pre_l > pre_r:\n            return None\n        root_val = preorder[pre_l]\n        idx = pos[root_val]\n        left_sz = idx - in_l\n        root = TreeNode(root_val)\n        root.left = helper(pre_l + 1, pre_l + left_sz, in_l, idx - 1)\n        root.right = helper(pre_l + left_sz + 1, pre_r, idx + 1, in_r)\n        return root\n    return helper(0, len(preorder) - 1, 0, len(inorder) - 1)\n```',
        '手算速查示例：前序 `ABDECF`，中序 `DBEAFC`。根为 `A`，中序切出左 `DBE`（3 个）与右 `FC`（2 个），同步切前序左 `BDE`、右 `CF`，瞬间得到后序 `DEBFCA`。',
        '传闭区间下标 `(pre_l, pre_r, in_l, in_r)` 避免了 Python 列表切片 $O(n)$ 复制开销。',
      ],
      warning: '给后序 + 中序建树时，根在 `postorder[post_r]`，左子树占 `[post_l, post_l + left_sz - 1]`，右子树占 `[post_l + left_sz, post_r - 1]`，注意右端点减去 $1$！',
    },
    {
      id: 'py-tech-4-3',
      badge: '必杀技 03',
      title: '`heapq` 实战双杀：Top-$K$ 最大与哈夫曼 WPL 速算',
      scenario: '在百万数据中找前 $K$ 大元素、合并果子/最优合并代价、构造哈夫曼树计算最小 WPL。',
      steps: [
        'Top-$K$ 最大：维护长度为 $K$ 的小根堆 `h`；当 `len(h) < k` 直接 `heappush`，否则若 `x > h[0]` 用 `heapreplace(h, x)` 踢出最小门槛。',
        '哈夫曼 WPL / 合并果子：直接对权值数组 `heapq.heapify(w)`，循环当 `len(w) > 1` 时弹出最小两个 `a, b`，将合并代价 `a + b` 累加进 `wpl` 并 `heappush(w, a + b)`。',
        '需要大根堆时，入堆存 `-x`，弹出后取 `-heappop(h)`。',
      ],
      keyFormula:
        'T_{\\text{Top-}K} = O(n \\log K), \\qquad T_{\\text{Huffman}} = O(m \\log m)',
      exampleTitle: '【高频代码模板】Top-$K$ 问题与哈夫曼最小 WPL 计算',
      exampleSteps: [
        '简洁高效的 `heapq` 标准写法：\n```python\nimport heapq\n\ndef top_k_largest(nums: list[int], k: int) -> list[int]:\n    heap = []\n    for x in nums:\n        if len(heap) < k:\n            heapq.heappush(heap, x)\n        elif x > heap[0]:\n            heapq.heapreplace(heap, x)\n    return sorted(heap, reverse=True)\n\ndef huffman_wpl(weights: list[int]) -> int:\n    h = weights[:]\n    heapq.heapify(h)\n    wpl = 0\n    while len(h) > 1:\n        a = heapq.heappop(h)\n        b = heapq.heappop(h)\n        wpl += a + b\n        heapq.heappush(h, a + b)\n    return wpl\n\nprint(huffman_wpl([2, 3, 5, 7, 11]))  # 输出: 60\n```',
        '追踪 `huffman_wpl([2, 3, 5, 7, 11])`：合 `2+3=5`（堆 `[5,5,7,11]`），合 `5+5=10`（堆 `[7,10,11]`），合 `7+10=17`（堆 `[11,17]`），合 `11+17=28`，非叶和 $5 + 10 + 17 + 28 = 60$！',
        '若仅需返回前 $K$ 大，Python 也内置了 `heapq.nlargest(k, nums)` 与 `heapq.nsmallest(k, nums)`。',
      ],
      warning: '当堆中元素是元组 `(priority, obj)` 且 `obj` 不可直接比较时（如 `TreeNode`），如果两个元素优先级相同会触发 `TypeError`，可加一个自增序号 `(priority, seq, obj)` 打破平局！',
    },
    {
      id: 'py-tech-4-4',
      badge: '必杀技 04',
      title: 'BST 节点删除“三情形分类法”',
      scenario: '手写或图解二叉搜索树（BST）删除指定键值 `key` 后的树形结构。',
      steps: [
        '递归定位目标结点：`key < root.val` 往左删，`key > root.val` 往右删。',
        '命中目标后分三种情况：① 叶子结点直接返回 `None`；② 仅有一侧子树时，直接返回非空的那一侧子树接管；',
        '③ **左右子树皆非空**：在右子树中一路向左找到最小结点 `succ`（中序后继），把 `root.val` 替换为 `succ.val`，再递归去右子树中删除 `succ.val`！',
      ],
      keyFormula:
        '\\text{succ}(u) = \\min(\\text{right}(u)), \\qquad T_{\\text{delete}} = O(h)',
      exampleTitle: '【标准代码】递归实现 BST 节点删除',
      exampleSteps: [
        '逻辑严密的 BST 删除模板：\n```python\ndef delete_bst(root, key: int):\n    if not root:\n        return None\n    if key < root.val:\n        root.left = delete_bst(root.left, key)\n    elif key > root.val:\n        root.right = delete_bst(root.right, key)\n    else:\n        if not root.left:\n            return root.right\n        if not root.right:\n            return root.left\n        # 情形 3：找右子树最小结点（中序后继）\n        succ = root.right\n        while succ.left:\n            succ = succ.left\n        root.val = succ.val\n        root.right = delete_bst(root.right, succ.val)\n    return root\n```',
        '由于 `succ` 是右子树最左下角结点，它绝对没有左孩子，因此 `delete_bst(root.right, succ.val)` 必然落入简单的情形 ① 或 ②，不会再次触发情形 ③。',
        '同理，也完全可以用左子树最大结点（中序前驱）替代，手算画图题中两种结果均合法。',
      ],
      warning: '递归调用完 `delete_bst(root.left, key)` 后必须把返回值重新接回 `root.left = ...`，否则父子链接不会更新！',
    },
  ],
  flashcards: [
    {
      id: 'py-fc-4-1',
      category: '二叉树性质',
      frontTitle: '二叉树中叶子数 $n_0$ 与度为 $2$ 结点数 $n_2$ 的关系？',
      frontBody: '已知一棵二叉树有 $12$ 个度为 $2$ 的结点和 $5$ 个度为 $1$ 的结点，共有多少个叶子？',
      backTitle: '$n_0 = n_2 + 1 = 13$（与 $n_1$ 无关！）',
      backBody: '由总结点数 $n = n_0 + n_1 + n_2$ 且总边数 $n - 1 = n_1 + 2n_2$，相减消去 $n_1$ 恒得 $n_0 = n_2 + 1$。',
      mnemonic: '口诀：叶子总比双叉多一个，$n_1$ 再多不掺和。',
    },
    {
      id: 'py-fc-4-2',
      category: '完全二叉树',
      frontTitle: '含 $n = 100$ 个结点的完全二叉树，有多少个叶子和多少个 $n_1$？',
      frontBody: '完全二叉树的 $n_1$ 取决于 $n$ 的什么性质？',
      backTitle: '$n_1 = 1$，$n_0 = 50$（公式 $n_0 = \\lceil \\frac{n}{2} \\rceil$）',
      backBody: '完全二叉树满足 $2n_0 + n_1 - 1 = n$。当 $n$ 为偶数时 $n_1 = 1$，$n_0 = \\frac{n}{2}$；当 $n$ 为奇数时 $n_1 = 0$，$n_0 = \\frac{n+1}{2}$，统一写作 $\\lceil \\frac{n}{2} \\rceil$。',
      mnemonic: '口诀：完全二叉树奇零偶一（$n_1$），叶子个数 $\\lceil \\frac{n}{2} \\rceil$。',
    },
    {
      id: 'py-fc-4-3',
      category: '遍历还原',
      frontTitle: '哪两种遍历组合可以唯一确定一棵二叉树？',
      frontBody: '仅知道前序遍历和后序遍历能唯一确定二叉树吗？',
      backTitle: '必须包含**中序**！（前+中，后+中，或层+中）',
      backBody: '前序+后序无法区分单支子树是左孩子还是右孩子；只有中序能以根为界切分出左右子树集合。',
      mnemonic: '口诀：无中序，不唯一；前中、后中、层中皆可定乾坤。',
    },
    {
      id: 'py-fc-4-4',
      category: '遍历栈深',
      frontTitle: '对 $n$ 个结点的二叉树做递归前/中/后序遍历，最坏空间复杂度？',
      frontBody: '什么形态的二叉树会达到最坏空间复杂度？',
      backTitle: '最坏 $O(n)$（退化为单支斜树），平衡时 $O(\\log n)$',
      backBody: '递归遍历空间取决于调用栈最大深度，即树的高度 $h \\in [\\lfloor \\log_2 n \\rfloor + 1, n]$。',
      mnemonic: '口诀：DFS 空间看树高 $O(h)$，BFS 空间看层宽 $O(w)$。',
    },
    {
      id: 'py-fc-4-5',
      category: 'BST 判定',
      frontTitle: '二叉搜索树（BST）的中序遍历有什么标志性特征？',
      frontBody: '对 BST 查找第 $k$ 小元素的最自然方法是什么？',
      backTitle: '中序遍历严格递增！中序走到第 $k$ 个即第 $k$ 小',
      backBody: '任意子树满足“左 $<$ 根 $<$ 右”，因此中序遍历（左根右）必然输出从小到大的有序序列。',
      mnemonic: '口诀：BST 遇中序，必出升序单。',
    },
    {
      id: 'py-fc-4-6',
      category: 'AVL 树',
      frontTitle: 'AVL 树插入失衡时的四种旋转对应口诀？',
      frontBody: '新结点插在最小不平衡子树左孩子的右子树（LR 型）怎么旋转？',
      backTitle: 'LR 型先左旋再右旋；LL 右旋，RR 左旋，RL 先右后左',
      backBody: 'LR 型先对左孩子左单旋拉直成 LL 型，再对最小不平衡根做右单旋；双旋之后原来的孙子结点升为新根。',
      mnemonic: '口诀：LL 右、RR 左；LR 先左再右，RL 先右再左。',
    },
    {
      id: 'py-fc-4-7',
      category: '堆与 heapq',
      frontTitle: 'Python `heapq.heapify(arr)` 建堆的时间复杂度是多少？',
      frontBody: '`heapq` 默认是大根堆还是小根堆？如何实现大根堆？',
      backTitle: '建堆严格 $O(n)$！默认小根堆，存相反数 `-x` 实现大根堆',
      backBody: '自底向上从最后一个非叶结点 $\\lfloor \\frac{n}{2} \\rfloor - 1$ 到 $0$ 依次下滤，级数求和得 $O(n)$，优于逐个 `heappush` 的 $O(n \\log n)$。',
      mnemonic: '口诀：`heapify` 建堆 $O(n)$，Python 默认小根堆，大根全靠取负号。',
    },
    {
      id: 'py-fc-4-8',
      category: 'Top-K 策略',
      frontTitle: '在 $10^7$ 个数中求最大的 $10$ 个数，应建大根堆还是小根堆？',
      frontBody: '堆的大小设为多少？总时间和空间复杂度是多少？',
      backTitle: '建大小为 $K=10$ 的**小根堆**！时间 $O(n \\log K)$，空间 $O(K)$',
      backBody: '堆顶保存当前前 $K$ 大中的最小值（淘汰门槛）；新数只要大于堆顶就替换并下滤，内存仅存 $K$ 个数。',
      mnemonic: '口诀：求最大 Top-$K$ 用小根堆守门，求最小 Top-$K$ 用大根堆守门。',
    },
    {
      id: 'py-fc-4-9',
      category: '哈夫曼树',
      frontTitle: '由 $m$ 个叶子构造的哈夫曼树，总结点数和度为 $1$ 结点数分别是？',
      frontBody: '哈夫曼树的带权路径长度 WPL 如何速算？',
      backTitle: '总结点数 $2m - 1$，$n_1 = 0$；WPL 等于所有非叶结点权值之和',
      backBody: '每次合并 $2$ 个结点生成 $1$ 个度为 $2$ 的新结点，绝不产生度为 $1$ 的结点，共合并 $m - 1$ 次，故 $n = m + (m - 1) = 2m - 1$。',
      mnemonic: '口诀：哈夫曼无单支，总点 $2m-1$，WPL 巧算非叶和。',
    },
    {
      id: 'py-fc-4-10',
      category: '前缀编码',
      frontTitle: '为什么哈夫曼编码可以无分隔符直接唯一译码？',
      frontBody: '集合 `{0, 10, 110, 11}` 是合法的前缀编码吗？',
      backTitle: '不是！因为 `11` 是 `110` 的前缀；哈夫曼编码字符全在叶子上',
      backBody: '在二叉树中，只有所有编码字符都落在叶子结点上时，任意字符的路径才不会成为另一字符路径的前缀，从而保证无二义性译码。',
      mnemonic: '口诀：编码全落叶，互不为前缀，顺根走到叶必出唯一字。',
    },
  ],
  quests: [
    {
      id: 'py-q-4-1',
      levelNumber: 1,
      title: '二叉树性质与遍历基础关',
      subtitle: '结点公式、完全二叉树下标与遍历还原',
      difficulty: '入门',
      description: '熟练掌握二叉树计数定理和四种遍历的基本推导。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'py-q-4-1-1',
          prompt: '一棵完全二叉树共有 $n = 250$ 个结点，则该树中叶子结点个数 $n_0$ 和度为 $1$ 的结点个数 $n_1$ 分别是：',
          options: ['$125$ 和 $1$', '$125$ 和 $0$', '$126$ 和 $1$', '$124$ 和 $0$'],
          correctIndex: 0,
          explanation:
            '完全二叉树结点数 $n = 250$ 为偶数，必有 $n_1 = 1$；再由 $n = 2n_0 + n_1 - 1$ 得 $n_0 = \\frac{250}{2} = 125$。',
          keyPoint: '完全二叉树结点数公式',
        },
        {
          id: 'py-q-4-1-2',
          prompt: '已知一棵二叉树的前序遍历为 `ABDECF`，中序遍历为 `DBEAFC`，则其后序遍历序列是：',
          options: ['`DEBFCA`', '`DEFBCA`', '`DBEFCA`', '`EDBFCA`'],
          correctIndex: 0,
          explanation:
            '前序首元素 `A` 为根；中序划出左子树 `DBE`（前序 `BDE`，根 `B`，左 `D` 右 `E`，后序 `DEB`）与右子树 `FC`（前序 `CF`，根 `C`，左 `F`，后序 `FC`）；合并左右根得 `DEBFCA`。',
          keyPoint: '由前序与中序推后序遍历',
        },
        {
          id: 'py-q-4-1-3',
          prompt: '在 0-indexed 数组存储的完全二叉树（如 Python `heapq`）中，下标为 $i = 7$ 的结点其父结点与左孩子下标分别是：',
          options: ['$3$ 和 $14$', '$3$ 和 $15$', '$4$ 和 $15$', '$3$ 和 $16$'],
          correctIndex: 1,
          explanation:
            '0-indexed 映射公式：父结点 $\\lfloor \\frac{i-1}{2} \\rfloor = \\lfloor \\frac{6}{2} \\rfloor = 3$，左孩子 $2i + 1 = 15$，右孩子 $2i + 2 = 16$。',
          keyPoint: '0-indexed 完全二叉树父子下标映射',
        },
        {
          id: 'py-q-4-1-4',
          prompt: '若一棵非空二叉树的前序遍历序列与中序遍历序列完全相同，则该二叉树必然满足：',
          options: [
            '所有非叶结点均只有左子树',
            '所有非叶结点均只有右子树',
            '是一棵满二叉树',
            '高度一定为 $1$',
          ],
          correctIndex: 1,
          explanation:
            '前序为“根左右”，中序为“左根右”。两者完全相同意味着任意结点的“左”部分均为空，即所有非叶结点都只有右子树。',
          keyPoint: '前序与中序遍历重合的结构特征',
        },
      ],
    },
    {
      id: 'py-q-4-2',
      levelNumber: 2,
      title: 'BST 与 AVL 平衡关',
      subtitle: 'BST 插入退化、删除后继与 AVL 旋转',
      difficulty: '进阶',
      description: '攻克二叉搜索树动态维护与平衡因子旋转高频考点。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'py-q-4-2-1',
          prompt: '将关键字序列 `50, 30, 70, 20, 40, 60, 80` 依次插入空 BST 后，若删除结点 `50` 并用其中序后继替换，新的根结点值是：',
          options: ['`40`', '`60`', '`70`', '`30`'],
          correctIndex: 1,
          explanation:
            '中序序列为 `20, 30, 40, 50, 60, 70, 80`，`50` 的中序后继（右子树最左下角结点）是 `60`，因此用 `60` 替换根结点。',
          keyPoint: 'BST 删除与中序后继替换',
        },
        {
          id: 'py-q-4-2-2',
          prompt: '依次向空 AVL 树插入关键字 `30, 10, 20`，插入 `20` 后会触发哪种失衡及旋转，旋转后的根结点为：',
          options: [
            'LL 型右单旋，根为 `10`',
            'LR 型先左旋再右旋，根为 `20`',
            'RL 型先右旋再左旋，根为 `20`',
            'RR 型左单旋，根为 `30`',
          ],
          correctIndex: 1,
          explanation:
            '`10` 在 `30` 左孩子，`20` 在 `10` 右孩子，对 `30` 而言属于 LR 型失衡；先对 `10` 左旋，再对 `30` 右旋，最终中间值 `20` 成为新根（左 `10` 右 `30`）。',
          keyPoint: 'AVL 树 LR 型双旋操作',
        },
        {
          id: 'py-q-4-2-3',
          prompt: '高度为 $h = 5$ 的平衡二叉树（AVL 树，根为第 $1$ 层）最少包含多少个结点？',
          options: ['$7$', '$12$', '$15$', '$16$'],
          correctIndex: 1,
          explanation:
            '由最少结点递推式 $N_h = N_{h-1} + N_{h-2} + 1$：$N_1=1, N_2=2, N_3=4, N_4=7, N_5 = 7 + 4 + 1 = 12$。',
          keyPoint: 'AVL 树最少结点数递推',
        },
        {
          id: 'py-q-4-2-4',
          prompt: '将 $n$ 个已经严格升序排列的整数依次插入一棵空的普通 BST，建树总时间复杂度为：',
          options: ['$O(n)$', '$O(n \\log n)$', '$O(n^2)$', '$O(\\log n)$'],
          correctIndex: 2,
          explanation:
            '有序序列依次插入普通 BST 会退化成全右倾单链，第 $i$ 个元素需比较 $i - 1$ 次，总时间 $\\sum_{i=1}^n (i-1) = \\frac{n(n-1)}{2} = O(n^2)$。',
          keyPoint: 'BST 有序输入退化复杂度',
        },
      ],
    },
    {
      id: 'py-q-4-3',
      levelNumber: 3,
      title: '堆与哈夫曼压轴 Boss 关',
      subtitle: '线性建堆、Top-$K$ 选型、哈夫曼 WPL 与前缀码',
      difficulty: 'Boss',
      description: '满分拿捏堆操作复杂度、Python `heapq` 陷阱与哈夫曼树计算。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'py-q-4-3-1',
          prompt: '对权值集合 `{3, 5, 7, 8, 11, 14}` 构造哈夫曼树，其最小带权路径长度 $\\text{WPL}$ 等于：',
          options: ['$115$', '$119$', '$121$', '$125$'],
          correctIndex: 1,
          explanation:
            '利用“WPL 等于所有非叶合并结点权值之和”速算：① $3+5=8$（剩 `7,8,8,11,14`）；② $7+8=15$（剩 `8,11,14,15`）；③ $8+11=19$（剩 `14,15,19`）；④ $14+15=29$（剩 `19,29`）；⑤ $19+29=48$。求和得 $\\text{WPL} = 8 + 15 + 19 + 29 + 48 = 119$。',
          keyPoint: '哈夫曼树 WPL 非叶和速算法',
        },
        {
          id: 'py-q-4-3-2',
          prompt: '对含 $n$ 个无序元素的列表调用 `heapq.heapify(arr)` 原地建小根堆，其时间复杂度与空间复杂度分别是：',
          options: [
            '时间 $O(n \\log n)$，空间 $O(n)$',
            '时间 $O(n)$，空间 $O(1)$',
            '时间 $O(n \\log n)$，空间 $O(1)$',
            '时间 $O(n)$，空间 $O(n)$',
          ],
          correctIndex: 1,
          explanation:
            'Floyd 自底向上下滤建堆在原数组内完成（额外空间 $O(1)$），各层结点下滤次数按几何级数收敛，总时间为线性 $O(n)$。',
          keyPoint: 'Floyd 线性建堆时空复杂度',
        },
        {
          id: 'py-q-4-3-3',
          prompt: '执行如下 Python 代码后的输出结果是：\n```python\nimport heapq\nh = [9, 3, 7, 1, 5]\nheapq.heapify(h)\nheapq.heappush(h, 2)\nprint(heapq.heappop(h), heapq.heappop(h))\n```',
          options: ['`9 7`', '`1 2`', '`1 3`', '`2 3`'],
          correctIndex: 1,
          explanation:
            '`heapq` 是小根堆，`heapify` 后含 `{1, 3, 5, 7, 9}`，`heappush(h, 2)` 加入 `2`，连续两次 `heappop` 依次弹出最小的两个元素 `1` 和 `2`。',
          keyPoint: 'Python `heapq` 小根堆操作追踪',
        },
        {
          id: 'py-q-4-3-4',
          prompt: '以下哪一组二进制编码**满足**前缀编码（无歧义译码）要求？',
          options: [
            '`{0, 01, 10, 11}`',
            '`{00, 01, 10, 110, 111}`',
            '`{1, 10, 100, 1000}`',
            '`{01, 10, 010, 11}`',
          ],
          correctIndex: 1,
          explanation:
            '选项 A 中 `0` 是 `01` 前缀；选项 C 中 `1` 是 `10` 前缀；选项 D 中 `01` 是 `010` 前缀；只有选项 B 中任意两码互不为前缀。',
          keyPoint: '前缀编码合法性判定',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 5 章：散列表与图论基础
// ============================================================================
export const PY_CH5_CONTENT: PythonChapterContent = {
  id: 5,
  code: '第 5 章',
  title: '散列表与图论基础',
  subtitle: '哈希表 dict/set 原理、图存储结构、BFS/DFS 搜索、拓扑排序/MST/Dijkstra',
  keyFormula:
    '\\alpha = \\frac{n}{m}, \\qquad \\sum_{v \\in V} \\deg(v) = 2|E|, \\qquad T_{\\text{Dijkstra}} = O\\big((V + E) \\log V\\big)',
  sections: [
    { code: '全部', title: '全部 4 节' },
    { code: '5.1', title: '哈希表dict与set原理' },
    { code: '5.2', title: '图存储邻接表/矩阵' },
    { code: '5.3', title: 'BFS与DFS搜索' },
    { code: '5.4', title: '拓扑排序/MST/Dijkstra最短路' },
  ],
  knowledge: [
    {
      id: 'py-k-5-1',
      section: '5.1',
      sectionTitle: '哈希表dict与set原理',
      title: '哈希函数、冲突解决策略与装填因子 $\\alpha$',
      tag: '核心定义',
      summary:
        '散列表通过哈希函数 $H(k)$ 将键直接映射到数组桶下标，期望查找/插删时间为 $O(1)$，最坏冲突全聚一桶时退化至 $O(n)$。冲突解决分两大流派：① **拉链法（Chaining）**，同桶元素挂成链表；② **开放定址法（Open Addressing）**（如线性探测 $H_i = (H(k) + i) \\bmod m$、二次探测，Python `dict`/`set` 采用紧凑伪随机探测开放定址）。装填因子 $\\alpha = \\frac{n}{m}$ 越大，冲突越剧烈，Python `dict` 在 $\\alpha \\ge \\frac{2}{3}$ 时自动扩容。',
      formula:
        '\\alpha = \\frac{\\text{已存元素数 } n}{\\text{表长 } m}, \\qquad \\text{线性探测}: H_i(k) = (H(k) + i) \\bmod m',
      intuition:
        '装填因子 $\\alpha$ 就像停车场车位占有率：空车位多（$\\alpha$ 低）时一眼直达车位（$O(1)$）；一旦满过三分之二，绕场找空位（探查碰撞）的次数就会急剧飙升！',
      pitfall:
        '开放定址法删除元素时绝不能把槽位直接置为普通空位 `EMPTY`，否则会截断后续同哈希键的探测链导致“查不到明明存在的元素”！必须写入**墓碑标记（Dummy/Tombstone）**，查找时继续越过、插入时可复用。',
    },
    {
      id: 'py-k-5-2',
      section: '5.2',
      sectionTitle: '图存储邻接表/矩阵',
      title: '图的握手定理、邻接矩阵与邻接表时空对比',
      tag: '重要公式',
      summary:
        '无向图所有顶点度数之和等于边数的 $2$ 倍（$\\sum \\deg(v) = 2|E|$）；有向图总入度等于总出度等于 $|E|$。**邻接矩阵**占用 $O(V^2)$ 空间，适合稠密图，查边 $(u, v)$ 仅 $O(1)$ 但遍历全部邻居需 $O(V)$；**邻接表**（Python 中常用 `dict[u, list[v]]` 或 `list[list[tuple]]`）占用 $O(V + E)$ 空间，适合稀疏图，遍历全图所有边仅需 $O(V + E)$。',
      formula:
        '\\sum_{v \\in V} \\deg(v) = 2|E|, \\qquad \\text{矩阵空间 } O(V^2) \\;\\text{ vs }\\; \\text{邻接表空间 } O(V + E)',
      intuition:
        '无向图的邻接矩阵必定关于主对角线对称；且 $n$ 个顶点的无向连通图至少有 $n - 1$ 条边（即生成树），至多有 $\\frac{n(n-1)}{2}$ 条边（完全图 $K_n$）。',
      pitfall:
        '若图有 $V = 10^5$ 个顶点、$E = 2 \\times 10^5$ 条边，强行开邻接矩阵需要 $10^{10}$ 项直接内存爆炸（MLE），稀疏大图一律用邻接表存储！',
    },
    {
      id: 'py-k-5-3',
      section: '5.3',
      sectionTitle: 'BFS与DFS搜索',
      title: '广度优先搜索（BFS）与深度优先搜索（DFS）核心差异',
      tag: '高频考点',
      summary:
        '在邻接表存储下，BFS 与 DFS 遍历全图的时间复杂度均为 $O(V + E)$（邻接矩阵下为 $O(V^2)$）。**BFS** 依赖队列（`deque`）按距源点跳数逐层扩散，天然求出**无权图单源最短路径**；**DFS** 依赖递归栈/显式栈一路探底回溯，擅长求连通分量、拓扑排序、判环与回溯搜索。',
      formula:
        'T_{\\text{BFS/DFS}}(\\text{邻接表}) = O(V + E), \\qquad T_{\\text{BFS/DFS}}(\\text{邻接矩阵}) = O(V^2)',
      intuition:
        'BFS 像往平静水面扔一颗石子，波纹一圈圈均匀扩散，最先碰到的目标一定步数最少；DFS 像走迷宫贴墙一路往深处钻，撞南墙再退回上一个岔路口。',
      pitfall:
        'BFS 最常见的超时/死循环 Bug 是**“出队时才标记 `visited`”**！这样同一个顶点在出队前可能被多个邻居反复重复入队导致指数级膨胀！务必记住：**入队瞬间立即标记 `visited.add(nxt)`**！',
    },
    {
      id: 'py-k-5-4',
      section: '5.4',
      sectionTitle: '拓扑排序/MST/Dijkstra最短路',
      title: '有向无环图（DAG）与 Kahn 拓扑排序判环',
      tag: '核心定理',
      summary:
        '拓扑排序将有向无环图（DAG）的所有顶点排成线性序列，使得每条有向边 $u \\to v$ 中 $u$ 都位于 $v$ 之前。**Kahn 算法**统计每个顶点的入度，将所有入度为 $0$ 的顶点入队；每次出队一个顶点并令其所有后继入度减 $1$，若后继入度归 $0$ 则入队。时间复杂度 $O(V + E)$。',
      formula:
        '\\text{图 } G \\text{ 是 DAG（无环）} \\iff \\text{Kahn 拓扑排序输出顶点数} = |V|',
      intuition:
        '选课先修关系就是拓扑排序：没有先修课（入度为 $0$）的课先修完，把依赖它的后续课程前置门槛各消掉一个，直到全部修完。如果剩下一堆课入度永远大于 $0$，说明出现了“A 依赖 B、B 又依赖 A”的死循环环！',
      pitfall:
        '一个 DAG 的拓扑排序序列**一般不唯一**（同一时刻队列中可能有多个入度为 $0$ 的顶点，按不同顺序出队就得到不同合法序列）；若要求字典序最小的拓扑序列，把队列换成小根堆 `heapq` 即可！',
    },
    {
      id: 'py-k-5-5',
      section: '5.4',
      sectionTitle: '拓扑排序/MST/Dijkstra最短路',
      title: '最小生成树（MST）：Prim 算法与 Kruskal 算法',
      tag: '核心定理',
      summary:
        '连通无向带权图的最小生成树（MST）含 $V - 1$ 条边且总权值最小。**Prim 算法**“加点法”：从任意源点出发，每次挑选连接“已选集合”与“未选集合”的最轻边扩点，朴素 $O(V^2)$（稠密图优）、堆优化 $O(E \\log V)$；**Kruskal 算法**“加边法”：所有边按权升序排序，借助**并查集（Union-Find）**贪心选取不构成环的最小边直至凑齐 $V - 1$ 条，耗时 $O(E \\log E)$（稀疏图优）。',
      formula:
        '|E_{\\text{MST}}| = |V| - 1, \\qquad T_{\\text{Kruskal}} = O(E \\log E), \\qquad T_{\\text{Prim}} = O(V^2) \\text{ 或 } O(E \\log V)',
      intuition:
        'Prim 像城市电网从发电站向外一圈圈拉最近的新电线（只顾扩地盘）；Kruskal 像全国各地工程队同时从全图最便宜的路线修起，只要两头还没连通（并查集不同根）就修，最后连成一张全国网！',
      pitfall:
        '若图中所有边权**互不相同**，则 MST 必然唯一；若有相同权值边，MST 形态可能不唯一但最小总权值唯一。并查集加**路径压缩 + 按秩合并**后单次查找摊还近乎 $O(1)$（准确为 $O(\\alpha(n))$）。',
    },
    {
      id: 'py-k-5-6',
      section: '5.4',
      sectionTitle: '拓扑排序/MST/Dijkstra最短路',
      title: '单源最短路 Dijkstra 算法与负权边禁忌',
      tag: '高频考点',
      summary:
        '**Dijkstra 算法**用于求解**非负权图**的单源最短路径：维护源点到各点的当前距离 `dist`，每次用小根堆取出未确定最短路中 `dist[u]` 最小的顶点 $u$，对其所有出边 $(u, v, w)$ 做松弛：`if dist[u] + w < dist[v]: dist[v] = dist[u] + w`。堆优化复杂度为 $O((V + E) \\log V)$；若存在**负权边**，贪心前提失效，必须改用 Bellman-Ford（$O(VE)$）或全源 Floyd（$O(V^3)$）。',
      formula:
        '\\text{松弛条件}: \\; \\text{dist}[u] + w(u, v) < \\text{dist}[v], \\qquad \\text{前提}: \\forall (u,v) \\in E,\\; w(u,v) \\ge 0',
      intuition:
        '为什么 Dijkstra 怕负权边？因为它坚信“此刻距离最小的未定顶点 $u$ 已经不可能通过绕道其他更远的点变得更短了”；可一旦后面藏着一条负权边，绕远路再走负边反而可能反超，直接击穿贪心假设！',
      pitfall:
        'Python `heapq` 不支持直接修改堆内已有节点的 key，标准做法是**懒惰删除（Lazy Deletion）**：松弛成功直接再 `heappush(pq, (new_d, v))`，出堆时加上一句 `if d > dist[u]: continue` 跳过过期旧记录即可！',
    },
  ],
  techniques: [
    {
      id: 'py-tech-5-1',
      badge: '必杀技 01',
      title: '哈希表“以空间换时间”双绝：两数之和与频次分组',
      scenario: '把 $O(n^2)$ 暴力枚举优化为 $O(n)$：两数之和、字母异位词分组、最长无重复子串、和为 $K$ 的子数组。',
      steps: [
        '识别内层循环是否在查找“某个固定目标值”（如 `target - x` 或前缀和 `pre - k`）。',
        '用 `dict` 记录历史值到下标/频次的映射（`seen = {}`），一边遍历一边查表，避免二次扫描与自配对冲突。',
        '需要按特征归类时用 `collections.defaultdict(list)`，将不可变特征元组（如排序后的字符串或 26 维计数元组）作键。',
      ],
      keyFormula:
        '\\text{暴力双循环 } O(n^2) \\xrightarrow{\\text{dict 查表 } O(1)} O(n)',
      exampleTitle: '【经典高频代码】一次遍历两数之和 + 字母异位词分组',
      exampleSteps: [
        '期末最常考的哈希表实战代码：\n```python\nfrom collections import defaultdict\n\ndef two_sum(nums: list[int], target: int) -> list[int]:\n    seen = {}  # 值 -> 下标\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i\n    return []\n\ndef group_anagrams(words: list[str]) -> list[list[str]]:\n    groups = defaultdict(list)\n    for w in words:\n        key = "".join(sorted(w))\n        groups[key].append(w)\n    return list(groups.values())\n```',
        '注意 `two_sum` 必须先查 `need in seen` 再存入 `seen[x] = i`，避免 `target = 6, x = 3` 时自己和自己配对！',
        '`in dict` 和 `in set` 平均时间是 $O(1)$，而 `in list` 是 $O(n)$，写题时把查重集合转成 `set` 往往一秒过超时！',
      ],
      warning: '自定义对象或列表不能直接作为字典键，归类计数时务必转为 `tuple(counts)` 或 `str`！',
    },
    {
      id: 'py-tech-5-2',
      badge: '必杀技 02',
      title: '网格/无权图 BFS 最短路万能模板',
      scenario: '迷宫最少步数、矩阵岛屿连通块、单词接龙最短转换次数、社交网络最短关系链。',
      steps: [
        '建双端队列 `q = deque([(start, 0)])` 或按层计数 `steps = 0`，并**立刻**将起点加入 `visited = {start}`。',
        '循环 `while q:` 弹出队头，若命中终点立即返回当前步数（BFS 首次触达即最优！）。',
        '枚举所有合法且未访问的邻居 `nxt`：**先标记 `visited.add(nxt)`**，再 `q.append((nxt, d + 1))`。',
      ],
      keyFormula:
        'T_{\\text{Grid BFS}} = O(R \\cdot C), \\qquad \\text{首次出队即无权图最短距离}',
      exampleTitle: '【高频大题模板】二维迷宫从 `(0,0)` 到 `(R-1,C-1)` 最少步数',
      exampleSteps: [
        '可直接默写的网格 BFS 标准范式：\n```python\nfrom collections import deque\n\ndef shortest_path(grid: list[list[int]]) -> int:\n    R, C = len(grid), len(grid[0])\n    if grid[0][0] == 1 or grid[R - 1][C - 1] == 1:\n        return -1\n    q = deque([(0, 0, 0)])  # (行, 列, 步数)\n    visited = {(0, 0)}\n    dirs = [(-1, 0), (1, 0), (0, -1), (0, 1)]\n    while q:\n        r, c, d = q.popleft()\n        if r == R - 1 and c == C - 1:\n            return d\n        for dr, dc in dirs:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 0 and (nr, nc) not in visited:\n                visited.add((nr, nc))  # 入队瞬间立刻标记！\n                q.append((nr, nc, d + 1))\n    return -1\n```',
        '利用 Python 链式比较 `0 <= nr < R and 0 <= nc < C` 写边界判断既清晰又防越界。',
        '若题目有多个源点同时扩散（如“腐烂橘子”），只需初始化时把所有源点同时塞进 `q` 和 `visited`（多源 BFS）！',
      ],
      warning: '千万别忘记特判起点本身就是障碍物，以及永远在入队前（而非出队后）把邻居加入 `visited`！',
    },
    {
      id: 'py-tech-5-3',
      badge: '必杀技 03',
      title: 'Kahn 拓扑排序（课程表判环）标准流水线',
      scenario: '课程先修依赖能否全部修完、任务调度顺序生成、有向图是否存在环判定。',
      steps: [
        '根据边列表 `u -> v` 构建邻接表 `adj[u].append(v)` 与入度数组 `indeg[v] += 1`。',
        '收集所有入度为 $0$ 的顶点放进 `q = deque([i for i in range(n) if indeg[i] == 0])`。',
        '反复弹出 `u` 加入 `order`，遍历 `v in adj[u]` 令 `indeg[v] -= 1`，归零即入队；最后检查 `len(order) == n` 即可判定是否有环！',
      ],
      keyFormula:
        'T_{\\text{Kahn}} = O(V + E), \\qquad \\text{无环} \\iff |\\text{order}| = V',
      exampleTitle: '【期末必考题】课程表先修调度与环路检测',
      exampleSteps: [
        '干净利落的 Kahn 拓扑排序实现：\n```python\nfrom collections import deque\n\ndef topo_sort(n: int, edges: list[tuple[int, int]]) -> list[int]:\n    adj = [[] for _ in range(n)]\n    indeg = [0] * n\n    for u, v in edges:  # u 是 v 的先修课 (u -> v)\n        adj[u].append(v)\n        indeg[v] += 1\n    q = deque([i for i in range(n) if indeg[i] == 0])\n    order = []\n    while q:\n        u = q.popleft()\n        order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0:\n                q.append(v)\n    return order if len(order) == n else []  # 空列表表示存在环\n```',
        '注意审题看清边的方向：有些题目给的是 `[course, prereq]`，意思是 `prereq -> course`，建图方向别画反！',
        '若最终 `len(order) < n`，则剩余入度仍 $> 0$ 的点中必然包含至少一个有向环。',
      ],
      warning: '切勿漏统计孤立顶点（入度出度都为 $0$ 的点）：初始化队列时遍历的是 `range(n)` 而非仅遍历边集里的点！',
    },
    {
      id: 'py-tech-5-4',
      badge: '必杀技 04',
      title: '堆优化 Dijkstra + 并查集 Kruskal 压轴双模板',
      scenario: '带正权网络延迟时间（单源最短路）、全城光纤最低造价连通（最小生成树）。',
      steps: [
        'Dijkstra：初始化 `dist = [inf] * n; dist[src] = 0`，小根堆 `pq = [(0, src)]`；弹出 `(d, u)` 后先写 `if d > dist[u]: continue`，再松弛所有邻居并入堆。',
        'Kruskal：写好带路径压缩的 `find(x)` 和 `union(x, y)`，边按权值升序排，能合并就累加边权，凑足 $V - 1$ 条即停。',
        '两者均借助 Python 标准库 `heapq` / `list.sort`，代码极短且性能拉满。',
      ],
      keyFormula:
        '\\text{Dijkstra}: O((V+E)\\log V), \\qquad \\text{Kruskal}: O(E \\log E)',
      exampleTitle: '【压轴双模板】堆优化 Dijkstra 与并查集 Kruskal',
      exampleSteps: [
        '完整考场速写模板：\n```python\nimport heapq\n\ndef dijkstra(n: int, adj: list[list[tuple[int, int]]], src: int) -> list[int]:\n    INF = 10 ** 18\n    dist = [INF] * n\n    dist[src] = 0\n    pq = [(0, src)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]:  # 懒惰删除跳过过期条目\n            continue\n        for v, w in adj[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                heapq.heappush(pq, (dist[v], v))\n    return dist\n\ndef kruskal_mst(n: int, edges: list[tuple[int, int, int]]) -> int:\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]  # 路径压缩\n            x = parent[x]\n        return x\n    edges.sort(key=lambda e: e[2])  # (u, v, w)\n    total, cnt = 0, 0\n    for u, v, w in edges:\n        ru, rv = find(u), find(v)\n        if ru != rv:\n            parent[ru] = rv\n            total += w\n            cnt += 1\n            if cnt == n - 1:\n                break\n    return total if cnt == n - 1 else -1\n```',
        'Dijkstra 中的 `if d > dist[u]: continue` 保证每个顶点的邻边最多只被松弛遍历一次，是维持 $O((V+E)\\log V)$ 的关键防线！',
        'Kruskal 结束时检查 `cnt == n - 1` 可同步判断原无向图是否连通。',
      ],
      warning: 'Dijkstra 中小根堆元组必须是 `(距离, 顶点)`（距离放第一项！），若反写成 `(顶点, 距离)` 会按顶点编号弹出导致完全错误！',
    },
  ],
  flashcards: [
    {
      id: 'py-fc-5-1',
      category: '哈希表基础',
      frontTitle: '装填因子 $\\alpha$ 的定义以及它对哈希表性能的影响？',
      frontBody: '哈希冲突的两大经典解决方法是什么？',
      backTitle: '$\\alpha = \\frac{n}{m}$；$\\alpha$ 越大冲突概率越高，平均查找长度（ASL）越长',
      backBody: '冲突解决主要分**拉链法**（同义词挂链表）和**开放定址法**（线性探测、二次探测、双重散列）。Python `dict` 用开放定址并在 $\\alpha \\ge \\frac{2}{3}$ 时扩容。',
      mnemonic: '口诀：装填因子 $n$ 比 $m$，超过三分之二就扩容。',
    },
    {
      id: 'py-fc-5-2',
      category: '哈希删除陷阱',
      frontTitle: '开放定址哈希表删除元素时，为何不能直接把槽位清空？',
      frontBody: '应该如何正确标记被删除的槽位？',
      backTitle: '直接清空会截断后续同义词的探测链！必须放墓碑标记（Tombstone）',
      backBody: '查找遇到墓碑标记需继续往后探测，不能提前断言“不存在”；插入遇到墓碑标记则可复用该槽位。',
      mnemonic: '口诀：开放定址删元素，立块墓碑不断链。',
    },
    {
      id: 'py-fc-5-3',
      category: '图论定理',
      frontTitle: '无向图握手定理与连通图最少边数？',
      frontBody: '若无向图有 $8$ 个顶点且每个顶点度数都是 $3$，图中有几条边？',
      backTitle: '$\\sum \\deg(v) = 2|E| \\implies |E| = \\frac{8 \\times 3}{2} = 12$；连通图至少 $V-1$ 条边',
      backBody: '推论：任何无向图中，度数为奇数的顶点个数必然是**偶数**！',
      mnemonic: '口诀：度数总和等于二倍边，奇度顶点必成双。',
    },
    {
      id: 'py-fc-5-4',
      category: '图存储选型',
      frontTitle: '稠密图与稀疏图分别优先采用哪种图存储结构？',
      frontBody: '判断某条边 $(u, v)$ 是否存在在两种结构下的时间复杂度分别是？',
      backTitle: '稠密图选邻接矩阵（查边 $O(1)$，空间 $O(V^2)$），稀疏图选邻接表（空间 $O(V+E)$）',
      backBody: '邻接表查边 $(u, v)$ 需遍历 $u$ 的邻接链表耗时 $O(\\deg(u))$（若用 `dict[u, set]` 则也可 $O(1)$），但全图遍历仅 $O(V+E)$。',
      mnemonic: '口诀：稠密矩阵稀疏表，大图千万别开 $V^2$。',
    },
    {
      id: 'py-fc-5-5',
      category: 'BFS vs DFS',
      frontTitle: '求无权图最短路径应选用 BFS 还是 DFS？为什么？',
      frontBody: 'BFS 标记 `visited` 的正确时机是什么时候？',
      backTitle: '必选 **BFS**（按跳数逐层扩展）；必须在**入队瞬间**立即标记 `visited`',
      backBody: 'DFS 先一路走深，首次到达终点并不保证步数最少；BFS 按距离 $0, 1, 2, \\dots$ 严格分层，首次触达即最短。',
      mnemonic: '口诀：无权最短找 BFS，入队就标防重入。',
    },
    {
      id: 'py-fc-5-6',
      category: '拓扑排序',
      frontTitle: '有向图存在拓扑排序的充要条件是什么？',
      frontBody: 'Kahn 算法结束时如何用一句话判断有向图含不含环？',
      backTitle: '充要条件是该图为**有向无环图（DAG）**；输出顶点数 $< V$ 即有环',
      backBody: '如果图中存在有向环，环上所有顶点的入度永远至少为 $1$，永远无法进入入度为 $0$ 的队列。',
      mnemonic: '口诀：有环必卡入度，出队不足 $V$ 即有环。',
    },
    {
      id: 'py-fc-5-7',
      category: 'MST 对比',
      frontTitle: 'Prim 算法和 Kruskal 算法的核心思想及适用场景？',
      frontBody: '两者在稀疏图和稠密图上各自有什么优势？',
      backTitle: 'Prim 加点法（稠密图 $O(V^2)$ 优）；Kruskal 加边法 + 并查集（稀疏图 $O(E \\log E)$ 优）',
      backBody: '两者都是贪心算法，最终选出 $V - 1$ 条边构成总权最小的生成树，边权均互异时 MST 唯一。',
      mnemonic: '口诀：Prim 扩点适合密，Kruskal 排边靠并查。',
    },
    {
      id: 'py-fc-5-8',
      category: 'Dijkstra 禁忌',
      frontTitle: 'Dijkstra 算法为什么不能正确处理含负权边的图？',
      frontBody: '带负权边（无负环）的单源最短路和全源最短路分别用什么算法？',
      backTitle: '负权边破坏“当前最小未定顶点距离已最终锁定”的贪心不变式',
      backBody: '有负权边时单源用 **Bellman-Ford**（$O(VE)$，还可检测负环），全源小图用 **Floyd-Warshall**（$O(V^3)$，允许负权但不能有负环）。',
      mnemonic: '口诀：非负单源 Dijkstra，负权单源 Bellman，全源三重 Floyd。',
    },
    {
      id: 'py-fc-5-9',
      category: 'Floyd 算法',
      frontTitle: 'Floyd-Warshall 全源最短路三重循环中，哪一层必须在最外层？',
      frontBody: '写出核心状态转移方程，如果把 `k` 放到最内层会怎样？',
      backTitle: '中转点 **`k` 必须在最外层**！`dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`',
      backBody: 'Floyd 本质是三维 DP `dp[k][i][j]`（允许经过前 $k$ 个点中转），因此必须按阶段 $k = 0 \\dots n-1$ 在最外层推进，放内层会导致大量路径漏算。',
      mnemonic: '口诀：Floyd 三重循环，`k` 站最外当老大（`k -> i -> j`）。',
    },
    {
      id: 'py-fc-5-10',
      category: 'Python dict 细节',
      frontTitle: 'Python 3.7+ 中 `dict` 保留键的插入顺序吗？`set` 呢？',
      frontBody: '遍历字典时删除或新增键会发生什么？',
      backTitle: '`dict` 官方保证保持插入顺序，`set` 无序；遍历中增删键会报 `RuntimeError`',
      backBody: '若需在遍历字典期间删键，应先遍历副本 `for k in list(d.keys()):`。',
      mnemonic: '口诀：字典保序集合乱，遍历删键先 `list(d)`。',
    },
  ],
  quests: [
    {
      id: 'py-q-5-1',
      levelNumber: 1,
      title: '哈希与图存储基础关',
      subtitle: '线性探测、握手定理与邻接表/矩阵',
      difficulty: '入门',
      description: '掌握散列冲突计算与图论最基本的度与存储复杂度。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'py-q-5-1-1',
          prompt: '哈希表表长 $m = 7$，散列函数 $H(k) = k \\bmod 7$，采用线性探测解决冲突。依次插入 `10, 17, 24` 后，`24` 最终存放的下标是：',
          options: ['$3$', '$4$', '$5$', '$6$'],
          correctIndex: 2,
          explanation:
            '$10 \\bmod 7 = 3$ 放下标 $3$；$17 \\bmod 7 = 3$ 冲突，探测放下标 $4$；$24 \\bmod 7 = 3$ 冲突，依次探测 $3, 4$ 均被占，最终放入下标 $5$。',
          keyPoint: '线性探测冲突解决追踪',
        },
        {
          id: 'py-q-5-1-2',
          prompt: '一个无向图有 $n = 10$ 个顶点、$15$ 条边，则该图所有顶点的度数之和为：',
          options: ['$15$', '$20$', '$30$', '$45$'],
          correctIndex: 2,
          explanation:
            '由握手定理，无向图总度数等于边数的 $2$ 倍：$\\sum_{v \\in V} \\deg(v) = 2|E| = 2 \\times 15 = 30$。',
          keyPoint: '无向图握手定理',
        },
        {
          id: 'py-q-5-1-3',
          prompt: '在一个有 $V$ 个顶点、$E$ 条边的有向图中，使用邻接表存储时，对整张图执行一次完整的 BFS 遍历的时间复杂度为：',
          options: ['$O(V^2)$', '$O(V + E)$', '$O(V \\cdot E)$', '$O(E \\log V)$'],
          correctIndex: 1,
          explanation:
            '邻接表下每个顶点最多入队出队 $1$ 次（$O(V)$），每条有向边最多被扫描 $1$ 次（$O(E)$），故总时间为 $O(V + E)$。',
          keyPoint: '邻接表 BFS 时间复杂度',
        },
        {
          id: 'py-q-5-1-4',
          prompt: '在 Python 中判断元素 `x` 是否存在于容器 `C` 中（`x in C`），平均时间复杂度为 $O(1)$ 的容器是：',
          options: ['`list` 和 `tuple`', '`set` 和 `dict`', '`list` 和 `set`', '`tuple` 和 `str`'],
          correctIndex: 1,
          explanation:
            '`set` 和 `dict` 底层基于哈希表实现，`in` 成员测试平均仅 $O(1)$；而 `list`、`tuple`、`str` 需顺序线性扫描，耗时 $O(n)$。',
          keyPoint: 'Python 容器成员查找复杂度',
        },
      ],
    },
    {
      id: 'py-q-5-2',
      levelNumber: 2,
      title: 'BFS/DFS 与拓扑排序关',
      subtitle: '图搜索性质、DAG 判定与拓扑序列',
      difficulty: '进阶',
      description: '掌握图遍历细节及拓扑排序在工程调度与判环中的应用。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'py-q-5-2-1',
          prompt: '对于一个有向图，使用 Kahn 算法进行拓扑排序，最终得到的序列长度小于顶点数 $|V|$，这说明该图：',
          options: [
            '不是连通图',
            '一定存在至少一个有向环',
            '存在负权边',
            '一定存在孤立顶点',
          ],
          correctIndex: 1,
          explanation:
            'Kahn 算法无法将所有顶点输出当且仅当剩余子图中每个顶点入度均 $\\ge 1$，这等价于原图存在至少一个有向环（非 DAG）。',
          keyPoint: '拓扑排序判定有向环',
        },
        {
          id: 'py-q-5-2-2',
          prompt: '已知有向图边集为 `A->B, A->C, B->D, C->D`，下列哪个序列**不是**该图的合法拓扑排序？',
          options: ['`A, B, C, D`', '`A, C, B, D`', '`A, B, D, C`', '以上全部合法'],
          correctIndex: 2,
          explanation:
            '由于存在边 `C -> D`，在任何合法拓扑排序中 `C` 必须排在 `D` 之前；序列 `A, B, D, C` 违背了该约束。',
          keyPoint: '合法拓扑序列验证',
        },
        {
          id: 'py-q-5-2-3',
          prompt: '关于无权图的单源最短路径问题，下列说法**正确**的是：',
          options: [
            'DFS 首次到达目标顶点时所走的路径一定是最短路径',
            'BFS 首次到达目标顶点时所走的路径一定是最短路径',
            '必须使用 Dijkstra 算法加小根堆，BFS 无法求解',
            '若图中有环，BFS 一定陷入死循环无法终止',
          ],
          correctIndex: 1,
          explanation:
            'BFS 按距源点边数逐层扩展，首次发现目标顶点即为最少边数路径；配合 `visited` 集合可完全避免在有环图中死循环。',
          keyPoint: 'BFS 求解无权图最短路',
        },
        {
          id: 'py-q-5-2-4',
          prompt: '在无向图中，一个连通分量有 $6$ 个顶点，要使它成为一棵生成树，至少需要保留多少条边？',
          options: ['$4$', '$5$', '$6$', '$15$'],
          correctIndex: 1,
          explanation:
            '任意 $n$ 个顶点的树（生成树）恰好包含 $n - 1$ 条边且无环，故 $6$ 个顶点对应 $5$ 条边。',
          keyPoint: '生成树边数性质',
        },
      ],
    },
    {
      id: 'py-q-5-3',
      levelNumber: 3,
      title: 'MST 与最短路 Boss 关',
      subtitle: 'Prim/Kruskal 权值计算、Dijkstra 松弛与负权禁忌',
      difficulty: 'Boss',
      description: '攻克图论期末压轴综合大题的核心算法推理。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'py-q-5-3-1',
          prompt: '连通无向带权图有 $4$ 个顶点 `A,B,C,D`，边权如下：`AB=1, AC=4, BC=2, BD=5, CD=3`。用 Kruskal 算法求最小生成树，其最小总权值为：',
          options: ['$6$', '$7$', '$8$', '$9$'],
          correctIndex: 0,
          explanation:
            '按边权升序依次选边：`AB(1)`（选）、`BC(2)`（选）、`CD(3)`（选）；此时已凑齐 $V - 1 = 3$ 条边且无环（后续 `AC(4)`、`BD(5)` 均成环），总权 $= 1 + 2 + 3 = 6$。',
          keyPoint: 'Kruskal 算法手算最小生成树',
        },
        {
          id: 'py-q-5-3-2',
          prompt: '有向带权图边权如下：`S->A (4)`, `S->B (2)`, `B->A (1)`, `A->T (3)`, `B->T (7)`。用 Dijkstra 算法求 `S` 到 `T` 的最短路径长度是：',
          options: ['$5$', '$6$', '$7$', '$9$'],
          correctIndex: 1,
          explanation:
            '从 `S` 出发得 `dist[B]=2, dist[A]=4`；先确定最小的 `B(2)`，松弛 `B->A` 更新 `dist[A] = min(4, 2+1) = 3`，松弛 `B->T` 得 `dist[T]=9`；再确定 `A(3)`，松弛 `A->T` 更新 `dist[T] = min(9, 3+3) = 6`。',
          keyPoint: 'Dijkstra 算法单源最短路松弛追踪',
        },
        {
          id: 'py-q-5-3-3',
          prompt: '关于最短路径算法的适用范围，以下哪项配对完全**正确**？',
          options: [
            'Dijkstra 支持含负权边的单源最短路',
            'Floyd-Warshall 可以在 $O(V^2)$ 时间内求出全源最短路',
            '含负权边（无负权环）的单源最短路应使用 Bellman-Ford 算法',
            'Prim 算法可用于直接求任意两点间的最短路径',
          ],
          correctIndex: 2,
          explanation:
            'Dijkstra 严禁负权边；Floyd-Warshall 时间复杂度是 $O(V^3)$；Prim 求的是全局边权和最小的生成树而非两点最短路；Bellman-Ford 允许负权边并能检测负权环。',
          keyPoint: '最短路与 MST 算法适用边界',
        },
        {
          id: 'py-q-5-3-4',
          prompt: '在编写 Floyd-Warshall 全源最短路的三重循环时，中转顶点 `k`、起点 `i`、终点 `j` 的正确嵌套顺序（从外到内）是：',
          options: ['`i -> j -> k`', '`k -> i -> j`', '`i -> k -> j`', '三者顺序任意互换'],
          correctIndex: 1,
          explanation:
            'Floyd 本质是按允许使用的中转点集合 $\\{0, \\dots, k\\}$ 分阶段递推的动态规划，因此阶段变量 `k` 必须放在最外层。',
          keyPoint: 'Floyd 算法循环顺序原理',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 6 章：查找、经典排序与算法设计思想
// ============================================================================
export const PY_CH6_CONTENT: PythonChapterContent = {
  id: 6,
  code: '第 6 章',
  title: '查找、经典排序与算法设计思想',
  subtitle: '二分查找与边界、八大排序与稳定性、分治与贪心策略、动态规划 DP 与回溯剪枝',
  keyFormula:
    'T(n) = aT\\!\\left(\\frac{n}{b}\\right) + f(n), \\qquad \\Omega(n \\log n) \\text{ 比较排序下界}, \\qquad \\text{dp}[j] = \\max\\big(\\text{dp}[j],\\; \\text{dp}[j - w_i] + v_i\\big)',
  sections: [
    { code: '全部', title: '全部 4 节' },
    { code: '6.1', title: '二分查找与边界' },
    { code: '6.2', title: '八大排序算法与稳定性' },
    { code: '6.3', title: '分治与贪心策略' },
    { code: '6.4', title: '动态规划DP与回溯剪枝' },
  ],
  knowledge: [
    {
      id: 'py-k-6-1',
      section: '6.1',
      sectionTitle: '二分查找与边界',
      title: '二分查找边界不变式、`bisect` 模块与二分答案',
      tag: '高频考点',
      summary:
        '在**有序（或具有单调性）**的区间上每次折半缩小搜索范围，时间复杂度 $O(\\log n)$。推荐死磕**左闭右开区间 $[l, r)$** 查找左侧边界（第一个 $\\ge \\text{target}$ 的位置）：`l, r = 0, len(a)`，`while l < r:`，中点 `mid = l + (r - l) // 2`，若 `a[mid] < target` 则 `l = mid + 1`，否则 `r = mid`。Python 标准库 `bisect.bisect_left` 与 `bisect_right` 封装了该操作。',
      formula:
        '\\text{最多比较次数} = \\lfloor \\log_2 n \\rfloor + 1, \\qquad \\text{mid} = l + \\left\\lfloor \\frac{r - l}{2} \\right\\rfloor',
      intuition:
        '二分查找不只能“在数组里找数”，还能“在答案空间上猜值”（二分答案）：只要满足“答案越小越可行、越大越不可行”的单调判定函数 `check(mid)`，就可以在 $O(\\log U \\cdot T_{\\text{check}})$ 内秒杀最优化问题！',
      pitfall:
        '写二分最容易死循环的罪魁祸首是**区间开闭与更新步长不匹配**！如果在 `while l < r:` 下把 `mid = (l + r) // 2` 与 `l = mid` 混搭，当 `r = l + 1` 时 `mid == l` 会无限原地踏步！求左边界用 `l = mid + 1; r = mid`，求右边界向上取整 `mid = (l + r + 1) // 2`！',
    },
    {
      id: 'py-k-6-2',
      section: '6.2',
      sectionTitle: '八大排序算法与稳定性',
      title: '比较排序 $\\Omega(n \\log n)$ 下界、稳定性与快排/归并剖析',
      tag: '核心定理',
      summary:
        '任何基于两两比较的排序算法，其决策树至少有 $n!$ 个叶子，故最坏比较次数必然满足下界 $\\log_2(n!) = \\Omega(n \\log n)$。**稳定性**指排序后值相等的元素保持原有相对次序：稳定的经典排序有**插入、冒泡、归并、基数**；不稳定的是**快排、堆排、希尔、选择**。快排平均 $O(n \\log n)$ 但有序输入未随机化会退化到 $O(n^2)$；归并排序严格 $O(n \\log n)$ 且稳定但需 $O(n)$ 辅助空间。',
      formula:
        '\\log_2(n!) = \\Theta(n \\log n), \\qquad T_{\\text{Quick, worst}} = O(n^2), \\qquad T_{\\text{Merge}} = \\Theta(n \\log n)',
      intuition:
        '记稳定性超强口诀——**“快些选堆不稳定”**（快=快排、些=希尔、选=简单选择、堆=堆排，这四个只要涉及跨距离长跳交换，就会把相等元素顺序颠倒！其余冒泡、直接插入、归并、基数全稳定）。',
      pitfall:
        '期末常考“每趟排序后能否确定至少一个元素的最终绝对位置？”——**冒泡、选择、堆排、快排（基准元素）**每趟都能把至少 $1$ 个元素放到最终位置；而**直接插入、希尔、归并**在最后一步完成前，所有元素的位置都可能再变动！',
    },
    {
      id: 'py-k-6-3',
      section: '6.3',
      sectionTitle: '分治与贪心策略',
      title: '分治三步法、主定理（Master Theorem）与快速选择',
      tag: '重要公式',
      summary:
        '分治法遵循“分解（Divide）$\\to$ 求解子问题（Conquer）$\\to$ 合并（Combine）”，递归时间常由主定理 $T(n) = aT\\!\\left(\\frac{n}{b}\\right) + f(n)$ 快速判定。典型代表：归并排序、快速排序、归并求逆序对（$O(n \\log n)$）、快速幂（$O(\\log n)$）以及**快速选择（Quickselect）**找无序数组第 $k$ 大元素（平均线性 $O(n)$！）。',
      formula:
        'T(n) = aT\\!\\left(\\frac{n}{b}\\right) + \\Theta(n^d) \\implies \\begin{cases} \\Theta(n^d), & a < b^d \\\\ \\Theta(n^d \\log n), & a = b^d \\\\ \\Theta(n^{\\log_b a}), & a > b^d \\end{cases}',
      intuition:
        '为什么 Quickselect 找第 $k$ 大平均只要 $O(n)$？因为它划分完只递归**包含第 $k$ 大的那一边**（丢掉另一半），耗时是几何级数 $n + \\frac{n}{2} + \\frac{n}{4} + \\dots < 2n = O(n)$！',
      pitfall:
        '主定理要求各子问题规模基本相等且 $a \\ge 1, b > 1$；对于快速排序最坏划分 $T(n) = T(n-1) + O(n)$（减治而非等比缩小），不能套主定理，直接展开求和得 $\\frac{n(n+1)}{2} = O(n^2)$。',
    },
    {
      id: 'py-k-6-4',
      section: '6.3',
      sectionTitle: '分治与贪心策略',
      title: '贪心策略两大前提与区间调度/部分背包模型',
      tag: '核心定理',
      summary:
        '贪心算法通过每步做局部最优选择直奔全局最优，它成立必须同时满足**贪心选择性质**与**最优子结构**。经典正确贪心：活动选择（按**结束时间升序**排序优先选最早结束的）、分数/部分背包（按单位重量价值 $\\frac{v_i}{w_i}$ 降序装）、哈夫曼编码、Prim/Kruskal/Dijkstra。',
      formula:
        '\\text{部分背包}: \\text{按 } \\frac{v_i}{w_i} \\text{ 降序贪心} \\implies O(n \\log n) \\text{ 全局最优}',
      intuition:
        '为什么区间调度（最多安排多少个不重叠会议）必须按“结束时间最早”排序，而不是按“开始时间最早”或“持续时间最短”？因为结束得越早，留给后面会议的剩余时间窗口就越宽，绝不会吃亏！',
      pitfall:
        '高频辨析：**部分背包（物品可切分）**可用贪心，但 **0-1 背包（物品不可切分）**贪心会翻车！反例：容量 $W=50$，物品 $(w,v)$ 为 $(10,60),(20,100),(30,120)$，按性价比先选前两个得 $160$，但选后两个可达 $220$，0-1 背包必须用动态规划！',
    },
    {
      id: 'py-k-6-5',
      section: '6.4',
      sectionTitle: '动态规划DP与回溯剪枝',
      title: '动态规划（DP）核心框架：0-1 背包、完全背包与 LCS/LIS',
      tag: '高频考点',
      summary:
        '动态规划适用于具备**最优子结构**、**重叠子问题**和**无后效性**的问题。0-1 背包每个物品最多选 $1$ 次，滚动一维数组 `dp[j]` 时**内层容量 $j$ 必须从 $W$ 到 $w_i$ 倒序遍历**（防止同一物品被重复放入）；完全背包每个物品可无限次选，内层容量 $j$ 需**正序遍历**！最长公共子序列（LCS）时间 $O(mn)$，最长递增子序列（LIS）基础 DP 为 $O(n^2)$、结合二分可优化至 $O(n \\log n)$。',
      formula:
        '\\text{0-1 背包 (倒序 } j\\text{)}: \\text{dp}[j] = \\max(\\text{dp}[j],\\; \\text{dp}[j - w_i] + v_i), \\qquad \\text{LCS}: \\text{dp}[i][j] = \\begin{cases} \\text{dp}[i-1][j-1]+1, & s_i=t_j \\\\ \\max(\\text{dp}[i-1][j], \\text{dp}[i][j-1]), & s_i\\neq t_j \\end{cases}',
      intuition:
        '一维滚动数组里，倒序遍历 `j` 时读取的 `dp[j - w_i]` 还是**上一轮（不含当前物品 $i$）**的旧值，所以物品 $i$ 至多被拿 $1$ 次；而正序遍历 `j` 时读取的 `dp[j - w_i]` 可能已经装过物品 $i$ 了，所以允许无限拿（完全背包）！',
      pitfall:
        '期末必考辨析：0-1 背包一维优化时，**外层必须是物品、内层必须是容量且倒序**！如果写成正序就秒变完全背包，如果把容量放外层且正序则变成求“排列数”（完全搞混）。',
    },
    {
      id: 'py-k-6-6',
      section: '6.4',
      sectionTitle: '动态规划DP与回溯剪枝',
      title: '回溯搜索框架（DFS + 撤销选择）与剪枝优化',
      tag: '核心定义',
      summary:
        '回溯法在解空间树上进行深度优先搜索，标准模板为“**做选择 $\\to$ 递归进入下一层 $\\to$ 撤销选择（回溯）**”，广泛用于全排列（$O(n \\cdot n!)$）、子集/组合（$O(n \\cdot 2^n)$）、N 皇后、数独与迷宫所有路径。通过**可行性剪枝**（冲突即止）与**去重剪枝**（先排序，同层 `if i > start and nums[i] == nums[i-1]: continue`）大幅削减无效分支。',
      formula:
        '\\text{全排列}: n!, \\qquad \\text{子集总数}: 2^n, \\qquad \\text{组合数}: \\binom{n}{k} = \\frac{n!}{k!(n-k)!}',
      intuition:
        '回溯就像走一棵庞大的决定树：进入某个分支前在路径 `path` 里记一笔，探索完退出来时一定要把那一笔擦掉（`path.pop()`），恢复现场后再尝试下一个兄弟分支！',
      pitfall:
        'Python 回溯收集答案时的头号杀手 Bug：写成 `res.append(path)`！因为 `path` 是可变列表引用，后面不断 `pop()` 清空后，`res` 里存的所有结果最后全变成空列表 `[[], [], ...]`！必须存副本 `res.append(path[:])`！',
    },
  ],
  techniques: [
    {
      id: 'py-tech-6-1',
      badge: '必杀技 01',
      title: '左闭右开二分模板 + 快速排序/归并排序手写代码',
      scenario: '二分查找首次出现位置、在旋转数组/单调答案空间二分，以及期末编程手写归并或快排。',
      steps: [
        '二分查找左边界：初始化 `l, r = 0, len(a)`，循环 `while l < r:`，若 `a[mid] < target` 则 `l = mid + 1` 否则 `r = mid`，结束返回 `l`（需再校验 `l < len(a) and a[l] == target`）。',
        '归并排序：切分中点递归排左右两半，再用双指针 `i, j` 把两有序数组合并为新列表（相等时优先取左半部分 `<=` 以严格保持**稳定性**！）。',
        '快排：随机挑枢纽或三路划分，递归排两侧，避免有序输入退化。',
      ],
      keyFormula:
        'T_{\\text{bsearch}} = O(\\log n), \\qquad T_{\\text{mergesort}} = 2T\\!\\left(\\frac{n}{2}\\right) + O(n) = O(n \\log n)',
      exampleTitle: '【考场必背代码】左边界二分查找 + 稳定归并排序',
      exampleSteps: [
        '可直接默写的零 Bug 模板：\n```python\ndef lower_bound(nums: list[int], target: int) -> int:\n    l, r = 0, len(nums)  # 左闭右开 [l, r)\n    while l < r:\n        mid = l + (r - l) // 2\n        if nums[mid] < target:\n            l = mid + 1\n        else:\n            r = mid\n    return l  # 返回第一个 >= target 的下标\n\ndef merge_sort(arr: list[int]) -> list[int]:\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    res, i, j = [], 0, 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:  # 写 <= 保证稳定性！\n            res.append(left[i]); i += 1\n        else:\n            res.append(right[j]); j += 1\n    res.extend(left[i:])\n    res.extend(right[j:])\n    return res\n```',
        '若在归并时把 `left[i] <= right[j]` 误写成 `<`，归并排序就会失去稳定性；顺手在 `else` 分支加一句 `inv += len(left) - i` 还能直接算出数组全部逆序对个数！',
        '`lower_bound(nums, target + 1) - 1` 即可一步求得 `target` 最后一次出现的右边界位置。',
      ],
      warning: '手写递归快排若每次固定选首元素作 `pivot`，面对已排好序的长数组会触发 $O(n^2)$ 时间甚至 `RecursionError` 爆栈，务必随机选枢纽或三数取中！',
    },
    {
      id: 'py-tech-6-2',
      badge: '必杀技 02',
      title: '贪心区间调度与合并重叠区间模板',
      scenario: '最多不重叠会议安排、用最少箭引爆气球、合并所有重叠时间区间。',
      steps: [
        '区分两类经典排序键：**求最多不重叠区间**（活动选择）按**右端点 `end` 升序**排；**合并重叠区间**按**左端点 `start` 升序**排。',
        '活动选择：维护当前已选最后一个区间的结束时间 `last_end`，若新区间 `start >= last_end` 则立刻选入并更新 `last_end = end`。',
        '合并区间：若当前区间 `start <= merged[-1][1]`，直接将末尾右端点扩为 `max(merged[-1][1], end)`；否则追加新区间。',
      ],
      keyFormula:
        'T_{\\text{interval}} = O(n \\log n) \\;(\\text{排序主导}) + O(n) \\;(\\text{线性贪心扫描})',
      exampleTitle: '【高频双模板】最多不重叠活动数 & 合并重叠区间',
      exampleSteps: [
        '对比两类区间贪心写法，绝不混淆排序键：\n```python\ndef max_non_overlapping(intervals: list[list[int]]) -> int:\n    # 活动选择：按右端点升序！\n    intervals.sort(key=lambda x: x[1])\n    cnt, last_end = 0, float("-inf")\n    for start, end in intervals:\n        if start >= last_end:\n            cnt += 1\n            last_end = end\n    return cnt\n\ndef merge_intervals(intervals: list[list[int]]) -> list[list[int]]:\n    # 合并区间：按左端点升序！\n    intervals.sort(key=lambda x: x[0])\n    merged = []\n    for s, e in intervals:\n        if not merged or s > merged[-1][1]:\n            merged.append([s, e])\n        else:\n            merged[-1][1] = max(merged[-1][1], e)\n    return merged\n```',
        '注意合并区间时更新右端点必须取 `max(merged[-1][1], e)`，因为前一个区间可能完全包裹住后一个短区间（如 `[1, 10]` 包含 `[2, 5]`）！',
        '区间贪心的核心瓶颈只在 `sort`，时间复杂度 $O(n \\log n)$。',
      ],
      warning: '审题看清“端点刚好相接”（如 `[1, 2]` 与 `[2, 3]`）算不算重叠，以此决定判断条件写 `>=` 还是严格 `>`！',
    },
    {
      id: 'py-tech-6-3',
      badge: '必杀技 03',
      title: '动态规划“五步破题法”与背包/LIS 万能代码',
      scenario: '0-1 背包、零钱兑换（完全背包）、打家劫舍、最大子数组和（Kadane）、最长递增子序列（LIS）。',
      steps: [
        '第 1 步定状态：明确 `dp[i]` 或 `dp[i][j]` 的精确物理含义（如“容量为 $j$ 时的最大价值”）。',
        '第 2 步写转移：枚举最后一步的决策（选或不选、从哪个前驱跳过来）。',
        '第 3 步设初值：求最大值常初始化为 `0` 或 `-inf`，求最小值（如最少硬币数）初始化为 `inf` 且 `dp[0] = 0`。',
        '第 4 步定顺序：0-1 背包一维容量**倒序**，完全背包**正序**，网格 DP 从左上到右下。',
      ],
      keyFormula:
        '\\text{Kadane}: \\text{cur} = \\max(x,\\; \\text{cur} + x), \\qquad \\text{Coin Change}: \\text{dp}[j] = \\min(\\text{dp}[j],\\; \\text{dp}[j-c] + 1)',
      exampleTitle: '【期末双杀代码】0-1 背包一维优化 & 最少硬币凑整（完全背包）',
      exampleSteps: [
        '两段最经典的 DP 压缩代码：\n```python\ndef knapsack_01(weights: list[int], values: list[int], W: int) -> int:\n    dp = [0] * (W + 1)\n    for w, v in zip(weights, values):\n        for j in range(W, w - 1, -1):  # 0-1 背包必倒序！\n            dp[j] = max(dp[j], dp[j - w] + v)\n    return dp[W]\n\ndef coin_change(coins: list[int], amount: int) -> int:\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for c in coins:\n        for j in range(c, amount + 1):  # 完全背包必正序！\n            dp[j] = min(dp[j], dp[j - c] + 1)\n    return dp[amount] if dp[amount] <= amount else -1\n```',
        '对比两段代码：只差一行 `range` 的方向（倒序 vs 正序）和初始化（`0` vs `INF`），理解本质后永久不混！',
        '两者时间复杂度均为 $O(nW)$，空间压缩后仅 $O(W)$。',
      ],
      warning: '求“恰好装满背包的最大价值”与“不超过容量的最大价值”初始化不同：前者必须把 `dp[0] = 0`、其余全设为 `-inf`，后者全部初始化为 `0`！',
    },
    {
      id: 'py-tech-6-4',
      badge: '必杀技 04',
      title: '回溯剪枝三件套：组合/排列/N 皇后标准骨架',
      scenario: '求集合所有子集、组合总和、不重复全排列、N 皇后合法放置方案数。',
      steps: [
        '画递归树区分参数：**组合/子集**传 `start` 下标保证只往后选（防 `[1,2]` 与 `[2,1]` 重复）；**全排列**传 `used` 布尔数组从头挑未用元素。',
        '写清楚递归终止条件，收集路径时**务必拷贝 `res.append(path[:])`**。',
        '含重复元素去重时先 `nums.sort()`，循环内加同层去重剪枝：`if i > start and nums[i] == nums[i - 1]: continue`（排列还需 `not used[i - 1]`）。',
      ],
      keyFormula:
        '\\text{N 皇后冲突判定}: \\; c \\in \\text{cols} \\;\\lor\\; (r-c) \\in \\text{diag}_1 \\;\\lor\\; (r+c) \\in \\text{diag}_2',
      exampleTitle: '【经典压轴模板】组合总和剪枝 & N 皇后 $O(1)$ 对角线集合判定',
      exampleSteps: [
        '高效回溯 + 对角线数学编码技巧：\n```python\ndef subsets(nums: list[int]) -> list[list[int]]:\n    res, path = [], []\n    def dfs(start: int):\n        res.append(path[:])  # 必须切片拷贝！\n        for i in range(start, len(nums)):\n            path.append(nums[i])   # 做选择\n            dfs(i + 1)             # 递归下一层\n            path.pop()             # 撤销选择\n    dfs(0)\n    return res\n\ndef total_n_queens(n: int) -> int:\n    cols, d1, d2 = set(), set(), set()  # 列、主对角线(r-c)、副对角线(r+c)\n    ans = 0\n    def dfs(r: int):\n        nonlocal ans\n        if r == n:\n            ans += 1\n            return\n        for c in range(n):\n            if c in cols or (r - c) in d1 or (r + c) in d2:\n                continue  # O(1) 可行性剪枝\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            dfs(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n    dfs(0)\n    return ans\n```',
        '牢记棋盘对角线不变量：同一条主对角线（左上到右下）上 `r - c` 恒相等，同一条副对角线（右上到左下）上 `r + c` 恒相等，使冲突检查从 $O(n)$ 降为 $O(1)$！',
        '注意嵌套函数修改外层计数器 `ans` 时需要声明 `nonlocal ans`（与第 2 章 LEGB 完美联动！）。',
      ],
      warning: '回溯代码写完后立刻检查两处：收集结果有没有写 `path[:]`？退出分支前有没有完整撤销之前做的所有状态修改？',
    },
  ],
  flashcards: [
    {
      id: 'py-fc-6-1',
      category: '二分查找',
      frontTitle: '对长度为 $n = 1000$ 的有序数组二分查找，最多比较几次？',
      frontBody: '如何防整数溢出（虽然 Python 大整数不溢出但通用规范）写中点？',
      backTitle: '最多 $\\lfloor \\log_2 1000 \\rfloor + 1 = 10$ 次；`mid = l + (r - l) // 2`',
      backBody: '因为 $2^9 = 512 < 1000 < 1024 = 2^{10}$，至多折半 $10$ 次即可锁定目标或确认不存在。',
      mnemonic: '口诀：千级数据十次查，百万数据二十下（$2^{20} \\approx 10^6$）。',
    },
    {
      id: 'py-fc-6-2',
      category: '排序稳定性',
      frontTitle: '八大排序算法中哪些稳定、哪些不稳定？',
      frontBody: '请用一句顺口溜把所有不稳定的排序背下来！',
      backTitle: '不稳定：快排、希尔、简单选择、堆排；稳定：冒泡、直接插入、归并、基数',
      backBody: '凡是存在“非相邻元素长距离跳跃交换”的排序（快、希、选、堆）都可能打乱相等键值的原始先后次序。',
      mnemonic: '口诀：“快些选堆”不稳定，其余全稳定！（快排、希尔、选择、堆排）',
    },
    {
      id: 'py-fc-6-3',
      category: '排序复杂度',
      frontTitle: '哪种排序最坏时间仍是 $O(n \\log n)$ 且原地 $O(1)$ 空间？',
      frontBody: '哪种排序最坏时间仍是 $O(n \\log n)$ 且保持稳定性？',
      backTitle: '原地 $O(1)$ + 最坏 $O(n \\log n)$：**堆排序**；稳定 + 最坏 $O(n \\log n)$：**归并排序**',
      backBody: '快速排序最坏会退化到 $O(n^2)$ 且递归栈平均占 $O(\\log n)$（最坏 $O(n)$），归并排序需要 $O(n)$ 辅助数组。',
      mnemonic: '口诀：要稳选归并，要省选堆排，求快选随机快排。',
    },
    {
      id: 'py-fc-6-4',
      category: '排序初始敏感性',
      frontTitle: '当输入数组**已经基本有序**时，最快和最慢（未随机化）的排序分别是？',
      frontBody: '简单选择排序的比较次数受初始顺序影响吗？',
      backTitle: '最快：直接插入/改进冒泡 $O(n)$；最慢：固定首元快排 $O(n^2)$！',
      backBody: '简单选择排序无论数组是否有序，比较次数恒为 $\\frac{n(n-1)}{2}$ 与初始序列完全无关；归并和堆排也基本不受有序度影响。',
      mnemonic: '口诀：已有序时插泡飞（$O(n)$），呆板快排惨垫底（$O(n^2)$）。',
    },
    {
      id: 'py-fc-6-5',
      category: '比较排序下界',
      frontTitle: '基于元素比较的排序算法，最坏时间复杂度的理论下界是多少？',
      frontBody: '为什么基数排序和计数排序可以做到线性时间 $O(n)$？',
      backTitle: '理论下界为 $\\Omega(n \\log n)$；基数/计数排序不依赖两两比较',
      backBody: '比较决策树至少需要 $n!$ 个叶子节点，树高至少 $\\lceil \\log_2(n!) \\rceil = \\Omega(n \\log n)$；非比较排序利用关键字值域/数位分布直接分桶。',
      mnemonic: '口诀：比较排序铁门槛 $\\Omega(n \\log n)$，想破下界用桶基计。',
    },
    {
      id: 'py-fc-6-6',
      category: '主定理',
      frontTitle: '写出 $T(n) = 2T\\!\\left(\\frac{n}{2}\\right) + O(n)$ 与 $T(n) = 2T\\!\\left(\\frac{n}{2}\\right) + O(1)$ 的解？',
      frontBody: '快速选择（Quickselect）平均 $T(n) = T\\!\\left(\\frac{n}{2}\\right) + O(n)$ 的解是？',
      backTitle: '分别是 $O(n \\log n)$、$O(n)$ 与 $O(n)$',
      backBody: '归并排序 $a=2, b=2, d=1 \\implies a=b^d \\implies O(n \\log n)$；快选 $a=1, b=2, d=1 \\implies a < b^d \\implies O(n)$。',
      mnemonic: '口诀：主定理比 $a$ 和 $b^d$，相等乘 $\\log n$，不等谁大听谁的。',
    },
    {
      id: 'py-fc-6-7',
      category: '贪心辨析',
      frontTitle: '部分背包与 0-1 背包分别用什么算法思想求解？',
      frontBody: '活动选择（最多不重叠区间）应按开始时间还是结束时间排序？',
      backTitle: '部分背包用**贪心**，0-1 背包用**动态规划**；活动选择按**结束时间升序**',
      backBody: '0-1 背包因物品不可拆分不具备贪心选择性质；活动选择优先选最早结束的会议可最大化剩余可用时间。',
      mnemonic: '口诀：可拆贪心不可拆 DP，安排会议先看早结束。',
    },
    {
      id: 'py-fc-6-8',
      category: '背包遍历顺序',
      frontTitle: '0-1 背包与完全背包在一维滚动数组中的内层容量遍历方向？',
      frontBody: '为什么方向反了就会导致结果出错？',
      backTitle: '0-1 背包**倒序**（$W \\to w_i$），完全背包**正序**（$w_i \\to W$）',
      backBody: '倒序保证 `dp[j - w_i]` 取自上一轮未选过当前物品的状态（每件至多 $1$ 次）；正序则允许当前物品被反复叠加选取。',
      mnemonic: '口诀：0-1 倒着走（防重复），完全顺着走（随便拿）。',
    },
    {
      id: 'py-fc-6-9',
      category: 'DP 经典模型',
      frontTitle: '最长递增子序列（LIS）的两种时间复杂度？子序列与子数组的区别？',
      frontBody: '子序列要求在原数组中连续吗？',
      backTitle: 'DP $O(n^2)$，贪心+二分 $O(n \\log n)$；子序列**不要求连续**，子数组要求连续',
      backBody: '如 `[10, 9, 2, 5, 3, 7, 101]` 中 `[2, 3, 7, 101]` 是 LIS（长度 $4$）；而最大子数组和（Kadane 算法 $O(n)$）要求连续片段。',
      mnemonic: '口诀：子串子数组必连续，子序列可跳着选。',
    },
    {
      id: 'py-fc-6-10',
      category: '回溯陷阱',
      frontTitle: 'Python 回溯记录结果时，为何必须写 `res.append(path[:])`？',
      frontBody: 'N 皇后判定两条对角线冲突的数学不变量是什么？',
      backTitle: '防引用共享导致结果全被 `pop()` 清空；主对角 `r - c`，副对角 `r + c`',
      backBody: '`path` 是全程复用的可变列表，直接 `append(path)` 只存了同一个引用地址，回溯退完后全是空表；必须浅拷贝快照 `path[:]`。',
      mnemonic: '口诀：回溯存盘必切片 `path[:]`，皇后斜线看 `r-c` 与 `r+c`。',
    },
  ],
  quests: [
    {
      id: 'py-q-6-1',
      levelNumber: 1,
      title: '二分与八大排序基础关',
      subtitle: '二分比较次数、排序稳定性与每趟定位特征',
      difficulty: '入门',
      description: '掌握二分查找复杂度与八大排序算法的核心属性对比。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'py-q-6-1-1',
          prompt: '以下四组排序算法中，全部属于**稳定排序**的是：',
          options: [
            '直接插入排序、归并排序、冒泡排序',
            '快速排序、归并排序、基数排序',
            '冒泡排序、堆排序、直接插入排序',
            '希尔排序、简单选择排序、归并排序',
          ],
          correctIndex: 0,
          explanation:
            '牢记“快些选堆不稳定”：快排、希尔、选择、堆排均不稳定；直接插入、冒泡、归并、基数排序均为稳定排序。',
          keyPoint: '八大排序算法稳定性分类',
        },
        {
          id: 'py-q-6-1-2',
          prompt: '对一个已经按升序排列好的长度为 $n$ 的数组，使用未做随机化（固定取首元素作枢纽）的快速排序，其时间复杂度为：',
          options: ['$O(n)$', '$O(n \\log n)$', '$O(n^2)$', '$O(\\log n)$'],
          correctIndex: 2,
          explanation:
            '每次选首元素都是当前最小值，划分极度失衡为 $0$ 与 $n - 1$ 两段，递推式 $T(n) = T(n-1) + O(n)$，退化为 $O(n^2)$。',
          keyPoint: '快速排序最坏退化情形',
        },
        {
          id: 'py-q-6-1-3',
          prompt: '若需要一种**最坏时间复杂度为 $O(n \\log n)$** 且**额外辅助空间复杂度为 $O(1)$** 的内部排序算法，应选择：',
          options: ['归并排序', '快速排序', '堆排序', '基数排序'],
          correctIndex: 2,
          explanation:
            '堆排序最坏/平均/最好时间均为 $O(n \\log n)$ 且原地完成仅占 $O(1)$ 额外空间；归并需 $O(n)$ 空间，快排最坏 $O(n^2)$ 且递归栈占 $O(\\log n)$。',
          keyPoint: '堆排序时空特性选型',
        },
        {
          id: 'py-q-6-1-4',
          prompt: '在长度为 $1024$ 的有序列表中执行二分查找，无论目标是否存在，最多需要进行多少次关键字比较？',
          options: ['$10$', '$11$', '$12$', '$512$'],
          correctIndex: 1,
          explanation:
            '长度为 $n$ 的有序表二分查找判定树最大高度为 $\\lfloor \\log_2 n \\rfloor + 1$。代入 $n = 1024$ 得 $\\lfloor \\log_2 1024 \\rfloor + 1 = 10 + 1 = 11$ 次。',
          keyPoint: '二分查找最大比较次数公式',
        },
      ],
    },
    {
      id: 'py-q-6-2',
      levelNumber: 2,
      title: '分治、主定理与贪心关',
      subtitle: '主定理求解、Quickselect 与区间/背包贪心辨析',
      difficulty: '进阶',
      description: '精通分治复杂度计算与贪心策略适用性判断。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'py-q-6-2-1',
          prompt: '若某分治算法的时间复杂度满足递推式 $T(n) = 4T\\!\\left(\\frac{n}{2}\\right) + O(n)$，由主定理可得 $T(n)$ 为：',
          options: ['$O(n \\log n)$', '$O(n^2)$', '$O(n^2 \\log n)$', '$O(n^4)$'],
          correctIndex: 1,
          explanation:
            '主定理参数 $a = 4, b = 2, d = 1$，因为 $a = 4 > b^d = 2^1$，故 $T(n) = \\Theta(n^{\\log_2 4}) = \\Theta(n^2)$。',
          keyPoint: '主定理（Master Theorem）计算',
        },
        {
          id: 'py-q-6-2-2',
          prompt: '现有 4 个会议区间 `[1, 4], [2, 3], [3, 5], [4, 7]`（端点相接不算重叠），同一会议室最多能安排多少场会议？',
          options: ['$1$', '$2$', '$3$', '$4$'],
          correctIndex: 1,
          explanation:
            '按结束时间升序排列：`[2, 3], [1, 4], [3, 5], [4, 7]`。贪心先选最早结束的 `[2, 3]`，跳过冲突的 `[1, 4]`，接着选 `[3, 5]`（起点 $3 \\ge 3$），最后 `[4, 7]` 起点 $4 < 5$ 冲突无法安排，故最多只能安排 $2$ 场。',
          keyPoint: '区间调度按结束时间贪心',
        },
        {
          id: 'py-q-6-2-3',
          prompt: '关于贪心算法与动态规划，下列哪项说法**正确**？',
          options: [
            '0-1 背包按单位重量价值从大到小贪心一定能得到全局最优解',
            '任何能用动态规划求解的问题都可以用贪心算法在更短时间内求最优解',
            '部分背包（物品可任意切分）按单位重量价值降序贪心一定能得到全局最优解',
            '动态规划不要求问题具有最优子结构',
          ],
          correctIndex: 2,
          explanation:
            '部分背包满足贪心选择性质，按 $\\frac{v_i}{w_i}$ 降序装必得最优；0-1 背包不可拆分，贪心可能失效，必须用 DP；贪心与 DP 均要求问题具有最优子结构。',
          keyPoint: '贪心选择性质与 0-1/部分背包对比',
        },
        {
          id: 'py-q-6-2-4',
          prompt: '利用归并排序的合并过程统计长度为 $n$ 的数组中的逆序对总数，其时间复杂度为：',
          options: ['$O(n)$', '$O(n \\log n)$', '$O(n^2)$', '$O(\\log n)$'],
          correctIndex: 1,
          explanation:
            '在归并合并左右两有序半区时，每当 `right[j] < left[i]`，一次性累加 `len(left) - i` 个逆序对，不增加额外 asymptotic 开销，总时间仍为 $O(n \\log n)$。',
          keyPoint: '分治归并求逆序对',
        },
      ],
    },
    {
      id: 'py-q-6-3',
      levelNumber: 3,
      title: 'DP 与回溯剪枝压轴 Boss 关',
      subtitle: '背包滚动数组方向、LCS/LIS 计算与回溯拷贝陷阱',
      difficulty: 'Boss',
      description: '决胜期末算法设计压轴大题，扫清 DP 与回溯全部盲区。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'py-q-6-3-1',
          prompt: '0-1 背包容量 $W = 5$，有 3 件物品 `(重量, 价值)` 分别为 `(2, 3), (3, 4), (4, 5)`，能装入的最大总价值为：',
          options: ['$5$', '$6$', '$7$', '$8$'],
          correctIndex: 2,
          explanation:
            '选取第 $1$ 件 `(2, 3)` 和第 $2$ 件 `(3, 4)`，总重 $2 + 3 = 5 \\le 5$，总价值 $3 + 4 = 7$，优于单选第 $3$ 件的 $5$。',
          keyPoint: '0-1 背包最优价值计算',
        },
        {
          id: 'py-q-6-3-2',
          prompt: '在 0-1 背包的一维空间优化代码中：`for w, v in items:` 内层的容量循环 `for j in ...:` 必须写成什么方向，为什么？',
          options: [
            '正序 `range(w, W + 1)`，以防数组下标越界',
            '倒序 `range(W, w - 1, -1)`，保证每件物品最多被选取一次',
            '正序与倒序结果完全相同，仅影响缓存命中率',
            '倒序 `range(W, -1, -1)`，保证每件物品可以被选取无限次',
          ],
          correctIndex: 1,
          explanation:
            '倒序更新 `dp[j]` 时，所依赖的 `dp[j - w]` 尚未在本轮被覆盖，保存的是上一轮（不含当前物品）的最优值，从而确保每件物品至多放入 $1$ 次；若改成正序则变为完全背包！',
          keyPoint: '0-1 背包一维滚动数组倒序原理',
        },
        {
          id: 'py-q-6-3-3',
          prompt: '序列 `[3, 1, 2, 5, 4, 6]` 的最长严格递增子序列（LIS）的长度是：',
          options: ['$3$', '$4$', '$5$', '$6$'],
          correctIndex: 1,
          explanation:
            '最长严格递增子序列为 `[1, 2, 5, 6]` 或 `[1, 2, 4, 6]`，长度为 $4$（注意子序列不必连续，但必须保持原相对顺序）。',
          keyPoint: '最长递增子序列（LIS）求解',
        },
        {
          id: 'py-q-6-3-4',
          prompt: '编写 Python 回溯求子集时，如果不慎将 `res.append(path[:])` 误写成了 `res.append(path)`，最终返回的 `res` 会变成：',
          options: [
            '正确的所有子集列表',
            '长度正确（$2^n$），但内部每一个元素都是空列表 `[]`',
            '抛出 `RecursionError`',
            '只包含原数组本身 `[nums]`',
          ],
          correctIndex: 1,
          explanation:
            '`res.append(path)` 每次压入的都是同一个列表对象的引用；当整棵回溯树探索结束时，所有的 `path.append()` 都已被对应的 `path.pop()` 撤销，`path` 变为空列表 `[]`，导致 `res` 中所有 $2^n$ 项全部呈现 `[]`！',
          keyPoint: 'Python 回溯结果切片拷贝陷阱',
        },
      ],
    },
  ],
}
