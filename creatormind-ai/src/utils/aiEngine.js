export const niches = [
  'Tech & Gadgets',
  'Fashion & Style',
  'Gaming',
  'Education',
  'Fitness & Health',
  'Food & Cooking',
  'Travel',
  'Business & Finance',
  'Entertainment',
  'DIY & Crafts',
  'Beauty & Makeup',
  'Music',
  'Sports',
  'Lifestyle',
  'Comedy'
];

export const platforms = [
  'YouTube Video',
  'YouTube Shorts',
  'Instagram Reel',
  'TikTok',
  'Podcast'
];

export const tones = [
  'Educational',
  'Motivational',
  'Entertaining',
  'Professional',
  'Casual',
  'Humorous'
];

const ideaTemplates = {
  'Tech & Gadgets': [
    { title: '5 Hidden Features in {product} You Never Knew Existed', hook: 'Stop using {product} wrong!' },
    { title: 'Is {product} Worth It in 2025? Honest Review', hook: 'I spent $X so you don\'t have to' },
    { title: '{product} vs {competitor}: Which One Should You Buy?', hook: 'The answer might surprise you' },
    { title: 'How I Automated My Life with {technology}', hook: 'This changed everything for me' },
    { title: 'The Future of {technology}: What\'s Coming Next', hook: 'This is going to blow your mind' }
  ],
  'Fashion & Style': [
    { title: '7 Outfit Ideas for {season} That Look Expensive', hook: 'You won\'t believe these are budget-friendly' },
    { title: 'How to Style {item} 5 Different Ways', hook: 'From casual to formal in seconds' },
    { title: 'Fashion Mistakes That Make You Look Older', hook: 'Stop doing this immediately' },
    { title: 'Thrift Store Haul: I Found Designer {item} for $X', hook: 'This is insane!' },
    { title: 'Building a Capsule Wardrobe: {season} Edition', hook: 'Less is more, trust me' }
  ],
  'Gaming': [
    { title: 'I Reached {rank} Using This ONE Strategy', hook: 'Pro players hate this trick' },
    { title: '{game} Hidden Secrets Only 1% Know About', hook: 'This will change how you play' },
    { title: 'Best {game} Settings for Competitive Play', hook: 'Instant improvement guaranteed' },
    { title: 'Why {game} is Dying (And How to Fix It)', hook: 'The truth nobody talks about' },
    { title: 'Noob to Pro: {game} Complete Guide', hook: 'Everything you need in one video' }
  ],
  'Education': [
    { title: 'Learn {skill} in 30 Days: Complete Roadmap', hook: 'No experience needed' },
    { title: '5 Study Techniques That Actually Work', hook: 'Science-backed methods only' },
    { title: 'How I Mastered {subject} in {timeframe}', hook: 'And you can too' },
    { title: 'Common {subject} Mistakes and How to Avoid Them', hook: 'Don\'t waste your time' },
    { title: 'The Ultimate {subject} Cheat Sheet', hook: 'Everything you need to know' }
  ],
  'Fitness & Health': [
    { title: 'I Did {exercise} for 30 Days: Here\'s What Happened', hook: 'The results shocked me' },
    { title: '10-Minute {workout} for Busy People', hook: 'No equipment needed' },
    { title: 'How to Lose {amount} Without Giving Up {food}', hook: 'Yes, it\'s possible!' },
    { title: 'Gym Mistakes That Are Killing Your Gains', hook: 'Stop doing this now' },
    { title: 'My Morning Routine for Maximum Energy', hook: 'Changed my life completely' }
  ],
  'Food & Cooking': [
    { title: 'I Made {dish} in 15 Minutes (Restaurant Quality)', hook: 'Easier than you think' },
    { title: '5 {cuisine} Recipes You Need to Try', hook: 'Better than takeout' },
    { title: 'Cooking Hacks That Will Save You Hours', hook: 'Why didn\'t I know this before?' },
    { title: 'Budget Meal Prep: $X for the Entire Week', hook: 'Healthy and delicious' },
    { title: 'Secret Ingredient That Makes {dish} Amazing', hook: 'Chefs don\'t want you to know' }
  ],
  'Travel': [
    { title: 'I Traveled to {destination} for Under $X', hook: 'Here\'s exactly how' },
    { title: '10 Hidden Gems in {destination}', hook: 'Skip the tourist traps' },
    { title: 'Solo Travel Guide: {destination} Edition', hook: 'Everything you need to know' },
    { title: 'Travel Mistakes That Cost Me $X', hook: 'Learn from my failures' },
    { title: 'How to Pack Light for {duration} Trip', hook: 'One bag is all you need' }
  ],
  'Business & Finance': [
    { title: 'How I Made $X with {method} in {timeframe}', hook: 'Step-by-step breakdown' },
    { title: '5 Passive Income Ideas That Actually Work', hook: 'I tested them all' },
    { title: 'Investing for Beginners: Start with $X', hook: 'No prior knowledge needed' },
    { title: 'Side Hustle Ideas for {year}', hook: 'Start earning today' },
    { title: 'Money Mistakes I Made in My 20s', hook: 'Don\'t repeat them' }
  ],
  'Entertainment': [
    { title: 'Reacting to {trending topic}', hook: 'This is wild!' },
    { title: 'Top 10 {category} of {year}', hook: 'Number 3 will shock you' },
    { title: 'Behind the Scenes: How I Create Content', hook: 'The real process revealed' },
    { title: 'I Tried {challenge} for 24 Hours', hook: 'Harder than it looks' },
    { title: 'Unpopular Opinion: {controversial take}', hook: 'Hear me out' }
  ],
  'DIY & Crafts': [
    { title: 'I Made {item} from Scratch for $X', hook: 'Store version costs 10x more' },
    { title: '5-Minute DIY {project} Anyone Can Do', hook: 'No skills required' },
    { title: 'Transforming {old item} into {new item}', hook: 'The before/after is insane' },
    { title: 'DIY {item} as Gifts: Budget-Friendly Ideas', hook: 'They\'ll love these' },
    { title: 'Beginner\'s Guide to {craft}', hook: 'Start your creative journey' }
  ],
  'Beauty & Makeup': [
    { title: 'Everyday Makeup Routine in 10 Minutes', hook: 'Quick and flawless' },
    { title: 'Drugstore vs High-End: {product} Comparison', hook: 'The results surprised me' },
    { title: 'Skincare Routine That Cleared My {issue}', hook: 'Affordable products only' },
    { title: 'Makeup Mistakes That Age You', hook: 'Fix these immediately' },
    { title: 'Get Ready With Me: {occasion} Edition', hook: 'Full glam tutorial' }
  ],
  'Music': [
    { title: 'How I Produced {song} in My Bedroom', hook: 'No expensive gear needed' },
    { title: 'Learning {instrument} in 30 Days', hook: 'From zero to playing songs' },
    { title: 'Music Theory Explained Simply', hook: 'Finally understand it' },
    { title: 'My Music Production Setup Tour', hook: 'Everything I use' },
    { title: 'Cover of {popular song} with a Twist', hook: 'You\'ve never heard it like this' }
  ],
  'Sports': [
    { title: 'How to {skill} Like a Pro', hook: 'Master the fundamentals' },
    { title: 'Training Routine of {athlete}', hook: 'I tried it for a week' },
    { title: 'Common {sport} Mistakes Beginners Make', hook: 'Avoid these pitfalls' },
    { title: 'Best Exercises for {sport} Performance', hook: 'Backed by science' },
    { title: 'My Journey from Beginner to {level}', hook: 'What I learned' }
  ],
  'Lifestyle': [
    { title: 'My Productive Morning Routine', hook: 'Start your day right' },
    { title: 'Minimalism Changed My Life: Here\'s How', hook: 'Less stuff, more happiness' },
    { title: 'How I Stay Organized with {method}', hook: 'Game-changing system' },
    { title: 'Self-Care Sunday: My Favorite Rituals', hook: 'You deserve this' },
    { title: 'Life Update: {personal milestone}', hook: 'Let\'s catch up' }
  ],
  'Comedy': [
    { title: 'Things {group} Always Say', hook: 'Too accurate' },
    { title: 'When {situation} Goes Wrong', hook: 'We\'ve all been there' },
    { title: 'Expectation vs Reality: {topic}', hook: 'The truth hurts' },
    { title: 'POV: You\'re {character} in {situation}', hook: 'This is hilarious' },
    { title: 'Roasting {topic} for 5 Minutes Straight', hook: 'No mercy' }
  ]
};

