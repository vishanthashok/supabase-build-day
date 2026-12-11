-- Extra seed verdicts for Kill My Idea. Run in the Supabase SQL editor.
insert into verdicts (idea, score, status, roasts, created_at) values
(
  'Notion but for your feelings',
  18, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "You built a database for emotions you refuse to process. Bold. Unfundable.", "score": 15},
    {"vc_name": "The Crypto Bro", "roast": "Feelings aren''t on-chain, bro. Can''t pump what you can''t tokenize.", "score": 22},
    {"vc_name": "Your Mom", "roast": "You could just call me. I''m free on Sundays. I''m always free on Sundays.", "score": 17}
  ]'::jsonb,
  now() - interval '3 hours'
),
(
  'Tinder for co-founders',
  41, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Swipe right on equity disputes and a messy divorce in 18 months.", "score": 38},
    {"vc_name": "The Crypto Bro", "roast": "Match with a co-founder, then rug each other. Honestly very Web3.", "score": 55},
    {"vc_name": "Your Mom", "roast": "Maybe swipe on someone who will marry you first, then start a company.", "score": 30}
  ]'::jsonb,
  now() - interval '2 hours 50 minutes'
),
(
  'Strava for doomscrolling',
  4, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Congrats on gamifying the one habit every user is trying to quit.", "score": 3},
    {"vc_name": "The Crypto Bro", "roast": "Scroll-to-earn? I''d be a billionaire. I''m not. Pass.", "score": 8},
    {"vc_name": "Your Mom", "roast": "Your personal best is six hours on the couch. I''m not giving you a medal for that.", "score": 1}
  ]'::jsonb,
  now() - interval '2 hours 40 minutes'
),
(
  'AI that writes your standup update',
  78, 'SURVIVED',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Every engineering manager will pretend to hate this and secretly buy 400 seats.", "score": 82},
    {"vc_name": "The Crypto Bro", "roast": "Yesterday: vibes. Today: vibes. Blockers: none. Ship it.", "score": 70},
    {"vc_name": "Your Mom", "roast": "Finally something that can explain what you actually do at work.", "score": 81}
  ]'::jsonb,
  now() - interval '2 hours 30 minutes'
),
(
  'LinkedIn but everyone is honest',
  22, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Zero users. Nobody on LinkedIn has been honest since 2003.", "score": 20},
    {"vc_name": "The Crypto Bro", "roast": "Honesty kills engagement. I would know. I am very engaged.", "score": 25},
    {"vc_name": "Your Mom", "roast": "If you were honest on your profile it would just say ''still finding himself''.", "score": 21}
  ]'::jsonb,
  now() - interval '2 hours 20 minutes'
),
(
  'Blockchain-verified sourdough starters',
  12, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "A solution looking for a problem looking for a bakery.", "score": 9},
    {"vc_name": "The Crypto Bro", "roast": "Okay this actually slaps. Proof of yeast. Wait, it''s not a token? Pass.", "score": 24},
    {"vc_name": "Your Mom", "roast": "You can''t keep a houseplant alive. Leave the yeast out of this.", "score": 3}
  ]'::jsonb,
  now() - interval '2 hours 10 minutes'
),
(
  'Slack, but it only works 9 to 5',
  71, 'SURVIVED',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Burnout is a trillion-dollar market and you just found the off switch.", "score": 76},
    {"vc_name": "The Crypto Bro", "roast": "Markets never close, bro. But fine, I respect the boundaries.", "score": 58},
    {"vc_name": "Your Mom", "roast": "Good. Now you can answer my texts after 5.", "score": 79}
  ]'::jsonb,
  now() - interval '2 hours'
),
(
  'Airbnb for your couch, but you stay home too',
  9, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "You reinvented having a roommate and added a 15 percent service fee.", "score": 11},
    {"vc_name": "The Crypto Bro", "roast": "Fractional couch ownership could work. The cushions are the NFTs.", "score": 14},
    {"vc_name": "Your Mom", "roast": "Strangers sleeping in your living room. This is how true crime podcasts start.", "score": 2}
  ]'::jsonb,
  now() - interval '1 hour 50 minutes'
),
(
  'GitHub Copilot for texting your ex',
  27, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Strong retention, catastrophic outcomes. Classic consumer social.", "score": 31},
    {"vc_name": "The Crypto Bro", "roast": "Autocompleting ''u up'' is not a moat, my guy.", "score": 28},
    {"vc_name": "Your Mom", "roast": "Put the phone down. She was not good for you and she never once said thank you for the lasagna.", "score": 22}
  ]'::jsonb,
  now() - interval '1 hour 40 minutes'
),
(
  'A to-do app that judges you',
  35, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "To-do app number 40,001. The judgment is the only original part.", "score": 33},
    {"vc_name": "The Crypto Bro", "roast": "My to-do list is HODL. Done. Next.", "score": 30},
    {"vc_name": "Your Mom", "roast": "I already do this for free, sweetheart. I have been doing it for 27 years.", "score": 42}
  ]'::jsonb,
  now() - interval '1 hour 30 minutes'
),
(
  'Spotify Wrapped, but for your bad decisions',
  44, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Viral once a year, dead the other 364 days. That''s a holiday, not a company.", "score": 40},
    {"vc_name": "The Crypto Bro", "roast": "My top bad decision of the year was buying the top. Respect.", "score": 52},
    {"vc_name": "Your Mom", "roast": "Your number one bad decision is quitting dental school. I can wrap that for free.", "score": 40}
  ]'::jsonb,
  now() - interval '1 hour 20 minutes'
),
(
  'Duolingo for learning to say no',
  74, 'SURVIVED',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "No. ... See, I''m already a power user. Term sheet incoming.", "score": 80},
    {"vc_name": "The Crypto Bro", "roast": "Can it teach me to say no to leverage? Asking for a friend who is me.", "score": 66},
    {"vc_name": "Your Mom", "roast": "Fine, but you are not allowed to practice on me.", "score": 76}
  ]'::jsonb,
  now() - interval '1 hour 10 minutes'
),
(
  'Smart mirror that reads your git blame out loud',
  6, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "A $900 mirror that makes engineers cry before coffee. Hard pass.", "score": 5},
    {"vc_name": "The Crypto Bro", "roast": "My git blame is just ''fix'' 400 times. Nobody needs to hear that.", "score": 9},
    {"vc_name": "Your Mom", "roast": "I don''t need a mirror to tell me whose fault it is. It''s yours, honey.", "score": 4}
  ]'::jsonb,
  now() - interval '1 hour'
),
(
  'Peloton for typing speed',
  29, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "A $2,000 keyboard with a leaderboard and a subscription. Peak 2021.", "score": 26},
    {"vc_name": "The Crypto Bro", "roast": "Type-to-earn. Wait, that''s just a job.", "score": 35},
    {"vc_name": "Your Mom", "roast": "You type fast enough to ignore my emails. You''re in great shape.", "score": 26}
  ]'::jsonb,
  now() - interval '50 minutes'
),
(
  'Jira, but for planning your wedding',
  38, 'DEAD',
  '[
    {"vc_name": "The Tier-1 Partner", "roast": "Nothing says romance like a sprint retro about the seating chart.", "score": 39},
    {"vc_name": "The Crypto Bro", "roast": "Marriage is the ultimate HODL. Jira is the ultimate rug. Pick one.", "score": 34},
    {"vc_name": "Your Mom", "roast": "Ticket number one: find someone to marry. Status: still in backlog.", "score": 41}
  ]'::jsonb,
  now() - interval '40 minutes'
);
