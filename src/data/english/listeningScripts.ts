import { CET4_LISTENING_SCRIPTS } from './cet4ListeningScripts'

export interface ListeningTurn {
  speaker: string
  gender: 'male' | 'female'
  text: string
}

export interface ListeningAudioScript {
  id: string
  section: string
  title: string
  audioFile: string
  durationSec: number
  voiceLabel: string
  /** 'cet4-real' = 真题原音（题干由 AI 补读）；缺省为全部 AI 语音 */
  sourceKind?: 'ai' | 'cet4-real'
  turns: ListeningTurn[]
  questionAudioText: string
}

const AI_LISTENING_SCRIPTS: Record<string, ListeningAudioScript> = {
  "eng-lw-01": {
    "id": "eng-lw-01",
    "section": "Section B · Long Conversation",
    "title": "Campus Financial Aid & Budgeting (Part 1)",
    "audioFile": "audio/listening/eng-lw-01.mp3",
    "durationSec": 33.1,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Arney (Male Student)",
        "gender": "male",
        "text": "Hi, I’m a freshman and I was hoping someone could help me figure out my expenses. I have student loans that pay for most of the tuition, but it’s the everyday things that really add up."
      },
      {
        "speaker": "Advisor (Female Staff)",
        "gender": "female",
        "text": "I hear that a lot from first-year students. Do you receive any monthly support from home?"
      },
      {
        "speaker": "Arney (Male Student)",
        "gender": "male",
        "text": "My parents give me an allowance for books and food, but it’s just not enough, and they think I need to learn to manage on my own."
      }
    ],
    "questionAudioText": "Question 1: Why did the freshman Arney come to the student office for help?"
  },
  "eng-lw-02": {
    "id": "eng-lw-02",
    "section": "Section B · Long Conversation",
    "title": "Campus Financial Aid & Budgeting (Part 2)",
    "audioFile": "audio/listening/eng-lw-02.mp3",
    "durationSec": 40.3,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Advisor (Female Staff)",
        "gender": "female",
        "text": "I can send you a budget worksheet to help you see where you can cut costs. For example, if you spend two dollars on a cup of coffee each morning, that’s almost two hundred dollars a semester."
      },
      {
        "speaker": "Arney (Male Student)",
        "gender": "male",
        "text": "Wow, I never added it up like that. Unfortunately, we’re not allowed to use coffee makers in the dormitory."
      },
      {
        "speaker": "Advisor (Female Staff)",
        "gender": "female",
        "text": "No problem. I also have a tip sheet with practical ideas like buying used textbooks online and riding a bicycle instead of taking campus shuttles or taxis."
      }
    ],
    "questionAudioText": "Question 2: What practical money-saving advice does the staff member give the student?"
  },
  "eng-lw-03": {
    "id": "eng-lw-03",
    "section": "Section B · Long Conversation",
    "title": "Balancing Course Load & Part-time Work",
    "audioFile": "audio/listening/eng-lw-03.mp3",
    "durationSec": 37.3,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Arney (Male Student)",
        "gender": "male",
        "text": "Should I look for a part-time job right away? I checked the job bulletin board outside, though it looked pretty empty."
      },
      {
        "speaker": "Advisor (Female Staff)",
        "gender": "female",
        "text": "If you have more than four courses, you might want to work on your budget and monitor your spending rather than get a job for now."
      },
      {
        "speaker": "Arney (Male Student)",
        "gender": "male",
        "text": "I officially have four courses, but one of them is biology with a three-hour weekly lab, so it’s really like a fifth course."
      },
      {
        "speaker": "Advisor (Female Staff)",
        "gender": "female",
        "text": "Then definitely focus on managing your current budget first until you settle into your lab schedule."
      }
    ],
    "questionAudioText": "Question 3: What does the staff member imply the student should do right now?"
  },
  "eng-lw-04": {
    "id": "eng-lw-04",
    "section": "Section A · News Report",
    "title": "Unplugged Slow Reading Clubs",
    "audioFile": "audio/listening/eng-lw-04.mp3",
    "durationSec": 24.8,
    "voiceLabel": "女声播报",
    "turns": [
      {
        "speaker": "News Anchor (Female)",
        "gender": "female",
        "text": "Amid growing alarm over shrinking attention spans, slow reading clubs are popping up in cafés from London to Shanghai. Participants lock away their smartphones for ninety minutes and immerse themselves silently in printed books, before sharing brief reflections over tea."
      }
    ],
    "questionAudioText": "Question 4: What is the news report mainly about?"
  },
  "eng-lw-05": {
    "id": "eng-lw-05",
    "section": "Section A · News Report",
    "title": "High Alert Over AI Deepfake Scams",
    "audioFile": "audio/listening/eng-lw-05.mp3",
    "durationSec": 28.9,
    "voiceLabel": "男声播报",
    "turns": [
      {
        "speaker": "Reporter (Male)",
        "gender": "male",
        "text": "Chinese netizens are on high alert after police reported a sophisticated fraud case in which scammers used artificial intelligence face-swapping and voice cloning to impersonate a businessman’s close friend during a ten-second video call, tricking him into transferring millions of yuan. Police urge citizens to verify urgent transfer requests through a second channel."
      }
    ],
    "questionAudioText": "Question 5: How did the scammers deceive the victim in the news report?"
  },
  "eng-lw-06": {
    "id": "eng-lw-06",
    "section": "Section A · News Report",
    "title": "21st-Century Maritime Silk Road Cooperation",
    "audioFile": "audio/listening/eng-lw-06.mp3",
    "durationSec": 28.9,
    "voiceLabel": "女声播报",
    "turns": [
      {
        "speaker": "News Anchor (Female)",
        "gender": "female",
        "text": "Marking a decade of maritime cooperation, port cities along the 21st-Century Maritime Silk Road have upgraded automated container terminals to accelerate green shipping, and launched joint marine archaeology programs to showcase shared ocean heritage across Asia, Africa, and Europe."
      }
    ],
    "questionAudioText": "Question 6: Besides upgrading automated port terminals, what else have partner cities launched?"
  },
  "eng-lw-07": {
    "id": "eng-lw-07",
    "section": "Section B · Long Conversation",
    "title": "Course Registration Conflict",
    "audioFile": "audio/listening/eng-lw-07.mp3",
    "durationSec": 36.1,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Woman",
        "gender": "female",
        "text": "Hey Mark, are you still taking Professor Lin’s Friday seminar on classical poetry? I was hoping we could be study partners."
      },
      {
        "speaker": "Man",
        "gender": "male",
        "text": "I really wanted to, because everyone says her lectures are brilliant. Unfortunately, it clashes with my mandatory organic chemistry lab on Friday afternoons, so I had to settle for an online literature elective instead."
      },
      {
        "speaker": "Woman",
        "gender": "female",
        "text": "What a shame! I’ll share my seminar notes with you anyway."
      }
    ],
    "questionAudioText": "Question 7: Why did the man drop the Friday classical poetry seminar?"
  },
  "eng-lw-08": {
    "id": "eng-lw-08",
    "section": "Section B · Long Conversation",
    "title": "Final Exam Library Study Space",
    "audioFile": "audio/listening/eng-lw-08.mp3",
    "durationSec": 32.7,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Student (Male)",
        "gender": "male",
        "text": "Excuse me, do you have any quiet individual study booths available this afternoon? I need to prepare for my calculus final."
      },
      {
        "speaker": "Librarian (Female)",
        "gender": "female",
        "text": "I’m afraid our quiet study booths are booked solid all week because of finals. However, our new audio-visual room on the fourth floor still has plenty of open desks if you bring noise-canceling headphones."
      },
      {
        "speaker": "Student (Male)",
        "gender": "male",
        "text": "I have my headphones right in my backpack. Thanks a lot!"
      }
    ],
    "questionAudioText": "Question 8: What does the librarian suggest the student do?"
  },
  "eng-lw-09": {
    "id": "eng-lw-09",
    "section": "Section C · Listening Passage",
    "title": "CET-4 Listening Time Strategy",
    "audioFile": "audio/listening/eng-lw-09.mp3",
    "durationSec": 33.5,
    "voiceLabel": "女声播报",
    "turns": [
      {
        "speaker": "Instructor (Female)",
        "gender": "female",
        "text": "Remember that in CET-4 and university final exams, the listening recordings are played only once. Experienced test-takers never sit idle during the spoken directions before each section. Instead, they quickly scan ahead and underline distinct nouns, verbs, and attitude words in the four choices rather than trying to read every single word."
      }
    ],
    "questionAudioText": "Question 9: What listening strategy do experienced test-takers use during the directions?"
  },
  "eng-lw-13": {
    "id": "eng-lw-13",
    "section": "Section C · Listening Passage",
    "title": "Should We Fear Artificial Intelligence?",
    "audioFile": "audio/listening/eng-lw-13.mp3",
    "durationSec": 26.5,
    "voiceLabel": "男声播报",
    "turns": [
      {
        "speaker": "Speaker (Male)",
        "gender": "male",
        "text": "Fear of automation is nothing new in human history. Yet panicking about science-fiction robots taking over the planet distracts us from urgent real-world issues right now—such as biased hiring algorithms, data privacy leaks, and unequal access to artificial intelligence education."
      }
    ],
    "questionAudioText": "Question 13: What does the speaker believe we should focus on regarding AI?"
  },
  "eng-lw-14": {
    "id": "eng-lw-14",
    "section": "Section A · News Report",
    "title": "Young Buyers & First-Time Home Ownership",
    "audioFile": "audio/listening/eng-lw-14.mp3",
    "durationSec": 32.9,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Reporter (Male)",
        "gender": "male",
        "text": "A recent housing survey highlights shifting attitudes among young professionals facing higher borrowing costs. We spoke to one twenty-six-year-old engineer in the city center."
      },
      {
        "speaker": "Interviewee (Female)",
        "gender": "female",
        "text": "Owning a home is still part of the dream for our generation, sure, but with mortgage rates climbing and starter homes scarce, we’d rather keep saving patiently than stretch our budget to the breaking point."
      }
    ],
    "questionAudioText": "Question 14: What is the interviewee’s attitude toward buying a first home right now?"
  },
  "eng-lw-25": {
    "id": "eng-lw-25",
    "section": "Section C · Academic Lecture",
    "title": "Active Recall vs. Passive Highlighting",
    "audioFile": "audio/listening/eng-lw-25.mp3",
    "durationSec": 29.9,
    "voiceLabel": "男声播报",
    "turns": [
      {
        "speaker": "Professor (Male)",
        "gender": "male",
        "text": "Notice that when college students highlight eighty percent of a textbook page in bright neon yellow, they feel remarkably productive. Yet two weeks later, they perform no better on exams than peers who never used a highlighter at all. Real comprehension happens when you close the book and actively summarize the core argument in your own words."
      }
    ],
    "questionAudioText": "Question 25: What is the professor’s main advice on effective textbook reading?"
  },
  "eng-lw-26": {
    "id": "eng-lw-26",
    "section": "Section B · Long Conversation",
    "title": "Big Tech vs. Climate Startup Offer",
    "audioFile": "audio/listening/eng-lw-26.mp3",
    "durationSec": 38.7,
    "voiceLabel": "男女双人对话",
    "turns": [
      {
        "speaker": "Man",
        "gender": "male",
        "text": "I’m torn between two job offers. A huge tech giant wants me, though I’d mostly be maintaining one tiny legacy database. Meanwhile, a twelve-person climate startup wants me to help build their sensor platform from scratch—at twenty percent lower pay."
      },
      {
        "speaker": "Woman",
        "gender": "female",
        "text": "Look, you’re twenty-two with zero mortgage and no family bills yet. Ask yourself where you’ll learn more and grow faster over the next two years."
      },
      {
        "speaker": "Man",
        "gender": "male",
        "text": "When you put it that way, the startup experience sounds priceless."
      }
    ],
    "questionAudioText": "Question 26: What does the woman subtly encourage the man to consider?"
  },
  "eng-lw-27": {
    "id": "eng-lw-27",
    "section": "Section A · News Report",
    "title": "Slow Art Saturdays in European Museums",
    "audioFile": "audio/listening/eng-lw-27.mp3",
    "durationSec": 31.5,
    "voiceLabel": "女声播报",
    "turns": [
      {
        "speaker": "Reporter (Female)",
        "gender": "female",
        "text": "Several major European museums have launched Slow Art Saturdays, inviting visitors to spend ten uninterrupted minutes looking closely at a single painting rather than snapping quick smartphone photos of fifty masterpieces. Surprisingly, post-visit surveys revealed significantly higher emotional satisfaction and deeper memory retention."
      }
    ],
    "questionAudioText": "Question 27: What surprised organizers about the Slow Art museum Saturdays?"
  },
  "eng-lw-28": {
    "id": "eng-lw-28",
    "section": "Section C · Listening Passage",
    "title": "Digital Payments & Civic Inclusion",
    "audioFile": "audio/listening/eng-lw-28.mp3",
    "durationSec": 26.3,
    "voiceLabel": "男声播报",
    "turns": [
      {
        "speaker": "Speaker (Male)",
        "gender": "male",
        "text": "While cashless QR code payments have largely eliminated the daily hassle of carrying loose change, urban planners warn that elderly citizens without smartphones must not be left behind. Maintaining parallel cash counters alongside digital kiosks is not backward—it is basic civic inclusion."
      }
    ],
    "questionAudioText": "Question 28: What does the speaker advocate regarding urban payment systems?"
  }
}

export const LISTENING_SCRIPTS: Record<string, ListeningAudioScript> = {
  ...AI_LISTENING_SCRIPTS,
  ...CET4_LISTENING_SCRIPTS,
}