const hashtags = {
  'Tech & Gadgets': ['#tech', '#gadgets', '#technology', '#innovation', '#review', '#unboxing'],
  'Fashion & Style': ['#fashion', '#style', '#ootd', '#fashionblogger', '#outfitideas', '#trendy'],
  'Gaming': ['#gaming', '#gamer', '#gameplay', '#esports', '#gamingcommunity', '#twitch'],
  'Education': ['#education', '#learning', '#studytips', '#tutorial', '#knowledge', '#skills'],
  'Fitness & Health': ['#fitness', '#health', '#workout', '#gym', '#fitnessmotivation', '#healthy'],
  'Food & Cooking': ['#food', '#cooking', '#recipe', '#foodie', '#homemade', '#delicious'],
  'Travel': ['#travel', '#wanderlust', '#adventure', '#explore', '#travelgram', '#vacation'],
  'Business & Finance': ['#business', '#finance', '#entrepreneur', '#money', '#investing', '#success'],
  'Entertainment': ['#entertainment', '#viral', '#trending', '#fun', '#content', '#creator'],
  'DIY & Crafts': ['#diy', '#crafts', '#handmade', '#creative', '#diyproject', '#crafty'],
  'Beauty & Makeup': ['#beauty', '#makeup', '#skincare', '#beautytips', '#makeuptutorial', '#glam'],
  'Music': ['#music', '#musician', '#producer', '#cover', '#musicproduction', '#artist'],
  'Sports': ['#sports', '#athlete', '#training', '#fitness', '#sportlife', '#motivation'],
  'Lifestyle': ['#lifestyle', '#vlog', '#dailyvlog', '#lifestyleblogger', '#routine', '#inspiration'],
  'Comedy': ['#comedy', '#funny', '#humor', '#memes', '#laugh', '#entertainment']
};

