export interface ChapterMeta {
  id: number
  code: string
  title: string
  subtitle: string
  status: 'ready' | 'coming'
  sectionsCount: number
  keyFormula: string
}

export const CHAPTERS_ROADMAP: ChapterMeta[] = [
  {
    id: 1,
    code: '第 1 章',
    title: '极限与连续',
    subtitle: '微积分的基石：从有限到无限的精密桥梁',
    status: 'ready',
    sectionsCount: 9,
    keyFormula: '\\lim_{x \\to x_0} f(x) = f(x_0)',
  },
  {
    id: 2,
    code: '第 2 章',
    title: '导数与微分',
    subtitle: '瞬间变化率与局部线性近似',
    status: 'coming',
    sectionsCount: 6,
    keyFormula: "f'(x_0) = \\lim_{\\Delta x \\to 0} \\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}",
  },
  {
    id: 3,
    code: '第 3 章',
    title: '中值定理与导数的应用',
    subtitle: '罗尔、拉格朗日、洛必达与泰勒展开',
    status: 'coming',
    sectionsCount: 8,
    keyFormula: "f(b)-f(a) = f'(\\xi)(b-a)",
  },
  {
    id: 4,
    code: '第 4 章',
    title: '不定积分',
    subtitle: '求导的逆运算与原函数族',
    status: 'coming',
    sectionsCount: 5,
    keyFormula: '\\int f(x)\\,\\mathrm{d}x = F(x) + C',
  },
  {
    id: 5,
    code: '第 5 章',
    title: '定积分及其应用',
    subtitle: '黎曼和、牛顿-莱布尼茨与几何微元',
    status: 'coming',
    sectionsCount: 6,
    keyFormula: '\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)',
  },
  {
    id: 6,
    code: '第 6 章',
    title: '反常积分',
    subtitle: '无穷区间与无界函数的广义积分',
    status: 'coming',
    sectionsCount: 3,
    keyFormula: '\\int_a^{+\\infty} f(x)\\,\\mathrm{d}x = \\lim_{b\\to+\\infty}\\int_a^b f(x)\\,\\mathrm{d}x',
  },
  {
    id: 7,
    code: '第 7 章',
    title: '微分方程',
    subtitle: '刻画自然规律的动态变化方程',
    status: 'coming',
    sectionsCount: 6,
    keyFormula: "y'' + py' + qy = f(x)",
  },
]
