import type { EnglishQuestion } from '../../types/learning'

// 50 道 CET-4 真题听力（2024年12月第1套 + 2024年6月第1套）
// 题目、选项、答案与原文来自公开真题解析；录音为公开真题原音，题干由 Edge-TTS 补读。
export const CET4_LISTENING_QUESTIONS: EnglishQuestion[] = [
  {
    "id": "eng-cet4-2024-12-1-01",
    "chapterId": "listening_cet4",
    "number": 1,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 1",
    "prompt": "What do we learn about Sherry Christian?",
    "options": [
      "A. She is making a special effort to be recognized.",
      "B. She has been living in Fayetteville for 25 years.",
      "C. She has been driving a school bus ever since 2009.",
      "D. She is the longest-serving bus driver in Fayetteville."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. She is the longest-serving bus driver in Fayetteville.",
    "explanation": "答案 D（细节题）。原文定位：As part of the event, the city is celebrating its longest-serving driver on the force. 译文：作为活动的一部分，该市正在表彰其在职时间最长的司机。 出题信号：最高级 longest-serving 强调 。答案句的信号是最高级 longest-serving driver on the force——『在职最久的司机』。最高级是新闻强调『独一份身份』的标志，一旦听到 the longest / the most，往往就是出题点，要立刻锁定。",
    "keyWords": [
      "longest-serving",
      "bus",
      "driver",
      "Fayetteville"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-02",
    "chapterId": "listening_cet4",
    "number": 2,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 1",
    "prompt": "What did city officials of Fayetteville want bus drivers to be aware of?",
    "options": [
      "A. The importance of their service to the city.",
      "B. The number of riders they serve in the city.",
      "C. The new proclamation issued early this week.",
      "D. The significance of the event to take place March 18."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. The importance of their service to the city.",
    "explanation": "答案 A（细节题）。原文定位：Officials said they want bus drivers to know how important they are to Fayetteville, serving almost 1.6 million riders a year. 译文：官员们说，他们想让公交司机知道，他们对 Fayetteville 有多么重要，每年服务近 160 万名乘客。 出题信号：官方表态 said they want…to know 。答案句的信号是官方直接表态 Officials said they want bus drivers to know how important they are——『官员说想让司机知道他们有多重要』。said…want…to know 直接。",
    "keyWords": [
      "importance",
      "service",
      "city",
      "officials"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-03",
    "chapterId": "listening_cet4",
    "number": 3,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 2",
    "prompt": "What does the news report say the Wilton School Board has done?",
    "options": [
      "A. Budgeted $56.7 million for the coming school year.",
      "B. Requested to raise teachers' salaries by 3 percent.",
      "C. Proposed a spending increase by 5.99 percent.",
      "D. Kept raising funds for at least 8 budget cycles."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. Proposed a spending increase by 5.99 percent.",
    "explanation": "答案 C（细节题）。原文定位：The Wilton School Board has proposed a 5.99% spending increase. 译文：威尔顿学区校董会提出了一项 5.99% 的支出增长。 出题信号：开篇首句直陈主体动作 。新闻把核心事实放在开篇，第一句 The Wilton School Board has proposed a 5.99% spending increase. 直接交代了校董会做的事，主体+动作+数字俱全，正是答案句。",
    "keyWords": [
      "Proposed",
      "spending",
      "increase",
      "percent"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-04",
    "chapterId": "listening_cet4",
    "number": 4,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 2",
    "prompt": "What will a decline in the total enrollment lead to?",
    "options": [
      "A. Decrease in salaries for school administrators.",
      "B. Reduction in federal and state funding.",
      "C. Firing of less qualified faculty members.",
      "D. Closing down of some less competitive schools."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Reduction in federal and state funding.",
    "explanation": "答案 B（细节题）。原文定位：This represents 47 fewer students than the current year. Fewer students mean less federal and state funding. 译文：这意味着比本学年少了 47 名学生。学生减少意味着联邦和州的拨款减少。 出题信号：因果词 mean 点出后果 。录音用 Fewer students mean less federal and state funding 中的 mean 直接把『学生减少』和『拨款减少』连起来，mean 后面那一截就是题目要的后果，是标准的因果信号句。",
    "keyWords": [
      "Reduction",
      "federal",
      "state",
      "funding"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-05",
    "chapterId": "listening_cet4",
    "number": 5,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 3",
    "prompt": "What do we learn about thundersnows from the report?",
    "options": [
      "A. They often take place in the Scottish highlands.",
      "B. They usually happen in the middle of the night.",
      "C. Their damage can be as serious as that of bombs.",
      "D. Their loud claps can be confused with explosions."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. Their loud claps can be confused with explosions.",
    "explanation": "答案 D（细节题）。原文定位：The phenomenon happens when thunder and lightning mix with a heavy snowstorm—sometimes causing loud claps that can be confused with explosions. 译文：这一现象发生在雷电与强暴风雪交织之时——有时会造成响亮的轰鸣声，让人误以为是爆炸。 出题信号：定义句\"The phenomenon happens when…\" 。信号是这句对现象下定义的结构 The phenomenon happens when（这一现象发生在……之时），新闻在介绍一个陌生概念后，紧跟的这种\"定义/解释句\"就是该现象特征的承载句，听到\"The phenomenon…\"就锁。",
    "keyWords": [
      "loud",
      "claps",
      "confused",
      "explosions"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-06",
    "chapterId": "listening_cet4",
    "number": 6,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 3",
    "prompt": "What did the police do when they received the local residents' phone calls?",
    "options": [
      "A. They sent out a message to calm them down.",
      "B. They promised to stop the construction work.",
      "C. They told them the military exercise was over.",
      "D. They set off to inspect the site of the plane crash."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. They sent out a message to calm them down.",
    "explanation": "答案 A（细节题）。原文定位：The police were flooded with many calls from the public. And they sent out a message asking people to remain calm. 译文：警方接到了公众打来的大量电话。随后他们发出一条消息，请大家保持冷静。 出题信号：主语 the police 紧跟的动作句 。信号是以警方为主语、紧接\"接到大量电话\"之后的那个动作 they sent out a message asking people to remain calm。题目问\"接到电话后做了什么\"，录音里\"接到电话\"这句的下一句就是答案落点，顺着叙事次序就能接住。",
    "keyWords": [
      "sent",
      "out",
      "message",
      "calm"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-07",
    "chapterId": "listening_cet4",
    "number": 7,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年12月第1套 CET-4 · 短篇新闻 3",
    "prompt": "What were people advised to do when traveling outside?",
    "options": [
      "A. Keep warm.",
      "B. Take caution.",
      "C. Avoid driving.",
      "D. Use rail service."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Take caution.",
    "explanation": "答案 B（细节题）。原文定位：The weather was the coldest it had been for the season, so people were warned to be careful when traveling outside. 译文：天气是本季最冷的，因此人们被提醒外出时要小心。 出题信号：提醒信号\"were warned to be careful\" 。信号是 people were warned to be careful when traveling outside 里的\"were warned\"（被提醒）这一提醒标志词，它后面紧跟的 be careful 就是\"被建议做什么\"的。",
    "keyWords": [
      "Take",
      "caution",
      "people",
      "advised"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-08",
    "chapterId": "listening_cet4",
    "number": 8,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 1",
    "prompt": "What does the woman say she was actually wondering about?",
    "options": [
      "A. Why the man is so anxious to buy a new phone.",
      "B. How the man could possibly afford a new phone.",
      "C. How the man got into the habit of being wasteful.",
      "D. Why the man is so fond of using his credit card."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. How the man could possibly afford a new phone.",
    "explanation": "答案 B（细节题）。原文定位：No, actually, I was wondering how you could possibly afford a new phone. 译文：不，其实我是在想，你到底怎么买得起一部新手机。 出题信号：actually 纠偏后的真意 。女方先用 No 否定男方的猜测，再用 actually 引出自己真正在想的事——\"actually\"后面才是她的本意，这正是答案信号：纠正/转折之后的内容才是落点。",
    "keyWords": [
      "man",
      "possibly",
      "afford",
      "new"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-09",
    "chapterId": "listening_cet4",
    "number": 9,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 1",
    "prompt": "Why is the man a little embarrassed by the phone he's using now?",
    "options": [
      "A. It is not in fashion any more.",
      "B. It goes out of order frequently.",
      "C. It is not as fancy as his colleagues'.",
      "D. It lacks functions office work requires."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. It is not as fancy as his colleagues'.",
    "explanation": "答案 C（细节题）。原文定位：Maybe you're right, but the thing is, everyone at the office has a nice, expensive phone, and I'm a little embarrassed by mine. 译文：也许你说得对，但问题是，办公室里每个人都有一部又好又贵的手机，我对自己这部有点难为情。 出题信号：the thing is 引出真正缘由 。男方用 but the thing is 转入正题，紧接着给出难为情的原因——\"大家都有又好又贵的手机\"。\"the thing is\"是\"我接下来说的才是要点\"的提示，正是答案信号。",
    "keyWords": [
      "fancy",
      "colleagues'",
      "man",
      "little"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-10",
    "chapterId": "listening_cet4",
    "number": 10,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 1",
    "prompt": "What does the man say about the credit card he just got?",
    "options": [
      "A. It enables him to buy a new phone at a more favorable price.",
      "B. It is a special offer to recent college graduates working in offices.",
      "C. It is available to office workers who have a good enough credit score.",
      "D. It allows him to borrow money without paying interest for six months."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. It allows him to borrow money without paying interest for six months.",
    "explanation": "答案 D（细节题）。原文定位：Maybe you're right, but the credit card has a very good special offer, where I don't pay any interest for six months. 译文：也许你说得对，但这张信用卡有个很不错的特别优惠，六个月内我不用付任何利息。 出题信号：数字/期限信息点 。男方介绍卡时给出 I don't pay any interest for six months——\"不付利息\"加\"六个月\"是一处明确的数字/条件信息，正是该题的答案信号，听到数字就该锁定。",
    "keyWords": [
      "allows",
      "him",
      "borrow",
      "money"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-11",
    "chapterId": "listening_cet4",
    "number": 11,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 1",
    "prompt": "What do we learn about one of the woman's colleagues?",
    "options": [
      "A. She borrowed money to pay her debt.",
      "B. She developed a habit of overspending.",
      "C. She enjoys buying a lot of fancy things.",
      "D. She regrets ignoring the woman's advice."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. She developed a habit of overspending.",
    "explanation": "答案 B（细节题）。原文定位：One of my colleagues bought a lot of things on credit during her first year of work, and it became a bad habit, and she accumulated a lot of debt. 译文：我的一个同事在工作第一年用信用卡买了一大堆东西，后来变成了一个坏习惯，她还欠下了一大笔债。 出题信号：举例＋\"became a bad habit\"落点 。女方用 One of my colleagues 引出例子，关键落在 it became a bad habit——\"变成一个坏习惯\"是这句话的结论，正是答案信号：举例句里那个\"演变成…\"的结果才是要点。",
    "keyWords": [
      "developed",
      "habit",
      "overspending",
      "learn"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-12",
    "chapterId": "listening_cet4",
    "number": 12,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 2",
    "prompt": "What does the tiny home movement mainly advocate?",
    "options": [
      "A. Blog writing and natural resources saving.",
      "B. Joint efforts to improve the local community.",
      "C. Audience participation in The Morning Show.",
      "D. Home ownership and environmental protection."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. Home ownership and environmental protection.",
    "explanation": "答案 D（主旨题）。原文定位：Well, it's mainly about increasing home ownership and protecting the environment. 译文：嗯，它主要就是关于提高住房拥有率和保护环境。 出题信号：被问者应答 + mainly 点题 。前一段主持人直接发问\"can you tell our audience what it's about\"，紧接着这段是被问者 Bob 的正面应答，且自带点题词 it's mainly about——对话题里\"提问后被问者的第一句正面回答\"加上 mainly 这。",
    "keyWords": [
      "Home",
      "ownership",
      "environmental",
      "protection"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-13",
    "chapterId": "listening_cet4",
    "number": 13,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 2",
    "prompt": "What does the woman say about houses as small as 20 square meters?",
    "options": [
      "A. Not a realistic size for families.",
      "B. Not welcomed by most Americans.",
      "C. Only fit for families of four or less.",
      "D. Only suitable for renting to the poor."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. Not a realistic size for families.",
    "explanation": "答案 A（细节题）。原文定位：But I've seen your blog, and you write about houses that are as small as 20 square meters. That's not a realistic size for families. 译文：但是我看过你的博客，你写的是小到只有 20 平方米的房子。对家庭来说那可不是一个现实的尺寸。 出题信号：转折 But + 直接否定评价 。这句以 But 转折开头，女方先承认目标好、随即话锋一转给出否定评价 That's not a realistic size for families——转折后那句才是她的真实立场，正是答案句信号。题干问\"the woman 说了什么\"，定位到女方说话的这一段即可。",
    "keyWords": [
      "realistic",
      "size",
      "families",
      "woman"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-14",
    "chapterId": "listening_cet4",
    "number": 14,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 2",
    "prompt": "What does the man think about the dream of owning a 150-square-meter house?",
    "options": [
      "A. It should be changed.",
      "B. It isn't easy to realize.",
      "C. It will come true sooner or later.",
      "D. It doesn't appeal to average families."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. It should be changed.",
    "explanation": "答案 A（态度观点题）。原文定位：Yes, but I think that dream needs to change, considering the cost of housing. 译文：是的，但我认为考虑到住房成本，那个梦想需要改变。 出题信号：but + I think + needs to change 表态 。前一段女方说大房子\"是人们梦想拥有的\"，男方先 Yes 让步、随即用 but I think that dream needs to change 转折表态。but + I think 是态度信号，needs to change。",
    "keyWords": [
      "changed",
      "man",
      "think",
      "dream"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-15",
    "chapterId": "listening_cet4",
    "number": 15,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年12月第1套 CET-4 · 长对话 2",
    "prompt": "What does the man say about tiny homes?",
    "options": [
      "A. They help to lower housing prices.",
      "B. They help to save up for larger houses.",
      "C. They are a good choice for many people.",
      "D. They are vital to reducing waste worldwide."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. They are a good choice for many people.",
    "explanation": "答案 C（态度观点题）。原文定位：So, tiny homes might not be for everyone, but they're a good option for many. 译文：所以呢，微型住宅可能不适合所有人，但对很多人来说是个好选择。 出题信号：So 收束 + but 后的总评 。这句以 So 收束前面关于省钱的讨论，男方先让步\"未必适合所有人\"、再用 but 给出总评 they're a good option for many。So 后的总结句加 but 后的真态度，是这道总评题的双重信号。",
    "keyWords": [
      "good",
      "choice",
      "many",
      "people"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-16",
    "chapterId": "listening_cet4",
    "number": 16,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 1",
    "prompt": "What do children seem to have a natural desire to do?",
    "options": [
      "A. Play outdoors and enjoy themselves.",
      "B. Beat challenges and take risks.",
      "C. Take care of their well-being.",
      "D. Grow up strong and healthy."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Beat challenges and take risks.",
    "explanation": "答案 B（细节题）。原文定位：To begin with, children seem to have a natural desire to overcome challenges and take risks. 译文：首先，孩子们似乎天生就有克服挑战、承担风险的渴望。 出题信号：序数词 To begin with 领出第一个要点 。To begin with 是篇章列举的第一个序数词，它后面紧跟的就是本段第一个论点句，也是题干里 natural desire 原话的落点，听到序数词起头就要立刻锁定其后这句。",
    "keyWords": [
      "Beat",
      "challenges",
      "take",
      "risks"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-17",
    "chapterId": "listening_cet4",
    "number": 17,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 1",
    "prompt": "According to the American Psychological Association, what does regular physical activity do to children?",
    "options": [
      "A. Enable them to develop their motor skills.",
      "B. Help them to conceal their frustration.",
      "C. Reduce their stress and depression.",
      "D. Prevent them from feeling lonely."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. Reduce their stress and depression.",
    "explanation": "答案 C（细节题）。原文定位：Thirdly, according to the American Psychological Association, regular physical activity (and especially outdoor activity) reduces children's stress and depression, and improves their ability to focus and learn. 译文：第三，根据美国心理学会的说法，规律的身体活动（尤其是户外活动）能减轻孩子的压力和抑郁，并提升他们专注和学习的能力。 出题信号：出处词 according to 与题干同源对接 。原文 according to the American Psychological Association 与题干出处一字不差，听到这个机构名就知道答案句到了，其后 reduces children's stress and depression。",
    "keyWords": [
      "Reduce",
      "stress",
      "depression",
      "According"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-18",
    "chapterId": "listening_cet4",
    "number": 18,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 1",
    "prompt": "What does the passage say about cultivating the habit of physical activity?",
    "options": [
      "A. It begins early.",
      "B. It proves demanding.",
      "C. It calls for lifelong efforts.",
      "D. It lies in nature experiences."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. It begins early.",
    "explanation": "答案 A（细节题）。原文定位：Finally, we know that physical activity is important for our physical and mental health, and cultivating the habit of physical activity starts early. 译文：最后，我们知道身体活动对我们的身心健康很重要，而养成身体活动的习惯要从早开始。 出题信号：序数词 Finally 领出末点、starts early 是定性词 。Finally 标出最后一个要点，紧接着 cultivating the habit of physical activity starts early 直接对养成习惯下定性，starts early 就是答案的核心信息。",
    "keyWords": [
      "begins",
      "early",
      "passage",
      "say"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-19",
    "chapterId": "listening_cet4",
    "number": 19,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 2",
    "prompt": "When are job seekers willing to explore jobs with lower salaries, according to a new study?",
    "options": [
      "A. When companies share their information online.",
      "B. When their job search criteria are met fully.",
      "C. When companies embrace greater diversity",
      "D. When they find job postings visually attractive."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. When companies embrace greater diversity",
    "explanation": "答案 C（细节题）。原文定位：A new study finds that job seekers are even willing to explore jobs with lower salaries when companies are more diverse. 译文：一项新研究发现，当企业更具多样性时，求职者甚至愿意去考虑薪资更低的工作。 出题信号：when 条件状语点出触发条件 。这句用 when companies are more diverse 这个条件状语，直接把『愿接受低薪』的触发条件说出来，正是题干 When 所问。开篇第一句即点题，是篇章独白的典型落点。",
    "keyWords": [
      "companies",
      "embrace",
      "greater",
      "diversity"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-20",
    "chapterId": "listening_cet4",
    "number": 20,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 2",
    "prompt": "What did participants see in the baseline condition of the study?",
    "options": [
      "A. Emails in the normal format.",
      "B. Major companies in one location.",
      "C. All companies in the same sector.",
      "D. Various aspects of a company's workforce."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. Emails in the normal format.",
    "explanation": "答案 A（细节题）。原文定位：In the baseline condition, participants saw emails in the normal format, with no information on diversity; in the diversity condition, participants saw a diversity score for each listing. 译文：在基线组，参与者看到的是普通格式的邮件，不含任何多样性信息；在多样性组，参与者则看到每条招聘的多样性评分。 出题信号：限定词 baseline condition 直接领出答案 。录音用 In the baseline condition, participants saw emails in the normal format 直接点名基线组及其所见，与题干限定词完全对上，是顺听即可锁定的答案句；分号后是另一组，。",
    "keyWords": [
      "Emails",
      "normal",
      "format",
      "participants"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-21",
    "chapterId": "listening_cet4",
    "number": 21,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 2",
    "prompt": "What does the passage say participants seem to be paying attention to?",
    "options": [
      "A. Job security.",
      "B. Potential pay raises.",
      "C. Minimum base salary.",
      "D. Information about diversity."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. Information about diversity.",
    "explanation": "答案 D（细节题）。原文定位：Participants seemed to be paying attention to information about diversity, and using this when deciding whether to click on the listing. 译文：参与者似乎在关注多样性方面的信息，并在决定是否点击招聘时用上了这些信息。 出题信号：that is 收束句点明关注对象 。这句由 that is 引出对前文的小结，并直接用 paying attention to information about diversity 说出参与者关注的对象，与题干表态短语完全对应，是篇章的结论落点。",
    "keyWords": [
      "Information",
      "diversity",
      "passage",
      "say"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-22",
    "chapterId": "listening_cet4",
    "number": 22,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 3",
    "prompt": "What does the passage say about the findings of a new study from Oregon State University?",
    "options": [
      "A. Positive.",
      "B. Original.",
      "C. Important.",
      "D. Surprising."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. Important.",
    "explanation": "答案 C（细节题）。原文定位：The findings are important because there is a growing body of evidence that dogs can help children in many ways. 译文：这些发现很重要，因为越来越多的证据表明狗能在许多方面帮助孩子。 出题信号：对 findings 的直接定性 。录音紧跟着研究结果给出定性 The findings are important，主语正是题干问的 findings，是一句直接的\"X 是怎样的\"判断句，这种直接定性句就是评价类细节题的答案落点。",
    "keyWords": [
      "Important",
      "passage",
      "say",
      "findings"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-23",
    "chapterId": "listening_cet4",
    "number": 23,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 3",
    "prompt": "What does a growing body of evidence show according to the passage?",
    "options": [
      "A. Dogs match their behavior with kids as much as with adults.",
      "B. Kids and adults alike find in dogs a source of attachment.",
      "C. Kids' attitude to dogs is influenced by adults.",
      "D. Dogs can help kids in many ways."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. Dogs can help kids in many ways.",
    "explanation": "答案 D（细节题）。原文定位：there is a growing body of evidence that dogs can help children in many ways. 译文：越来越多的证据表明狗能在许多方面帮助孩子。 出题信号：evidence that 引出结论 。录音 a growing body of evidence that dogs can help children in many ways 中的 that 直接引出证据的内容，这种\"evidence that + 句子\"结构里 that 后面就是答案落点。",
    "keyWords": [
      "Dogs",
      "help",
      "kids",
      "many"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-24",
    "chapterId": "listening_cet4",
    "number": 24,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 3",
    "prompt": "What did Monique Udell say their study suggests?",
    "options": [
      "A. Dogs pay much attention to the kids they live with.",
      "B. Dogs view both adults and kids as social companions.",
      "C. Kids differ from adults in their behavior towards dogs.",
      "D. Kids need to be aware of the risks in playing with dogs."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. Dogs pay much attention to the kids they live with.",
    "explanation": "答案 A（细节题）。原文定位：This suggests that while dogs may view children as social companions, there are also some differences that we need to understand better. 译文：这表明，尽管狗可能把孩子视为社交伙伴，但也存在一些我们需要进一步了解的差异。 出题信号：suggests that 引出研究暗示 。录音中 This suggests that while dogs may view children as social companions 用 suggests that 直接对应题干的 study suggests，这正是 Udell 讲话里点明\"。",
    "keyWords": [
      "Dogs",
      "pay",
      "much",
      "attention"
    ]
  },
  {
    "id": "eng-cet4-2024-12-1-25",
    "chapterId": "listening_cet4",
    "number": 25,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年12月第1套 CET-4 · 听力篇章 3",
    "prompt": "What does research show kids are very capable of doing?",
    "options": [
      "A. Understanding dogs.",
      "B. Training dogs.",
      "C. Taking care of dogs.",
      "D. Associating with dogs."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Training dogs.",
    "explanation": "答案 B（细节题）。原文定位：But research does show that kids are very capable of training dogs. 译文：但研究确实表明，孩子非常擅长训练狗。 出题信号：capable of 直接点能力 。录音末句 research does show that kids are very capable of training dogs 与题干几乎逐词重合，capable of 后面的 training dogs 就是答案动作，是直接的能力陈述句。",
    "keyWords": [
      "Training",
      "dogs",
      "research",
      "show"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-01",
    "chapterId": "listening_cet4",
    "number": 26,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 1",
    "prompt": "Why did the six residents have to find another place to stay?",
    "options": [
      "A. Due to a fire alarm in their apartments.",
      "B. Because of the smoke and heat damage.",
      "C. Due to the water used to extinguish the flames.",
      "D. Because of the collapse of the three-story building."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Because of the smoke and heat damage.",
    "explanation": "答案 B（细节题）。原文定位：Due to smoke and heat damage, the four apartments were declared uninhabitable, and the six residents had to move to another place, officials said. 译文：由于烟雾和高温造成的损坏，这四套公寓被判定为不适宜居住，六位居民因此不得不搬到别处，官方表示。 出题信号：因果信号 Due to 引出原因 。答案句以 Due to smoke and heat damage 开头，Due to 是明确的因果信号，紧接着就是结果 the six residents had to move to another place——「原因 + 结果」同句出现，这一句就是答案句。",
    "keyWords": [
      "Because",
      "smoke",
      "heat",
      "damage"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-02",
    "chapterId": "listening_cet4",
    "number": 27,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 1",
    "prompt": "What does the news report say the Norwalk Fire Marshal is doing?",
    "options": [
      "A. Investigating the cause of the incident.",
      "B. Helping search for the suspect of the crime.",
      "C. Rescuing the businessmen trapped in the building.",
      "D. Checking town records for the property developer."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. Investigating the cause of the incident.",
    "explanation": "答案 A（细节题）。原文定位：The Norwalk Fire Marshal is investigating the cause and origin of the fire. 译文：诺沃克消防局长正在调查这场火灾的起因和源头。 出题信号：主体名 Fire Marshal 后的动作 。录音末句直接出现题目要找的主体 The Norwalk Fire Marshal，紧跟其后的动词 is investigating the cause and origin of the fire 就是它正在做的事——主体名 + 进行时动作，这句即答案句。",
    "keyWords": [
      "Investigating",
      "cause",
      "incident",
      "news"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-03",
    "chapterId": "listening_cet4",
    "number": 28,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 2",
    "prompt": "What have a number of past studies found about season of birth?",
    "options": [
      "A. It plays a less important role in one's health than nutrient intake.",
      "B. It impacts people's health to a lesser degree than sun exposure.",
      "C. It is associated with people's mental health conditions.",
      "D. It is linked with older adults' symptoms of depression."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. It is associated with people's mental health conditions.",
    "explanation": "答案 C（细节题）。原文定位：A number of past studies have found the link between season of birth and mental health diagnoses. 译文：若干过往研究已发现出生季节与心理健康诊断之间存在关联。 出题信号：主语原样复现作信号 。题干主语 a number of past studies 在录音第 2 段以 A number of past studies have found 几乎原样出现，这一「问谁就听谁」的主体复现就是定位信号：被问主体一出现，紧跟其后的 found the link… 即为答案句。",
    "keyWords": [
      "associated",
      "people's",
      "mental",
      "health"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-04",
    "chapterId": "listening_cet4",
    "number": 29,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 2",
    "prompt": "What did the new study find about the relationship between participants' month of birth and symptoms of depression?",
    "options": [
      "A. It was indefinite.",
      "B. It was systematic.",
      "C. It was straightforward.",
      "D. It was insignificant."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. It was insignificant.",
    "explanation": "答案 D（细节题）。原文定位：Overall, the new study found no significant relationship between participants' month of birth and symptoms of depression or anxiety. 译文：总体而言，这项新研究发现参与者的出生月份与抑郁或焦虑症状之间没有显著关联。 出题信号：总结词 Overall + 否定 no significant 。段首的 Overall 是结论信号，提示这句是新研究的总判断；其后的 no significant relationship 用「否定 + 程度词」给出定性——这种「Overall/否定句」往往就是答案落点，前面铺垫的别国小波动都是干。",
    "keyWords": [
      "insignificant",
      "new",
      "study",
      "find"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-05",
    "chapterId": "listening_cet4",
    "number": 30,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 3",
    "prompt": "What do the researchers' tests show about the cloned dog?",
    "options": [
      "A. It has helped solve several murder cases.",
      "B. It has become a star office dog in Beijing.",
      "C. It has surpassed its mother in performance.",
      "D. It has done better than naturally born dogs."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. It has done better than naturally born dogs.",
    "explanation": "答案 D（细节题）。原文定位：The clone has already performed better than traditionally bred dogs on several tests. 译文：这只克隆犬在几项测试中已经表现得比传统繁育的狗更好。 出题信号：tests一词复现即落点 。题干问的是 tests 显示什么，录音第一段末句 performed better than traditionally bred dogs on several tests 正好出现 tests，又给出明确比较结果，这种'题干关键词在原文复现+给出结论'的句子就是答案句。",
    "keyWords": [
      "done",
      "better",
      "naturally",
      "born"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-06",
    "chapterId": "listening_cet4",
    "number": 31,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 3",
    "prompt": "What is the scientists' purpose in cloning police dogs?",
    "options": [
      "A. To speed up investigation into criminal cases.",
      "B. To test the feasibility of cloning technology.",
      "C. To cut down training expenses.",
      "D. To reduce their training time."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. To reduce their training time.",
    "explanation": "答案 D（目的题）。原文定位：The ultimate goal of scientists is to produce clones of talented police dogs that can be trained in months instead of years. 译文：科学家的最终目标是培育出有天赋的警犬克隆体，使它们能在几个月内、而不是几年内完成训练。 出题信号：ultimate goal点出目的句 。录音第二段 The ultimate goal of scientists is to produce clones 用 goal（目标）直接亮明目的，这正是目的题要等的那句话；其中 in months instead of years（几个月而非几年）点出意。",
    "keyWords": [
      "reduce",
      "training",
      "time",
      "scientists'"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-07",
    "chapterId": "listening_cet4",
    "number": 32,
    "type": "单选",
    "difficulty": "基础夯实",
    "source": "2024年6月第1套 CET-4 · 短篇新闻 3",
    "prompt": "Why does the news report say the scientists' goal is not yet possible?",
    "options": [
      "A. Cloning is too complicated a process.",
      "B. The technology is yet to be accepted.",
      "C. Cloning is ethically controversial.",
      "D. The technology is too expensive."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. The technology is too expensive.",
    "explanation": "答案 D（细节题）。原文定位：However, this goal is not yet possible due to the current costs of the technology. 译文：然而，由于目前这项技术的成本问题，这个目标还无法实现。 出题信号：However转折加due to因果 。录音第二段末句先用 However 转折（前面说目标美好、这里说还做不到），再用 due to the current costs of the technology 给出原因，转折+因果双信号叠在一句，正是 Why 题的标准答案句。",
    "keyWords": [
      "technology",
      "too",
      "expensive",
      "news"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-08",
    "chapterId": "listening_cet4",
    "number": 33,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 1",
    "prompt": "How did the man get to know about the book The Three Body Problem?",
    "options": [
      "A. He read it somewhere online.",
      "B. He heard about it from a coworker.",
      "C. He read an article reviewing it.",
      "D. He watched a TV series based on it."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. He heard about it from a coworker.",
    "explanation": "答案 B（细节题）。原文定位：A colleague mentioned the book, but I've been so busy writing my thesis that I haven't been able to read for pleasure in months. 译文：一个同事提到过这本书，但我一直忙着写论文，好几个月都没能读点闲书了。 出题信号：被问者的直接应答 。上一句女士问起这书，男士开口第一句就是 A colleague mentioned the book——对话题里答案就落在被问者的应答上，这句正面回答了「怎么知道的」，是答案句。",
    "keyWords": [
      "heard",
      "coworker",
      "man",
      "get"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-09",
    "chapterId": "listening_cet4",
    "number": 34,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 1",
    "prompt": "What does the woman say she can't remember about the book's author?",
    "options": [
      "A. His publications.",
      "B. His first book.",
      "C. His address.",
      "D. His name."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. His name.",
    "explanation": "答案 D（细节题）。原文定位：It's written by a Chinese science fiction writer. I can't remember his name, but he's written three books in all, and The Three Body Problem is the first in the series. 译文：它是一位中国科幻作家写的。我记不清他的名字了，不过他一共写了三本书，《三体》是这个系列的第一本。 出题信号：题干原词 can't remember 直接命中 。题干问 can't remember，录音里女士原话就有 I can't remember his name——can't remember 这个词组是直接信号，它后面紧跟的 his name 就是答案。",
    "keyWords": [
      "name",
      "woman",
      "say",
      "can't"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-10",
    "chapterId": "listening_cet4",
    "number": 35,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 1",
    "prompt": "What does the man have to do to finish his thesis?",
    "options": [
      "A. Collect a lot more data.",
      "B. Relax a bit less often.",
      "C. Clarify many new concepts.",
      "D. Read more reference books."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. Collect a lot more data.",
    "explanation": "答案 A（细节题）。原文定位：I'm a bit overwhelmed with the amount of data I still need to collect to finish my thesis. 译文：为了完成论文，我还有大量数据要收集，这让我有点应付不过来。 出题信号：still need to + 题干同词 finish thesis 。男士说 the amount of data I still need to collect to finish my thesis，still need to（还得）是「不得不做」的信号词，且 finish my thesis。",
    "keyWords": [
      "Collect",
      "lot",
      "data",
      "man"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-11",
    "chapterId": "listening_cet4",
    "number": 36,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 1",
    "prompt": "What will the man most probably do first after the conversation?",
    "options": [
      "A. Find out the show's most interesting episodes.",
      "B. Watch the series together with the woman.",
      "C. Get an e-copy of the book to read.",
      "D. Check to see when the show starts."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. Get an e-copy of the book to read.",
    "explanation": "答案 C（推断题）。原文定位：Well, maybe you could download an electronic copy of the book and try to read it before the show starts. 译文：嗯，也许你可以下载一本电子版的书，试着在剧开播之前把它读了。 出题信号：建议句 + before the show starts 定先后 。女士给出建议 maybe you could download an electronic copy of the book and try to read it before the show starts，建议句是落点；befo。",
    "keyWords": [
      "Get",
      "e-copy",
      "book",
      "read"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-12",
    "chapterId": "listening_cet4",
    "number": 37,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 2",
    "prompt": "Why does the woman call the man?",
    "options": [
      "A. To check the prices of his farm produce.",
      "B. To ask the way to the Newcastle City Hall.",
      "C. To inquire about the vegetarian food festival.",
      "D. To seek the man's help with her work on the farm."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. To inquire about the vegetarian food festival.",
    "explanation": "答案 C（目的题）。原文定位：I have an inquiry to make. It's about the vegetarian food festival you are holding on the 19th of August at the Newcastle City Hall. 译文：我有件事想咨询。是关于你们将在8月19日于纽卡斯尔市政厅举办的素食美食节的。 出题信号：开场自报来意 。女方一上来就说 I have an inquiry to make（我要咨询一件事），紧接着点明 It's about the vegetarian food festival——开场\"我打电话是为了……\"的自述就是目的题的答案句信号。",
    "keyWords": [
      "inquire",
      "vegetarian",
      "food",
      "festival"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-13",
    "chapterId": "listening_cet4",
    "number": 38,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 2",
    "prompt": "What is the man still looking for?",
    "options": [
      "A. Bakers.",
      "B. Vendors.",
      "C. Vegetarians.",
      "D. Organisers."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Vendors.",
    "explanation": "答案 B（细节题）。原文定位：It says on your website that you are still looking for vendors, and I grow organic vegetables on my farm, as well as doing my own home baking. 译文：你们网站上说你们还在找摊主，而我在自家农场种有机蔬菜，也自己在家做烘焙。 出题信号：still looking for直接给出招募对象 。女方转述网站内容 you are still looking for vendors，still looking for 正是\"还在招\"的信号，紧跟其后的 vendors 就是答案对象。",
    "keyWords": [
      "Vendors",
      "man",
      "still",
      "looking"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-14",
    "chapterId": "listening_cet4",
    "number": 39,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 2",
    "prompt": "What does the man say they are getting close to?",
    "options": [
      "A. The issuing of certificates to vendors.",
      "B. The completion of the baking task.",
      "C. The festival they are organising.",
      "D. The deadline for application."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. The deadline for application.",
    "explanation": "答案 D（细节题）。原文定位：That's exactly the type of thing we are looking for. We're getting close to the deadline, however. 译文：这正是我们想要的那种摊位。不过，我们快到截止日期了。 出题信号：getting close to紧跟落点 。男方说 We're getting close to the deadline，getting close to 这一\"临近\"信号后面紧跟 the deadline，即他们正逼近的那件事。",
    "keyWords": [
      "deadline",
      "application",
      "man",
      "say"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-15",
    "chapterId": "listening_cet4",
    "number": 40,
    "type": "单选",
    "difficulty": "进阶强化",
    "source": "2024年6月第1套 CET-4 · 长对话 2",
    "prompt": "What does the man finally ask the woman to remember?",
    "options": [
      "A. The closing date of submission.",
      "B. The website of his company.",
      "C. The details of the ceremony.",
      "D. The organiser's address."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. The closing date of submission.",
    "explanation": "答案 A（细节题）。原文定位：Remember that the closing date is next Tuesday, the 28th of June. 译文：记住，截止日期是下周二，也就是6月28日。 出题信号：结尾Remember领出叮嘱 。男方在对话末尾说 Remember that the closing date is next Tuesday，Remember that 是\"特意叮嘱\"的信号，其后的 the closing date 即他要她记住的事。",
    "keyWords": [
      "closing",
      "date",
      "submission",
      "man"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-16",
    "chapterId": "listening_cet4",
    "number": 41,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 1",
    "prompt": "Why has wild camping become popular in the UK?",
    "options": [
      "A. Most scenic sites have been closed.",
      "B. Access to official campsites is limited.",
      "C. Health experts advise going outdoors.",
      "D. People have more time during the summer."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Access to official campsites is limited.",
    "explanation": "答案 B（细节题）。原文定位：In part, this reflects the fact that official campsites have been wholly or partially closed, or are overflowing in a summer when fewer people are going abroad. 译文：在一定程度上，这反映出一个事实：正规营地已经全部或部分关闭，或者在出国人数减少的这个夏天人满为患。 出题信号：原因信号 this reflects the fact that 。this reflects the fact that 是典型的解释原因句式，后面紧跟的 official campsites have been wholly or partially closed, or are overflo。",
    "keyWords": [
      "Access",
      "official",
      "campsites",
      "limited"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-17",
    "chapterId": "listening_cet4",
    "number": 42,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 1",
    "prompt": "Why is camping banned for part of the summer in public parks?",
    "options": [
      "A. It is strongly opposed by nearby residents.",
      "B. It leads to much waste of public money.",
      "C. It has caused environmental concerns.",
      "D. It has created conflicts among campers."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. It has caused environmental concerns.",
    "explanation": "答案 C（细节题）。原文定位：Camping in public parks has now been banned for August and the early part of September because campers dump litter, human waste, and even their tents on the grassland. 译文：公园露营如今已在八月和九月上旬被禁，因为露营者把垃圾、人体排泄物、甚至帐篷都丢弃在草地上。 出题信号：因果信号 because 。because 直接引出禁露营的原因：campers dump litter, human waste, and even their tents on the grassland。because 后面的内容就是答案句的核心，因果题听到 because 就该锁定。",
    "keyWords": [
      "caused",
      "environmental",
      "concerns",
      "camping"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-18",
    "chapterId": "listening_cet4",
    "number": 43,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 1",
    "prompt": "What does the speaker suggest campers do?",
    "options": [
      "A. Look for open land in Scotland.",
      "B. Leave no trace of their camping.",
      "C. Avoid getting close to wilderness.",
      "D. Ask for permission from authorities."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. Leave no trace of their camping.",
    "explanation": "答案 B（细节题）。原文定位：It would be common sense for people to use small tents and leave no trace of their visit. 译文：人们使用小帐篷、不留下到访的任何痕迹，是合乎常理的做法。 出题信号：建议信号 It would be common sense for...to 。It would be common sense for people to 是劝告做法的句式，后面 leave no trace of their visit 就是说话人给露营者的核心建议。建议题该锁定这类\"应当/合乎。",
    "keyWords": [
      "Leave",
      "trace",
      "camping",
      "speaker"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-19",
    "chapterId": "listening_cet4",
    "number": 44,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 2",
    "prompt": "What does the passage say about pink dolphins?",
    "options": [
      "A. They outcompete mythical creatures.",
      "B. They usually mind their own business.",
      "C. They truly exist in the Amazon region.",
      "D. They resemble alarmingly large snakes."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. They truly exist in the Amazon region.",
    "explanation": "答案 C（细节题）。原文定位：While this may seem like a mythical creature, pink dolphins do exist in the Amazon region. 译文：虽然这看上去像是神话中的生物，但粉色海豚确实存在于亚马逊地区。 出题信号：转折 while + 强调 do 。信号有两层：让步转折 While this may seem like a mythical creature 先抑（看似神话），转折后才是真意；再加强调助动词 pink dolphins do exist 中的 do，把存在性钉死。转折之后、带强调语气的那句正是。",
    "keyWords": [
      "truly",
      "exist",
      "Amazon",
      "region"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-20",
    "chapterId": "listening_cet4",
    "number": 45,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 2",
    "prompt": "What is the unusual coloring of pink dolphins believed to originate in?",
    "options": [
      "A. Scar tissue from dolphins' fighting.",
      "B. Skin infection from water pollution.",
      "C. Unhealed wounds from snake bites.",
      "D. Swimming along in seasonal floods."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. Scar tissue from dolphins' fighting.",
    "explanation": "答案 A（细节题）。原文定位：Their unusual coloring is believed to be the result of scar tissue from dolphin fights—whether playful fighting or a serious bid for a mate. 译文：它们这种奇特的颜色，被认为是海豚打斗留下的疤痕组织造成的——无论是嬉戏打闹还是为争夺配偶的认真争斗。 出题信号：因果 the result of 。答案信号是因果短语 is believed to be the result of，它后面接的正是颜色的来源。题干问 originate in，原文用 result of 应答，听到 result of 立刻锁定其后内容。",
    "keyWords": [
      "Scar",
      "tissue",
      "dolphins'",
      "fighting"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-21",
    "chapterId": "listening_cet4",
    "number": 46,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 2",
    "prompt": "What has become of the Amazon wetland system since 2018?",
    "options": [
      "A. It has been shrinking at an astonishing pace.",
      "B. It has been placed under international protection.",
      "C. It has been appealing to both freshwater and sea dolphins.",
      "D. It has been abandoned as a battleground for male dolphins."
    ],
    "correctIndex": 1,
    "referenceAnswer": "B. It has been placed under international protection.",
    "explanation": "答案 B（细节题）。原文定位：The Amazon wetland system, fed by the Amazon River, is a crucial place for pink dolphins to breed, and since 2018 has been granted internationally protected status. 译文：由亚马逊河滋养的亚马逊湿地系统，是粉色海豚繁殖的关键之地，并自 2018 年起被授予国际保护地位。 出题信号：时间锚 since 2018 。答案信号是时间状语 since 2018，它与题干的 since 2018 完全对应，后面紧跟的 has been granted internationally protected status 就是答案。听到年份与题干同步，立即抓其后内容。",
    "keyWords": [
      "placed",
      "under",
      "international",
      "protection"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-22",
    "chapterId": "listening_cet4",
    "number": 47,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 3",
    "prompt": "What do we learn from a new survey by Merrill Lynch/Age Wave?",
    "options": [
      "A. About 58% of young adults call parental support the new normal.",
      "B. Most adult children enjoy increasing sources of financial support.",
      "C. A full 70% of the young adults cannot afford to buy a car by themselves.",
      "D. Most early adults cannot sustain their lifestyles without parental support."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. Most early adults cannot sustain their lifestyles without parental support.",
    "explanation": "答案 D（细节题）。原文定位：In a new Merrill Lynch/Age Wave survey, a full 70% of the early adults said they received financial support from their parents in the past year and 58% said they couldn't afford their current lifestyles without it. 译文：在美林/年龄浪潮的一项新调查中，整整 70% 的年轻成年人表示，过去一年里他们得到了父母的经济资助，而 58% 的人表示，没有这份资助他们就负担不起当前的生活方式。 出题信号：开篇报数据即调查发现落点 。录音一开篇就给出 a full 70% of the early adults said they received financial support 与 58% said they couldn't afford their current lifestyles wi。",
    "keyWords": [
      "early",
      "adults",
      "cannot",
      "sustain"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-23",
    "chapterId": "listening_cet4",
    "number": 48,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 3",
    "prompt": "Why did most young adults in the survey say financial support to children aged 25 to 34 is a bad thing?",
    "options": [
      "A. It renders them dependent.",
      "B. It causes them to lose dignity.",
      "C. It makes them mentally immature.",
      "D. It hinders them from getting ahead."
    ],
    "correctIndex": 0,
    "referenceAnswer": "A. It renders them dependent.",
    "explanation": "答案 A（细节题）。原文定位：But 64% of the young adults surveyed said parents' financial support to children age 25 to 34 is \"a bad thing\", because it makes those kids dependent. 译文：但是，64% 的受访年轻人表示，父母对 25 至 34 岁子女的经济资助是\"一件坏事\"，因为它让这些孩子变得依赖。 出题信号：因果词 because 后即答案 。本句用 because it makes those kids dependent 直接给出理由，because 是最硬的因果信号，紧跟其后的 makes those kids dependent 就是答案落点，前半句只是在陈述\"是坏事\"这一立场。",
    "keyWords": [
      "renders",
      "dependent",
      "young",
      "adults"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-24",
    "chapterId": "listening_cet4",
    "number": 49,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 3",
    "prompt": "What did the respondents in the survey say regarding financial independence?",
    "options": [
      "A. It challenges one's willpower.",
      "B. It results from education.",
      "C. It calls for due assistance.",
      "D. It defines adulthood."
    ],
    "correctIndex": 3,
    "referenceAnswer": "D. It defines adulthood.",
    "explanation": "答案 D（细节题）。原文定位：In fact, the respondents said, financial independence defines adulthood. 译文：事实上，受访者表示，经济独立定义了成年。 出题信号：the respondents said 后的直接定性 。题干问受访者说了什么，原文 the respondents said, financial independence defines adulthood 用\"受访者表示\"直接引出他们的定性，主语应答方明确、又含\"下定义\"的 defines，正。",
    "keyWords": [
      "defines",
      "adulthood",
      "respondents",
      "survey"
    ]
  },
  {
    "id": "eng-cet4-2024-06-1-25",
    "chapterId": "listening_cet4",
    "number": 50,
    "type": "单选",
    "difficulty": "压轴拔高",
    "source": "2024年6月第1套 CET-4 · 听力篇章 3",
    "prompt": "What is one big reason young adults are struggling?",
    "options": [
      "A. Current lifestyles.",
      "B. Poor budgeting.",
      "C. College loans.",
      "D. Emergency expenses."
    ],
    "correctIndex": 2,
    "referenceAnswer": "C. College loans.",
    "explanation": "答案 C（细节题）。原文定位：One big reason they're struggling is attributed to college loans, of which the average amounts to $37,000. 译文：他们之所以挣扎，一个大原因被归结为助学贷款，其平均金额高达 37000 美元。 出题信号：one big reason… attributed to 双因果信号 。本句 One big reason they're struggling is attributed to college loans 与题干几乎同形，one big reason 与 attributed to 是叠加的因果。",
    "keyWords": [
      "College",
      "loans",
      "big",
      "reason"
    ]
  }
]