export function generateIdea(niche, platform) {
  const templates = ideaTemplates[niche] || ideaTemplates['Entertainment'];
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  const variables = {
    product: ['iPhone', 'MacBook', 'iPad', 'AirPods', 'Samsung Galaxy', 'PS5', 'Xbox'][Math.floor(Math.random() * 7)],
    competitor: ['the competition', 'alternatives', 'similar products'][Math.floor(Math.random() * 3)],
    technology: ['AI', 'automation', 'smart home', 'cloud computing', 'blockchain'][Math.floor(Math.random() * 5)],
    season: ['Spring', 'Summer', 'Fall', 'Winter'][Math.floor(Math.random() * 4)],
    item: ['jeans', 'blazer', 'sneakers', 'dress', 'jacket'][Math.floor(Math.random() * 5)],
    game: ['Valorant', 'League of Legends', 'Fortnite', 'Apex Legends', 'CS:GO'][Math.floor(Math.random() * 5)],
    rank: ['Diamond', 'Master', 'Challenger', 'Radiant', 'Immortal'][Math.floor(Math.random() * 5)],
    skill: ['Python', 'JavaScript', 'design', 'photography', 'video editing'][Math.floor(Math.random() * 5)],
    subject: ['math', 'physics', 'programming', 'languages', 'business'][Math.floor(Math.random() * 5)],
    timeframe: ['3 months', '6 months', '1 year', '30 days'][Math.floor(Math.random() * 4)],
    exercise: ['push-ups', 'squats', 'planks', 'running', 'yoga'][Math.floor(Math.random() * 5)],
    workout: ['HIIT', 'cardio', 'strength training', 'abs workout', 'full body'][Math.floor(Math.random() * 5)],
    amount: ['10 lbs', '20 lbs', 'weight', 'belly fat'][Math.floor(Math.random() * 4)],
    food: ['carbs', 'sugar', 'your favorite foods', 'dessert'][Math.floor(Math.random() * 4)],
    dish: ['pasta', 'pizza', 'steak', 'sushi', 'tacos'][Math.floor(Math.random() * 5)],
    cuisine: ['Italian', 'Asian', 'Mexican', 'Mediterranean', 'Indian'][Math.floor(Math.random() * 5)],
    destination: ['Japan', 'Italy', 'Thailand', 'Iceland', 'Bali'][Math.floor(Math.random() * 5)],
    duration: ['1 week', '2 week', 'weekend', 'month-long'][Math.floor(Math.random() * 4)],
    method: ['dropshipping', 'affiliate marketing', 'freelancing', 'YouTube', 'blogging'][Math.floor(Math.random() * 5)],
    year: '2025',
    category: ['movies', 'shows', 'games', 'albums', 'books'][Math.floor(Math.random() * 5)],
    project: ['home decor', 'gift', 'organizer', 'furniture'][Math.floor(Math.random() * 4)],
    craft: ['knitting', 'woodworking', 'painting', 'pottery'][Math.floor(Math.random() * 4)],
    product: ['foundation', 'mascara', 'lipstick', 'eyeshadow'][Math.floor(Math.random() * 4)],
    issue: ['acne', 'dark spots', 'wrinkles', 'dryness'][Math.floor(Math.random() * 4)],
    occasion: ['date night', 'work', 'party', 'casual day'][Math.floor(Math.random() * 4)],
    song: ['a hit song', 'viral track', 'classic', 'trending song'][Math.floor(Math.random() * 4)],
    instrument: ['guitar', 'piano', 'drums', 'ukulele'][Math.floor(Math.random() * 4)],
    athlete: ['Cristiano Ronaldo', 'LeBron James', 'Serena Williams', 'Usain Bolt'][Math.floor(Math.random() * 4)],
    sport: ['basketball', 'soccer', 'tennis', 'running'][Math.floor(Math.random() * 4)],
    level: ['intermediate', 'advanced', 'competitive level'][Math.floor(Math.random() * 3)],
    group: ['Gen Z', 'millennials', 'parents', 'students'][Math.floor(Math.random() * 4)],
    situation: ['first date', 'job interview', 'meeting', 'party'][Math.floor(Math.random() * 4)],
    topic: ['social media', 'trends', 'life hacks', 'advice'][Math.floor(Math.random() * 4)],
    character: ['the main character', 'that one friend', 'the expert'][Math.floor(Math.random() * 3)],
    personal: ['moving', 'new project', 'achievement', 'change'][Math.floor(Math.random() * 4)],
    method: ['notion', 'bullet journaling', 'digital tools', 'time blocking'][Math.floor(Math.random() * 4)]
  };
  
  let title = template.title;
  let hook = template.hook;
  
  Object.keys(variables).forEach(key => {
    title = title.replace(`{${key}}`, variables[key]);
    hook = hook.replace(`{${key}}`, variables[key]);
  });
  
  const nicheHashtags = hashtags[niche] || hashtags['Entertainment'];
  const selectedHashtags = [...nicheHashtags].sort(() => 0.5 - Math.random()).slice(0, 5);
  
  const descriptions = [
    `In this ${platform.toLowerCase()}, I'll show you ${title.toLowerCase()}. Perfect for ${niche.toLowerCase()} enthusiasts!`,
    `${hook} Watch as I dive deep into ${title.toLowerCase()}. Don't miss this!`,
    `Everything you need to know about ${title.toLowerCase()}. Hit that subscribe button for more ${niche.toLowerCase()} content!`,
    `${hook} This ${platform.toLowerCase()} covers ${title.toLowerCase()} in detail. Let's get started!`
  ];
  
  return {
    id: Date.now() + Math.random(),
    title,
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    hook,
    hashtags: selectedHashtags,
    niche,
    platform,
    createdAt: new Date().toISOString()
  };
}

export function generateScript(idea, tone, duration = 'medium') {
  const durationMinutes = duration === 'short' ? '1-3' : duration === 'medium' ? '5-10' : '15-20';
  
  const intros = {
    Educational: `Hey everyone! Today we're diving into something really important: ${idea.title}. By the end of this video, you'll have a complete understanding of this topic.`,
    Motivational: `What's up, champions! ${idea.hook} Today, I'm going to share something that could completely transform your approach. Let's talk about ${idea.title}.`,
    Entertaining: `Yo what's good everyone! ${idea.hook} You're not going to believe what I discovered. Buckle up because ${idea.title} is about to blow your mind!`,
    Professional: `Hello and welcome back to the channel. In today's video, we'll be exploring ${idea.title}. This is essential knowledge for anyone in the ${idea.niche} space.`,
    Casual: `Hey friends! So, ${idea.hook} I've been wanting to talk about this for a while: ${idea.title}. Let's jump right in!`,
    Humorous: `Alright alright alright! ${idea.hook} Today we're tackling ${idea.title}, and trust me, this is going to be fun. Let's get into it!`
  };
  
  const mainPoints = [
    'First, let me break down the fundamentals. This is crucial for understanding everything else.',
    'Now, here\'s where it gets interesting. Most people don\'t know this, but...',
    'The key thing to remember is this: consistency beats perfection every single time.',
    'Let me show you the exact process I use. This has been game-changing for me.',
    'Here\'s a common mistake people make - and how to avoid it completely.',
    'This next part is what separates beginners from experts. Pay close attention.',
    'I want to share a personal story that really illustrates this point.',
    'The data actually shows something surprising here. Let me explain.'
  ];
  
  const outros = {
    Educational: `And that's everything you need to know about ${idea.title}! If you found this helpful, please like and subscribe for more ${idea.niche} content. Drop your questions in the comments below!`,
    Motivational: `Remember, you have everything you need to succeed. Now go out there and make it happen! If this motivated you, smash that like button and subscribe for more inspiration. Let's grow together!`,
    Entertaining: `And there you have it! Wild, right? If you enjoyed this, hit that like button and subscribe for more crazy content. See you in the next one!`,
    Professional: `Thank you for watching this analysis of ${idea.title}. For more professional insights on ${idea.niche}, please subscribe and enable notifications. I appreciate your time.`,
    Casual: `Alright friends, that's all for today! Hope you enjoyed learning about ${idea.title}. Like, subscribe, and I'll see you in the next video. Peace!`,
    Humorous: `And that's a wrap! If you laughed, learned something, or both - hit that subscribe button! Drop a comment and let me know what you think. Catch you later!`
  };
  
  const selectedPoints = [...mainPoints].sort(() => 0.5 - Math.random()).slice(0, duration === 'short' ? 3 : duration === 'medium' ? 5 : 7);
  
  return {
    title: idea.title,
    duration: durationMinutes,
    tone,
    hook: idea.hook,
    intro: intros[tone] || intros.Educational,
    mainContent: selectedPoints,
    outro: outros[tone] || outros.Educational,
    tips: [
      'Maintain eye contact with the camera',
      'Use hand gestures to emphasize key points',
      'Vary your vocal tone to keep engagement high',
      'Add B-roll footage during main content sections',
      'Include text overlays for key statistics or quotes'
    ],
    createdAt: new Date().toISOString()
  };
}

export function generateSchedule(days = 7) {
  const schedule = [];
  const today = new Date();
  
  const postTimes = ['9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM', '8:00 PM'];
  const randomNiches = [...niches].sort(() => 0.5 - Math.random());
  const randomPlatforms = [...platforms].sort(() => 0.5 - Math.random());
  
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    const niche = randomNiches[i % randomNiches.length];
    const platform = randomPlatforms[i % randomPlatforms.length];
    const idea = generateIdea(niche, platform);
    const postTime = postTimes[Math.floor(Math.random() * postTimes.length)];
    
    schedule.push({
      id: Date.now() + i,
      date: date.toISOString(),
      dateFormatted: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      time: postTime,
      idea,
      status: i === 0 ? 'today' : 'upcoming',
      engagement: Math.floor(Math.random() * 40) + 60
    });
  }
  
  return schedule;
}

export function getAIResponse(message, context = {}) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('idea') || lowerMessage.includes('content')) {
    const niche = context.niche || niches[Math.floor(Math.random() * niches.length)];
    const platform = context.platform || platforms[Math.floor(Math.random() * platforms.length)];
    const ideas = Array.from({ length: 5 }, () => generateIdea(niche, platform));
    
    return {
      text: `Great question! Here are 5 viral content ideas for ${niche} on ${platform}:`,
      ideas,
      type: 'ideas'
    };
  }
  
  if (lowerMessage.includes('script')) {
    return {
      text: `I'd love to help you create a script! What's your content about? You can also use the Script Generator page for a full interactive experience.`,
      type: 'text'
    };
  }
  
  if (lowerMessage.includes('schedule') || lowerMessage.includes('plan')) {
    const schedule = generateSchedule(7);
    return {
      text: `Here's a 7-day content schedule I've created for you:`,
      schedule,
      type: 'schedule'
    };
  }
  
  if (lowerMessage.includes('trend') || lowerMessage.includes('viral')) {
    const trends = [
      'AI-generated content is exploding right now',
      'Short-form vertical video continues to dominate',
      'Behind-the-scenes content is getting massive engagement',
      'Educational content with entertainment value is trending',
      'Authentic, unpolished content is outperforming highly produced videos'
    ];
    return {
      text: `Here are the top trends right now:\n\n${trends.map((t, i) => `${i + 1}. ${t}`).join('\n')}`,
      type: 'text'
    };
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
    return {
      text: `I'm here to help you create amazing content! I can:\n\n✨ Generate viral content ideas\n📝 Write complete video scripts\n📅 Plan your content schedule\n📊 Analyze trends\n💡 Give creative suggestions\n\nWhat would you like to work on?`,
      type: 'text'
    };
  }
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return {
      text: `Hey Creator 👋 Ready to make something viral today? I'm your AI content strategist, and I'm here to help you never run out of ideas. What are we creating today?`,
      type: 'text'
    };
  }
  
  const responses = [
    `That's a great question! Let me help you with that. Could you tell me more about your niche and target audience?`,
    `Interesting! I think we can create something amazing with that. What platform are you focusing on?`,
    `I love where you're going with this! Let's brainstorm some ideas together.`,
    `Absolutely! Content creation is all about consistency and creativity. What's your main goal right now?`,
    `Great thinking! The key is to stay authentic while following trends. How can I help you today?`
  ];
  
  return {
    text: responses[Math.floor(Math.random() * responses.length)],
    type: 'text'
  };
}
